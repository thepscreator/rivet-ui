# Rivet UI

200 components for Next.js, Vite and React Native, with an [offline catalog](ui/catalog.json), [AI instructions](ui/llms.txt) and [usage guide](ui/README.md).

A dependency-free Rust component catalog, static HTML renderer, and build-time compiler for React. The web output uses standard DOM elements and native browser behavior. The separate React Native adapter uses the generated palette, size tokens and variant types.

## Design intelligence in 1.0

Try the [interactive planner](https://rivetui.pratham.si/docs/ai-agents/#design-intelligence) or explore [all 15 MCP tools](mcp/README.md). The Rust kernel in `src/design.rs` compiles to WebAssembly at build time. The planner and MCP server use that kernel with the same [200 profiles and ten collections](ui/design.json). Component imports do not load the planner. To build from source, install the target once with `rustup target add wasm32-unknown-unknown`. Run `npm run generate` at the root before building the MCP package.

## Connect an AI coding agent

Find [Rivet UI in the official MCP Registry](https://registry.modelcontextprotocol.io/?q=io.github.thepscreator%2Frivet-ui) by searching for `io.github.thepscreator/rivet-ui`. Clients can read the [latest registry metadata](https://registry.modelcontextprotocol.io/v0.1/servers/io.github.thepscreator%2Frivet-ui/versions/latest) and use the Streamable HTTP URL in `server.remotes`.

Connect to `https://thepscreator-rivet-ui.vercel.app/mcp` over Streamable HTTP. No local server or API key is needed. Hosted tools are read-only. Agents can run the suggested package command locally with permission.

In MCP 1.4.0, call `rivet_export_project` with a brief and a platform (`next`, `vite` or `native`) to get the runnable files behind the [live preview](https://rivetui.pratham.si/#live-preview). The response includes the TSX entry point, a file map and startup commands.

Use the [MCP setup guide](https://rivetui.pratham.si/docs/mcp-server/) or [server README](mcp/README.md). Launch the local stdio server with `npx -y @thepscreator/rivet-ui-mcp@1.4.0`. It searches all 200 components, returns platform-specific props and TSX, and previews installation. Direct npm installation requires a trusted project path at startup and an explicit apply request.

## Install from npm

```sh
npm install @thepscreator/rivet-ui
```

[Package on npm](https://www.npmjs.com/package/@thepscreator/rivet-ui) · [Integration guide](ui/README.md) · [Live examples](https://rivetui.pratham.si/components/)

## Download the 1.0.0 archive

```sh
curl -fLO https://thepscreator-rivet-ui.vercel.app/rivet-ui-1.0.0.tgz
npm install ./rivet-ui-1.0.0.tgz
```

Use the [web and native examples](https://rivetui.pratham.si/docs/installation/) or run `npx --no-install rivet-ui Rating native tsx` to print a complete example.

## Run the workspace

Use stable Rust with Cargo and Node 22.13+ or 24 with npm. Development was tested on macOS with Node 24.

```sh
npm ci
npm ci --prefix mcp --ignore-scripts
npm run dev
```

Open the Vite URL for the landing page or visit /components/ for the component explorer. Use Ctrl+K or Command+K to search. Run `npm run next` in a separate terminal for the Next.js form. Browse all 200 examples at /catalog in Next.js. Both project creation examples keep state only for the current page.

## Use in another app

```sh
rustup target add wasm32-unknown-unknown
npm run generate
npm pack ./ui
```

Install the resulting tarball in your app. See the [integration guide](ui/README.md) for all components, Next.js, Vite and React Native setup. For the hosted release, see [the installation guide](https://rivetui.pratham.si/docs/installation/). [App.tsx](native-demo/App.tsx) is a sample screen to use inside an existing React Native app.

## Agent lookup

Run these commands from the workspace after generation.

```sh
node ui/rivet.cjs list
node ui/rivet.cjs Rating vite
node ui/rivet.cjs PasswordInput native tsx
```

The packaged executable is named rivet-ui. The Vite explorer serves /catalog.json and /llms.txt, and includes a searchable sidebar and web/native sample switcher.

## Rust

Add the workspace root as a path dependency in your own Cargo.toml.

```toml
[dependencies]
rivet-ui = { path = "../UIlibrary" }
```

```rust
use rivet_ui::{BUTTON, Props, stylesheet};

fn main() {
    let css = stylesheet(); // Serve once as a static asset
    let html = BUTTON.render(Props {
        text: "Save changes",
        variant: "primary",
        ..Default::default()
    });
    println!("{html}");
    assert!(css.contains(".rv-button"));
}
```

The renderer escapes plain text, labels and option strings. Set checked for toggle inputs, label for a summary or accessible name, and value for a percentage or selected index. Static tabs link to #tab-0, #tab-1 and so on. Supply the destination IDs and dialog behavior in the host page. The Rust renderer does not hydrate React trees.

The Rust static renderer covers the original 14 elements. For these, edit src/lib.rs and src/main.rs for web and ui/native.tsx for mobile. Rust generates 78 additional controls from src/catalog.rs, src/components.tsx and src/advanced.tsx. The 22 illustrated controls use precomputed geometry in src/art.rs and platform renderers in ui/web-motion.tsx and ui/mobile-motion.tsx. Rust emits the state bindings and platform imports. Edit ui/web.tsx and ui/mobile.tsx for rendering primitives. The 86 illustrated instruments are defined in src/collection.tsv and compiled by src/collection.rs. Their drawing functions live in ui/illustrations.ts. Web styles live in src/styles.css, src/optics.css and src/prints.css.

Run `npm run generate` after edits. scripts/catalog.mjs checks both public entry points against the same names and emits typed example applications, JSON metadata and agent instructions. Use `npm run check:package` to test the CLI and consumer TSX snippets from a packed install.

## Verification

```sh
npx playwright install chromium
npm test
```

Alternatively set CHROMIUM_PATH to an installed Chromium executable. The suite runs Rust and native renderer tests, checks the npm archive, builds Vite and Next.js, checks size budgets, bundles the sample with Metro for iOS and Android, and runs Chromium against local production servers on ports 5188 and 3188. Metro tests verify JavaScript bundles only. Device layout and assistive technology require separate testing.

Run `npm run size` after generating to measure minified gzip sizes with React and React Native externalized. The stylesheet is shared across web components. No WebAssembly initialization or DOM parsing is required for React consumers.

## Public releases

The [production site](https://rivetui.pratham.si/) serves the versioned archive, /llms.txt, /catalog.json and one JSON file per component under /components/. Use lowercase component names, for example /components/rating.json.

The docs build renders the homepage, gallery, guides and every component as HTML. It writes [sitemap.xml](https://rivetui.pratham.si/sitemap.xml) from the same routes. Legacy hash links remain supported.

Run `npm run build` to create the production site and the versioned UI archive in docs/dist. Deploy only docs/dist to the `thepscreator-rivet-ui` project.

The [release workflow](.github/workflows/release.yml) tests pushes to main, pull requests, and version tags. UI publication runs only on a tag matching the package version. npm trusted publishing is configured for the GitHub repository `thepscreator/rivet-ui`, workflow `release.yml`, environment `npm`. No npm token is stored in GitHub.


### Local MCP package release

The UI package and the local MCP package have separate npm permissions. For the local MCP package, first verify the UI version is downloadable. From the repository root run `npm run generate`, then from mcp run `RIVET_INSTALL_TEST=1 npm test` and `npm pack`. Check the archive version and contents before publishing that archive with npm and completing the browser approval. Verify a clean install from npm before announcing the version. The [registry workflow](.github/workflows/publish-mcp.yml) updates the hosted listing separately.

### Hosted MCP deployment

Run `npm run build:docs` with the workspace and mcp dependencies installed. The build stages the website and a self-contained Vercel Function in docs/dist. Run `node --test mcp/http.test.mjs` to check the bundle. Preserve historical archives before deploying. Deploy docs/dist with the existing Vercel project. Run `RIVET_LIVE=1 node --test mcp/http.test.mjs` to verify the public endpoint against this checkout.

## Task recipes

Every component includes a runnable use case in 1.0.0. Explore [the cart subtotal](https://rivetui.pratham.si/components/cartbutton/) or [sampling temperature](https://rivetui.pratham.si/components/temperatureflame/). Open the task under the preview to try it and copy the code. Import `CartButtonTask` from `@thepscreator/rivet-ui/recipes` or `@thepscreator/rivet-ui/native/recipes`. MCP 1.4.0 supports searching by task and retrieving source with `mode: "recipe"`. Run `npm run generate` before working on the example apps.
