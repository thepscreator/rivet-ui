#!/usr/bin/env node
// Offline, read-only lookup. JSON on stdout, errors on stderr.
const { components, version, stylesheet } = require("./catalog.json");
const [query, target = "web", format = "json"] = process.argv.slice(2);
function fail(message) {
  console.error(message);
  process.exit(1);
}
if (!query || query === "--help") {
  console.log(
    "rivet-ui list [group] | rivet-ui <component> [web|next|vite|native] [json|tsx|recipe]",
  );
} else if (query === "list") {
  const group = process.argv[3]?.toLowerCase();
  const matches = components.filter(
    (c) => !group || c.group.toLowerCase() === group,
  );
  if (!matches.length)
    fail("Unknown group. Run rivet-ui list to see all groups.");
  console.log(
    JSON.stringify(
      matches.map(({ name, group, description }) => ({
        name,
        group,
        description,
      })),
      null,
      2,
    ),
  );
} else {
  if (
    !["next", "vite", "web", "native"].includes(target) ||
    !["json", "tsx", "recipe"].includes(format)
  )
    fail("Invalid platform or format. Run rivet-ui --help.");
  const entry = components.find(
    (c) => c.name.toLowerCase() === query.toLowerCase(),
  );
  if (!entry)
    fail("Unknown component. Run rivet-ui list to see available components.");
  const { name, group, description } = entry;
  const binding = target === "native" ? entry.native : entry.web;
  console.log(
    format === "recipe" ? binding.recipe : format === "tsx"
      ? binding.example
      : JSON.stringify(
          {
            version,
            name,
            group,
            description,
            task: entry.task,
            design: require("./design.json").profiles[name],
            stylesheet: target === "native" ? null : stylesheet,
            ...binding,
          },
          null,
          2,
        ),
  );
}
