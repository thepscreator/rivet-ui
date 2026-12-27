#!/usr/bin/env node
import {
  McpServer,
  ResourceTemplate,
} from "@modelcontextprotocol/sdk/server/mcp.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";
import { z } from "zod";
import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { readFileSync, realpathSync, existsSync, lstatSync } from "node:fs";
import { join, isAbsolute, dirname } from "node:path";

type Binding = {
  import: string;
  props: Record<string, { type: string; required: boolean }>;
  example: string;
};
type Entry = {
  name: string;
  description: string;
  group: string;
  web: Binding;
  native: Binding;
};
const raw = readFileSync(new URL("./catalog.json", import.meta.url), "utf8");
const catalog: {
  package: string;
  version: string;
  stylesheet: string;
  homepage: string;
  components: Entry[];
} = JSON.parse(raw);
const { version } = JSON.parse(
  readFileSync(new URL("./version.json", import.meta.url), "utf8"),
);
const args = process.argv.slice(2);
if (args[0] === "--version") {
  console.log(version);
  process.exit(0);
}
if (args[0] === "--help") {
  console.log(
    "rivet-ui-mcp [--project /absolute/path/to/npm-app]\nRuns on stdio. Omit --project for read-only mode.",
  );
  process.exit(0);
}
if (
  args.length &&
  (args.length !== 2 || args[0] !== "--project" || !isAbsolute(args[1]))
)
  throw Error(
    "Expected --project followed by an absolute npm project directory",
  );
const project = args.length ? realpathSync(args[1]) : undefined;
if (project && !existsSync(join(project, "package.json")))
  throw Error("The selected project needs a package.json");
const server = new McpServer(
  { name: "rivet-ui-mcp", version },
  {
    instructions:
      "Search Rivet components, then request props and a runnable example for the project's platform. Preview installation before applying. Do not add CSS to React Native.",
  },
);
const platform = z
  .enum(["next", "vite", "native"])
  .describe(
    "next for Next.js, vite for React with Vite, native for React Native",
  );
type Platform = z.infer<typeof platform>;
const component = z
  .string()
  .trim()
  .min(1)
  .max(80)
  .describe("Rivet component name, e.g. OrbitCard");
const names = z
  .array(component)
  .min(1)
  .max(20)
  .describe("One to twenty component names. All come from one npm package.");
const read = {
  readOnlyHint: true,
  destructiveHint: false,
  idempotentHint: true,
  openWorldHint: false,
};
const normalize = (s: string) => s.toLowerCase().replace(/[\s_-]+/g, "");
const entries = catalog.components;
const index = new Map(entries.map((e) => [normalize(e.name), e]));
const groups = [...new Set(entries.map((e) => e.group))].sort();
const spec = catalog.package + "@" + catalog.version;
function lookup(name: string) {
  const e = index.get(normalize(name));
  if (!e)
    throw Error(
      "Unknown Rivet component. Use rivet_search_components to find a valid name.",
    );
  return e;
}
function response(data: Record<string, unknown>) {
  return {
    structuredContent: data,
    content: [{ type: "text" as const, text: JSON.stringify(data) }],
  };
}
function failure(error: unknown) {
  return {
    isError: true,
    content: [
      {
        type: "text" as const,
        text:
          error instanceof Error
            ? error.message
            : "Unable to complete the Rivet request.",
      },
    ],
  };
}
function setup(target: Platform) {
  const native = target === "native";
  return {
    platform: target,
    package: spec,
    entry: native ? catalog.package + "/native" : catalog.package,
    ...(native ? {} : { stylesheet: catalog.stylesheet }),
    guidance: native
      ? "Use the native entry with React Native. Do not import CSS."
      : target === "next"
        ? "Import the stylesheet once in app/layout.tsx or pages/_app.tsx. Keep event handlers and hooks in a client component."
        : "Import the stylesheet once in src/main.tsx. Render the example inside your React app.",
  };
}
function describe(e: Entry, target: Platform) {
  const b = target === "native" ? e.native : e.web;
  return {
    ...setup(target),
    name: e.name,
    group: e.group,
    description: e.description,
    docs: catalog.homepage + "/#" + e.name.toLowerCase(),
    props: b.props,
    example: b.example,
  };
}
const base = {
  platform,
  package: z.string(),
  entry: z.string(),
  stylesheet: z.string().optional(),
  guidance: z.string(),
};
const summary = {
  name: z.string(),
  group: z.string(),
  description: z.string(),
};
server.registerTool(
  "rivet_search_components",
  {
    title: "Discover Rivet components",
    description:
      "List or search the offline catalog by name, group or description. Leave query empty to browse. Use nextOffset for more results.",
    inputSchema: z.strictObject({
      query: z.string().trim().max(120).default(""),
      group: z.enum(groups).optional(),
      limit: z.number().int().min(1).max(110).default(20),
      offset: z.number().int().min(0).default(0),
    }),
    outputSchema: {
      groups: z.array(z.string()),
      total: z.number(),
      nextOffset: z.number().optional(),
      components: z.array(z.object(summary)),
    },
    annotations: read,
  },
  ({ query, group, offset, limit }) => {
    const q = normalize(query);
    const terms = query.toLowerCase().split(/\s+/);
    const hits = entries
      .filter((e) => !group || group === e.group)
      .filter(
        (e) =>
          normalize(e.name).includes(q) ||
          terms.every((t) =>
            (e.name + " " + e.group + " " + e.description)
              .toLowerCase()
              .includes(t),
          ),
      );
    const rank = (e: Entry) =>
      normalize(e.name) === q ? 0 : normalize(e.name).startsWith(q) ? 1 : 2;
    hits.sort(
      (a, b) => rank(a) - rank(b) || a.name.localeCompare(b.name, "en"),
    );
    return response({
      groups,
      total: hits.length,
      ...(offset + limit < hits.length ? { nextOffset: offset + limit } : {}),
      components: hits
        .slice(offset, offset + limit)
        .map(({ name, group, description }) => ({ name, group, description })),
    });
  },
);
server.registerTool(
  "rivet_get_component",
  {
    title: "Get Rivet props and usage",
    description:
      "Fetch the platform-specific prop types, required fields, import path, setup instructions, docs and a complete TSX example.",
    inputSchema: z.strictObject({ name: component, platform }),
    outputSchema: {
      ...base,
      ...summary,
      docs: z.string(),
      example: z.string(),
      props: z.record(
        z.string(),
        z.object({ type: z.string(), required: z.boolean() }),
      ),
    },
    annotations: read,
  },
  ({ name, platform }) => {
    try {
      return response(describe(lookup(name), platform));
    } catch (e) {
      return failure(e);
    }
  },
);
server.registerTool(
  "rivet_get_examples",
  {
    title: "Get Rivet examples",
    description:
      "Return a combined named import and separate runnable TSX examples. Use each example as its own module, then adapt callbacks and state.",
    inputSchema: z.strictObject({ names, platform }),
    outputSchema: {
      ...base,
      imports: z.string(),
      examples: z.array(z.object({ name: z.string(), tsx: z.string() })),
    },
    annotations: read,
  },
  ({ names, platform }) => {
    try {
      const items = [...new Set(names.map(lookup))];
      const config = setup(platform);
      return response({
        ...config,
        imports:
          "import { " +
          items.map((e) => e.name).join(", ") +
          ' } from "' +
          config.entry +
          '";',
        examples: items.map((e) => ({
          name: e.name,
          tsx: describe(e, platform).example,
        })),
      });
    } catch (e) {
      return failure(e);
    }
  },
);
const managers = {
  npm: "npm install --save-exact",
  pnpm: "pnpm add --save-exact",
  yarn: "yarn add --exact",
  bun: "bun add --exact",
};
const installArgs = [
  "install",
  "--save-exact",
  spec,
  "--ignore-scripts",
  "--no-audit",
  "--no-fund",
  "--workspaces=false",
];
let installing = false;
function installed(root: string) {
  const file = join(root, "node_modules", catalog.package, "package.json");
  return (
    existsSync(file) &&
    JSON.parse(readFileSync(file, "utf8")).version === catalog.version
  );
}
async function install(root: string, signal: AbortSignal) {
  if (installing)
    throw Error("An installation is already running. Wait for it to finish.");
  if (realpathSync(root) !== root)
    throw Error("Project path changed. Restart the server.");
  for (const file of [
    "package.json",
    "package-lock.json",
    "node_modules",
    "npm-shrinkwrap.json",
  ]) {
    if (
      lstatSync(join(root, file), { throwIfNoEntry: false })?.isSymbolicLink()
    )
      throw Error(
        "Use a standalone npm project without symlinked manifests, locks or node_modules.",
      );
  }
  const pkg = JSON.parse(readFileSync(join(root, "package.json"), "utf8"));
  if (
    pkg.workspaces ||
    (pkg.packageManager && !pkg.packageManager.startsWith("npm@")) ||
    ["pnpm-lock.yaml", "yarn.lock", "bun.lock", "bun.lockb"].some((x) =>
      existsSync(join(root, x)),
    )
  )
    throw Error(
      "Direct installation needs a standalone npm app. Use the preview command with the project's package manager instead.",
    );
  const existing =
    pkg.dependencies?.[catalog.package] ??
    pkg.devDependencies?.[catalog.package];
  if (existing && installed(root)) return "already_installed";
  if (existing && existing !== catalog.version)
    throw Error(
      "A different Rivet dependency is declared. Review its version in the project before installing.",
    );
  installing = true;
  try {
    const windows = process.platform === "win32";
    const cli = join(
      dirname(process.execPath),
      "node_modules",
      "npm",
      "bin",
      "npm-cli.js",
    );
    await promisify(execFile)(
      windows ? process.execPath : "npm",
      windows ? [cli, ...installArgs] : installArgs,
      {
        cwd: root,
        signal,
        timeout: 120000,
        maxBuffer: 1024 * 1024,
        windowsHide: true,
      },
    );
    if (!installed(root)) throw Error();
    return "installed";
  } catch {
    throw Error(
      "Could not verify installation. Check the project manifest and lockfile, npm availability, registry access and peer dependencies before retrying.",
    );
  } finally {
    installing = false;
  }
}
server.registerTool(
  "rivet_install",
  {
    title: "Preview or install Rivet UI",
    description:
      "One dependency enables every component. Defaults to preview only. With explicit user authorization, --project at launch, manager npm and apply true, update that app's dependencies and lockfile with lifecycle scripts disabled. Never writes app source.",
    inputSchema: z.strictObject({
      platform,
      manager: z.enum(["npm", "pnpm", "yarn", "bun"]).default("npm"),
      apply: z.boolean().default(false),
      names: names.optional(),
    }),
    outputSchema: {
      ...base,
      command: z.string(),
      status: z.enum(["preview", "installed", "already_installed"]),
      canApply: z.boolean(),
      imports: z.string(),
    },
    annotations: {
      readOnlyHint: false,
      destructiveHint: true,
      idempotentHint: true,
      openWorldHint: true,
    },
  },
  async ({ platform, manager, apply, names }, extra) => {
    try {
      const config = setup(platform);
      const selected = [...new Set((names ?? []).map((n) => lookup(n).name))];
      const imports = selected.length
        ? "import { " + selected.join(", ") + ' } from "' + config.entry + '";'
        : "";
      if (apply && (!project || manager !== "npm"))
        throw Error(
          "Use npm with --project /absolute/path/to/app at startup for direct installs. Otherwise set apply to false and use the returned command.",
        );
      const status = apply ? await install(project!, extra.signal) : "preview";
      return response({
        ...config,
        status,
        imports,
        canApply: !!project && manager === "npm",
        command:
          manager === "npm"
            ? "npm " + installArgs.join(" ")
            : managers[manager] + " " + spec,
      });
    } catch (e) {
      return failure(e);
    }
  },
);
server.registerResource(
  "Rivet catalog",
  "rivet://ui/catalog",
  {
    mimeType: "application/json",
    description: "All components with web and native bindings",
  },
  (uri) => ({
    contents: [{ uri: uri.href, mimeType: "application/json", text: raw }],
  }),
);
server.registerResource(
  "Rivet component",
  new ResourceTemplate("rivet://ui/components/{name}", {
    list: async () => ({
      resources: entries.map((e) => ({
        name: e.name,
        uri: "rivet://ui/components/" + e.name,
        mimeType: "application/json",
      })),
    }),
  }),
  { mimeType: "application/json" },
  (uri, { name }) => ({
    contents: [
      {
        uri: uri.href,
        mimeType: "application/json",
        text: JSON.stringify(lookup(String(name))),
      },
    ],
  }),
);
server.registerPrompt(
  "rivet_use_component",
  {
    description: "Adapt one component for an existing project",
    argsSchema: { name: component, platform },
  },
  ({ name, platform }) => {
    const record = describe(lookup(name), platform);
    return {
      messages: [
        {
          role: "user",
          content: {
            type: "text",
            text:
              "Integrate " +
              record.name +
              " in this " +
              platform +
              " project. Inspect current dependencies first. Ask before installing or changing versions. " +
              record.guidance +
              " Adapt the following TSX, wire up real callbacks and run relevant checks.\n" +
              record.example,
          },
        },
      ],
    };
  },
);
await server.connect(new StdioServerTransport());
