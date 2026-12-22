import React from "react";
import type {
  BoxProps,
  TxtProps,
  TapProps,
  EditProps,
  GridProps,
  MotionProps,
  BarProps,
} from "./primitives.js";
export function Box({ kind, children }: BoxProps) {
  return <div className={"rv-box rv-" + kind}>{children}</div>;
}
export function Txt({ kind, children }: TxtProps) {
  return <span className={"rv-txt rv-" + (kind ?? "normal")}>{children}</span>;
}
export function Tap(p: TapProps) {
  return (
    <button
      type="button"
      disabled={p.disabled}
      aria-label={p.label}
      aria-pressed={p.selected}
      className={
        "rv-tap" +
        (p.primary ? " rv-hot" : "") +
        (p.effect ? " rv-hover-" + p.effect : "")
      }
      style={
        p.color
          ? {
              backgroundColor: p.color,
              color: "white",
              textShadow: "0 1px 3px #000",
              outline: p.selected ? "2px solid currentColor" : undefined,
              boxShadow: p.selected
                ? "0 0 0 4px var(--rv-text,#222)"
                : undefined,
            }
          : undefined
      }
      onPointerEnter={() => p.onHover?.(true)}
      onPointerLeave={() => p.onHover?.(false)}
      onFocus={() => p.onHover?.(true)}
      onBlur={() => p.onHover?.(false)}
      onClick={p.onPress}
    >
      {p.children}
    </button>
  );
}
export function Edit(p: EditProps) {
  const props = {
    className: "rv-edit",
    "aria-label": p.label,
    placeholder: p.label,
    value: p.value,
    maxLength: p.limit,
    disabled: p.disabled,
    onChange: (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      p.onEdit(e.target.value),
  };
  return p.multiline ? (
    <textarea rows={4} {...props} />
  ) : (
    <input
      {...props}
      type={p.secret ? "password" : "text"}
      inputMode={p.numeric ? "numeric" : undefined}
      autoComplete={p.numeric ? "one-time-code" : undefined}
    />
  );
}
export function Segment() {
  return <span className="rv-rule" />;
}
export function Motion({ children, effect }: MotionProps) {
  return <div className={"rv-motion rv-" + effect}>{children}</div>;
}
export function Busy() {
  return <span className="rv-busy" role="progressbar" aria-label="Loading" />;
}
export function Bar({ fraction, muted }: BarProps) {
  return (
    <div className={"rv-bar" + (muted ? " rv-placeholder" : "")}>
      <div style={{ width: fraction * 100 + "%" }} />
    </div>
  );
}
export function Grid({ headers, rows }: GridProps) {
  return (
    <div className="rv-grid">
      <table>
        <thead>
          <tr>
            {headers.map((s, i) => (
              <th key={i}>{s}</th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((r, i) => (
            <tr key={i}>
              {r.map((s, j) => (
                <td key={j}>{s}</td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
export function Glyph({
  name,
  active,
}: {
  name: "heart" | "bookmark" | "bell";
  active?: boolean;
}) {
  return (
    <svg
      aria-hidden
      width="19"
      height="19"
      viewBox="0 0 24 24"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinejoin="round"
      fill={active ? "currentColor" : "none"}
    >
      <path
        d={
          {
            heart: "M12 21 3 12C-2 5 7 0 12 6 17 0 26 5 21 12Z",
            bookmark: "M5 3H19V21L12 16 5 21Z",
            bell: "M3 17Q6 14 6 9A6 6 0 0 1 18 9Q18 14 21 17ZM10 20Q12 23 14 20",
          }[name]
        }
      />
    </svg>
  );
}
