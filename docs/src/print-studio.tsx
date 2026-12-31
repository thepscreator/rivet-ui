import React, { useEffect, useRef, useState } from "react";
import {
  AgentBloom,
  DownloadButton,
  HorizonDial,
  InkSwitch,
  PrismMixer,
  PrismSwitch,
} from "@thepscreator/rivet-ui";

const modes = ["Waves", "Bloom", "Orbit"] as const;
const { sin, cos, PI } = Math;
const tau = PI * 2;

// The visible paths are also the export. No screenshot or remote renderer.
function stroke(mode: number, u: number, d: number) {
  const points: string[] = [];
  const n = mode === 0 ? 160 : 240;
  for (let i = 0; i <= n; i++) {
    const t = i / n,
      a = t * tau;
    let x, y;
    if (mode === 0) {
      x = 600 * t - 40;
      const bend = sin(t * PI) ** 2;
      y =
        105 +
        210 * u +
        bend * (76 * sin(a * 1.3 + u * 4) + d * 43 * cos(a * 3.2 - u * 3));
    } else if (mode === 1) {
      const r =
        72 +
        72 * u +
        (12 + 36 * d) * sin(7 * a + u * 3.2) +
        12 * cos(3 * a - u);
      x = 260 + cos(a) * r;
      y = 206 + sin(a) * r;
    } else {
      const angle = u * PI * (0.45 + d * 0.9);
      const r = 178 + 17 * sin(3 * a + u * 5);
      const major = r * cos(a),
        minor = sin(a) * (47 + 42 * sin(u * PI));
      x = 260 + major * cos(angle) - minor * sin(angle);
      y = 206 + major * sin(angle) + minor * cos(angle);
    }
    points.push((i ? "L" : "M") + x.toFixed(1) + " " + y.toFixed(1));
  }
  return points.join("") + (mode ? "Z" : "");
}

export function PrintStudio() {
  const [mode, select] = useState(1);
  const [density, tune] = useState(65);
  const [heat, warm] = useState(70);
  const [mono, ink] = useState(false);
  const [sent, mark] = useState(false);
  const [drawn, draw] = useState(0);
  const [more, expand] = useState(false);
  const paper = useRef<SVGSVGElement>(null);
  const lines = 16 + Math.round(density * 0.64);
  const paths = React.useMemo(
    () =>
      Array.from({ length: lines }, (_, i) =>
        stroke(mode, i / (lines - 1), density / 100),
      ),
    [mode, lines, density],
  );
  const finished = drawn >= lines;
  const count = Math.min(drawn, lines);
  const percent = Math.floor((count / lines) * 100);
  const identity = modes[mode];
  const past = useRef(mode);
  useEffect(() => {
    const change = past.current !== mode;
    past.current = mode;
    if (!change || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      draw(lines);
      return;
    }
    let frame = 0;
    const start = performance.now();
    function next(now: number) {
      const n = Math.max(
        1,
        Math.min(lines, Math.ceil(((now - start) / 850) * lines)),
      );
      draw(n);
      if (n < lines) frame = requestAnimationFrame(next);
    }
    frame = requestAnimationFrame(next);
    return () => cancelAnimationFrame(frame);
  }, [mode, lines]);
  function choose(index: number) {
    if (index === mode) return;
    draw(0);
    select(index);
    mark(false);
  }
  function save() {
    if (!paper.current || !finished) return;
    const svg = paper.current.cloneNode(true) as SVGSVGElement;
    svg.removeAttribute("class");
    const url = URL.createObjectURL(
      new Blob([new XMLSerializer().serializeToString(svg)], {
        type: "image/svg+xml",
      }),
    );
    const link = document.createElement("a");
    link.download = "rivet-" + identity.toLowerCase() + "-" + lines + ".svg";
    link.href = url;
    link.click();
    setTimeout(() => URL.revokeObjectURL(url), 30000);
    mark(true);
  }
  const description =
    identity +
    " · " +
    count +
    " of " +
    lines +
    " lines · " +
    (mono ? "Black ink" : "Warmth " + heat + "%") +
    ". " +
    (sent
      ? "SVG download requested."
      : finished
        ? "Ready to export."
        : "Drawing the next layer.");
  return (
    <div className="print-lab">
      <div className="print-sheet">
        <svg
          ref={paper}
          role="img"
          aria-label={identity + " line study"}
          viewBox="0 0 520 412"
          width="1040"
          height="824"
          xmlns="http://www.w3.org/2000/svg"
        >
          <rect width="520" height="412" fill={mono ? "#f8f4ea" : "#100e22"} />
          <g
            fill="none"
            strokeWidth={mono ? 1.04 : 1.42}
            strokeLinejoin="round"
          >
            {paths.slice(0, count).map((path, i) => {
              const u = i / (lines - 1);
              const hue = (190 + heat * 1.75 + 82 * u) % 360;
              return (
                <path
                  key={i}
                  d={path}
                  stroke={
                    mono
                      ? "#1e1b26"
                      : "hsl(" + hue + ",96%," + (61 + 16 * cos(u * 4)) + "%)"
                  }
                />
              );
            })}
          </g>
        </svg>
        <div className="print-credit">
          <span>
            {identity} / {lines} lines
          </span>
          <DownloadButton
            label="Download SVG"
            onPress={save}
            disabled={!finished}
          />
        </div>
      </div>
      <div className="print-tools">
        <PrismSwitch
          label="Pattern"
          items={modes}
          value={mode}
          onValueChange={choose}
        />
        <HorizonDial
          label="Detail"
          value={density}
          valueText={lines + " lines"}
          onValueChange={(v) => {
            tune(v);
            mark(false);
          }}
        />
        <AgentBloom
          label={sent ? "SVG sent" : finished ? "Proof ready" : "Drawing"}
          detail={description}
          progress={percent}
          status={finished ? "complete" : "working"}
        />
        <button
          className="print-more"
          type="button"
          aria-expanded={more}
          onClick={() => expand(!more)}
        >
          {more ? "Hide ink settings" : "Adjust ink"}{" "}
          <span aria-hidden>{more ? "−" : "+"}</span>
        </button>
      </div>
      {more && (
        <div className="print-ink">
          <InkSwitch
            label="Black ink"
            value={mono}
            onValueChange={(v) => {
              ink(v);
              mark(false);
            }}
          />
          <PrismMixer
            label="Warmth"
            disabled={mono}
            value={heat}
            onValueChange={(v) => {
              warm(v);
              mark(false);
            }}
          />
        </div>
      )}
    </div>
  );
}
