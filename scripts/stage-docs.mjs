// Stage only public assets and the exact package for npm publication.
import { execFileSync } from "node:child_process";
import { copyFileSync, readFileSync, writeFileSync } from "node:fs";
const pkg = JSON.parse(readFileSync("ui/package.json", "utf8"));
const archive = execFileSync("npm", ["pack", "./ui", "--silent"], {
  encoding: "utf8",
})
  .trim()
  .split("\n")
  .pop();
copyFileSync(archive, "docs/dist/rivet-ui-" + pkg.version + ".tgz");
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
