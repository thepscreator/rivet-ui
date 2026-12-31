import { Downloads } from "./downloads";
import React, { useState } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  Copy,
  Menu,
  X,
  Layers,
  Braces,
  Bot,
  Plus,
  Volume2,
} from "lucide-react";
import { Switch, Slider, Rating } from "@thepscreator/rivet-ui";
import catalog from "./generated/catalog.json";
import "./landing.css";

const commands = {
  npm: catalog.install,
  pnpm: "pnpm add " + catalog.package,
  yarn: "yarn add " + catalog.package,
  bun: "bun add " + catalog.package,
};
const features = [
  {
    icon: Layers,
    title: "Live previews",
    copy: "Try each component in the browser and copy the example that fits your app.",
    href: "/components/",
  },
  {
    icon: Braces,
    title: "Typed props",
    copy: "See available props and variants in your editor as you write TypeScript.",
    href: "/docs/introduction/",
  },
  {
    icon: Bot,
    title: "AI integration",
    copy: "Connect your coding agent to the catalog with Rivet’s local MCP server.",
    href: "/docs/mcp-server/",
  },
];
const faq = [
  [
    "What is Rivet UI?",
    <>
      Rivet UI is a library of {catalog.components.length} React components for
      Next.js, Vite and React Native. Each <a href="/components/">component</a>{" "}
      includes a live preview, typed props and examples for web and mobile.
    </>,
  ],
  [
    "How do I install Rivet UI?",
    <>
      Run <code>{catalog.install}</code> in your project. For Next.js or Vite,
      import <code>@thepscreator/rivet-ui/styles.css</code> once at the app
      entry. Follow the <a href="/docs/installation/">installation guide</a> for
      a working example.
    </>,
  ],
  [
    "How can a coding agent use Rivet UI?",
    <>
      Connect your editor to the{" "}
      <a href="/docs/mcp-server/">Rivet UI MCP server</a> to search components
      and retrieve examples. Agents can also read the{" "}
      <a href="/catalog.json">component catalog</a> and{" "}
      <a href="/llms.txt">agent guide</a> directly.
    </>,
  ],
  [
    "Do I need Rust to use Rivet UI?",
    "No. The npm package includes compiled JavaScript, TypeScript declarations and the web stylesheet. Rust is used to build the library.",
  ],
  [
    "How do I use Rivet with React Native?",
    <>
      Import components from <code>@thepscreator/rivet-ui/native</code> and skip
      the web stylesheet. See the{" "}
      <a href="/docs/react-native/">React Native guide</a> for setup and
      examples.
    </>,
  ],
  [
    "Can I change the colors?",
    <>
      Yes. Override the CSS variables in your web app to adjust the accent,
      surfaces and text. The <a href="/docs/theming/">theming guide</a> lists
      the tokens.
    </>,
  ],
  [
    "Can I browse components offline?",
    <>
      Yes. The package includes a JSON catalog. Run{" "}
      <code>npx --no-install rivet-ui Rating native tsx</code> after
      installation to print a native example.
    </>,
  ],
] as const;

function Installer() {
  const [manager, select] = useState<keyof typeof commands>("npm");
  const [status, setStatus] = useState("");
  const command = commands[manager];
  async function copy() {
    try {
      await navigator.clipboard.writeText(command);
      setStatus("Copied");
    } catch {
      setStatus("Select the command to copy it manually");
    }
  }
  return (
    <div className="install-box">
      <div className="managers" role="group" aria-label="Package manager">
        {(Object.keys(commands) as (keyof typeof commands)[]).map((m) => (
          <button
            key={m}
            aria-pressed={m === manager}
            onClick={() => {
              select(m);
              setStatus("");
            }}
          >
            {(m === "npm" || m === "pnpm") && (
              <img src={"/landing/" + m + ".svg"} alt="" />
            )}
            {m}
          </button>
        ))}
      </div>
      <div className="install-line">
        <span aria-hidden>$</span>
        <code>{command}</code>
        <button aria-label="Copy install command" onClick={copy}>
          {status === "Copied" ? <Check /> : <Copy />}
        </button>
      </div>
      <small role="status">{status}</small>
    </div>
  );
}

export function Landing() {
  const [open, toggle] = useState(false);
  const [enabled, enable] = useState(true);
  return (
    <div
      className="rivet-home"
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle(false);
      }}
    >
      <div className="home-bar">
        <div className="bound">
          <a className="wordmark" href="/">
            <img src="/rivet.svg" alt="" />
            Rivet UI
          </a>
          <div
            role="navigation"
            id="home-links"
            data-open={open}
            onClick={() => toggle(false)}
          >
            <a href="/components/">Components</a>
            <a href="/docs/ai-agents/">AI Agents</a>
            <button
              onClick={() =>
                document.getElementById("questions")?.scrollIntoView()
              }
            >
              FAQ
            </button>
            <a href="/docs/introduction/">
              Docs <ArrowUpRight />
            </a>
          </div>
          <a className="git-link" href={catalog.repository}>
            <img src="/landing/github.svg" alt="" />
            GitHub
          </a>
          <button
            className="home-menu"
            aria-label="Menu"
            aria-controls="home-links"
            aria-expanded={open}
            onClick={() => toggle(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
      <div role="main">
        <div className="splash">
          <div className="bound">
            <div className="pitch">
              <div className="release-row">
                <a
                  className="release-link"
                  href={"https://www.npmjs.com/package/" + catalog.package}
                >
                  <span>v{catalog.version}</span>View on npm <ArrowUpRight />
                </a>
                <Downloads />
              </div>
              <h1>
                React UI for
                <br />
                <em>web &amp; mobile.</em>
              </h1>
              <p>
                Build with {catalog.components.length} interactive components
                for <strong>Next.js</strong>, <strong>Vite</strong> and{" "}
                <strong>React Native</strong>. Preview each one and copy
                ready-to-use TypeScript examples.
              </p>
              <div className="home-actions">
                <a href="/components/">
                  Explore components <ArrowRight />
                </a>
                <a href="/docs/installation/">
                  Get started <ArrowUpRight />
                </a>
              </div>
              <Installer />
            </div>
            <div className="stack-demo" data-enabled={enabled}>
              <img src="/landing/stack.svg" alt="" width="560" height="500" />
              <div className="float-control power">
                <Switch
                  aria-label="Color illustration"
                  checked={enabled}
                  onChange={(e) => enable(e.target.checked)}
                />
              </div>
              <div className="float-control stars">
                <Rating label="Rate the demo" defaultValue={4} />
              </div>
              <div className="float-control volume">
                <Volume2 />
                <Slider aria-label="Demo volume" defaultValue={62} />
              </div>
            </div>
          </div>
        </div>
        <div className="features">
          <div className="bound">
            {features.map(({ icon: Icon, title, copy, href }) => (
              <a key={title} href={href}>
                <Icon />
                <h2>
                  {title} <ArrowUpRight />
                </h2>
                <p>{copy}</p>
              </a>
            ))}
          </div>
        </div>
        <div className="bound questions" id="questions">
          <h2>FAQ</h2>
          <div>
            {faq.map(([q, a]) => (
              <details key={q}>
                <summary>
                  {q}
                  <Plus />
                </summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </div>
      <div className="home-foot">
        <div className="bound">
          <a className="wordmark" href="/">
            <img src="/rivet.svg" alt="" />
            Rivet UI
          </a>
          <a href="/docs/installation/">Installation</a>
          <a href={catalog.repository}>
            GitHub <ArrowUpRight />
          </a>
        </div>
      </div>
    </div>
  );
}
