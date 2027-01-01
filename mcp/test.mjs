import test from "node:test";
import assert from "node:assert/strict";
import {
  readFileSync,
  writeFileSync,
  mkdtempSync,
  existsSync,
  rmSync,
} from "node:fs";
import { tmpdir } from "node:os";
import { join, resolve } from "node:path";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StdioClientTransport } from "@modelcontextprotocol/sdk/client/stdio.js";
const expected = JSON.parse(readFileSync("../ui/catalog.json", "utf8"));
async function start(t, args = []) {
  const client = new Client({ name: "rivet-test", version: "1.0.0" });
  const transport = new StdioClientTransport({
    command: process.execPath,
    args: [process.env.TEST_SERVER || resolve("dist/server.js"), ...args],
  });
  t.after(() => client.close());
  await client.connect(transport);
  await client.listTools();
  return client;
}
async function call(client, name, args = {}) {
  const r = await client.callTool({ name: "rivet_" + name, arguments: args });
  assert.ok(!r.isError, r.content[0].text);
  assert.deepEqual(JSON.parse(r.content[0].text), r.structuredContent);
  return r.structuredContent;
}
test("Discover every component, read resources and compare all bindings", async (t) => {
  const c = await start(t);
  assert.equal((await c.listTools()).tools.length, 15);
  const all = [];
  let offset = 0;
  do {
    const page = await call(c, "search_components", { offset });
    assert.equal(page.total, expected.components.length);
    all.push(...page.components.map((x) => x.name));
    offset = page.nextOffset;
  } while (offset !== undefined);
  assert.deepEqual(all.sort(), expected.components.map((x) => x.name).sort());
  assert.equal(
    (await call(c, "search_components", { query: "orbit card" })).components[0]
      .name,
    "OrbitCard",
  );
  assert.equal(
    (await call(c, "search_components", { group: "Icons" })).total,
    12,
  );
  assert.equal((await c.listResources()).resources.length, 2 + all.length);
  assert.deepEqual(
    JSON.parse(
      (await c.readResource({ uri: "rivet://ui/catalog" })).contents[0].text,
    ),
    expected,
  );
  for (const e of expected.components) {
    assert.deepEqual(
      JSON.parse(
        (await c.readResource({ uri: "rivet://ui/components/" + e.name }))
          .contents[0].text,
      ),
      e,
    );
    for (const platform of ["next", "vite", "native"]) {
      const b = e[platform === "native" ? "native" : "web"];
      const result = await call(c, "get_component", { name: e.name, platform });
      assert.deepEqual(result.props, b.props);
      assert.equal(result.example, b.example);
      assert.equal(result.task, e.task);
      assert.equal(result.recipe, b.recipe);
      assert.equal(result.entry, b.import);
      assert.equal(
        result.stylesheet,
        platform === "native" ? undefined : expected.stylesheet,
      );
    }
  }
  assert.equal(
    (await call(c, "search_components", { query: "cart subtotal" }))
      .components[0].name,
    "CartButton",
  );
  const task = await call(c, "get_examples", {
    names: ["Checklist"],
    platform: "native",
    mode: "recipe",
  });
  assert.match(task.examples[0].tsx, /Release locally/);
  assert.match(task.imports, /Progress/);
  const examples = await call(c, "get_examples", {
    names: ["Button", "slider", "button"],
    platform: "native",
  });
  assert.equal(examples.examples.length, 2);
  assert.match(examples.imports, /Button, Slider.*rivet-ui\/native/);
  const p = await c.getPrompt({
    name: "rivet_use_component",
    arguments: { name: "Button", platform: "native" },
  });
  assert.match(p.messages[0].content.text, /onPress/);
});
test("read-only startup, invalid names, limits and rejected installation overrides", async (t) => {
  const c = await start(t);
  for (const manager of ["npm", "pnpm", "yarn", "bun"]) {
    const plan = await call(c, "install", { platform: "next", manager });
    assert.equal(plan.canApply, false);
    assert.equal(plan.status, "preview");
    assert.ok(plan.command.startsWith(manager + " "));
  }
  for (const [name, args] of [
    ["install", { apply: true, platform: "next" }],
    ["install", { platform: "vite", project: "/tmp" }],
    ["get_component", { name: "typo", platform: "next" }],
    ["get_component", { name: "Slider", platform: "other" }],
    ["search_components", { limit: -1 }],
  ]) {
    const r = await c.callTool({ name: "rivet_" + name, arguments: args });
    assert.ok(r.isError, JSON.stringify(args));
  }
});
test(
  "explicit npm install in a temporary project and repeat without changes",
  { skip: !process.env.RIVET_INSTALL_TEST },
  async (t) => {
    const root = mkdtempSync(join(tmpdir(), "rivet-app-"));
    t.after(() => rmSync(root, { recursive: true, force: true }));
    const file = join(root, "package.json");
    writeFileSync(
      file,
      JSON.stringify({
        name: "sample",
        private: true,
        scripts: {
          postinstall: "node -e \"require('fs').writeFileSync('ran','bad')\"",
        },
      }),
    );
    const c = await start(t, ["--project", root]);
    const args = { names: ["Button", "OrbitCard"], platform: "vite" };
    assert.equal((await call(c, "install", args)).status, "preview");
    assert.ok(!existsSync(join(root, "node_modules")));
    assert.ok(
      (
        await c.callTool({
          name: "rivet_install",
          arguments: { ...args, apply: true, names: ["NotAComponent"] },
        })
      ).isError,
    );
    assert.ok(!existsSync(join(root, "node_modules")));
    const r = await call(c, "install", { ...args, apply: true });
    assert.equal(r.status, "installed");
    assert.equal(
      JSON.parse(readFileSync(file)).dependencies[expected.package],
      expected.version,
    );
    assert.ok(!existsSync(join(root, "ran")));
    assert.equal(
      (await call(c, "install", { ...args, apply: true })).status,
      "already_installed",
    );
  },
);
import { verifyDesign } from "./design-checks.mjs";
test("all ten design tools, 200 profiles and 10 sequences", async (t) =>
  verifyDesign(await start(t), call));
