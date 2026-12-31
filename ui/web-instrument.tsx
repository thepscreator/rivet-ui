import React, { useRef, useEffect, useState } from "react";
import { model, picture, useFilm, type Input } from "./instrument.js";
function draw(c: CanvasRenderingContext2D, p: Input, t: number, m: number) {
  const { bg, light, shapes } = picture(p, t, m);
  c.setTransform(2, 0, 0, 2, 0, 0);
  const wash = c.createRadialGradient(128, 20, 2, 140, 60, 170);
  wash.addColorStop(0, light);
  wash.addColorStop(1, bg);
  c.fillStyle = wash;
  c.fillRect(0, 0, 280, 116);
  for (const { x, y, w, h, c: color, a, r, edge, alpha, text } of shapes) {
    c.save();
    c.translate(x, y);
    c.rotate(a);
    c.globalAlpha = alpha;
    c.fillStyle = c.strokeStyle = color;
    if (text) {
      c.font = "bold " + h + "px system-ui";
      c.textAlign = "center";
      c.textBaseline = "middle";
      c.fillText(text, 0, 0);
    } else {
      c.beginPath();
      if (r === 999) c.ellipse(0, 0, w / 2, h / 2, 0, 0, Math.PI * 2);
      else c.roundRect(-w / 2, -h / 2, w, h, r);
      if (edge) {
        c.lineWidth = edge;
        c.stroke();
      } else {
        c.fill();
        if (w >= 13 && h >= 10) {
          const sheen = c.createLinearGradient(
            -w * 0.3,
            -h * 0.5,
            w * 0.25,
            h * 0.5,
          );
          sheen.addColorStop(0, "#ffffff73");
          sheen.addColorStop(0.35, "#ffffff00");
          sheen.addColorStop(0.92, "#18123542");
          sheen.addColorStop(1, "#fff7");
          c.fillStyle = sheen;
          c.fill();
        }
      }
    }
    c.restore();
  }
}
export function Instrument(p: Input) {
  const { k, v, max, read, caption } = model(p);
  const { label, disabled, change } = p;
  const canvas = useRef<HTMLCanvasElement>(null);
  const [reduce, update] = useState(false);
  useEffect(() => {
    const q = matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => update(q.matches);
    sync();
    q.addEventListener("change", sync);
    return () => q.removeEventListener("change", sync);
  }, []);
  const press = useFilm(p, reduce, (t, m) => {
    const c = canvas.current?.getContext("2d");
    if (c) draw(c, p, t, m);
  });
  const art = <canvas aria-hidden ref={canvas} width={560} height={232} />;
  const row = (
    <span className="rv-leg">
      <span>{label}</span>
      <b>{caption}</b>
    </span>
  );
  const button = (name: string, content: string, i: number, off = false) => (
    <button
      type="button"
      key={i}
      aria-label={name}
      aria-pressed={k === "pick" ? i === v : undefined}
      disabled={disabled || off}
      onClick={() => change?.(i)}
    >
      {content}
    </button>
  );
  if (k === "pick")
    return (
      <div className="rv-print" role="group" aria-label={label}>
        {art}
        <span className="rv-leg">
          {p.items!.map((item, i) => button(item, item, i))}
        </span>
      </div>
    );
  if (k === "step")
    return (
      <div className="rv-print" role="group" aria-label={label}>
        {art}
        <span className="rv-leg">
          {button("Decrease " + label, "−", v - 1, v === 0)}
          <output>
            {label} · {caption}
          </output>
          {button("Increase " + label, "+", v + 1, v === max)}
        </span>
      </div>
    );
  if (k === "slide")
    return (
      <label className="rv-print">
        {art}
        {row}
        <input
          aria-label={label}
          type="range"
          aria-valuetext={p.valueText}
          value={v}
          min={0}
          max={100}
          disabled={disabled}
          onChange={(e) => change?.(e.target.valueAsNumber)}
        />
      </label>
    );
  if (read)
    return (
      <div
        className="rv-print"
        role={k === "level" ? "meter" : "progressbar"}
        aria-label={label}
        aria-valuemin={0}
        aria-valuenow={v}
        aria-valuemax={max}
        aria-valuetext={caption}
      >
        {art}
        {row}
        <span className="rv-fill" style={{ width: (v / max) * 100 + "%" }} />
      </div>
    );
  const binary = k === "toggle" || k === "check";
  return (
    <button
      className="rv-print"
      type="button"
      role={binary ? (k === "check" ? "checkbox" : "switch") : undefined}
      aria-checked={binary ? !!v : undefined}
      aria-expanded={k === "reveal" ? !!v : undefined}
      aria-label={k === "type" ? label + " " + p.text : undefined}
      disabled={disabled}
      onClick={press}
    >
      {art}
      {row}
      {k === "reveal" && !!v && <span className="rv-note">{p.detail}</span>}
    </button>
  );
}
