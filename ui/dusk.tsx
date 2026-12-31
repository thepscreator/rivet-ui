import React, { useEffect, useRef } from "react";
import type { DuskProps } from "./optics.js";

// Artwork lives in a 300 × 112 coordinate system. Cache both prints per instance.
const clamp = (x: number) => Math.max(0, Math.min(1, x));
type Context = CanvasRenderingContext2D;
function disc(c: Context, x: number, y: number, r: number) {
  c.beginPath();
  c.arc(x, y, r, 0, Math.PI * 2);
  c.fill();
}
function printScene(night: boolean) {
  const sheet = document.createElement("canvas");
  sheet.width = 900;
  sheet.height = 336;
  const c = sheet.getContext("2d")!;
  c.scale(3, 3);
  const sky = c.createLinearGradient(0, 0, 0, 77);
  const stops = night
    ? ["#080d32", "#263382", "#8972d2", "#ffa38a"]
    : ["#f4653a", "#ff9957", "#ffdf93", "#fffac2"];
  stops.forEach((s, i) => sky.addColorStop(i / 3, s));
  c.fillStyle = sky;
  c.fillRect(0, 0, 300, 112);
  if (night) {
    for (let i = 1; i < 86; i++) {
      const x = (i * 137.51) % 300,
        y = (i * i * 3.89) % 53;
      c.fillStyle = i % 3 ? "#fff9dc" : "#b8cbff";
      disc(c, x, y, i % 9 ? 0.52 : 1.1);
      if (i % 9 === 0) {
        c.fillRect(x - 0.28, y - 3, 0.56, 6);
        c.fillRect(x - 3, y - 0.28, 6, 0.56);
      }
    }
  } else {
    c.fillStyle = "#fff4c38c";
    for (let i = 1; i <= 11; i++)
      c.fillRect(
        (i * 71) % 280,
        14 + ((i * 21) % 39),
        16 + ((i * 7) % 45),
        i % 2 ? 1.5 : 0.6,
      );
    c.strokeStyle = "#742c26";
    c.lineWidth = 1.25;
    for (const [x, y, k] of [
      [155, 26, 1],
      [176, 18, 0.67],
      [189, 30, 0.5],
    ]) {
      c.beginPath();
      c.moveTo(x - 7 * k, y - 4 * k);
      c.quadraticCurveTo(x, y - 3 * k, x, y + 2 * k);
      c.quadraticCurveTo(x + 2 * k, y - 3 * k, x + 7 * k, y - 4 * k);
      c.stroke();
    }
  }
  // Cut ridgelines and snowcaps, then mirror the sky into wind-broken water.
  const ridges = [
    "M0 54L35 39L64 54L110 24L145 51L168 40L204 59L246 35L300 61V80H0Z",
    "M0 25L14 37L42 47L72 59L104 52L134 64L191 49L211 34L222 38L242 24L266 44L300 29V79H0Z",
    "M0 42L24 48L62 65L94 67L135 75L170 70L213 65L239 49L266 52L300 34V80H0Z",
  ];
  const colors = night
    ? ["#6557a2", "#322e6a", "#141a48"]
    : ["#fc9862", "#d95838", "#842938"];
  ridges.forEach((d, i) => {
    c.fillStyle = colors[i];
    c.fill(new Path2D(d));
    if (!i) {
      c.fillStyle = night ? "#dae0ff" : "#fff5c7";
      c.fill(new Path2D("M86 40L110 24L130 40L114 34L111 38L105 34Z"));
    }
  });
  c.fillStyle = night ? "#070d2e" : "#441e32";
  for (let i = 0; i < 99; i++) {
    const x = (i * 137) % 300,
      h = Math.max(0, Math.abs(x - 145) - 62) * (0.22 + (i % 7) * 0.036);
    c.beginPath();
    c.moveTo(x - 6, 77);
    c.lineTo(x, 77 - h);
    c.lineTo(x + 6, 77);
    c.fill();
  }
  for (let y = 76; y < 112; y++) {
    const dx = Math.sin(y * 78) * (y - 75) * 0.19;
    c.drawImage(sheet, 0, (151 - y) * 3, 900, 3, dx - 7, y, 314, 1);
    c.fillStyle = night ? "#324da65e" : "#ff854c61";
    c.fillRect(0, y, 300, 1);
    c.fillStyle = night ? "#adceffad" : "#ffedb2ba";
    c.fillRect((y * 97) % 300, y, y % 23, 0.55);
  }
  return sheet;
}
function paint(c: Context, prints: HTMLCanvasElement[], p: number) {
  c.setTransform(3, 0, 0, 3, 0, 0);
  const x = 57 + p * 186,
    y = 49 - 14 * Math.sin(p * Math.PI);
  // Each fluted strip catches the moving boundary at a slightly different angle.
  for (let i = 0; i < 300; i += 3) {
    const d = i - (380 * p - 40),
      strength = clamp(1 - Math.abs(d) / 40);
    const shift = strength * 11 * Math.sin(d * 0.21);
    const source = prints[d < 0 ? 1 : 0];
    c.drawImage(
      source,
      i * 3,
      0,
      9,
      336,
      i,
      -Math.abs(shift) + shift,
      3,
      112 + Math.abs(shift) * 2,
    );
    if (strength) {
      c.fillStyle = `rgba(255,241,205,${strength * (i % 6 ? 0.34 : 0.11)})`;
      c.fillRect(i, 0, 1, 112);
    }
  }
  // A meteor crosses the night side as the last daylight folds away.
  const t = clamp((p - 0.48) * 2);
  if (t > 0 && t < 1) {
    const mx = 154 - 110 * t,
      my = 4 + 40 * t;
    const trail = c.createLinearGradient(mx, my, mx + 36, my - 13);
    trail.addColorStop(0, "#fff");
    trail.addColorStop(1, "#fff0");
    c.globalAlpha = Math.sin(Math.PI * t);
    c.fillStyle = trail;
    c.beginPath();
    c.moveTo(mx, my - 1);
    c.lineTo(mx + 36, my - 13);
    c.lineTo(mx, my + 1);
    c.fill();
    disc(c, mx, my, 1.35);
    c.globalAlpha = 1;
  }
  c.fillStyle = "#fffada";
  for (let i = 0; i < 14; i++)
    c.fillRect(
      x + Math.sin(i * 16 + p * 13) * 6 - 14 + i * 0.61,
      77 + i * 2,
      29 - i * 1.6,
      1,
    );
  const light = c.createRadialGradient(x, y, 16, x, y, 49);
  light.addColorStop(
    0,
    `rgba(${255 - 36 * p},${249 - 10 * p},${148 + 107 * p},${0.9 - 0.16 * p})`,
  );
  light.addColorStop(1, "#fff0a000");
  c.fillStyle = light;
  disc(c, x, y, 49);
  c.save();
  c.translate(x, y);
  c.fillStyle = "#ffffff30";
  disc(c, 0, 0, 35);
  c.strokeStyle = "#fffbd6b5";
  c.lineWidth = 0.9;
  c.stroke();
  c.fillStyle = "#ffffed";
  disc(c, 0, 0, 27);
  c.clip();
  c.fillStyle = "#1b2456";
  disc(c, 54 - 43 * p, -10 * p, 26);
  c.restore();
}
export function Dusk({
  value,
  set,
  label,
  disabled,
  onProgressChange,
}: DuskProps) {
  const progress = useRef(onProgressChange);
  useEffect(() => {
    progress.current = onProgressChange;
  }, [onProgressChange]);
  const canvas = useRef<HTMLCanvasElement>(null);
  const motion = useRef<(to: number, instant?: boolean) => void>(() => {});
  const drag = useRef<{
    x: number;
    start: number;
    pos: number;
    id: number;
  } | null>(null);
  const pos = useRef(+value);
  useEffect(() => {
    const c = canvas.current?.getContext("2d");
    if (!c) return;
    const prints = [printScene(false), printScene(true)];
    const reduce = matchMedia("(prefers-reduced-motion: reduce)");
    let frame = 0;
    motion.current = (to, instant = false) => {
      cancelAnimationFrame(frame);
      const start = performance.now(),
        from = pos.current;
      function tick(time: number) {
        const t =
          instant || reduce.matches || from === to
            ? 1
            : clamp((time - start) / (310 + 440 * Math.abs(to - from)));
        pos.current = from + (to - from) * t * t * (3 - 2 * t);
        if (t === 1) pos.current = to;
        paint(c!, prints, pos.current);
        progress.current?.(pos.current);
        if (t < 1) frame = requestAnimationFrame(tick);
      }
      tick(start);
    };
    return () => cancelAnimationFrame(frame);
  }, []);
  useEffect(() => {
    drag.current = null;
    motion.current(+value);
  }, [value, disabled]);
  const skip = useRef(false);
  return (
    <button
      type="button"
      role="switch"
      aria-label={label}
      aria-checked={value}
      disabled={disabled}
      className="rv-dusk"
      onPointerDown={(e) => {
        if (e.button !== 0 || !e.isPrimary || disabled) return;
        skip.current = false;
        e.currentTarget.setPointerCapture(e.pointerId);
        drag.current = {
          x: e.clientX,
          start: pos.current,
          pos: pos.current,
          id: e.pointerId,
        };
      }}
      onPointerMove={(e) => {
        const d = drag.current;
        if (!d || d.id !== e.pointerId) return;
        const dx = e.clientX - d.x;
        if (Math.abs(dx) > 4) skip.current = true;
        if (skip.current) {
          d.pos = clamp(d.start + dx / (e.currentTarget.clientWidth * 0.62));
          motion.current(d.pos, true);
        }
      }}
      onPointerUp={(e) => {
        const d = drag.current;
        if (!d || d.id !== e.pointerId) return;
        drag.current = null;
        if (skip.current) {
          motion.current(+value);
          if (d.pos >= 0.5 !== value) set(!value);
        }
      }}
      onLostPointerCapture={() => {
        if (drag.current) {
          drag.current = null;
          motion.current(+value);
        }
      }}
      onClick={(e) => {
        if (!skip.current || !e.detail) set(!value);
        skip.current = false;
      }}
    >
      <canvas aria-hidden width="900" height="336" ref={canvas} />
    </button>
  );
}
