import React, { useState, useRef } from "react";
import {
  colors,
  type ArtProps,
  type SurfaceProps,
  type EntryProps,
  type TrackProps,
} from "./primitives.js";
export function Artwork(p: ArtProps) {
  const frame = useRef<HTMLSpanElement>(null);
  function replay() {
    if (!p.disabled)
      for (const animation of frame.current?.getAnimations?.({
        subtree: true,
      }) ?? []) {
        animation.currentTime = 0;
        animation.play();
      }
  }
  return (
    <button
      type="button"
      disabled={p.disabled}
      onClick={() => {
        replay();
        p.onPress();
      }}
      onPointerEnter={(e) => {
        if (e.pointerType === "mouse") replay();
      }}
      onFocus={(e) => {
        if (e.currentTarget.matches(":focus-visible")) replay();
      }}
      className={"rv-art " + (p.large ? "rv-scene" : "rv-glyph")}
    >
      <span ref={frame} className="rv-layerbox" aria-hidden>
        {p.layers.map(
          ([x, y, w, h, r, round, c, dx, dy, angle, size, delay], i) => {
            const color = p.large
              ? Math.abs(c) === 1 && p.accent
                ? p.accent
                : colors[Math.abs(c) - 1]
              : (p.accent ?? "currentColor");
            return (
              <span
                key={i}
                style={
                  {
                    left: x - w / 2,
                    top: y - h / 2,
                    width: w,
                    height: h,
                    borderRadius: round,
                    backgroundColor: c < 0 ? "transparent" : color,
                    border: c < 0 ? "1.7px solid " + color : undefined,
                    transform: "rotate(" + r + "deg)",
                    "--rv-to": `translate(${dx}px,${dy}px) rotate(${r + angle}deg) scale(${size / 100})`,
                    animationDelay: delay * (p.large ? 11 : 6) + "ms",
                  } as React.CSSProperties
                }
              />
            );
          },
        )}
      </span>
      <span>{p.label}</span>
    </button>
  );
}
export function Surface(p: SurfaceProps) {
  const ref = useRef<HTMLButtonElement>(null);
  function move(e: React.PointerEvent<HTMLButtonElement>) {
    const el = ref.current;
    if (
      !el ||
      p.disabled ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    )
      return;
    const rect = el.getBoundingClientRect();
    const x = (e.clientX - rect.left) / rect.width - 0.5,
      y = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty(
      "--rv-t",
      p.kind === "magnet"
        ? `translate(${x * 24}px,${y * 18}px)`
        : `perspective(540px) rotateX(${-y * 20}deg) rotateY(${x * 24}deg)`,
    );
    el.style.setProperty("--rv-x", (x + 0.5) * 100 + "%");
    el.style.setProperty("--rv-y", (y + 0.5) * 100 + "%");
  }
  function reset() {
    ref.current?.removeAttribute("style");
  }
  return (
    <button
      ref={ref}
      type="button"
      className={"rv-surface rv-" + p.kind}
      disabled={p.disabled}
      onClick={p.onPress}
      onPointerMove={move}
      onPointerDown={move}
      onPointerLeave={reset}
      onPointerUp={reset}
      onPointerCancel={reset}
      onBlur={reset}
    >
      <span>
        <strong>{p.title}</strong>
        {p.detail && <small>{p.detail}</small>}
      </span>
    </button>
  );
}
export function Track(p: TrackProps) {
  return (
    <input
      className="rv-slider"
      type="range"
      aria-valuetext={p.valueText}
      min={0}
      max={100}
      value={p.value}
      aria-label={p.label}
      disabled={p.disabled}
      onChange={(e) => p.change(+e.target.value)}
    />
  );
}
export function Entry({ mode, delay, children }: EntryProps) {
  return (
    <div
      className={"rv-enter rv-enter-" + mode}
      style={{ animationDelay: delay + "ms" }}
    >
      {children}
    </div>
  );
}
export function useReduced() {
  const [reduced, set] = useState(true);
  React.useEffect(() => {
    const query = window.matchMedia("(prefers-reduced-motion: reduce)");
    function sync() {
      set(query.matches);
    }
    sync();
    query.addEventListener("change", sync);
    return () => query.removeEventListener("change", sync);
  }, []);
  return reduced;
}
