import catalog from "./generated/catalog.json";
export const origin = "https://rivetui.pratham.si";
const count = catalog.components.length;
const guides: Record<string, string> = {
  Introduction:
    "Learn how Rivet UI works across Next.js, Vite and React Native, from basic controls to interactive motion effects.",
  Installation:
    "Install @thepscreator/rivet-ui with npm, import the stylesheet in Next.js or Vite, and render your first React component.",
  Theming:
    "Customize Rivet UI component colors, surfaces and border radii with CSS variables and a scoped theme.",
  "React Native":
    "Use Rivet UI on iOS and Android with the native entry point. Compare web and native event handlers and try a working example.",
  "AI Agents":
    "Use Rivet UI with a coding agent. Find components, inspect typed props and retrieve examples from the offline catalog or MCP server.",
  "MCP Server":
    "Connect Codex, Claude Code, Cursor or VS Code to the Rivet UI MCP server. Compare hosted read-only access with local setup.",
};
const slug = (name: string) => name.toLowerCase().replaceAll(" ", "-");
const components = new Map(catalog.components.map((c) => [c.name, c]));
export const pages = [...Object.keys(guides), ...components.keys()];
export const allPages = ["Home", "Components", ...pages];
export function link(page: string) {
  if (page === "Home") return "/";
  if (page === "Components") return "/components/";
  return (components.has(page) ? "/components/" : "/docs/") + slug(page) + "/";
}
export function resolvePage(path: string, hash: string) {
  const legacy = allPages.find((p) => hash === "#" + slug(p));
  return (
    legacy ??
    allPages.find((p) => link(p) === path.replace(/\/?$/, "/")) ??
    "Home"
  );
}
export function metadata(page: string) {
  const item = components.get(page);
  if (item)
    return {
      title: item.name + " – React and React Native examples | Rivet UI",
      description:
        item.description +
        " Explore the Rivet UI " +
        item.name +
        " component with typed props and TypeScript examples for Next.js, Vite and React Native.",
    };
  if (page === "Home")
    return {
      title:
        "Rivet UI – Design intelligence for AI coding agents and developers",
      description: `Describe a screen, interact with it and export a Next.js, Vite or React Native project. Explore ${count} components, 400 recipes, 10 collections and 15 MCP tools.`,
    };
  if (page === "Components")
    return {
      title: "React component library – Live previews | Rivet UI",
      description: `Browse ${count} Rivet UI components by category, from forms and navigation to motion and data visualization. Preview each component and copy its TSX.`,
    };
  return {
    title: page + " | Rivet UI documentation",
    description: guides[page],
  };
}
