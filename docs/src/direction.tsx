import React, { useState, useMemo, useEffect } from "react";
import { ArrowUpRight, Copy, Check, RotateCcw } from "lucide-react";
import { library, plan, type Brief } from "../../mcp/design";
import { link } from "./routes";
import "./direction.css";
import { LivePreview } from "./live-preview";

const briefs = {
  Cinema: "Cinematic AI video generation studio",
  Finance: "Dense financial dashboard for tracking daily revenue",
  Wellness: "Calm wellness app for tracking sleep and meditation",
};
const targets = { next: "Next.js", vite: "Vite", native: "React Native" };

// Build a different engraved orbit for each collection with one SVG path.
function Orbit({ seed }: { seed: number }) {
  const path = useMemo(() => {
    const lines = [];
    for (let i = 0; i < 96; i++) {
      const theta = (2 * Math.PI * i) / 96;
      const radius = 42 + 13 * Math.sin(theta * (3 + (seed % 6)));
      const x = (radius * Math.cos(theta)).toFixed(2);
      const y = (radius * Math.sin(theta)).toFixed(2);
      const axes = "80 " + (22 + seed * 3) + " " + (i * 3.75 + seed * 11);
      const angle = theta + (seed * 11 * Math.PI) / 180;
      const dx = +(160 * Math.cos(angle)).toFixed(2);
      const dy = +(160 * Math.sin(angle)).toFixed(2);
      lines.push(
        `M${x} ${y}a${axes} 1 0 ${dx} ${dy}a${axes} 1 0 ${-dx} ${-dy}`,
      );
    }
    return lines.join("");
  }, [seed]);
  return (
    <svg aria-hidden="true" viewBox="-220 -220 440 440">
      <path d={path} fill="none" stroke="currentColor" strokeWidth=".85" />
    </svg>
  );
}

export default function Direction() {
  const [brief, write] = useState(briefs.Cinema);
  const [collection, choose] = useState("");
  const [platform, target] = useState<keyof typeof targets>("next");
  const [reduced, reduce] = useState(
    () => matchMedia("(prefers-reduced-motion: reduce)").matches,
  );
  const [copy, report] = useState({ text: "", failed: false });
  const [run, replay] = useState(0);
  useEffect(() => {
    if (!copy.text || copy.failed) return;
    const timer = setTimeout(() => report({ text: "", failed: false }), 2400);
    return () => clearTimeout(timer);
  }, [copy]);
  const result = useMemo(() => {
    const input: Brief = {
      brief: brief.trim(),
      platform,
      collection: collection || undefined,
      reducedMotion: reduced,
      limit: 5,
    };
    return plan("compose_interface", input);
  }, [brief, platform, collection, reduced]);
  if (!("layout" in result)) return null;
  const { direction: d, layout, motion } = result;
  const seed = library.collections.findIndex((t) => t.name === d.collection);
  const [base, ink, accent] = d.palette;
  const prompt = [
    `Build this ${targets[platform]} interface with @thepscreator/rivet-ui${platform === "native" ? "/native" : " and import @thepscreator/rivet-ui/styles.css once"}.`,
    brief.trim(),
    `${d.collection} collection. Surface ${base}, text ${ink}, accent ${accent}. Type ${d.typography}. ${d.composition}`,
    ...layout.map((item, i) => {
      const m = motion[i];
      return `${item.section} — ${item.name} (${item.purpose}). ${m.trigger} → ${m.treatment} (${m.durationMs} ms).`;
    }),
    reduced
      ? "Use immediate updates without animation."
      : "Respect reduced motion preferences and preserve focus.",
    "Verify props and recipes with Rivet MCP or https://rivetui.pratham.si/llms.txt before implementation.",
  ].join("\n");
  const valid = !!brief.trim();
  const copied = copy.text === prompt;
  const longest = Math.max(...motion.map((m) => m.durationMs), 1);
  return (
    <>
      <div className="direction-desk">
        <div className="brief-controls">
          <label htmlFor="product-brief">What are you building?</label>
          <textarea
            id="product-brief"
            rows={2}
            maxLength={320}
            placeholder="Describe a screen and how it should feel"
            value={brief}
            onChange={(e) => write(e.target.value)}
          />
          <div className="brief-examples">
            {Object.entries(briefs).map(([label, value]) => (
              <button
                key={label}
                aria-pressed={brief === value}
                onClick={() => write(value)}
              >
                {label}
              </button>
            ))}
          </div>
          <label>
            Collection
            <select value={collection} onChange={(e) => choose(e.target.value)}>
              <option value="">Automatic</option>
              {library.collections.map((t) => (
                <option key={t.name}>{t.name}</option>
              ))}
            </select>
          </label>
          <label>
            Platform
            <select
              value={platform}
              onChange={(e) => target(e.target.value as keyof typeof targets)}
            >
              {Object.entries(targets).map(([key, label]) => (
                <option key={key} value={key}>
                  {label}
                </option>
              ))}
            </select>
          </label>
          <label>
            Reduced motion
            <input
              type="checkbox"
              checked={reduced}
              onChange={(e) => reduce(e.target.checked)}
            />
          </label>
          {valid && (
            <a className="preview-jump" href="#live-preview">
              Try live preview ↓
            </a>
          )}
          <button
            className="pill"
            disabled={!valid}
            onClick={async () => {
              try {
                await navigator.clipboard.writeText(prompt);
                report({ text: prompt, failed: false });
              } catch {
                report({ text: prompt, failed: true });
              }
            }}
          >
            {copied && !copy.failed ? (
              <>
                <Check size={16} />
                Plan copied
              </>
            ) : (
              <>
                <Copy size={16} />
                Copy plan for agent
              </>
            )}
          </button>
          {copied && copy.failed ? (
            <textarea
              aria-label="Plan to copy manually"
              readOnly
              value={prompt}
              onFocus={(e) => e.target.select()}
              autoFocus
            />
          ) : (
            <small>Your brief stays in this browser.</small>
          )}
        </div>
        {valid ? (
          <div
            className="score"
            data-still={reduced}
            style={
              {
                "--paper": base,
                "--print": ink,
                "--foil": accent,
              } as React.CSSProperties
            }
          >
            <div className="score-cover">
              <Orbit seed={seed} />
              <span>Collection / {String(seed + 1).padStart(2, "0")}</span>
              <h3 aria-live="polite">{d.collection}</h3>
              <p>{d.composition}</p>
            </div>
            <div className="score-key">
              {d.palette.map((color) => (
                <span key={color}>
                  <i style={{ background: color }} />
                  {color}
                </span>
              ))}
            </div>
            <div className="score-head">
              <span>Components</span>
              <button
                disabled={longest === 1}
                onClick={() => replay((n) => n + 1)}
              >
                {longest === 1 ? "Still" : "Replay timing"}
                {longest > 1 && <RotateCcw size={13} />}
              </button>
            </div>
            {motion.map((m) => (
              <a
                href={link(m.name)}
                key={m.name}
                title={library.profiles[m.name].purpose}
              >
                <span>
                  {m.name} <ArrowUpRight size={13} />
                </span>
                <i aria-hidden="true">
                  <b
                    key={[run, seed, m.durationMs].join("-")}
                    style={{
                      width: (100 * m.durationMs) / longest + "%",
                      animationDuration: m.durationMs + "ms",
                    }}
                  />
                </i>
                <small>{m.durationMs} ms</small>
              </a>
            ))}
          </div>
        ) : (
          <p>Enter a brief or choose an example to see your plan.</p>
        )}
      </div>
      {valid && (
        <LivePreview
          platform={platform}
          onPlatform={target}
          brief={brief.trim()}
          presets={briefs}
          onBrief={write}
          palette={d.palette}
          collection={d.collection}
          radius={library.collections[seed].radius}
          native={platform === "native"}
          reduced={reduced}
          layout={layout}
          motion={motion}
        />
      )}
    </>
  );
}
