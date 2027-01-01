import "./print-studio.css";
import { ThemeSwitch } from "./theme-switch";
import { Landing } from "./landing";
import React, { useState, useEffect, useRef } from "react";
import { pages, link } from "./routes";
import {
  Search,
  Moon,
  Sun,
  ChevronRight,
  ChevronLeft,
  Menu,
  X,
  BookOpen,
  Download,
  Palette,
  PanelTopOpen,
  CircleAlert,
  CircleUserRound,
  Tag,
  MousePointerClick,
  PanelsTopLeft,
  SquareCheckBig,
  AppWindow,
  TextCursorInput,
  ChartNoAxesColumn,
  ChevronsUpDown,
  SlidersHorizontal,
  ToggleLeft,
  PanelTop,
  Copy,
  Check,
  RotateCcw,
  Eye,
  CodeXml,
  Plus,
  ChevronDown,
  Smartphone,
  ArrowUpRight,
} from "lucide-react";
import {
  Button,
  Accordion,
  Alert,
  Avatar,
  Badge,
  Card,
  Checkbox,
  Dialog,
  Input,
  Progress,
  Select,
  Slider,
  Switch,
  Tabs,
  type ButtonProps,
  type Size,
} from "@thepscreator/rivet-ui";
import "@fontsource-variable/inter";
import "@thepscreator/rivet-ui/styles.css";
import "./style.css";
import { Gallery, AgentTools, Prompt } from "./gallery";

import {
  Bot,
  Terminal,
  Sparkles,
  LayoutGrid,
  Compass,
  ChartColumn,
  FormInput,
  Info,
} from "lucide-react";
import registry from "./generated/catalog.json";
import { examples } from "./examples";
import { QuickConnect } from "./quick-connect";
import { projectConfigs } from "./project-install";
const groups: Record<string, typeof Bot> = {
  Optics: Sparkles,
  "Liquid Glass": PanelsTopLeft,
  "Cinematic": Eye,
  "AI Native": Bot,
  "Physics": SlidersHorizontal,
  "Organic": Sparkles,
  "Typography": TextCursorInput,
  "Spatial": LayoutGrid,

  Scenes: Sparkles,
  Icons: Tag,
  Kinetic: Sparkles,
  Motion: Sparkles,
  Forms: FormInput,
  Navigation: Compass,
  Feedback: Info,
  Layout: LayoutGrid,
  Data: ChartColumn,
};
const byName = new Map(registry.components.map((c) => [c.name, c]));
const guides = {
  "AI Agents": Bot,
  "MCP Server": Terminal,
  Introduction: BookOpen,
  Installation: Download,
  Theming: Palette,
  "React Native": Smartphone,
};
const catalog = {
  Accordion: [PanelTopOpen, "Show or hide content in a collapsible section."],
  Alert: [CircleAlert, "Draw attention to a message or a change in status."],
  Avatar: [
    CircleUserRound,
    "Represent a person with initials or a profile image.",
  ],
  Badge: [Tag, "Highlight a status or category with a compact label."],
  Button: [
    MousePointerClick,
    "Trigger an action or event with a single click or tap.",
  ],
  Card: [
    PanelsTopLeft,
    "Group related content and actions in a bordered surface.",
  ],
  Checkbox: [SquareCheckBig, "Select one or more options from a list."],
  Dialog: [AppWindow, "Open a focused task above the current page."],
  Input: [TextCursorInput, "Collect a single line of text from the user."],
  Progress: [ChartNoAxesColumn, "Show how much of a task is complete."],
  Select: [ChevronsUpDown, "Choose a single option from a dropdown list."],
  Slider: [SlidersHorizontal, "Adjust a numeric value within a range."],
  Switch: [ToggleLeft, "Turn a setting on or off immediately."],
  Tabs: [PanelTop, "Switch between related views with a group of buttons."],
} as const;
type Name = keyof typeof catalog;
const title = (s: string) => s[0].toUpperCase() + s.slice(1);
function Copier({ text }: { text: string }) {
  const [done, set] = useState(false);
  return (
    <button
      className="icon"
      aria-label={done ? "Copied" : "Copy code"}
      title={done ? "Copied" : "Copy code"}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          set(true);
          setTimeout(() => set(false), 1500);
        } catch {
          window.prompt("Copy code", text);
        }
      }}
    >
      {done ? <Check /> : <Copy />}
    </button>
  );
}
function Snippet({ text }: { text: string }) {
  const tokens = text.split(
    /("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|\b(?:const|let|import|export|from|return|function|default|true|false)\b|\b[A-Z]\w*\b|\b\d+\b)/g,
  );
  return (
    <pre>
      {tokens.map((part, i) =>
        i % 2 ? (
          <span
            key={i}
            className={
              /^["']/.test(part)
                ? "literal"
                : /^[A-Z]/.test(part)
                  ? "symbol"
                  : "keyword"
            }
          >
            {part}
          </span>
        ) : (
          part
        ),
      )}
    </pre>
  );
}
function Block({ text }: { text: string }) {
  return (
    <div className="block">
      <Copier text={text} />
      <Snippet text={text} />
    </div>
  );
}
const Lab=React.lazy(()=>import("./design-lab"));
const DesignProfile=React.lazy(()=>import("./design-lab").then(m=>({default:m.Profile})));
function DesignGuide(){
 const [show,set]=useState(false);
 return <>
 <h2 id="design-intelligence">Design intelligence</h2>
 <p>Start with a product brief. Choose a collection, then carry the same brief, density, platform and motion preferences through planning and review. Rivet uses local Rust rules compiled to WebAssembly. It sends no prompts to an external model.</p>
 <details className="d-guide" onToggle={e=>set(e.currentTarget.open)}><summary>Try the design planner</summary>
 {show&&<React.Suspense fallback={<p>Loading planner…</p>}><Lab/></React.Suspense>}</details>
 <p>Explore Obsidian, Aether, Atelier, Kinetic, Monolith, Bloom, Signal, Nocturne, Paper and Prism. Each of the 200 controls has a fit score in every collection. <a href="/design.json">Download all design profiles</a>.</p>
 <p>Motion runs from still (0) through feedback, functional, expressive and cinematic to immersive (5). Give each section one focal point. Repeated controls stay at level 2 or below. Reduced motion sets durations to zero. Apply the returned guidance in your app and test it on the target device.</p>
 <p>Reviews use the properties you supply. Scores are heuristics. They cannot verify screenshots, runtime focus or compliance. Include labels, colors, control sizes, motion and section names for useful findings.</p>
 </>;
}
function MCPGuide() {
  const [client, select] = useState("Codex");
  const [direct, allow] = useState(false);
  const [local, setLocal] = useState(false);
  const url = registry.homepage + "/mcp";
  const args = [
    "-y",
    "@thepscreator/rivet-ui-mcp@1.4.0",
    ...(direct ? ["--project", "/absolute/path/to/app"] : []),
  ];
  const command = "npx " + args.join(" ");
  const config = !local
    ? client === "Codex"
      ? projectConfigs.Codex
      : client === "Claude Code"
        ? projectConfigs["Claude Code"]
        : JSON.stringify(
            client === "VS Code"
              ? { servers: { "rivet-ui": { type: "http", url } } }
              : { mcpServers: { "rivet-ui": { url } } },
            null,
            2,
          )
    : client === "Codex"
      ? "codex mcp add rivet-ui -- " + command
      : client === "Claude Code"
        ? "claude mcp add --transport stdio rivet-ui -- " + command
        : JSON.stringify(
            client === "VS Code"
              ? {
                  servers: {
                    "rivet-ui": { type: "stdio", command: "npx", args },
                  },
                }
              : { mcpServers: { "rivet-ui": { command: "npx", args } } },
            null,
            2,
          );
  return (
    <>
      <p>
        Connect your coding agent to all {registry.components.length} Rivet
        components, prop types and runnable examples for Next.js, Vite and React
        Native.
      </p>
      <div className="usage" aria-label="Connection type">
        <button aria-pressed={!local} onClick={() => setLocal(false)}>
          Hosted URL
        </button>
        <button aria-pressed={local} onClick={() => setLocal(true)}>
          Local server
        </button>
      </div>
      {local ? (
        <>
          <p>
            Use Node.js 22.13 or newer with npm. The first launch downloads the
            server. Lookups then work offline over standard input and output.
          </p>
          <div className="resources">
            <a href="https://www.npmjs.com/package/@thepscreator/rivet-ui-mcp">
              npm · v1.4.0 <ArrowUpRight />
            </a>
            <a href="https://github.com/thepscreator/rivet-ui/tree/main/mcp">
              Source <ArrowUpRight />
            </a>
          </div>
        </>
      ) : (
        <>
          <QuickConnect onEditor={select} />
          <p>
            In clients that search the{" "}
            <a href="https://registry.modelcontextprotocol.io/?q=io.github.thepscreator%2Frivet-ui">
              official MCP Registry <ArrowUpRight />
            </a>, find <code>io.github.thepscreator/rivet-ui</code> and select Rivet UI.
            If your client asks for a URL, use the endpoint below.
          </p>
          <p>
            Choose <strong>Streamable HTTP</strong> in your MCP client and paste
            this URL. No local server, Node.js installation or API key is
            required.
          </p>
          <div className="endpoint">
            <Block text={url} />
          </div>
          <div className="resources">
            <a href="https://registry.modelcontextprotocol.io/v0.1/servers/io.github.thepscreator%2Frivet-ui/versions/latest">
              Registry metadata (JSON) <ArrowUpRight />
            </a>
          </div>
          <p>
            The public server is read-only. It returns installation commands for
            your agent to run in your project with permission. Send component
            names and search terms only. Keep private code and credentials out
            of requests.
          </p>
        </>
      )}
      <h2>{local ? "Connect a client" : "Manual configuration"}</h2>
      <div className="usage" aria-label="MCP client">
        {["Codex", "Claude Code", "Cursor", "VS Code", "JSON"].map((name) => (
          <button
            key={name}
            aria-pressed={client === name}
            onClick={() => select(name)}
          >
            {name}
          </button>
        ))}
      </div>
      {local && (
        <>
          {" "}
          <label className="inline">
            <Switch
              checked={direct}
              onChange={(e) => allow(e.target.checked)}
            />
            Enable npm installation in one project
          </label>
          {direct ? (
            <p>
              Replace <code>/absolute/path/to/app</code> with a trusted
              standalone npm app folder containing package.json. Quote paths
              with spaces in a terminal. Keep client confirmation enabled.
              Applying a change can update package.json, the lockfile and
              node_modules.
            </p>
          ) : (
            <p>
              Read-only mode lets agents preview commands without modifying a
              project.
            </p>
          )}
        </>
      )}
      <div className="client-config">
        <Block text={config} />
      </div>
      <p>
        {!local && client === "Codex" ? (
          <>Add this entry to <code>.codex/config.toml</code> under the project root. Reopen the trusted project in Codex.</>
        ) : !local && client === "Claude Code" ? (
          <>Merge this entry into <code>.mcp.json</code> at the project root. Reopen Claude Code and approve Rivet UI if prompted.</>
        ) : client === "VS Code" ? (
          <>
            Merge this entry into <code>.vscode/mcp.json</code> and start the
            server.{" "}
            <a href="https://code.visualstudio.com/docs/agents/reference/mcp-configuration">
              VS Code reference
            </a>
          </>
        ) : client === "Cursor" ? (
          <>Merge this entry into <code>.cursor/mcp.json</code> in your project, then enable Rivet UI in Cursor.</>
        ) : client === "JSON" ? (
          "Merge this entry into your client’s mcpServers configuration and restart the client."
        ) : (
          <>
            Run this command in your terminal and reconnect the client.{" "}
            {client === "Claude Code" && (
              <a href="https://code.claude.com/docs/en/mcp">
                Claude Code reference
              </a>
            )}
          </>
        )}
      </p>
      {local && (
        <details className="mcp-source">
          <summary>Run from source without the npm release</summary>
          <p>
            If the package is unavailable or you want to inspect the server,
            build it from the repository. Use a fresh folder.
          </p>
          <Block
            text={
              "git clone https://github.com/thepscreator/rivet-ui.git\ncd rivet-ui/mcp\nnpm ci --ignore-scripts\nnpm run build\nnode dist/server.js --version"
            }
          />
          <p>
            Set the client command to <code>node</code> and its only argument to
            the absolute path of the built server. For example, use this
            configuration with a client that accepts mcpServers.
          </p>
          <Block
            text={JSON.stringify(
              {
                mcpServers: {
                  "rivet-ui": {
                    command: "node",
                    args: ["/absolute/path/to/rivet-ui/mcp/dist/server.js"],
                  },
                },
              },
              null,
              2,
            )}
          />
        </details>
      )}
      <h2>Try it with your agent</h2>
      <Block text="Use Rivet MCP to find a card that tilts on hover. Preview installation for Vite, then show me its props and TSX. Ask before installing." />
      <DesignGuide/>
      <h2>Tools</h2>
      <div className="mcp-tools">
        {[
          [
            "rivet_design_direction","Set a visual direction and read the composition principles.",{brief:"Cinematic AI video studio"}
          ],
          ["rivet_recommend_components","Rank components for a task and explain each choice.",{brief:"AI music production dashboard",platform:"native",limit:5}],
          ["rivet_compose_interface","Group related controls and plan bindings, states and responsive layout.",{brief:"Image generation studio",collection:"Prism",platform:"next"}],
          ["rivet_export_project","Export a runnable project through hosted MCP or the 1.4.0 CLI. Write the returned files to a new folder and run the supplied commands. Use next, vite or native.",{brief:"Cinematic AI video generation studio",platform:"next"}],
          ["rivet_motion_plan","Budget each section in priority order.",{collection:"Nocturne",names:["DuskSwitch","MeteorShower","Button"],reducedMotion:false}],
          ["rivet_get_sequence","Choose generation, checkout, search, upload, delete, theme, conversation, dashboard, onboarding or publishing. Steps follow actual events.",{sequence:"generation",platform:"vite"}],
          ["rivet_check_compatibility","Check for competing focal points and repeated actions.",{elements:[{name:"Aperture",section:"hero"},{name:"DuskSwitch",section:"hero"}]}],
          ["rivet_design_review","Submit an ordered tree with optional parent and section names. Check emphasis, simulated completion and repeated layouts.",{elements:[{name:"Card"},{name:"FeatureCard",parent:"Card"},{name:"AgentBloom",simulatedProgress:true}]}],
          ["rivet_accessibility_review","Check supplied labels, contrast, focus indicators, target sizes and motion fallbacks.",{platform:"next",elements:[{name:"Button",label:"Save",foreground:"#cccccc",background:"#ffffff",targetSize:30,keyboard:true}]}],
          ["rivet_design_tokens","Generate colors, typography, spacing, easing and CSS variables or native style values.",{collection:"Paper",platform:"native"}],
          ["rivet_alternatives","Compare three other directions for the same task.",{brief:"Art portfolio",collection:"Atelier"}],
          [
            "rivet_search_components",
            "Search by name, category or description. Follow nextOffset until it is omitted.",
            { query: "card", limit: 10 },
          ],
          [
            "rivet_get_component",
            "Read props, setup guidance, a minimal example and a stateful recipe. Search by task, such as cart subtotal.",
            { name: "TiltCard", platform: "next" },
          ],
          [
            "rivet_get_examples",
            "Get up to 20 examples. Set mode to recipe for stateful tasks with their own imports.",
            { names: ["Button", "Slider"], platform: "native" },
          ],
          [
            "rivet_install",
            "Preview an install command. All components ship in one dependency.",
            {
              platform: "vite",
              names: ["TiltCard"],
              manager: "npm",
              apply: false,
            },
          ],
        ].map(([name, description, input]) => (
          <section key={String(name)}>
            <code>{String(name)}</code>
            <p>{String(description)}</p>
            <Block text={JSON.stringify(input, null, 2)} />
          </section>
        ))}
      </div>
      <p>
        Use <code>next</code>, <code>vite</code> or <code>native</code> for the
        platform. In local mode only, an authorized agent can pass{" "}
        <code>apply: true</code> with direct installation enabled. npm installs
        Rivet UI {registry.version} with lifecycle scripts disabled. For
        workspaces, pnpm, Yarn or Bun, use the preview command with the
        project’s tooling. The agent edits application code separately.
      </p>
      <h2>Resources and prompts</h2>
      <p>
        Read <code>rivet://ui/design</code>, <code>rivet://ui/catalog</code> or a single record such as{" "}
        <code>rivet://ui/components/Button</code>. The{" "}
        <code>rivet_use_component</code> prompt takes a name and platform.
      </p>
      {local && (
        <>
          <p>
            To check the executable, run the version command below. Without a
            flag, the server waits for an MCP client.
          </p>
          <Block text="npx -y @thepscreator/rivet-ui-mcp@1.4.0 --version" />
        </>
      )}
    </>
  );
}

function Guide({ page }: { page: string }) {
  return (
    <section className="guide">
      <h1>{page}</h1>
      {page === "MCP Server" ? (
        <MCPGuide />
      ) : page === "AI Agents" ? (
        <>
          <p>
            <a href="/docs/mcp-server/">Connect the Rivet MCP server</a> to search
            components, preview an install and get platform-specific examples.
            You can also <a href="/docs/installation/">install Rivet UI</a> manually.
            Give your coding assistant the component catalog to choose the right
            imports, props and examples for your project.
          </p>
          <QuickConnect />
          <DesignGuide/>
          <div className="resources">
            <a href="/catalog.json" download>
              Download catalog.json <Download />
            </a>
            <a href="/llms.txt">
              Read llms.txt <ArrowUpRight />
            </a>
          </div>
          <div className="agent-tools">
            <Prompt />
          </div>
          <h2>Agent instructions</h2>
          <Block
            text={
              "Use @thepscreator/rivet-ui. Read node_modules/@thepscreator/rivet-ui/llms.txt and catalog.json.\nChoose the target platform and inspect the component props and example.\nUse the installed types to check inherited props. Run the project tests."
            }
          />
          <h2>Offline lookup</h2>
          <Block
            text={
              "npx --no-install rivet-ui list Motion\nnpx --no-install rivet-ui Button next\nnpx --no-install rivet-ui Rating native tsx"
            }
          />
          <h2>Look up a component</h2>
          <Block
            text={`const catalog = require("@thepscreator/rivet-ui/catalog.json");
const item = catalog.components.find(c => c.name === "Rating");
console.log(item.task, item.native.recipe);`}
          />
        </>
      ) : page === "Introduction" ? (
        <>
          <p>
            Rivet UI provides {registry.components.length} components for
            Next.js, Vite and React Native. The Rust crate also renders 14 of
            these as static HTML.
          </p>
          <a href="/docs/installation/">
            Install Rivet UI <ArrowUpRight />
          </a>
          <p>
            <a href="https://github.com/thepscreator/rivet-ui">
              View the source on GitHub <ArrowUpRight />
            </a>
          </p>
          <h2>Motion</h2>
          <p>
            Try the <a href="/components/orbitcard/">orbital scene</a>, move a finger or
            pointer across the <a href="/components/spotlightcard/">spotlight</a>, or
            activate the <a href="/components/sendbutton/">paper plane</a>. The effects
            respect reduced motion settings.
          </p>
          <h2>Rust</h2>
          <p>
            Add the root crate as a path dependency and include ui/styles.css on
            your page.
          </p>
          <Block
            text={
              'use rivet_ui::{BUTTON, Props};\n\nlet html = BUTTON.render(Props {\n    text: "Save",\n    ..Default::default()\n});'
            }
          />
        </>
      ) : page === "Installation" ? (
        <>
          <p>Install Rivet UI in your React or React Native project.</p>
          <Block text={`npm install ${registry.package}`} />
          <p>
            <a href={`https://www.npmjs.com/package/${registry.package}`}>
              View on npm <ArrowUpRight />
            </a>
          </p>
          <p>
            <a href={`/rivet-ui-${registry.version}.tgz`} download>
              Download the release archive
            </a>{" "}
            or use these commands in your project directory.
          </p>
          <Block
            text={`curl -fLO ${registry.homepage}/rivet-ui-${registry.version}.tgz\nnpm install ./rivet-ui-${registry.version}.tgz`}
          />
          <h2>Next.js and Vite</h2>
          <p>
            Import the stylesheet once in app/layout.tsx or src/main.tsx. In
            Next.js, use a client component for event handlers.
          </p>
          <Block text={'import "@thepscreator/rivet-ui/styles.css";'} />
          <Block
            text={
              'import { Button } from "@thepscreator/rivet-ui";\n\nexport default function Example() {\n  return <Button>Save changes</Button>;\n}'
            }
          />
        </>
      ) : page === "Theming" ? (
        <>
          <p>
            Override CSS custom properties globally or on a container to
            customize all nested components.
          </p>
          <Block
            text={
              ".my-theme {\n  --rv-accent: #5140bc;\n  --rv-radius: 16px;\n  --rv-text: #232039;\n  --rv-surface: #fff;\n  --rv-soft: #eeebff;\n  --rv-line: #d8d5ed;\n  --rv-track: #aaa6be;\n}"
            }
          />
          <div
            className="example"
            style={
              {
                "--rv-accent": "#5140bc",
                "--rv-radius": "16px",
              } as React.CSSProperties
            }
          >
            <Button>Example</Button>
            <Switch aria-label="Theme example" defaultChecked />
          </div>
        </>
      ) : (
        <>
          <p>
            Follow the <a href="/docs/installation/">installation steps</a> to install
            the archive in your React Native project. Skip the CSS import. All
            {registry.components.length} components are available from the
            native entry. See the React Native usage tab on each component page.
          </p>
          <Block
            text={
              'import { Button, Card, Input, Switch } from "@thepscreator/rivet-ui/native";\nimport { useState } from "react";\n\nexport default function Profile() {\n  const [active, setActive] = useState(false);\n  return (\n    <Card>\n      <Input placeholder="Name" />\n      <Switch value={active} onValueChange={setActive} />\n      <Button onPress={() => setActive(true)}>Enable</Button>\n    </Card>\n  );\n}'
            }
          />
        </>
      )}
    </section>
  );
}
const variants = [
  "primary",
  "secondary",
  "outline",
  "ghost",
  "danger",
] as const;
const tones = ["neutral", "success", "warning", "danger"] as const;
const sizes = ["small", "medium", "large"] as const;
function Dropdown({
  label,
  value,
  values,
  set,
}: {
  label: string;
  value: string;
  values: readonly string[];
  set: (s: any) => void;
}) {
  return (
    <label className="drop">
      {label}
      <span>
        <select value={value} onChange={(e) => set(e.target.value)}>
          {values.map((v) => (
            <option value={v} key={v}>
              {title(v)}
            </option>
          ))}
        </select>
        <ChevronDown />
      </span>
    </label>
  );
}
function Example({ name }: { name: Name }) {
  const [variant, V] = useState<NonNullable<ButtonProps["variant"]>>("primary");
  const [tone, T] = useState<(typeof tones)[number]>("neutral");
  const [size, S] = useState<Size>("medium");
  const [disabled, D] = useState(false),
    [loading, L] = useState(false),
    [checked, C] = useState(true);
  const [value, N] = useState(65),
    [tab, A] = useState(0),
    [code, K] = useState(false),
    [count, P] = useState(0),
    [reset, R] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const items = ["Overview", "Activity", "Settings"];
  const action = () => P((c) => c + 1);
  const flags = (disabled ? " disabled" : "") + (loading ? " loading" : "");
  const sz = ' size="' + size + '"';
  const props = { size, disabled };
  let demo: React.ReactNode,
    snippet = "",
    extra = "",
    imports: string = name;
  switch (name) {
    case "Button":
      demo = (
        <Button {...props} variant={variant} loading={loading} onClick={action}>
          {!loading && <Plus size={18} />}Create project
        </Button>
      );
      snippet =
        '<Button variant="' +
        variant +
        '"' +
        sz +
        flags +
        ">\n  " +
        (loading ? "" : '<span aria-hidden="true">＋</span> ') +
        "Create project\n</Button>";
      break;
    case "Badge":
      demo = <Badge variant={tone}>In review</Badge>;
      snippet = '<Badge variant="' + tone + '">In review</Badge>';
      break;
    case "Alert":
      demo = <Alert variant={tone}>Your changes have been saved.</Alert>;
      snippet =
        '<Alert variant="' + tone + '">Your changes have been saved.</Alert>';
      break;
    case "Avatar":
      demo = <Avatar size={size}>JD</Avatar>;
      snippet = "<Avatar" + sz + ">JD</Avatar>";
      break;
    case "Card":
      demo = (
        <Card>
          <strong>Team workspace</strong>
          <p>Manage projects and files.</p>
        </Card>
      );
      snippet =
        "<Card>\n  <strong>Team workspace</strong>\n  <p>Manage projects and files.</p>\n</Card>";
      break;
    case "Accordion":
      demo = (
        <Accordion summary="Does Rivet support Vite?">
          Yes. Use the React package and import its CSS.
        </Accordion>
      );
      snippet =
        '<Accordion summary="Does Rivet support Vite?">\n  Yes. Use the React package and import its CSS.\n</Accordion>';
      break;
    case "Dialog":
      demo = (
        <>
          <Button onClick={() => dialog.current?.showModal()}>
            Open dialog
          </Button>
          <Dialog ref={dialog} aria-label="Project details">
            <h2>Project details</h2>
            <p>These settings apply to your workspace.</p>
            <Button onClick={() => dialog.current?.close()}>Close</Button>
          </Dialog>
        </>
      );
      imports = "Button, Dialog";
      extra = 'import { useRef } from "react";\n';
      snippet =
        '<>\n  <Button onClick={() => ref.current?.showModal()}>Open dialog</Button>\n  <Dialog ref={ref} aria-label="Project details">\n    <h2>Project details</h2>\n    <p>These settings apply to your workspace.</p>\n    <Button onClick={() => ref.current?.close()}>Close</Button>\n  </Dialog>\n</>';
      break;
    case "Checkbox":
    case "Switch": {
      const Control = name === "Switch" ? Switch : Checkbox;
      demo = (
        <label className="inline">
          <Control
            disabled={disabled}
            checked={checked}
            onChange={(e) => C(e.target.checked)}
          />
          Notifications
        </label>
      );
      snippet =
        "<label><" +
        name +
        flags +
        (checked ? " defaultChecked" : "") +
        " /> Notifications</label>";
      break;
    }
    case "Input":
      demo = (
        <Input
          {...props}
          placeholder="Project name"
          aria-label="Project name"
        />
      );
      snippet =
        "<Input" +
        sz +
        flags +
        ' placeholder="Project name" aria-label="Project name" />';
      break;
    case "Progress":
      demo = <Progress value={value} aria-label="Completion" />;
      snippet = "<Progress value={" + value + '} aria-label="Completion" />';
      break;
    case "Slider":
      demo = (
        <Slider
          value={value}
          aria-label="Volume"
          disabled={disabled}
          onChange={(e) => N(+e.target.value)}
        />
      );
      snippet =
        "<Slider defaultValue={" +
        value +
        '} aria-label="Volume"' +
        flags +
        " />";
      break;
    case "Select":
      demo = (
        <Select {...props} aria-label="Role">
          <option>Editor</option>
          <option>Viewer</option>
        </Select>
      );
      snippet =
        "<Select" +
        sz +
        flags +
        ' aria-label="Role">\n  <option>Editor</option>\n  <option>Viewer</option>\n</Select>';
      break;
    case "Tabs":
      demo = (
        <Tabs aria-label="Sections" items={items} value={tab} onChange={A} />
      );
      extra = 'import { useState } from "react";\n';
      snippet =
        '<Tabs aria-label="Sections" items={["Overview", "Activity", "Settings"]}\n  value={tab} onChange={setTab} />';
      break;
  }
  const setup =
    name === "Dialog"
      ? "  const ref = useRef<HTMLDialogElement>(null);\n"
      : name === "Tabs"
        ? "  const [tab, setTab] = useState(" + tab + ");\n"
        : "";
  const source =
    '"use client";\n\n' +
    extra +
    "import { " +
    imports +
    ' } from "@thepscreator/rivet-ui";\n\nexport default function Example() {\n' +
    setup +
    "  return (\n    " +
    snippet.replaceAll("\n", "\n    ") +
    "\n  );\n}";
  function toggle(label: string, on: boolean, set: (v: boolean) => void) {
    return (
      <label className="inline">
        <Switch checked={on} onChange={(e) => set(e.target.checked)} />
        {label}
      </label>
    );
  }
  return (
    <>
      <h1>{name}</h1>
      <p className="lead">{catalog[name][1]}</p>
      <div className="play">
        <div className="toolbar">
          {["Preview", "Code"].map((label, i) => (
            <button
              key={label}
              aria-pressed={code === !!i}
              onClick={() => K(!!i)}
            >
              {i ? <CodeXml /> : <Eye />}
              {label}
            </button>
          ))}
          <div className="tools">
            <button
              className="icon"
              aria-label="Reset preview"
              title="Reset preview"
              onClick={() => {
                V("primary");
                T("neutral");
                S("medium");
                D(false);
                L(false);
                C(true);
                N(65);
                A(0);
                P(0);
                R(reset + 1);
                K(false);
              }}
            >
              <RotateCcw />
            </button>
            <i />
            <Copier text={source} />
          </div>
        </div>
        {code ? (
          <Snippet text={source} />
        ) : (
          <div className="stage" key={reset}>
            {demo}
            {count > 0 && (
              <small role="status">
                Clicked {count} {count === 1 ? "time" : "times"}
              </small>
            )}
          </div>
        )}
        {!["Card", "Dialog", "Accordion"].includes(name) && (
          <div className="controls">
            {name === "Button" && (
              <Dropdown
                label="Variant"
                value={variant}
                values={variants}
                set={V}
              />
            )}
            {["Badge", "Alert"].includes(name) && (
              <Dropdown label="Variant" value={tone} values={tones} set={T} />
            )}
            {["Button", "Avatar", "Input", "Select"].includes(name) && (
              <Dropdown label="Size" value={size} values={sizes} set={S} />
            )}
            {[
              "Button",
              "Checkbox",
              "Input",
              "Switch",
              "Select",
              "Slider",
            ].includes(name) && toggle("Disabled", disabled, D)}
            {name === "Button" && toggle("Loading", loading, L)}
            {["Checkbox", "Switch"].includes(name) &&
              toggle("Checked", checked, C)}
            {["Progress", "Slider"].includes(name) && (
              <label className="inline">
                Value{" "}
                <Slider value={value} onChange={(e) => N(+e.target.value)} />{" "}
                {value}
              </label>
            )}
            {name === "Tabs" && <>Selected view · {items[tab]}</>}
          </div>
        )}
      </div>
      {name === "Button" && (
        <>
          <h2>Variants</h2>
          <div className="example">
            {variants.map((v) => (
              <Button
                variant={v}
                key={v}
                onClick={() => {
                  V(v);
                  K(false);
                }}
              >
                {title(v)}
              </Button>
            ))}
          </div>
          <h2>Sizes</h2>
          <div className="example">
            {sizes.map((s) => (
              <Button
                size={s}
                key={s}
                onClick={() => {
                  S(s);
                  K(false);
                }}
              >
                {title(s)}
              </Button>
            ))}
          </div>
        </>
      )}
      <Usage name={name} source={source} />
    </>
  );
}

const Task = React.lazy(()=>import("./task"));
function Usage({ name, source }: { name: string; source?: string }) {
  const [native, set] = useState(false);
  const entry = byName.get(name)!;
  const [showTask,openTask]=useState(false);
  const [profile,openProfile]=useState(false);
  const platform = native ? entry.native : entry.web;
  const props = Object.entries(platform.props) as [
    string,
    { type: string; required: boolean },
  ][];
  return (
    <>
      <details className="task" onToggle={e=>openTask(e.currentTarget.open)}>
        <summary>{entry.task}</summary>
        {showTask && <React.Suspense fallback={<p>Loading example…</p>}>
          <Task name={name as keyof typeof examples} block={text=><Block text={text}/>}/>
        </React.Suspense>}
      </details>
      <details className="d-profile-link" onToggle={e=>openProfile(e.currentTarget.open)}>
        <summary>Design guidance for {name}</summary>
        {profile&&<React.Suspense fallback={<p>Loading guidance…</p>}><DesignProfile name={name}/></React.Suspense>}
      </details>
      <h2>Usage</h2>
      <p className="usage-intro">
        Import <code>{name}</code> from <code>{platform.import}</code>.
        {native ? " Use the native entry without a stylesheet." : <> For Next.js or Vite, <a href="/docs/installation/">load the shared stylesheet</a> once in your app.</>}
      </p>
      <div className="usage">
        <button aria-pressed={!native} onClick={() => set(false)}>
          Next.js & Vite
        </button>
        <button aria-pressed={native} onClick={() => set(true)}>
          React Native
        </button>
      </div>
      <Block text={!native && source ? source : platform.example} />
      <AgentTools item={entry} native={native} source={source} />
      {props.length > 0 && (
        <>
          <h2>Props</h2>
          <div className="props">
            {props.map(([key, v]) => (
              <div key={key}>
                <strong>
                  {key}
                  {v.required ? "" : "?"}
                </strong>
                <code>{v.type}</code>
              </div>
            ))}
          </div>
        </>
      )}
    </>
  );
}
const PrintStudio = React.lazy(() => import("./print-studio").then(m=>({default:m.PrintStudio})));
const studioControls = ["HorizonDial","PrismSwitch","AgentBloom","InkSwitch","PrismMixer","DownloadButton"];
function Extra({ name, dark, theme }: { name: keyof typeof examples; dark:boolean; theme:(v:boolean)=>void }) {
  const [code, set] = useState(false),
    [tick, reset] = useState(0);
  const entry = byName.get(name)!;
  const [notice, notify] = useState("");
  const Demo = examples[name];
  const [studio, openStudio] = useState(false);
  const sampleProp = entry.web.example.match(/ (value|completed)=\{(\d+)\}/);
  const [sample, setSample] = useState<number>();
  const snippet = sampleProp && sample !== undefined
    ? entry.web.example.replace(sampleProp[0], " " + sampleProp[1] + "={" + sample + "}")
    : entry.web.example;
  return (
    <>
      <h1>{name}</h1>
      <p className="lead">{entry.description}</p>
      <div className="play">
        <div className="toolbar">
          <button aria-pressed={!code} onClick={() => set(false)}>
            <Eye />
            Preview
          </button>
          <button aria-pressed={code} onClick={() => set(true)}>
            <CodeXml />
            Code
          </button>
          <div className="tools">
            <button
              className="icon"
              aria-label="Reset preview"
              title="Replay preview"
              onClick={() => {
                reset(tick + 1);
                setSample(undefined);
                set(false);
                notify("");
              }}
            >
              <RotateCcw />
            </button>
            <i />
            <Copier text={snippet} />
          </div>
        </div>
        {code ? (
          <Snippet text={snippet} />
        ) : (
          <div key={tick} className="stage">
            {name === "DuskSwitch" ? (
              <ThemeSwitch dark={dark} theme={theme} />
            ) : <Demo sample={sample}
              onAction={(v) =>
                notify(
                  typeof v === "number"
                    ? "Selected option " + (v + 1)
                    : v + " selected",
                )
              }
            />}
            {sampleProp && <label style={{display:"flex",alignItems:"center",gap:12,fontSize:13,marginTop:16}}>
              {sampleProp[1] === "completed" ? "Completed steps" : "Sample value"}
              <input type="range" min={0} max={sampleProp[1] === "completed"?3:100} value={sample ?? Number(sampleProp[2])} onChange={e=>setSample(e.target.valueAsNumber)} />
            </label>}
            {notice && <small role="status">{notice}</small>}
          </div>
        )}
      </div>
      {studioControls.includes(name) && (
        <details onToggle={e=>openStudio(e.currentTarget.open)} style={{marginTop:24}}>
          <summary style={{cursor:"pointer"}}>Try {name} in the print studio</summary>
          {studio && <React.Suspense fallback={<p>Loading studio…</p>}><PrintStudio/></React.Suspense>}
        </details>
      )}
      <Usage name={name} source={snippet} />
    </>
  );
}
export function App({page}: {page:string}) {
  const [dark, theme] = useState(typeof window === "undefined" || localStorage.theme !== "light"),
    [open, menu] = useState(false),
    [query, search] = useState("");
  const home = page === "Components";
  const modal = useRef<HTMLDialogElement>(null);
  function find() {
    search("");
    modal.current?.showModal();
    modal.current?.querySelector("input")?.focus();
  }
  useEffect(() => {
    function key(e: KeyboardEvent) {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        find();
      }
      if (e.key === "Escape") menu(false);
    }
    window.addEventListener("keydown", key);
    return () => {
      window.removeEventListener("keydown", key);
    };
  }, []);
  useEffect(() => {
    const selected = document.querySelector("aside [aria-current]");
    if (selected) selected.scrollIntoView({ block: "nearest" });
    document.documentElement.dataset.theme = localStorage.theme = dark
      ? "dark"
      : "light";
  }, [page, dark]);
  const results = pages.filter((p) =>
    (
      p +
      " " +
      (byName.get(p)?.group ?? "") +
      " " +
      (byName.get(p)?.description ?? "") + " " + (byName.get(p)?.task ?? "")
    )
      .toLowerCase()
      .replace(/\s/g, "")
      .includes(query.toLowerCase().replace(/\s/g, "")),
  );
  const exact = results.findIndex(
    (p) => p.toLowerCase() === query.trim().toLowerCase(),
  );
  if (exact > 0) results.unshift(...results.splice(exact, 1));
  const idx = pages.indexOf(page);
  const guide = page in guides;
  function nav(p: string) {
    const Icon =
      guides[p as keyof typeof guides] ||
      catalog[p as Name]?.[0] ||
      groups[byName.get(p)!.group];
    return (
      <a
        href={link(p)}
        key={p}
        aria-current={p === page ? "page" : undefined}
        onClick={() => {
          modal.current?.close();
          menu(false);
        }}
      >
        <Icon />
        {p}
      </a>
    );
  }
  return (
    <>
      {page === "Home" ? <Landing dark={dark} theme={theme} /> : <>
      <header>
        <button
          aria-label="Menu"
          className="icon mobile"
          onClick={() => menu(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
        <a
          href="/"
          className="brand"
          onClick={() => {
            menu(false);
            window.scrollTo(0, 0);
          }}
        >
          <img src="/rivet.svg" alt="" />
          Rivet UI
        </a>
        <span className="version">v{registry.version}</span>
        <div className="topnav">
          <a
            href="/components/"
            aria-current={home ? "page" : undefined}
            onClick={() => window.scrollTo(0, 0)}
          >
            Components
          </a>
          <a
            href="/docs/introduction/"
            aria-current={
              !home && page !== "MCP Server" && page !== "AI Agents"
                ? "page"
                : undefined
            }
          >
            Docs
          </a>
          <a
            href="/docs/ai-agents/"
            aria-current={
              page === "MCP Server" || page === "AI Agents" ? "page" : undefined
            }
          >
            <Bot />
            AI Agents
          </a>
        </div>
        <button
          className="search"
          onClick={find}
          aria-label="Search documentation"
        >
          <Search />
          <span>Search docs...</span>
          <kbd>⌘ K</kbd>
        </button>
        <a
          className="icon repo"
          aria-label="GitHub repository"
          href="https://github.com/thepscreator/rivet-ui"
        >
          <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 .6a11.7 11.7 0 0 0-3.7 22.8c.6.1.8-.25.8-.57v-2.2c-3.3.72-4-1.4-4-1.4-.54-1.36-1.32-1.72-1.32-1.72-1.08-.74.08-.72.08-.72 1.2.08 1.83 1.22 1.83 1.22 1.06 1.8 2.78 1.28 3.46.98.1-.76.4-1.28.75-1.58-2.63-.3-5.4-1.32-5.4-5.86 0-1.3.46-2.36 1.22-3.2-.12-.3-.53-1.51.12-3.14 0 0 1-.32 3.28 1.22a11.3 11.3 0 0 1 6 0c2.28-1.54 3.28-1.22 3.28-1.22.65 1.63.24 2.84.12 3.14.76.84 1.22 1.9 1.22 3.2 0 4.55-2.78 5.56-5.42 5.85.43.38.8 1.1.8 2.22v3.22c0 .32.22.68.82.57A11.7 11.7 0 0 0 12 .6Z" />
          </svg>
        </a>
        <i />
        <button
          className="icon"
          aria-label="Toggle theme"
          onClick={() => theme(!dark)}
        >
          {dark ? <Sun /> : <Moon />}
        </button>
      </header>
      {open && (
        <button
          className="veil"
          aria-label="Close menu"
          onClick={() => menu(false)}
        />
      )}
      {(!home || open) && (
        <aside className={open ? "open" : ""}>
          <nav>
            <a href="/components/" onClick={() => menu(false)}>
              <LayoutGrid />
              All components
            </a>
            <h3>Getting started</h3>
            {Object.keys(guides).map(nav)}
            {["Components", ...Object.keys(groups)].map((group) => (
              <React.Fragment key={group}>
                <h3>{group}</h3>
                {registry.components
                  .filter((c) => c.group === group)
                  .map((c) => nav(c.name))}
              </React.Fragment>
            ))}
          </nav>
        </aside>
      )}
      {home ? (
        <Gallery find={find} dark={dark} theme={theme} />
      ) : (
        <main>
          <article>
            <div className="crumb">
              <a
                href="/components/"
                className="back-grid"
                aria-label="All components"
              >
                <LayoutGrid />
              </a>
              {guide ? "Getting started" : byName.get(page)?.group}
              <ChevronRight />
              <strong>{page}</strong>
              <div className="tools">
                {[-1, 1].map((d) => {
                  const dest = pages[idx + d];
                  return (
                    dest && (
                      <a
                        className="icon"
                        href={link(dest)}
                        title={dest}
                        aria-label={dest}
                        key={d}
                      >
                        {d === 1 ? <ChevronRight /> : <ChevronLeft />}
                      </a>
                    )
                  );
                })}
              </div>
            </div>
            {guide ? (
              <Guide page={page} />
            ) : page in catalog ? (
              <Example key={page} name={page as Name} />
            ) : (
              <Extra key={page} dark={dark} theme={theme} name={page as keyof typeof examples} />
            )}
          </article>
        </main>
      )}
      </>}
      <dialog
        className="finder"
        aria-label="Search documentation"
        ref={modal}
        onKeyDown={(e) => {
          if (e.key !== "ArrowDown" && e.key !== "ArrowUp") return;
          e.preventDefault();
          const entries = Array.from(
            e.currentTarget.querySelectorAll<HTMLElement>("input,nav a"),
          );
          const index = entries.indexOf(document.activeElement as HTMLElement);
          entries[
            (index + (e.key === "ArrowDown" ? 1 : -1) + entries.length) %
              entries.length
          ]?.focus();
        }}
      >
        <div>
          <Search />
          <input
            type="search"
            placeholder="Search documentation..."
            value={query}
            onChange={(e) => search(e.target.value)}
            onKeyDown={(e) => {
              if (e.key === "Enter" && results.length) {
                location.assign(link(results[0]));
                modal.current?.close();
                menu(false);
              }
            }}
          />
          <button
            className="icon"
            aria-label="Close search"
            onClick={() => modal.current?.close()}
          >
            <X />
          </button>
        </div>
        <nav>
          {results.map(nav)}
          {!results.length && <p>No matching pages</p>}
        </nav>
      </dialog>
    </>
  );
}
