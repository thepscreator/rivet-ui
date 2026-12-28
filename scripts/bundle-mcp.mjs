import { build } from "esbuild";
import { readFileSync } from "node:fs";
const catalog = readFileSync("docs/dist/catalog.json", "utf8");
const { version } = JSON.parse(readFileSync("mcp/package.json", "utf8"));
const result = await build({
  entryPoints: ["mcp/http.ts"],
  bundle: true,
  platform: "node",
  format: "esm",
  target: "node22",
  banner: {
    js: 'import {createRequire} from "node:module";const require=createRequire(import.meta.url);',
  },
  define: {
    RIVET_CATALOG: catalog,
    RIVET_MCP_VERSION: JSON.stringify(version),
  },
  minify: true,
  metafile: true,
  outfile: "docs/dist/api/mcp.mjs",
});
if (result.metafile.inputs["mcp/server.ts"])
  throw Error("The CLI must stay out of the public function");
