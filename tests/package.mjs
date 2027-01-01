// Validate the actual npm archive and compile each agent snippet in isolation.
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { tmpdir } from "node:os";
const dir = fs.mkdtempSync(path.join(tmpdir(), "rivet-consumer-"));
const run = (bin, args, cwd = dir) =>
  execFileSync(bin, args, {
    cwd,
    encoding: "utf8",
    stdio: ["ignore", "pipe", "inherit"],
  });
const archive = run(
  "npm",
  ["pack", "./ui", "--silent", "--pack-destination", dir],
  process.cwd(),
)
  .trim()
  .split("\n")
  .pop();
run("npm", [
  "install",
  "--offline",
  "--ignore-scripts",
  "--no-audit",
  "--no-fund",
  "--legacy-peer-deps",
  "./" + archive,
]);
const require = createRequire(path.join(dir, "consumer.cjs"));
for (const name of ["react", "react-dom", "@types", "react-native"]) {
  fs.symlinkSync(
    path.resolve("node_modules", name),
    path.join(dir, "node_modules", name),
    "dir",
  );
}
const cli = path.join(dir, "node_modules/.bin/rivet-ui");
const catalog = require("@thepscreator/rivet-ui/catalog.json");
const design=require("@thepscreator/rivet-ui/design.json");
assert.equal(design.version,catalog.version);
assert.deepEqual(Object.keys(design.profiles).sort(),catalog.components.map(c=>c.name).sort());
assert.deepEqual(JSON.parse(run(cli,["DuskSwitch","native"])).design,design.profiles.DuskSwitch);
assert.equal(catalog.install, "npm install " + catalog.package);
assert.equal(catalog.repository, "https://github.com/thepscreator/rivet-ui");
assert.equal(JSON.parse(run(cli, ["list"])).length, catalog.components.length);
assert.equal(
  JSON.parse(run(cli, ["Rating", "next"])).import,
  "@thepscreator/rivet-ui",
);
assert.match(run(cli, ["Rating", "native", "tsx"]), /ui\/native/);
for (const component of catalog.components) {
  for (const target of ["web", "native"]) {
    assert.ok(component.task && component[target].recipe.includes("<"+component.name));
    fs.writeFileSync(path.join(dir, component.name+"-"+target+"-recipe.tsx"), component[target].recipe);
    fs.writeFileSync(
      path.join(dir, component.name + "-" + target + ".tsx"),
      component[target].example,
    );
  }
}
fs.writeFileSync(
  path.join(dir, "tsconfig.json"),
  JSON.stringify({
    compilerOptions: {
      strict: true,
      skipLibCheck: true,
      jsx: "react-jsx",
      module: "ESNext",
      moduleResolution: "Bundler",
      target: "ES2020",
      noEmit: true,
    },
  }),
);
try {
  run(path.resolve("node_modules/.bin/tsc"), ["-p", "."]);
} catch (e) {
  console.error(e.stdout);
  throw e;
}
console.log(
  "Verified packaged CLI and",
  catalog.components.length * 4,
  "consumer examples.",
);
fs.rmSync(dir, { recursive: true, force: true });
