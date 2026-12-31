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
const all = await measure(
  "Web",
  'export * from "@thepscreator/rivet-ui"',
  26000,
);
assert.ok(one < all, "unused components must be removable");
await measure("Styles", 'import "@thepscreator/rivet-ui/styles.css"', 5600);
await measure("Native", 'export * from "@thepscreator/rivet-ui/native"', 28000);
for (const [name, budget] of [
  ["NeuralOrb", 3000],
  ["MercuryDock", 3300],
  ["SplitFlap", 3000],
  ["TimeTravelSlider", 3300],
  ["DuskSwitch", 2550],
  ["HorizonDial", 650],
  ["AgentBloom", 900],
  ["PrismSwitch", 600],
  ["SendButton", 1200],
  ["OrbitCard", 1700],
  ["Checklist", 1800],
]) {
  await measure(
    name,
    "export {" + name + '} from "@thepscreator/rivet-ui"',
    budget,
  );
}
await measure("CartButtonTask",'export {CartButtonTask} from "@thepscreator/rivet-ui/recipes"',1600);
await measure("Native CartButtonTask",'export {CartButtonTask} from "@thepscreator/rivet-ui/native/recipes"',2200);
