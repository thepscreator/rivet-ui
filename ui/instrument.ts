import { useState, useEffect, useRef } from "react";
export type Art = (pen: Pen, t: number, motion: number, text: string) => void;
export interface Input {
  label: string;
  valueText?: string;
  onReplay?: () => void;
  value?: number;
  disabled?: boolean;
  items?: readonly string[];
  completed?: number;
  change?: (v: number) => void;
  onPress?: () => void;
  detail?: string;
  text?: string;
  paint: Art;
  kind:
    | "toggle"
    | "check"
    | "step"
    | "action"
    | "flow"
    | "level"
    | "meter"
    | "slide"
    | "pick"
    | "type"
    | "reveal";
}
export const clamp = (t: number) => Math.min(1, Math.max(0, t));
export function model(p: Input) {
  const k = p.kind,
    max =
      k === "pick"
        ? 2
        : k === "step"
          ? 10
          : k === "flow"
            ? 3
            : ["slide", "level", "meter"].includes(k)
              ? 100
              : 1;
  const raw = k === "flow" ? p.completed : p.value;
  const v = Number.isFinite(raw) ? Math.round(clamp(raw! / max) * max) : 0;
  const read = k === "meter" || k === "flow" || k === "level";
  const action = k === "type" || k === "action";
  const caption =
    k === "flow"
      ? v === 3
        ? "Complete"
        : p.items![v]
      : k === "pick"
        ? p.items![v]
        : max === 100
          ? v + "%"
          : k === "step"
            ? String(v)
            : k === "reveal"
              ? v
                ? "Close"
                : "Inspect"
              : action
                ? k === "type"
                  ? "Replay"
                  : "↗"
                : v
                  ? "On"
                  : "Off";
  return { k, max, v, t: v / max, read, action, caption: p.valueText ?? caption };
}
// A normalized drawing space shared by the canvas and native views.
// All coordinates use centers. Angles are in radians.
export type Shape = {
  x: number;
  y: number;
  w: number;
  h: number;
  c: string;
  a: number;
  r: number;
  edge: number;
  alpha: number;
  text?: string;
};
export class Pen {
  shapes: Shape[] = [];
  bg = "#0e1225";
  light = "#5458bd";
  sky(bg: string, light: string) {
    this.bg = bg;
    this.light = light;
  }
  box(
    x: number,
    y: number,
    w: number,
    h: number,
    c: string,
    r = 0,
    a = 0,
    edge = 0,
    alpha = 1,
  ) {
    this.shapes.push({
      x,
      y,
      w: Math.max(0.01, w),
      h: Math.max(0.01, h),
      c,
      r,
      a,
      edge,
      alpha: clamp(alpha),
    });
  }
  oval(
    x: number,
    y: number,
    w: number,
    h: number,
    c: string,
    a = 0,
    edge = 0,
    alpha = 1,
  ) {
    this.box(x, y, w * 2, h * 2, c, 999, a, edge, alpha);
  }
  dot(x: number, y: number, r: number, c: string, alpha = 1) {
    this.oval(x, y, r, r, c, 0, 0, alpha);
  }
  line(
    x: number,
    y: number,
    u: number,
    v: number,
    c: string,
    w = 1,
    alpha = 1,
  ) {
    this.box(
      (x + u) / 2,
      (y + v) / 2,
      Math.hypot(x - u, y - v) + w,
      w,
      c,
      w,
      Math.atan2(v - y, u - x),
      0,
      alpha,
    );
  }
  glyph(
    text: string,
    x: number,
    y: number,
    h: number,
    c: string,
    a = 0,
    alpha = 1,
  ) {
    this.shapes.push({
      text,
      x,
      y,
      w: h * 1.6,
      h,
      c,
      a,
      r: 0,
      edge: 0,
      alpha: clamp(alpha),
    });
  }
}
export function picture(p: Input, t: number, m: number) {
  const pen = new Pen();
  p.paint(pen, t, m, p.text || "");
  return pen;
}
// A single finite clock per active interaction. Resting controls never run a loop.
// High-rate meter samples always use the latest value, without restarting a tween.
export function useFilm(
  p: Input,
  reduce: boolean,
  render: (t: number, m: number) => void,
) {
  const { t, action, read } = model(p);
  const [take, replay] = useState(0);
  const position = useRef(t),
    latest = useRef(render);
  latest.current = render;
  useEffect(() => {
    const from = position.current;
    const playing = action && take > 0 && !reduce;
    const duration =
      reduce || read || p.kind === "slide"
        ? 0
        : playing
          ? 1100
          : from !== t
            ? 660
            : 0;
    let frame = 0,
      start = 0;
    function draw(now: number) {
      if (!start) start = now;
      const u = duration ? clamp((now - start) / duration) : 1;
      const mix = u * u * (3 - 2 * u);
      position.current = from + (t - from) * mix;
      latest.current(
        playing ? mix : position.current,
        u === 1 ? 0 : Math.sin(u * Math.PI),
      );
      if (u < 1) frame = requestAnimationFrame(draw);
    }
    if (duration) frame = requestAnimationFrame(draw);
    else latest.current(t, 0);
    return () => {
      if (frame) cancelAnimationFrame(frame);
    };
  }, [p.paint, p.text, t, take, reduce, p.kind, action, read]);
  return () => {
    if (p.disabled) return;
    if (action) {
      replay((x) => x + 1);
      if (p.kind === "type") p.onReplay?.();
      else p.onPress?.();
    } else p.change?.(+!t);
  };
}
