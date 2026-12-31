import React from "react";
import {
  phases,
  type SkyProps,
  type PrismProps,
  type BloomProps,
} from "./optics.js";

export function Sky({ label, value, set, disabled, valueText }: SkyProps) {
  return (
    <label
      className="rv-sky"
      style={{ "--level": value } as React.CSSProperties}
    >
      <span aria-hidden className="rv-orb" />
      <span aria-hidden className="rv-tide" />
      <span className="rv-readout">
        <span>{label}</span>
        <b aria-hidden>{valueText ?? value}</b>
      </span>
      <span className="rv-track" aria-hidden>
        <i />
      </span>
      <input
        type="range"
        min={0}
        max={100}
        value={value}
        aria-label={label}
        aria-valuetext={valueText}
        disabled={disabled}
        onChange={(e) => set(e.currentTarget.valueAsNumber)}
      />
    </label>
  );
}
export function Prism({ label, items, value, set, disabled }: PrismProps) {
  return (
    <div
      role="group"
      aria-label={label}
      className="rv-prism"
      style={{ "--mode": value } as React.CSSProperties}
    >
      <div aria-hidden className="rv-silk" />
      <div className="rv-glass" aria-hidden />
      {items.map((item, i) => (
        <button
          type="button"
          key={i}
          disabled={disabled}
          aria-pressed={i === value}
          onKeyDown={(e) => {
            const direction =
              e.key === "ArrowLeft" ? -1 : e.key === "ArrowRight" ? 1 : 0;
            if (!direction) return;
            e.preventDefault();
            const next = (i + direction + items.length) % items.length;
            e.currentTarget.parentElement
              ?.querySelectorAll("button")
              [next]?.focus();
            set(next);
          }}
          onClick={() => set(i)}
        >
          {item}
        </button>
      ))}
    </div>
  );
}
export function Bloom({
  progress,
  label,
  status,
  detail,
  value,
  set,
  disabled,
}: BloomProps) {
  const [color, count, spread] = phases[status];
  return (
    <button
      type="button"
      className="rv-bloom"
      disabled={disabled}
      aria-expanded={value}
      data-phase={status}
      onClick={() => set(!value)}
      style={{ "--ink": color } as React.CSSProperties}
    >
      <svg viewBox="-80 -80 160 160" aria-hidden>
        <g key={status}>
          {Array.from({ length: count }, (_, i) => (
            <g
              key={i}
              opacity={
                progress === undefined || i * 100 < count * progress ? 1 : 0.18
              }
              transform={`rotate(${(360 * i) / count})`}
            >
              <ellipse
                cx="0"
                cy={-30 * spread}
                rx={14 + spread * 9}
                ry={33 + spread * 9}
                transform={`rotate(${spread * 29} 0 -25)`}
              />
              <path d="M0 -6Q-26 -45 0 -71" opacity=".42" />
              <circle cx="0" cy="-73" r="1.2" fill="currentColor" />
            </g>
          ))}
        </g>
      </svg>
      <span className="rv-bloom-title">
        {label}
        <small aria-live="polite">
          {status}
          {progress !== undefined && " " + progress + "%"}
        </small>
      </span>
      <span className="rv-bloom-detail" aria-hidden={!value}>
        {value ? detail : null}
      </span>
      <span className="rv-bloom-plus" aria-hidden>
        +
      </span>
    </button>
  );
}
export { Dusk } from "./dusk.js";
