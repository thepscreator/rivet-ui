#!/usr/bin/env node
import { createRegistry, type Catalog } from "./registry.js";
import { StdioServerTransport } from "@modelcontextprotocol/sdk/server/stdio.js";

import { execFile } from "node:child_process";
import { promisify } from "node:util";
import { readFileSync, realpathSync, existsSync, lstatSync } from "node:fs";
import { join, isAbsolute, dirname } from "node:path";

const raw = readFileSync(new URL("./catalog.json", import.meta.url), "utf8");
const catalog: Catalog = JSON.parse(raw);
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

const { createServer, installArgs } = createRegistry(catalog, version);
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

const server = createServer(
  project ? (signal) => install(project, signal) : undefined,
);
await server.connect(new StdioServerTransport());
