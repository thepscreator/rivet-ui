// Stage only public assets and the exact package for npm publication.
import { execFileSync } from "node:child_process";
import { renameSync, mkdirSync, copyFileSync, readFileSync, writeFileSync } from "node:fs";
mkdirSync("docs/dist/api", { recursive: true });
copyFileSync("docs/api/downloads.mjs", "docs/dist/api/downloads.mjs");
const pkg = JSON.parse(readFileSync("ui/package.json", "utf8"));
const archive = execFileSync("npm", ["pack", "./ui", "--silent", "--pack-destination", "docs/dist"], {
  encoding: "utf8",
})
  .trim()
  .split("\n")
  .pop();
renameSync("docs/dist/" + archive, "docs/dist/rivet-ui-" + pkg.version + ".tgz");
copyFileSync("docs/vercel.json", "docs/dist/vercel.json");
console.log("Release archive:", archive);

// Link each public record even for clients that do not execute the React app.
const { components } = JSON.parse(
  readFileSync("docs/dist/catalog.json", "utf8"),
);
const index = components
  .map(({ name }) => {
    if (!/^[a-zA-Z0-9]+$/.test(name)) throw Error("Unexpected component name");
    return (
      '<li><a href="/components/' +
      name.toLowerCase() +
      '.json">' +
      name +
      "</a></li>"
    );
  })
  .join("\n");
const pagePath = "docs/dist/index.html";
const page = readFileSync(pagePath, "utf8");
writeFileSync(
  pagePath,
  page.replace(
    "</body>",
    "<noscript><h2>Component records</h2><ul>" +
      index +
      "</ul></noscript></body>",
  ),
);
