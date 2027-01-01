import {verifyDesign} from "./design-checks.mjs";
import test from "node:test";
import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { Client } from "@modelcontextprotocol/sdk/client/index.js";
import { StreamableHTTPClientTransport } from "@modelcontextprotocol/sdk/client/streamableHttp.js";

const catalog = JSON.parse(
  readFileSync(new URL("../ui/catalog.json", import.meta.url)),
);
const endpoint = new URL(catalog.homepage + "/mcp");
const production = process.env.RIVET_LIVE === "1";
const send = production
  ? fetch
  : async (url, options) => {
      const fn = await import("../docs/dist/api/mcp.mjs");
      return fn.default.fetch(new Request(url, options));
    };
test("Streamable HTTP accepts independent clients and serves the full public catalog", async (t) => {
  async function connect() {
    const c = new Client({ name: "rivet-http-check", version: "1.0.0" });
    t.after(() => c.close());
    await c.connect(
      new StreamableHTTPClientTransport(endpoint, { fetch: send }),
    );
    return c;
  }
  const [a, b] = await Promise.all([connect(), connect()]);
  const tools = await a.listTools();
  assert.equal(tools.tools.length, 14);
  assert.ok(tools.tools.every((t) => t.annotations.readOnlyHint));
  const call = async (client, name, args) => {
    const r = await client.callTool({ name: "rivet_" + name, arguments: args });
    assert.ok(!r.isError, r.content[0].text);
    return r.structuredContent;
  };
  await verifyDesign(a,call);
  const [list, record, examples, plan] = await Promise.all([
    call(a, "search_components", { limit: catalog.components.length }),
    call(b, "get_component", { name: "Slider", platform: "native" }),
    call(a, "get_examples", {
      platform: "next",
      names: ["Button", "OrbitCard"],
    }),
    call(b, "install", { platform: "vite", names: ["TiltCard"] }),
  ]);
  assert.deepEqual(
    list.components.map((c) => c.name).sort(),
    catalog.components.map((c) => c.name).sort(),
  );
  assert.equal(
    record.example,
    catalog.components.find((c) => c.name === "Slider").native.example,
  );
  assert.equal(examples.examples.length, 2);
  assert.match(record.recipeImport, /native\/recipes/);
  assert.match(record.recipe, /Letterpress/);
  const byTask = await call(a, "search_components", { query: "cart subtotal" });
  assert.equal(byTask.components[0].name, "CartButton");
  assert.equal(plan.canApply, false);
  assert.equal(plan.status, "preview");
  assert.ok(
    (
      await a.callTool({
        name: "rivet_install",
        arguments: { platform: "vite", apply: true },
      })
    ).isError,
  );
  assert.equal(
    (await b.listResources()).resources.length,
    catalog.components.length + 2,
  );
  const data = await b.readResource({ uri: "rivet://ui/catalog" });
  assert.deepEqual(JSON.parse(data.contents[0].text), catalog);
  const prompt = await a.getPrompt({
    name: "rivet_use_component",
    arguments: { name: "Button", platform: "next" },
  });
  assert.match(prompt.messages[0].content.text, /onClick/);
});
test("Public HTTP handling, preflight and size limit", async () => {
  const options = await send(endpoint, {
    method: "OPTIONS",
    headers: {
      Origin: catalog.homepage,
      "Access-Control-Request-Method": "POST",
    },
  });
  assert.equal(options.status, 204);
  assert.match(
    options.headers.get("access-control-allow-headers"),
    /MCP-Protocol-Version/i,
  );
  assert.equal(
    (await send(endpoint, { headers: { Accept: "text/event-stream" } })).status,
    405,
  );
  assert.equal(
    (
      await send(endpoint, {
        method: "POST",
        headers: { Origin: "https://untrusted.invalid" },
      })
    ).status,
    403,
  );
  if (!production)
    assert.equal(
      (await send(endpoint, { method: "POST", body: "x".repeat(65537) }))
        .status,
      413,
    );
});
