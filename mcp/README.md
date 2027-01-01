# Rivet UI MCP

Discover 200 components and get typed usage examples for Next.js, Vite and React Native through a local Model Context Protocol server. The server bundles the Rivet UI 1.0.0 catalog. It needs no API key, network listener or remote catalog after installation.

[Interactive docs](https://thepscreator-rivet-ui.vercel.app/#mcp-server) · [Gallery](https://thepscreator-rivet-ui.vercel.app/) · [Source](https://github.com/thepscreator/rivet-ui/tree/main/mcp)

## Hosted connection

Find [Rivet UI in the official MCP Registry](https://registry.modelcontextprotocol.io/?q=io.github.thepscreator%2Frivet-ui) by searching for `io.github.thepscreator/rivet-ui`. Clients can read the [latest registry metadata](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.thepscreator%2Frivet-ui/versions/latest) and use the Streamable HTTP URL in `server.remotes`.

Add `https://thepscreator-rivet-ui.vercel.app/mcp` to a client that supports Streamable HTTP. No local installation or API key is needed. Both the hosted endpoint and the 1.4.0 CLI include project export. It has no access to your project and only previews install commands. Use the client’s own project tools to apply a command with permission. Send only public component queries.

### Set up a project without a terminal

Open [Quick setup](https://thepscreator-rivet-ui.vercel.app/#mcp-server) in desktop Chrome or Edge. Select Claude Code or Codex, choose the project root and allow editing. The browser merges the hosted connection into `.mcp.json` for Claude Code or `.codex/config.toml` for Codex. Files stay on your device. While the folder is selected, you can configure the second client with one click. Choose **Forget folder** to switch projects.

Reopen the project and approve the server in Claude Code if prompted. Codex loads project configuration in trusted projects. Other browsers can download a ZIP with the same settings. Extract it at the project root only if the target file is absent. Otherwise merge the entry using the manual configuration in the guide.

## Connect a local server

Use Node.js 22.13+ with npm. Merge this entry into a client that accepts an `mcpServers` configuration, then restart the client. Other clients can use the same command and arguments for a local stdio server.

```json
{
  "mcpServers": {
    "rivet-ui": {
      "command": "npx",
      "args": ["-y", "@thepscreator/rivet-ui-mcp@1.4.0"]
    }
  }
}
```

The first launch downloads the MCP package. Running that command in a terminal waits for an MCP client on standard input. For a quick check, run `npx -y @thepscreator/rivet-ui-mcp@1.4.0 --version`.

Try asking your agent to find a card that responds to pointer movement, preview installation in a Vite app and show a typed example with an accessible action.

## Tools

| Tool | Example arguments |
| --- | --- |
| rivet_search_components | `{"query":"card","limit":10,"offset":0}` |
| rivet_get_component | `{"name":"OrbitCard","platform":"next"}` |
| rivet_get_examples | `{"names":["Button","Slider"],"platform":"native"}` |
| rivet_install | `{"names":["TiltCard"],"platform":"vite","manager":"npm","apply":false}` |

Search returns groups and a nextOffset for paging. Omit query to browse all items. Filter with group, for example Scenes. Use next, vite or native as the platform. Examples are separate TSX modules. The agent can adapt them to the project using its editor. Import @thepscreator/rivet-ui/styles.css once for web. React Native uses @thepscreator/rivet-ui/native without CSS.

Clients with resource support can read `rivet://ui/catalog` or `rivet://ui/components/OrbitCard`. The `rivet_use_component` prompt takes name and platform.

## Enable direct installation

The default setup only previews package commands. For a trusted standalone npm app, replace the args array with the following, substituting your absolute project folder.

```json
["-y", "@thepscreator/rivet-ui-mcp@1.4.0", "--project", "/absolute/path/to/app"]
```

Restart the server. Preview the change with rivet_install first. After approval, call the same tool with `"apply":true`. This grants the client permission to install the pinned Rivet UI package in the configured project. Keep client confirmation enabled for writes. One dependency provides all components.

The installer runs npm with lifecycle scripts disabled. It can change package.json, package-lock.json and node_modules. It does not edit application source, accept paths from tool arguments or replace a different declared version. Review and test the changes. For workspaces, pnpm, Yarn and Bun, request a preview and run the returned command with the project's normal tooling.

### Discover the seven new collections

Search with the group filter Liquid Glass, Cinematic, AI Native, Physics, Organic, Typography or Spatial. For example, call `rivet_search_components` with `{"group":"AI Native","query":"context"}`, then call `rivet_get_component` with `{"name":"TokenGarden","platform":"native"}`. Drive the percentage from the host application's usage data. The example numbers are sample inputs.

### Search by task

Search for a job such as `cart subtotal` or `sampling temperature` with `rivet_search_components`. Each result has a task. Use `rivet_get_component` to get the minimal example, a ready-made recipeImport and editable stateful recipe for the requested platform. For multiple tasks use `rivet_get_examples` with `{"names":["CartButton","Checklist"],"platform":"native","mode":"recipe"}`. The default mode remains `example`. Use the individual modules as starting points. Replace local data and sample actions with the project's real services.

## Design intelligence

Rivet UI 1.0 adds ten read-only tools to the original four. A Rust kernel compiled to WebAssembly handles fit, motion allocation, pair scoring and review penalties. TypeScript matches brief terms, prepares context, assembles the layout and explains results. The local and hosted servers run the same rules without external model calls. The tools are stateless. Reuse the brief, platform, collection and reducedMotion flag with each call.

1. Call `rivet_design_direction` with `{"brief":"AI music production dashboard","platform":"native"}`. Compare three directions through `rivet_alternatives`. Choose one and call `rivet_design_tokens` to get colors, type, spacing and transitions.
2. Get ranked candidates from `rivet_recommend_components`. Pass existing controls as names. Use `rivet_compose_interface` to keep specified components, arrange controls and plan state changes. Call `rivet_get_component` for exact bindings, the design profile and task source.
3. Give `rivet_check_compatibility` and `rivet_motion_plan` an ordered elements array. Specify section and binding to distinguish repeated actions from independent controls. Use `rivet_get_sequence` with `{"sequence":"generation"}` for events, cancellation and retries. Connect observations to real application events.
4. Send the implemented component tree to `rivet_design_review` and `rivet_accessibility_review`. Each field is optional except name. A flat list can identify a parent by component name. For repeated containers, use distinct sections. Only supplied evidence is inspected.

```json
{
  "platform": "next",
  "collection": "Nocturne",
  "elements": [
    {"name":"DuskSwitch","section":"hero","binding":"theme","reducedFallback":true},
    {"name":"MeteorShower","section":"hero","autoPlay":true,"canPause":false},
    {"name":"Button","label":"Create","primary":true,"targetSize":44,"foreground":"#ffffff","background":"#181818","keyboard":true}
  ]
}
```

Reviews start each dimension at 100 and deduct 30 for critical findings, 14 for warnings and 5 for notes, with a floor of zero. Accessibility is null without evidence. These heuristic results cannot certify a UI or inspect screenshots. Check the rendered app, assistive technology and physical devices. A recommendation does not change a component's runtime motion.

Read `rivet://ui/design` for all collections, profiles, principles and sequences. The [interactive planner](https://rivetui.pratham.si/docs/ai-agents/#design-intelligence) runs locally in your browser.


## Export a working project

Use `rivet_export_project` on the hosted endpoint or with the 1.4.0 CLI.

```json
{"brief":"Cinematic AI video generation studio","platform":"next","collection":"Nocturne","reducedMotion":false}
```

Choose `next`, `vite` or `native`. Pass the same brief and collection as the planner. The result includes `components`, `entry`, a `files` map of relative paths to UTF-8 source, and `commands`. Save each file under a new directory or use `files[entry]` for the standalone screen. The tool never writes to disk or runs a command. Projects start from the initial sample state. Expo uses device motion preferences and shares cinema frames as PNGs.
