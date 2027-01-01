import React, { useState, useRef } from "react";
import { RotateCcw, Monitor, Smartphone, Code2 } from "lucide-react";
import {
  AgentBloom,
  Alert,
  Button,
  Input,
  Checkbox,
  CartButton,
  PricingCard,
  NumberInput,
  ConfirmButton,
  ChatComposer,
  SeekBar,
  VoiceNebula,
  Waveform,
  Aperture,
  Checklist,
  Countdown,
  DataTable,
  DownloadButton,
  Pagination,
  PromptForge,
  SearchInput,
  Stat,
  TemperatureFlame,
  VineProgress,
} from "@thepscreator/rivet-ui";
import { examples } from "./examples";
import "./live-preview.css";

const ExportPanel = React.lazy(() => import("./export-panel"));
type PreviewProps = {
  source: boolean;
  showSource: (v: boolean) => void;
  platform: "next" | "vite" | "native";
  onPlatform: (p: "next" | "vite" | "native") => void;
  brief: string;
  presets: Record<string, string>;
  onBrief: (brief: string) => void;
  palette: readonly string[];
  collection: string;
  radius: number;
  native: boolean;
  reduced: boolean;
  layout: readonly { name: string; section: string }[];
  motion: readonly { name: string; durationMs: number }[];
};
const sales = [
  ["Mon", 1240],
  ["Tue", 980],
  ["Wed", 1800],
  ["Thu", 2100],
  ["Fri", 1470],
  ["Sat", 1920],
  ["Sun", 1630],
] as const;
const rituals = ["Dim the lights", "Breathe slowly", "Start sleep sounds"];
const dollars = (n: number) => "$" + n.toLocaleString("en-US");

export function LivePreview(props: PreviewProps) {
  React.useEffect(() => {
    if (location.hash === "#live-preview")
      document
        .getElementById("live-preview")
        ?.scrollIntoView({ block: "start", behavior: "instant" });
  }, []);
  const { source, showSource } = props;
  const [revision, reset] = useState(0);
  const [narrow, resize] = useState<boolean | null>(null);
  const mobile = narrow ?? props.native;
  const [paper, ink, accent] = props.palette;
  const selected = Object.values(props.presets).includes(props.brief);
  return (
    <section
      id="live-preview"
      tabIndex={-1}
      aria-label="Live preview"
      data-still={props.reduced}
      style={
        {
          "--paper": paper,
          "--print": ink,
          "--foil": accent,
          "--rv-radius": props.radius + "px",
        } as React.CSSProperties
      }
    >
      <div className="scene-bar">
        <strong>Live preview</strong>
        <select
          aria-label="Preview brief"
          value={selected ? props.brief : ""}
          onChange={(e) => props.onBrief(e.target.value)}
        >
          {!selected && <option value="">Custom brief</option>}
          {Object.entries(props.presets).map(([name, text]) => (
            <option key={name} value={text}>
              {name}
            </option>
          ))}
        </select>
        <button
          aria-label="Desktop width"
          aria-pressed={!mobile}
          onClick={() => resize(false)}
        >
          <Monitor size={17} />
        </button>
        <button
          aria-label="Phone width"
          aria-pressed={mobile}
          onClick={() => resize(true)}
        >
          <Smartphone size={17} />
        </button>
        <button aria-label="Reset preview" onClick={() => reset((n) => n + 1)}>
          <RotateCcw size={16} />
        </button>
        <button
          className="source-toggle"
          aria-expanded={source}
          onClick={() => showSource(!source)}
        >
          <Code2 size={17} />
          {source ? "Hide code" : "Get code"}
        </button>
      </div>
      {source && (
        <React.Suspense fallback={<p>Preparing project…</p>}>
          <ExportPanel
            selection={props}
            platform={props.platform}
            onPlatform={(value) => {
              resize(null);
              props.onPlatform(value);
            }}
          />
        </React.Suspense>
      )}
      <div className="scene-window" data-mobile={mobile}>
        <div className="scene-meta">
          {props.collection} /{" "}
          {props.native
            ? "Web simulation of mobile layout"
            : "Interactive sample"}
        </div>
        <div className="scene-title">{props.brief}</div>
        <Composition
          key={JSON.stringify([
            revision,
            props.brief,
            props.layout.map((x) => x.name).sort(),
          ])}
          {...props}
        />
      </div>
      <div className="handoff">
        <div>
          <strong>Take the project with you.</strong>
          <div>
            Next.js, Vite or React Native · Source files and setup commands
          </div>
        </div>
        <button
          className="pill"
          onClick={() => {
            showSource(true);
            document
              .getElementById("live-preview")
              ?.focus({ preventScroll: true });
            document.getElementById("live-preview")?.scrollIntoView();
          }}
        >
          Export project ↑
        </button>
        <a href="#review">Review with MCP ↓</a>
      </div>
      <a className="scene-back" href="#direction">
        ↑ Edit brief and collection
      </a>
    </section>
  );
}

function Composition({ layout, motion, palette, brief }: PreviewProps) {
  const names = layout.map((item) => item.name);
  const has = (name: string) => names.includes(name);
  const studio =
    has("Aperture") || (has("PromptForge") && has("TemperatureFlame"));
  const shop = has("CartButton") && has("NumberInput");
  const form = has("Input") && has("Button");
  const audio = has("SeekBar") && has("Waveform");
  const [quantity, count] = useState(1);
  const [nickname, rename] = useState("");
  const [remember, rememberName] = useState(false);
  const [position, seek] = useState(0);
  const [chat, send] = useState("");
  const [scene, changeScene] = useState(1);
  const total = dollars(quantity * 24);
  const add = () => announce(`Added ${quantity} to the demo cart · ${total}`);
  const wellness =
    has("Checklist") && /sleep|wellness|meditat|calm/i.test(brief);
  const [query, search] = useState("");
  const [page, go] = useState(1);
  const [done, check] = useState<number[]>([]);
  const [heat, adjust] = useState(64);
  const [take, generate] = useState(1);
  const [message, announce] = useState("");
  const frame = useRef<SVGSVGElement>(null);
  const filtered = sales.filter((row) =>
    row.join(" ").toLowerCase().includes(query.trim().toLowerCase()),
  );
  const rows = has("Pagination")
    ? filtered.slice((page - 1) * 4, page * 4)
    : filtered;
  const progress = Math.round((done.length * 100) / rituals.length);
  const action = (text: string | number) => announce(String(text));
  function save() {
    if (!frame.current) return;
    const url = URL.createObjectURL(
      new Blob([new XMLSerializer().serializeToString(frame.current)], {
        type: "image/svg+xml",
      }),
    );
    const a = document.createElement("a");
    a.href = url;
    a.download = "rivet-frame-" + take + ".svg";
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    announce("Frame " + take + " exported");
  }
  function render(name: string) {
    switch (name) {
      case "Input":
        if (form)
          return (
            <Input
              aria-label="Display name"
              placeholder="Display name"
              autoComplete="off"
              value={nickname}
              onChange={(e) => {
                rename(e.target.value);
                announce("");
              }}
            />
          );
        break;
      case "Checkbox":
        if (form)
          return (
            <label>
              <Checkbox
                checked={remember}
                onChange={(e) => rememberName(e.target.checked)}
              />{" "}
              Keep this session
            </label>
          );
        break;
      case "Button":
        if (form)
          return (
            <Button
              disabled={!nickname.trim()}
              onClick={() =>
                announce(
                  "Welcome, " +
                    nickname.trim() +
                    (remember ? " · Session kept in preview" : ""),
                )
              }
            >
              Continue
            </Button>
          );
        break;
      case "Alert":
        if (form)
          return <Alert>{message || "Enter a sample name to continue."}</Alert>;
        break;
      case "ChatComposer":
        return (
          <ChatComposer
            limit={240}
            onSend={(text) => {
              send(text);
              announce("You · " + text);
            }}
          />
        );
      case "SeekBar":
        if (audio)
          return (
            <SeekBar
              duration={120}
              label="Preview position"
              value={position}
              onValueChange={seek}
            />
          );
        break;
      case "Waveform":
        if (audio)
          return (
            <Waveform
              label="Skip 10 seconds"
              onPress={() => {
                seek((n) => (n + 10) % 121);
                announce("Silent timeline preview");
              }}
            />
          );
        break;
      case "VoiceNebula":
        if (audio)
          return (
            <VoiceNebula
              value={Math.round(position / 1.2)}
              label="Track progress"
            />
          );
        break;
      case "NumberInput":
        if (shop)
          return (
            <NumberInput
              label="Quantity"
              min={1}
              max={10}
              value={quantity}
              onValueChange={(v) => {
                count(v);
                announce("");
              }}
            />
          );
        break;
      case "PricingCard":
        if (shop)
          return (
            <PricingCard
              title="Studio edition"
              price="$24"
              features={["Digital download", "Lifetime access"]}
              action="Add to cart"
              onPress={add}
            />
          );
        break;
      case "CartButton":
        if (shop) return <CartButton label={"Add " + total} onPress={add} />;
        break;
      case "ConfirmButton":
        if (shop)
          return (
            <ConfirmButton
              label={"Confirm " + total}
              onConfirm={() => announce("Demo order confirmed · " + total)}
            />
          );
        break;
      case "PromptForge":
        if (!studio) break;
        return (
          <PromptForge
            label="New scene"
            onPress={() => {
              changeScene((n) => n + 1);
              generate(1);
              announce("Scene " + (scene + 1) + " ready");
            }}
          />
        );
      case "TemperatureFlame":
        if (studio)
          return (
            <TemperatureFlame
              label="Warmth"
              value={heat}
              onValueChange={adjust}
            />
          );
        break;
      case "Aperture":
        return (
          <Aperture
            label="Next frame"
            onPress={() => {
              generate((n) => n + 1);
              announce("Frame " + (take + 1) + " ready");
            }}
          />
        );
      case "DownloadButton":
        if (studio) return <DownloadButton label="Save SVG" onPress={save} />;
        break;
      case "AgentBloom":
        if (has("ChatComposer"))
          return (
            <AgentBloom
              label={chat ? "Received" : "Ready"}
              detail={chat || "Send a local test message"}
              status={chat ? "complete" : "idle"}
            />
          );
        if (studio)
          return (
            <AgentBloom
              status="complete"
              label={"Frame " + take}
              detail={"Warmth " + heat + "% · " + palette[2] + " highlight"}
            />
          );
        break;
      case "SearchInput":
        if (has("DataTable"))
          return (
            <SearchInput
              label="Search day or amount"
              value={query}
              onValueChange={(v) => {
                search(v);
                go(1);
              }}
            />
          );
        break;
      case "Pagination":
        if (has("DataTable"))
          return (
            <Pagination
              total={Math.max(1, Math.ceil(filtered.length / 4))}
              value={page}
              onValueChange={go}
            />
          );
        break;
      case "DataTable":
        return (
          <DataTable
            headers={["Day", "Revenue"]}
            rows={
              rows.length
                ? rows.map(([day, amount]) => [day, dollars(amount)])
                : [["No matches", "—"]]
            }
          />
        );
      case "Stat":
        if (shop) return <Stat label="Subtotal" amount={total} />;
        if (has("DataTable"))
          return (
            <Stat
              label={query ? "Matching revenue" : "Weekly revenue"}
              amount={dollars(filtered.reduce((sum, row) => sum + row[1], 0))}
            />
          );
        if (wellness)
          return <Stat label="Bedtime routine" amount={progress + "%"} />;
        break;
      case "Checklist":
        if (wellness)
          return (
            <Checklist items={rituals} value={done} onValueChange={check} />
          );
        break;
      case "Countdown":
        if (wellness)
          return (
            <Countdown
              seconds={60}
              onComplete={() => {
                check((prev) => (prev.includes(1) ? prev : [...prev, 1]));
                announce("Breathing exercise complete");
              }}
            />
          );
        break;
      case "VineProgress":
        if (wellness)
          return <VineProgress label="Wind down" value={progress} />;
        break;
    }
    const Demo = examples[name as keyof typeof examples];
    return <Demo onAction={action} />;
  }
  const order = has("DataTable")
    ? ["Stat", "SearchInput", "DataTable", "Pagination"]
    : wellness
      ? ["Stat", "VineProgress", "Checklist", "Countdown"]
      : shop
        ? ["PricingCard", "NumberInput", "Stat", "CartButton", "ConfirmButton"]
        : names;
  const ordered = [...new Set([...order.filter(has), ...names])];
  return (
    <>
      {studio && (
        <svg
          className="scene-frame"
          preserveAspectRatio="xMidYMid slice"
          ref={frame}
          viewBox="0 0 800 250"
          role="img"
          aria-label={"Landscape frame " + take}
        >
          <defs>
            <linearGradient id="scene-sky" x2="0" y2="1">
              <stop stopColor={palette[0]} />
              <stop offset="1" stopColor={palette[2]} />
            </linearGradient>
          </defs>
          <rect width="800" height="250" fill="url(#scene-sky)" />
          <rect width="800" height="250" fill="#ff641e" opacity={heat / 260} />
          <circle
            cx={400 + 210 * Math.sin(scene * 1.9 + (take - 1) * 0.25)}
            cy={100 + 30 * Math.cos(take)}
            r={32 + heat * 0.38}
            fill="#fff4d3"
          />
          {Array.from({ length: 8 }, (_, i) => (
            <path
              key={i}
              stroke={palette[2]}
              strokeWidth=".55"
              fill={palette[0]}
              fillOpacity={0.3 + i * 0.09}
              d={
                "M0 250 " +
                Array.from({ length: 201 }, (_, k) => {
                  const x = k * 4;
                  return (
                    "L" +
                    x +
                    " " +
                    Math.round(
                      122 +
                        i * 15 +
                        26 *
                          Math.sin(
                            x / 95 + scene + (take - 1) * 0.12 + i * 0.6,
                          ) +
                        11 * Math.cos(x / 35 + i) +
                        4 * Math.sin(x / 12 + i + scene),
                    )
                  );
                }).join(" ") +
                " L800 250Z"
              }
            />
          ))}
        </svg>
      )}
      <div className="scene-parts" data-studio={studio}>
        {ordered.map((name) => (
          <div
            key={name}
            data-part={name}
            style={
              {
                "--timing":
                  motion.find((m) => m.name === name)?.durationMs + "ms",
              } as React.CSSProperties
            }
          >
            {render(name)}
          </div>
        ))}
      </div>
      <div role="status" className="scene-status">
        {(form && has("Alert") ? "Local demo only" : message) ||
          (studio
            ? "Explore the landscape with the controls above."
            : wellness
              ? "Finish the breathing timer to check off a step."
              : has("DataTable") && has("SearchInput")
                ? "Filter by day or amount."
                : "Try the controls above.")}
      </div>
    </>
  );
}
