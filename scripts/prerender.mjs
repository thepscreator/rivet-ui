import { build } from "esbuild";
import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { createRequire } from "node:module";
import { createElement } from "react";
import { renderToStaticMarkup as render } from "react-dom/server";
import assert from "node:assert/strict";

// Compile the same React views used by Vite without starting a browser or a server.
const bundle = await build({
  stdin: {
    contents:
      'export { App } from "./docs/src/main"; export * from "./docs/src/routes";',
    resolveDir: process.cwd(),
  },
  platform: "node",
  format: "cjs",
  bundle: true,
  write: false,
  external: ["react", "react/*"],
  loader: { ".css": "empty" },
  define: { "process.env.NODE_ENV": '"production"' },
});
const entry = { exports: {} };
new Function("module", "require", bundle.outputFiles[0].text)(
  entry,
  createRequire(import.meta.url),
);
const { App, allPages, link, metadata, origin } = entry.exports;
const root = "docs/dist";
const template = readFileSync(root + "/index.html", "utf8");
const catalog = JSON.parse(readFileSync(root + "/catalog.json", "utf8"));
const paths = new Set(allPages.map(link));
assert.equal(paths.size, catalog.components.length + 8);
const site = {
  "@type": "WebSite",
  "@id": origin + "/#website",
  name: "Rivet UI",
  url: origin + "/",
};
const software = {
  "@type": "SoftwareSourceCode",
  "@id": origin + "/#library",
  name: "Rivet UI",
  codeRepository: catalog.repository,
  programmingLanguage: "TypeScript",
  runtimePlatform: ["React", "React Native"],
  url: origin + "/",
  sameAs: ["https://www.npmjs.com/package/" + catalog.package],
};
const escape = (s) =>
  s.replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
for (const page of allPages) {
  const path = link(page),
    url = origin + path;
  const { title, description } = metadata(page);
  const body = render(createElement(App, { page }));
  assert.equal(body.match(/<h1[ >]/g)?.length, 1, page);
  for (const [, href] of body.matchAll(/href="(\/[^"]*\/)"/g))
    assert(paths.has(href), href);
  const crumbs = [["Rivet UI", "/"]];
  if (path.startsWith("/components/") && page !== "Components")
    crumbs.push(["Components", "/components/"]);
  if (page !== "Home") crumbs.push([page, path]);
  const graph = [
    site,
    software,
    {
      "@type":
        page === "Home"
          ? "WebPage"
          : page === "Components"
            ? "CollectionPage"
            : "TechArticle",
      name: title,
      headline: title,
      description,
      url,
      isPartOf: { "@id": site["@id"] },
      about: { "@id": software["@id"] },
    },
  ];
  if (crumbs.length > 1)
    graph.push({
      "@type": "BreadcrumbList",
      itemListElement: crumbs.map(([name, href], i) => ({
        "@type": "ListItem",
        name,
        position: i + 1,
        item: origin + href,
      })),
    });
  const tags = [
    "<title>" + escape(title) + "</title>",
    '<link rel="canonical" href="' + url + '" />',
    ...Object.entries({
      description,
      robots: "index,follow,max-image-preview:large",
      "twitter:card": "summary",
      "twitter:title": title,
      "twitter:description": description,
    }).map(
      ([name, value]) =>
        '<meta name="' + name + '" content="' + escape(value) + '" />',
    ),
    ...Object.entries({
      "og:title": title,
      "og:description": description,
      "og:url": url,
      "og:site_name": "Rivet UI",
      "og:type": path.startsWith("/docs/") ? "article" : "website",
    }).map(
      ([key, value]) =>
        '<meta property="' + key + '" content="' + escape(value) + '" />',
    ),
    '<script type="application/ld+json">' +
      JSON.stringify({
        "@context": "https://schema.org",
        "@graph": graph,
      }).replaceAll("<", "\\u003c") +
      "</script>",
  ].join("\n    ");
  const html = template
    .replace(/<title>.*?<\/title>\s*<meta name="description"[^>]*>/, () => tags)
    .replace(
      /<div id="root">.*?<\/div>/,
      () => '<div id="root">' + body + "</div>",
    )
    .replace(/<noscript>.*?<\/noscript>/s, (s) => (page === "Home" ? s : ""));
  assert(
    html.includes('rel="canonical" href="' + url + '"') && html.includes(body),
    page,
  );
  mkdirSync(root + path, { recursive: true });
  writeFileSync(root + path + "index.html", html);
}
writeFileSync(
  root + "/sitemap.xml",
  '<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n' +
    [...paths]
      .map((path) => "  <url><loc>" + origin + path + "</loc></url>")
      .join("\n") +
    "\n</urlset>\n",
);
console.log("Rendered", paths.size, "canonical pages and sitemap");
