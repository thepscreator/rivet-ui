import { copyFileSync, chmodSync, readFileSync, writeFileSync } from "node:fs";
const pkg = JSON.parse(readFileSync("package.json", "utf8"));
const catalog = JSON.parse(readFileSync("../ui/catalog.json", "utf8"));
if (
  catalog.package !== "@thepscreator/rivet-ui" ||
  !/^\d+\.\d+\.\d+$/.test(catalog.version) ||
  catalog.components.length < 110
)
  throw Error("Generate Rivet UI before packing");
copyFileSync("../ui/catalog.json", "dist/catalog.json");
writeFileSync("dist/version.json", JSON.stringify({ version: pkg.version }));
chmodSync("dist/server.js", 0o755);
