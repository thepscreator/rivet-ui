import { build } from "esbuild";
import { gzipSync } from "node:zlib";
import assert from "node:assert/strict";

async function measure(label, contents, budget) {
  const result = await build({
    stdin: { contents, resolveDir: process.cwd() },
    bundle: true,
    write: false,
    outdir: "out",
    minify: true,
    external: ["react", "react-native"],
    format: "esm",
  });
  const bytes = result.outputFiles.reduce(
    (n, file) => n + gzipSync(file.contents).length,
    0,
  );
  console.log(label, bytes, "gzip bytes");
  assert.ok(bytes <= budget, label + " exceeds " + budget + " bytes");
  return bytes;
}
const one = await measure(
  "Button",
  'export {Button} from "@thepscreator/rivet-ui"',
  512,
);
const all = await measure("Web", 'export * from "@thepscreator/rivet-ui"', 4096);
assert.ok(one < all, "unused components must be removable");
await measure("Styles", 'import "@thepscreator/rivet-ui/styles.css"', 3500);
await measure("Native", 'export * from "@thepscreator/rivet-ui/native"', 7168);
