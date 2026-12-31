import React, { useState, useEffect, useRef } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  RotateCcw,
  Terminal,
  Bot,
  Bookmark,
  ChevronDown,
  LayoutGrid,
  Braces,
  Search,
} from "lucide-react";
import { examples } from "./examples";
import catalog from "./generated/catalog.json";
import "./gallery.css";
import { ThemeSwitch, type ThemeProps } from "./theme-switch";

type Item = (typeof catalog.components)[number];
const lead = [
  "DuskSwitch", "AgentBloom", "HorizonDial", "PrismSwitch",
  "TiltCard",
  "MercuryDock","TimeTravelSlider","NeuralOrb","DominoRun","FireflyJar","SplitFlap","CubeNavigator",
  "MagneticButton",
  "Waveform",
  "OrbitCard",
  "Typewriter",
  "SpotlightCard",
  "SendButton",
  "CardFan",
  "ReactionBar",
  "Slider",
  "ScrambleText",
  "Switch",
  "ConfettiBurst",
  "CommandPalette",
  "FlipCard",
];
const rank = (c: Item) =>
  lead.includes(c.name) ? lead.indexOf(c.name) : lead.length;
const ordered = [...catalog.components].sort((a, b) => rank(a) - rank(b));
const groups = [
  "All",
  "Optics",
  "AI Native",
  "Scenes",
  "Icons",
  "Kinetic",
  "Forms",
  "Data",
  "Navigation",
  "Feedback",
  "Layout",
  "Liquid Glass",
  "Cinematic",
  "Motion",
  "Physics",
  "Organic",
  "Typography",
  "Spatial",
  "Components",
];
const label = (group: string) => (group === "Components" ? "Basics" : group);
const nice = (name: string) => name.replace(/([a-z])([A-Z])/g, "$1 $2");
const url = (name: string) => "/components/" + name.toLowerCase() + ".json";
export function Prompt({
  item,
  native = false,
  source,
}: {
  item?: Item;
  native?: boolean;
  source?: string;
}) {
  const guide = catalog.homepage + "/llms.txt";
  const prompt = item
    ? "Use " +
      item.name +
      " from " +
      (native ? item.native : item.web).import +
      " for " +
      (native ? "React Native" : "Next.js or Vite") +
      ". Read " +
      guide +
      " and " +
      catalog.homepage +
      url(item.name) +
      ". Check the installed types. For a stateful interaction, adapt the recipe field from rivet_get_component. Example task — " + item.task + ". " +
      (native
        ? "Skip CSS."
        : "Import " + catalog.stylesheet + " once at the app entry.") +
      "\n\n" +
      (native ? item.native.example : (source ?? item.web.example))
    : "Use " +
      catalog.package +
      " for this project. Read " +
      guide +
      " and " +
      catalog.homepage +
      "/catalog.json. Identify the framework, choose existing components, and check their props and platform examples. Install the package if needed. Use " +
      catalog.stylesheet +
      " once on web or the /native entry without CSS on React Native. Check the project types and tests.";
  return (
    <Clip
      text={
        "If Rivet MCP is connected, use rivet_search_components and rivet_get_component for the target platform. Preview rivet_install and ask before applying changes. " +
        prompt
      }
      label="Copy for AI"
    >
      <Bot />
      Copy for AI
    </Clip>
  );
}
function Clip({
  text,
  label,
  children,
}: {
  text: string;
  label: string;
  children: React.ReactNode;
}) {
  const [done, set] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => clearTimeout(timer.current), []);
  return (
    <button
      className="clip"
      title={done ? "Copied" : label}
      aria-label={done ? "Copied" : label}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          set(true);
          clearTimeout(timer.current);
          timer.current = window.setTimeout(() => set(false), 1600);
        } catch {
          window.prompt(label, text);
        }
      }}
    >
      {done ? (
        <>
          <Check /> <span className="copied">Copied</span>
        </>
      ) : (
        children
      )}
    </button>
  );
}
export function AgentTools({
  item,
  native,
  source,
}: {
  item: Item;
  native: boolean;
  source?: string;
}) {
  return (
    <div className="agent-tools">
      <Prompt item={item} native={native} source={source} />
      <a href={url(item.name)}>
        <Braces />
        View JSON
        <ArrowUpRight />
      </a>
    </div>
  );
}

// A projected sheet of particles. Only redraw when the pointer moves or the canvas resizes.
function Ribbon() {
  const canvas = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const node = canvas.current!,
      ctx = node.getContext("2d");
    if (!ctx) return;
    const parent = node.parentElement!;
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0,
      phase = 0,
      target = 0;
    const draw = () => {
      const w = node.clientWidth,
        h = node.clientHeight;
      if (!w || !h) return;
      const d = Math.min(devicePixelRatio, 2);
      if (
        node.width !== Math.round(w * d) ||
        node.height !== Math.round(h * d)
      ) {
        node.width = Math.round(w * d);
        node.height = Math.round(h * d);
      }
      ctx.setTransform((w * d) / 820, 0, 0, (h * d) / 300, 0, 0);
      ctx.clearRect(0, 0, 820, 300);
      for (let j = 0; j < 48; j++) {
        const v = j / 47;
        ctx.fillStyle =
          j % 8 === 0 ? "#ffbe81" : j % 3 === 0 ? "#ff8c36" : "#ff571b";
        for (let i = 0; i < 169; i++) {
          const u = i / 168,
            x = 820 * u + v * 22;
          const a = 8.4 * u + v * 2.4 + phase;
          const y =
            150 +
            Math.sin(a - 2.3) * (0.2 + u) * 74 +
            Math.sin(13 * u + v * 3 + phase) * 26 +
            (v - 0.5) * 80;
          const intensity = 0.5 + 0.5 * Math.cos(v * 4 + u * 9 + phase);
          ctx.globalAlpha = 0.24 + 0.74 * intensity;
          const r =
            0.54 + intensity * 0.85 + (i % 17 === 0 && j % 8 === 0 ? 1 : 0);
          ctx.beginPath();
          ctx.arc(x, y, r, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };
    function step() {
      frame = 0;
      phase += (target - phase) * 0.14;
      draw();
      if (Math.abs(target - phase) > 0.003) frame = requestAnimationFrame(step);
    }
    function move(e: PointerEvent) {
      if (reduce.matches || e.pointerType !== "mouse") return;
      target =
        e.type === "pointerleave" ? 0 : (e.clientX / innerWidth - 0.5) * 1.35;
      if (!frame) frame = requestAnimationFrame(step);
    }
    const observer = new ResizeObserver(draw);
    observer.observe(node);
    parent.addEventListener("pointermove", move);
    parent.addEventListener("pointerleave", move);
    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      parent.removeEventListener("pointermove", move);
      parent.removeEventListener("pointerleave", move);
    };
  }, []);
  return <canvas aria-hidden="true" ref={canvas} />;
}
function Tile({
  dark, theme,
  item,
  saved,
  toggle,
}: {
  item: Item;
  saved: boolean;
  toggle: () => void;
} & ThemeProps) {
  const { name } = item;
  const Demo = examples[name as keyof typeof examples];
  const [revision, reset] = useState(0),
    [notice, set] = useState(""),
    [ready, load] = useState(false);
  const tile = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0].isIntersecting) {
          load(true);
          observer.disconnect();
        }
      },
      { rootMargin: "90px" },
    );
    observer.observe(tile.current!);
    return () => observer.disconnect();
  }, []);
  useEffect(() => {
    if (notice) {
      const id = setTimeout(() => set(""), 1600);
      return () => clearTimeout(id);
    }
  }, [notice]);
  const href = "/components/" + name.toLowerCase() + "/";
  return (
    <section className="tile" data-component={name}>
      <div className="sample" ref={tile}>
        <button
          className="icon replay"
          aria-label={"Replay " + name}
          title="Replay preview"
          onClick={() => {
            reset((r) => r + 1);
            set("");
            load(true);
          }}
        >
          <RotateCcw />
        </button>
        {ready && (
          <div className="live" key={revision}>
            {name === "DuskSwitch" ? <ThemeSwitch dark={dark} theme={theme}/> : <Demo
              onAction={(v) =>
                set(
                  typeof v === "number" ? "Option " + (v + 1) : v + " selected",
                )
              }
            />}
          </div>
        )}
        {notice && <small role="status">{notice}</small>}
      </div>
      <div className="caption">
        <a href={href} aria-label={"Open " + name}>
          {nice(name)}
          <ArrowUpRight />
        </a>
        <Clip text={item.web.example} label={"Copy " + name + " TSX"}>
          <Copy />
        </Clip>
        <button
          className="icon save"
          aria-label={(saved ? "Unsave " : "Save ") + name}
          aria-pressed={saved}
          title={saved ? "Remove from saved" : "Save component"}
          onClick={toggle}
        >
          <Bookmark />
        </button>
      </div>
    </section>
  );
}
export function Gallery({ find, dark, theme }: { find: () => void } & ThemeProps) {
  const [group, filter] = useState<string>(
      () => typeof history === "undefined" ? "All" : history.state?.rivetGroup ?? "All",
    ),
    [saved, save] = useState<string[]>(() => {
      if (typeof window === "undefined") return [];
      try {
        return JSON.parse(localStorage.rivetSaved || "[]");
      } catch {
        return [];
      }
    });
  const [more, expand] = useState(false);
  const picker = useRef<HTMLDivElement>(null);
  React.useLayoutEffect(() => {
    window.scrollTo(0, history.state?.galleryTop ?? 0);
    function remember() {
      history.replaceState(
        { ...history.state, galleryTop: window.scrollY },
        "",
      );
    }
    document.addEventListener("click", remember, true);
    return () => document.removeEventListener("click", remember, true);
  }, []);
  useEffect(() => {
    const close = (e: MouseEvent) => {
      if (!picker.current?.contains(e.target as Node)) expand(false);
    };
    function escape(e: KeyboardEvent) {
      if (e.key === "Escape") expand(false);
    }
    document.addEventListener("click", close);
    document.addEventListener("keydown", escape);
    return () => {
      document.removeEventListener("click", close);
      document.removeEventListener("keydown", escape);
    };
  }, []);
  const visible = ordered.filter(
    (c) =>
      group === "All" ||
      (group === "Saved" ? saved.includes(c.name) : group === c.group),
  );
  function select(g: string) {
    history.replaceState({ ...history.state, rivetGroup: g }, "");
    filter(g);
    expand(false);
  }
  function option(g: string) {
    return (
      <button key={g} onClick={() => select(g)} aria-pressed={group === g}>
        {g === "All" && <LayoutGrid />}
        {label(g)}
        {g === "All" && <span>{ordered.length}</span>}
      </button>
    );
  }
  return (
    <main className="gallery">
      <section className="hero">
        <Ribbon />
        <h1>
          Component library<span>.</span>
        </h1>
        <p>Live, interactive components for Next.js, Vite, and React Native.</p>
        <div className="commands">
          <Clip label="Copy install command" text={catalog.install}>
            <Terminal />
            <code>{catalog.install}</code>
            <Copy />
          </Clip>
          <Prompt />
        </div>
      </section>
      <div className="filters">
        <div className="categories">
          {groups.slice(0, 7).map(option)}
          <div className="more" ref={picker}>
            <button
              onClick={() => expand(!more)}
              aria-expanded={more}
              aria-pressed={groups.indexOf(group) >= 7}
            >
              {groups.indexOf(group) >= 7 ? label(group) : "More"}
              <ChevronDown />
            </button>
            {more && (
              <div className="choices">{groups.slice(7).map(option)}</div>
            )}
          </div>
        </div>
        <div className="filter-actions">
          <button
            aria-pressed={group === "Saved"}
            onClick={() => select(group === "Saved" ? "All" : "Saved")}
          >
            <Bookmark />
            Saved{saved.length > 0 && " " + saved.length}
          </button>
          <button
            className="quick"
            onClick={find}
            aria-label="Find a component"
          >
            <Search />
          </button>
        </div>
      </div>
      <div className="tiles">
        {visible.map((item) => (
          <Tile
            key={item.name} dark={dark} theme={theme}
            item={item}
            saved={saved.includes(item.name)}
            toggle={() => {
              const next = saved.includes(item.name)
                ? saved.filter((n) => n !== item.name)
                : [...saved, item.name];
              save(next);
              localStorage.rivetSaved = JSON.stringify(next);
            }}
          />
        ))}
      </div>
      {!visible.length && (
        <div className="empty">
          <Bookmark />
          <h2>No saved components yet</h2>
          <p>Use the bookmark on any preview to save it in this browser.</p>
          <button onClick={() => select("All")}>Browse all components</button>
        </div>
      )}
      <footer>
        Rivet UI v{catalog.version} <a href="/llms.txt">llms.txt</a>
        <a href="/catalog.json">catalog.json</a>
        <a href="/docs/mcp-server/">MCP Server</a>
        <a href="/docs/installation/">Installation</a>
      </footer>
    </main>
  );
}
