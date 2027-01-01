import React, { useState } from "react";
import { library, plan, type Brief } from "../../mcp/design";
import "./design-lab.css";

export function Profile({ name }: { name: string }) {
  const p = library.profiles[name];
  return (
    <div className="d-profile">
      <p>
        {p.idealFor[0]}. {p.avoidFor[0]}.
      </p>
      <p>
        Visual weight {p.visualWeight}/10 · {p.level} motion ({p.motion}/5) ·{" "}
        {p.interaction.frequency}
      </p>
      <p>
        Pair with{" "}
        {p.pairsWith.map((n) => (
          <a key={n} href={url(n)}>
            {n}{" "}
          </a>
        ))}{" "}
      </p>
      <p>Collection fit out of 10</p>
      <div className="d-scores">
        {Object.entries(p.collections)
          .sort((a, b) => b[1] - a[1])
          .map(([k, v]) => (
            <span key={k}>
              {k} <b>{v}</b>
            </span>
          ))}
      </div>
    </div>
  );
}
const url = (n: string) => "/components/" + n.toLowerCase() + "/";
export default function Lab() {
  const [brief, write] = useState("Cinematic AI video generation studio");
  const [theme, pick] = useState("");
  const [reduced, reduce] = useState(false);
  const [platform, target] = useState<"next" | "vite" | "native">("next");
  const input: Brief = {
    brief,
    collection: theme || undefined,
    reducedMotion: reduced,
    platform,
  };
  const result = plan("compose_interface", input);
  if (!("layout" in result)) return null;
  const { direction, layout, motion } = result;
  const [bg, ink, accent] = direction.palette;
  return (
    <div className="d-lab">
      <label>
        Product brief
        <input
          maxLength={320}
          value={brief}
          onChange={(e) => write(e.target.value)}
        />
      </label>
      <div className="d-options">
        <label>
          Collection
          <select value={theme} onChange={(e) => pick(e.target.value)}>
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
            onChange={(e) => target(e.target.value as typeof platform)}
          >
            <option value="next">Next.js</option>
            <option value="vite">Vite</option>
            <option value="native">React Native</option>
          </select>
        </label>
        <label>
          <input
            type="checkbox"
            checked={reduced}
            onChange={(e) => reduce(e.target.checked)}
          />{" "}
          Reduce motion
        </label>
      </div>
      <article style={{ backgroundColor: bg, color: ink }}>
        <div className="d-swatches">
          {direction.palette.map((c) => (
            <span key={c} title={c} style={{ backgroundColor: c }} />
          ))}
        </div>
        <strong style={{ color: accent }}>{direction.collection}</strong>
        <div>
          {direction.material} · {direction.density} layout
        </div>
        <div>{direction.composition}</div>
        <div className="d-line">
          {direction.typography} · Motion ≤ {direction.maxMotion}/5
        </div>
        {layout.map((item, i) => (
          <div className="d-part" key={item.name}>
            <a style={{ color: ink }} href={url(item.name)}>
              {item.name}
            </a>
            <span style={{ color: accent }}>{motion[i].durationMs} ms</span>
            <small>
              {item.section} · {item.binding} · {item.purpose}
            </small>
          </div>
        ))}
      </article>
      <details>
        <summary>Use this MCP request</summary>
        <pre>
          {JSON.stringify(
            { name: "rivet_compose_interface", arguments: input },
            null,
            2,
          )}
        </pre>
      </details>
    </div>
  );
}
