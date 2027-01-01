import React, { useEffect, useRef, useState, Suspense, lazy } from "react";
import {
  ArrowUpRight,
  ArrowRight,
  Check,
  Copy,
  Menu,
  X,
  Sunset,
  Flame,
  Triangle,
  Download,
  MoveHorizontal,
  ChevronLeft,
  ChevronRight,
  Search,
  Plus,
  RotateCcw,
} from "lucide-react";
import {
  HorizonDial,
  TemperatureFlame,
  PrismMixer,
  GravityGrid,
  AgentBloom,
  BlackHoleDelete,
} from "@thepscreator/rivet-ui";
import { ThemeSwitch, type ThemeProps } from "./theme-switch";
import { QuickConnect } from "./quick-connect";
import { Downloads } from "./downloads";
import { link } from "./routes";
import { landscape } from "./terrain";
import catalog from "./generated/catalog.json";
import "./landing.css";
const Direction = lazy(() => import("./direction"));
const Task = lazy(() => import("./task"));
const commands = {
  npm: catalog.install,
  pnpm: "pnpm add " + catalog.package,
  yarn: "yarn add " + catalog.package,
  bun: "bun add " + catalog.package,
};
const faq = [
  [
    "What is Rivet UI?",
    <>
      Rivet UI gives developers and AI coding agents a design engine and{" "}
      {catalog.components.length} React components for Next.js, Vite and React
      Native. Each <a href="/components/">component</a> includes a live preview,
      typed props and examples for web and mobile.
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
      <a href="/docs/mcp-server/">Rivet UI MCP server</a> to plan layouts,
      choose motion and retrieve examples. Agents can also read the{" "}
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

function Snippet({ text }: { text: string }) {
  const [state, set] = useState("Copy");
  return (
    <div className="snippet">
      <button
        onClick={async () => {
          try {
            await navigator.clipboard.writeText(text);
            set("Copied");
          } catch {
            set("Select text to copy");
          }
        }}
      >
        {state}
      </button>
      <pre>{text}</pre>
    </div>
  );
}

const featured = [
  "DuskSwitch",
  "HorizonDial",
  "TemperatureFlame",
  "PrismMixer",
  "GravityGrid",
  "AgentBloom",
  "BlackHoleDelete",
  "TidalType",
  "NeuralOrb",
  "AgentSwarm",
  "TokenGarden",
  "VoiceNebula",
];
const library = [...catalog.components].sort(
  (a, b) =>
    (featured.indexOf(a.name) + 1 || 999) -
    (featured.indexOf(b.name) + 1 || 999),
);
function Collection() {
  const [query, search] = useState(""),
    [page, go] = useState(0),
    [layout, arrange] = useState(0),
    [name, pick] = useState(featured[0]),
    [removed, remove] = useState(""),
    [ready, show] = useState(false);
  const root = useRef<HTMLDivElement>(null),
    rack = useRef<HTMLDivElement>(null);
  const matches = library.filter(
    (c) =>
      c.name !== removed &&
      [c.name, c.group, c.task, c.description]
        .join(" ")
        .toLowerCase()
        .includes(query.trim().toLowerCase()),
  );
  const items = matches.slice(page * 12, page * 12 + 12);
  const selected = items.find((c) => c.name === name) ?? items[0];
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          show(true);
          observer.disconnect();
        }
      },
      { rootMargin: "240px" },
    );
    observer.observe(root.current!);
    return () => observer.disconnect();
  }, []);
  function move(next: number) {
    const grid = rack.current!;
    const nodes = Array.from(grid.children);
    const before = nodes.map((el) => el.getBoundingClientRect());
    grid.dataset.layout = String(next);
    arrange(next);
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    nodes.forEach((el, i) => {
      const after = el.getBoundingClientRect();
      el.animate(
        [
          {
            transform: `translate(${before[i].left - after.left}px,${before[i].top - after.top}px)`,
          },
          { transform: "none" },
        ],
        {
          duration: 490,
          delay: i * 12,
          easing: "cubic-bezier(.2,.85,.24,1.15)",
        },
      );
    });
  }
  function collapse() {
    const el = rack.current?.querySelector("[aria-pressed=true]");
    if (!selected || !el) return;
    const from = el.getBoundingClientRect(),
      to = root
        .current!.querySelector(".rack-tools .rv-print:last-child")!
        .getBoundingClientRect();
    const x = to.left + to.width / 2 - from.left - from.width / 2,
      y = to.top + to.height * 0.34 - from.top - from.height / 2;
    const done = () => {
      remove(selected.name);
      if (items.length === 1 && page) go(page - 1);
    };
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return done();
    el.animate(
      [
        { transform: "none" },
        { transform: "rotate(-9deg) scale(1.08)", offset: 0.26 },
        {
          transform: `translate(${x}px,${y}px) rotate(220deg) scale(0)`,
          opacity: 0,
        },
      ],
      { duration: 450 },
    ).onfinish = done;
  }
  return (
    <div ref={root} id="playground" className="chapter">
      <div className="index">
        02 / Playground · 200 interactive components · 400 working recipes
      </div>
      <h2>
        Pick a component. <em>Play.</em>
      </h2>
      <div className="workbench">
        <div>
          <label className="find">
            <Search size={17} />
            <input
              aria-label="Find a component"
              type="search"
              placeholder="Search 200 components or describe a task"
              value={query}
              onChange={(e) => {
                search(e.target.value);
                go(0);
              }}
            />
          </label>
          <div className="rack" ref={rack} data-layout={layout}>
            {items.map((c) => (
              <button
                key={c.name}
                aria-pressed={selected === c}
                onClick={() => {
                  pick(c.name);
                  if (matchMedia("(max-width:740px)").matches)
                    requestAnimationFrame(() =>
                      root.current
                        ?.querySelector(".try")
                        ?.scrollIntoView({ block: "start" }),
                    );
                }}
              >
                {c.name}
              </button>
            ))}
          </div>
          {!items.length && <p>No matches. Try “voice” or “cart”.</p>}
          <div className="pager">
            <span>
              {matches.length ? page * 12 + 1 : 0}–{page * 12 + items.length} /{" "}
              {matches.length}
            </span>
            <button
              aria-label="Previous components"
              disabled={!page}
              onClick={() => go(page - 1)}
            >
              <ChevronLeft />
            </button>
            <button
              aria-label="Next components"
              disabled={(page + 1) * 12 >= matches.length}
              onClick={() => go(page + 1)}
            >
              <ChevronRight />
            </button>
          </div>
          <div className="rack-tools">
            <GravityGrid
              label="Showcase layout"
              items={["List", "Grid", "Stack"]}
              value={layout}
              onValueChange={move}
            />
            {removed ? (
              <button
                className="restore"
                onClick={() => {
                  pick(removed);
                  remove("");
                  search("");
                  go(
                    Math.floor(
                      library.findIndex((c) => c.name === removed) / 12,
                    ),
                  );
                }}
              >
                <RotateCcw /> Restore {removed}
              </button>
            ) : (
              <BlackHoleDelete
                label="Remove selection"
                onPress={collapse}
                disabled={!selected}
              />
            )}
          </div>
        </div>
        {selected && (
          <div className="try">
            <div className="recipe-nav">
              <button
                aria-label="Previous recipe"
                onClick={() =>
                  pick(
                    items[
                      (items.indexOf(selected) + items.length - 1) %
                        items.length
                    ].name,
                  )
                }
              >
                <ChevronLeft />
              </button>
              <button
                aria-label="Next recipe"
                onClick={() =>
                  pick(items[(items.indexOf(selected) + 1) % items.length].name)
                }
              >
                <ChevronRight />
              </button>
            </div>
            <a href={link(selected.name)}>
              {selected.name} <ArrowUpRight size={18} />
            </a>
            <p>{selected.task}</p>
            {ready && (
              <Suspense fallback="Loading recipe…">
                <Task
                  key={selected.name}
                  name={
                    selected.name as React.ComponentProps<typeof Task>["name"]
                  }
                  block={(text) => <Snippet key={text} text={text} />}
                />
              </Suspense>
            )}
          </div>
        )}
      </div>
    </div>
  );
}

const endpoint = catalog.homepage + "/mcp";
async function callTool(id: number, name: string, args: object) {
  const response = await fetch(
    location.hostname === "rivetui.pratham.si" ? "/mcp" : endpoint,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json, text/event-stream",
      },
      signal: AbortSignal.timeout(12000),
      body: JSON.stringify({
        jsonrpc: "2.0",
        id,
        method: "tools/call",
        params: { name: "rivet_" + name, arguments: args },
      }),
    },
  );
  if (!response.ok) throw Error();
  const { result } = await response.json();
  if (!result?.structuredContent || result.isError) throw Error();
  return result.structuredContent;
}

function Agent() {
  const [log, report] = useState<string[]>([]);
  const [target, choose] = useState("cart subtotal"),
    [step, set] = useState(0),
    [detail, describe] = useState("Ready to search the Rivet catalog"),
    [code, write] = useState(""),
    [open, expand] = useState(false);
  const busy = step > 0 && step < 4;
  async function run() {
    report([]);
    write("");
    set(1);
    describe("Searching for " + target);
    try {
      const list = await callTool(1, "search_components", {
        query: target,
        limit: 1,
      });
      const name = list.components[0].name;
      report(["Found " + name]);
      set(2);
      describe("Reading " + name + " props and recipe");
      const record = await callTool(2, "get_component", {
        name,
        platform: "vite",
      });
      report((lines) => [...lines, "Read props and recipe"]);
      set(3);
      describe("Planning a Vite install for " + name);
      const plan = await callTool(3, "install", {
        platform: "vite",
        names: [name],
      });
      if (plan.status !== "preview" || !record.recipeImport) throw Error();
      report((lines) => [...lines, "Checked Vite setup"]);
      write(record.recipeImport);
      describe(name + " · Vite install plan checked. Recipe ready.");
      set(4);
    } catch {
      set(-1);
      describe("MCP request failed. Retry or open the local playground.");
    }
  }
  return (
    <div className="agent-demo">
      <AgentBloom
        label="Recipe agent"
        progress={Math.max(0, step) * 25}
        status={
          step < 0
            ? "error"
            : busy
              ? "working"
              : step === 4
                ? "complete"
                : "idle"
        }
        value={open}
        onValueChange={expand}
        detail={detail}
      />
      <div>
        <form
          onSubmit={(e) => {
            e.preventDefault();
            run();
          }}
        >
          <select
            aria-label="Agent task"
            disabled={busy}
            value={target}
            onChange={(e) => {
              report([]);
              choose(e.target.value);
              write("");
              set(0);
              describe("Ready to search the Rivet catalog");
            }}
          >
            <option value="cart subtotal">Show a cart subtotal</option>
            <option value="DuskSwitch">Switch from day to night</option>
            <option value="AgentBloom">Track agent progress</option>
          </select>
          <button className="pill" disabled={busy}>
            {busy ? "Running…" : "Run agent"} <ArrowRight size={16} />
          </button>
        </form>
        {log.length > 0 && (
          <ol className="trace">
            {log.map((line) => (
              <li key={line}>
                <Check size={14} />
                {line}
              </li>
            ))}
          </ol>
        )}
        <p role="status">{detail}</p>
        {code && <Snippet text={code} />}
      </div>
    </div>
  );
}
function Stage(props: ThemeProps & { compose: (brief: string) => void }) {
  const anchor = useRef<HTMLDivElement>(null);
  const [horizon, setH] = useState(48),
    [heat, setT] = useState(64),
    [prism, setP] = useState(5),
    [panel, select] = useState(-1);
  const day = useRef<HTMLCanvasElement>(null),
    night = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    anchor.current?.parentElement?.style.setProperty(
      "--hue",
      String(prism * 3.6),
    );
    let frame = 0;
    function draw() {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const a = day.current!,
          b = night.current!;
        const ratio = Math.min(
          devicePixelRatio,
          2,
          2100 / a.clientWidth,
          1800 / a.clientHeight,
        );
        a.width = b.width = Math.round(a.clientWidth * ratio);
        a.height = b.height = Math.round(a.clientHeight * ratio);
        landscape(a, 0, horizon, heat, prism);
        landscape(b, 1, horizon, heat, prism);
      });
    }
    const observer = new ResizeObserver(draw);
    observer.observe(day.current!);
    draw();
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [horizon, heat, prism]);
  function save() {
    const url = document.createElement("a");
    url.download = "rivet-horizon.png";
    url.href = (props.dark ? night : day).current!.toDataURL();
    url.click();
  }
  return (
    <div
      className="home-stage"
      ref={anchor}
      onKeyDown={(e) => {
        if (e.key === "Escape" && panel >= 0) {
          anchor.current
            ?.querySelector<HTMLButtonElement>(".knobs>[aria-expanded=true]")
            ?.focus({ preventScroll: true });
          select(-1);
        }
      }}
    >
      <canvas className="terrain" ref={day} aria-hidden />
      <canvas className="terrain night" ref={night} aria-hidden />
      <div className="bound home-hero">
        <div className="intro">
          <div className="release-row">
            <a
              className="release-link"
              href={"https://www.npmjs.com/package/" + catalog.package}
            >
              v{catalog.version}
            </a>
            <Downloads />
            <a className="mcp-link" href="#review">
              MCP 1.4.0 ↗
            </a>
          </div>
          <h1
            onPointerMove={(e) => {
              const r = e.currentTarget.getBoundingClientRect();
              e.currentTarget.style.setProperty(
                "--weight",
                String(490 + (130 * (e.clientX - r.left)) / r.width),
              );
            }}
            onPointerLeave={(e) =>
              e.currentTarget.style.removeProperty("--weight")
            }
          >
            Give AI a<br />
            sense of <em>taste.</em>
          </h1>
          <p>
            Describe a screen. Rivet’s Rust-powered design engine picks the
            components, sets the motion and builds a working preview.
          </p>
          <form
            className="first-brief"
            onSubmit={(e) => {
              e.preventDefault();
              const input = e.currentTarget.elements.namedItem(
                "idea",
              ) as HTMLInputElement;
              props.compose(
                input.value.trim() || "Cinematic AI video generation studio",
              );
              const dest = document.getElementById("direction")!;
              dest.focus({ preventScroll: true });
              dest.scrollIntoView({
                behavior: matchMedia("(prefers-reduced-motion: reduce)").matches
                  ? "instant"
                  : "smooth",
              });
            }}
          >
            <input
              aria-label="Describe your interface"
              name="idea"
              maxLength={320}
              placeholder="Cinematic video studio"
            />
            <button type="submit">
              Compose <ArrowRight size={17} />
            </button>
          </form>
          <div className="first-links">
            <a href="#direction">Try the planner ↓</a>
            <a href="/components/">
              Explore components <ArrowUpRight size={14} />
            </a>
          </div>
        </div>
        <div className="light">
          <div className="bezel">
            <ThemeSwitch {...props} />
          </div>
          <div className="home-caption">
            <MoveHorizontal size={18} /> Drag to change the light
          </div>
        </div>
      </div>
      <div className="deck bound">
        <div className="index">
          <span className="signal" /> Live canvas
        </div>
        <div className="knobs">
          {panel !== -1 && (
            <div className="popup">
              <div className="control-head">
                <a
                  href={link(
                    ["HorizonDial", "TemperatureFlame", "PrismMixer"][panel],
                  )}
                >
                  {["HorizonDial", "TemperatureFlame", "PrismMixer"][panel]} ↗
                </a>
                <button aria-label="Close control" onClick={() => select(-1)}>
                  <X size={17} />
                </button>
              </div>
              {panel === 0 ? (
                <HorizonDial
                  label="Ridge height"
                  value={horizon}
                  onValueChange={setH}
                />
              ) : panel === 1 ? (
                <TemperatureFlame
                  label="Turbulence"
                  value={heat}
                  onValueChange={setT}
                />
              ) : (
                <PrismMixer
                  label="Atmosphere"
                  value={prism}
                  onValueChange={setP}
                />
              )}
            </div>
          )}
          {[Sunset, Flame, Triangle].map((Icon, i) => (
            <button
              key={i}
              aria-expanded={panel === i}
              onClick={(e) => {
                select(panel === i ? -1 : i);
                if (e.detail === 0 && panel !== i)
                  requestAnimationFrame(() =>
                    anchor.current
                      ?.querySelector<HTMLInputElement>(".popup input")
                      ?.focus({ preventScroll: true }),
                  );
              }}
            >
              <Icon size={17} />
              {["Horizon", "Heat", "Prism"][i]}
              <span>{[horizon, heat, prism][i]}</span>
            </button>
          ))}
        </div>
        <button className="export" onClick={save} aria-label="Save artwork">
          <Download size={17} />
          <span>Save artwork</span>
        </button>
      </div>
    </div>
  );
}
function Brand() {
  return (
    <a className="wordmark" href="/">
      <img src="/rivet.svg" alt="" />
      Rivet UI
    </a>
  );
}
function Planner({
  brief,
  write,
}: {
  brief: string;
  write: (v: string) => void;
}) {
  const root = useRef<HTMLDivElement>(null);
  const [ready, load] = useState(false);
  useEffect(() => {
    if (["#live-preview", "#review"].includes(location.hash)) {
      load(true);
      return;
    }
    const reveal = () => {
      if (location.hash === "#review") load(true);
    };
    window.addEventListener("hashchange", reveal);
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          load(true);
          observer.disconnect();
        }
      },
      { rootMargin: "320px" },
    );
    observer.observe(root.current!);
    return () => {
      observer.disconnect();
      window.removeEventListener("hashchange", reveal);
    };
  }, []);
  const pending = <div style={{ minHeight: 480 }}>Loading design planner…</div>;
  return (
    <div className="chapter" id="direction" tabIndex={-1} ref={root}>
      <div className="index">01 / Design planner · 10 curated collections</div>
      <h2>
        One brief. <em>Ten directions.</em>
      </h2>
      {ready ? (
        <Suspense fallback={pending}>
          <Direction brief={brief} write={write} callTool={callTool} />
        </Suspense>
      ) : (
        pending
      )}
    </div>
  );
}

export function Landing(props: ThemeProps) {
  const [brief, write] = useState("Cinematic AI video generation studio");
  const [open, toggle] = useState(false);
  return (
    <div
      className="rivet-home"
      onKeyDown={(e) => {
        if (e.key === "Escape") toggle(false);
      }}
    >
      <div className="bound mast">
        <Brand />
        <div
          role="navigation"
          id="home-links"
          data-open={open}
          onClick={() => toggle(false)}
        >
          <a href="/components/">Components</a>
          <a href="#playground">Recipes</a>
          <a href="/docs/introduction/">Docs</a>
          <a href="#review">MCP</a>
          <a href="#connect">Install</a>
          <button
            onClick={() =>
              document.getElementById("questions")?.scrollIntoView()
            }
          >
            FAQ
          </button>
        </div>
        <a className="git" href={catalog.repository}>
          <img src="/landing/github.svg" alt="" />
          GitHub <ArrowUpRight size={15} />
        </a>
        <button
          aria-label="Menu"
          aria-expanded={open}
          aria-controls="home-links"
          onClick={() => toggle(!open)}
        >
          {open ? <X /> : <Menu />}
        </button>
      </div>
      <Stage {...props} compose={write} />
      <div className="bound">
        <Planner brief={brief} write={write} />
        <Collection />
        <div className="chapter" id="agents">
          <div className="index">03 / MCP 1.4.0 · 15 tools</div>
          <h2>
            From task to <em>recipe.</em>
          </h2>
          <p>
            This agent uses three of Rivet’s 15 hosted MCP tools to find a
            component, read its recipe and check an installation plan. It makes
            no changes to your project.
          </p>
          <Agent />
        </div>
        <div className="chapter" id="connect">
          <div className="index">04 / One-click MCP installation</div>
          <h2>
            Make it <em>yours.</em>
          </h2>
          <div className="setup">
            <div>
              <h3>For developers</h3>
              <Installer />
              <p>On the web, import the stylesheet once at your app entry.</p>
              <Snippet text={'import "@thepscreator/rivet-ui/styles.css";'} />
              <a href="/docs/installation/">Installation guide ↗</a>
            </div>
            <div className="guide">
              <h3>For coding agents</h3>
              <QuickConnect />
              <Snippet text={endpoint} />
              <a href="/docs/mcp-server/">MCP server guide ↗</a> ·{" "}
              <a href="/docs/ai-agents/">Agent docs ↗</a>
            </div>
          </div>
        </div>
        <div className="chapter" id="questions">
          <div className="index">05 / FAQ</div>
          <h2>Questions</h2>
          {faq.map(([q, a]) => (
            <details key={q}>
              <summary>
                {q}
                <Plus size={18} />
              </summary>
              <p>{a}</p>
            </details>
          ))}
        </div>
        <div className="end">
          <Brand />
          <a href="/docs/introduction/">Documentation</a>
          <a href={catalog.repository}>GitHub ↗</a>
        </div>
      </div>
    </div>
  );
}
