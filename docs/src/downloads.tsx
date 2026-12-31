import React, { useEffect, useRef, useState } from "react";
import { Download, ChevronDown } from "lucide-react";

// npm point totals and last-month counts, checked on Dec 30, 2026.
const snapshot = {
  end: "2026-12-28",
  ui: { total: 680, month: 680 },
  mcp: { total: 254, month: 254 },
};
const format = new Intl.NumberFormat("en-US").format;
const date = new Intl.DateTimeFormat("en-US", {
  timeZone: "UTC",
  month: "short",
  day: "numeric",
  year: "numeric",
});

export function Downloads() {
  const [data, setData] = useState(snapshot);
  const ref = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const controller = new AbortController();
    fetch("/api/downloads", { signal: controller.signal })
      .then((res) => (res.ok ? res.json() : null))
      .then((d) => {
        if (
          d &&
          /^\d{4}-\d{2}-\d{2}$/.test(d.end) &&
          Number.isFinite(Date.parse(d.end)) &&
          d.end >= snapshot.end &&
          [d.ui, d.mcp].every(
            (r) =>
              Number.isSafeInteger(r?.month) &&
              Number.isSafeInteger(r?.total) &&
              r.month >= 0 &&
              r.total >= r.month,
          )
        )
          setData(d);
      })
      .catch(() => {}); // Keep the dated, verified snapshot on network errors.
    const close = (event: PointerEvent) => {
      if (ref.current && !ref.current.contains(event.target as Node))
        ref.current.open = false;
    };
    document.addEventListener("pointerdown", close);
    return () => {
      controller.abort();
      document.removeEventListener("pointerdown", close);
    };
  }, []);
  return (
    <details
      ref={ref}
      className="npm-count"
      onKeyDown={(e) => {
        if (e.key === "Escape") {
          e.currentTarget.open = false;
          e.currentTarget.querySelector("summary")?.focus();
        }
      }}
    >
      <summary>
        <Download />
        <strong>{format(data.ui.total + data.mcp.total)}</strong> npm downloads{" "}
        <ChevronDown />
      </summary>
      <div className="npm-report">
        <b>Downloads through {date.format(new Date(data.end))}</b>
        <table>
          <thead>
            <tr>
              <th>Package</th>
              <th>Total</th>
              <th>Last 30 days</th>
            </tr>
          </thead>
          <tbody>
            {(["ui", "mcp"] as const).map((key) => (
              <tr key={key}>
                <th scope="row">
                  <a
                    href={
                      "https://www.npmjs.com/package/@thepscreator/rivet-ui" +
                      (key === "ui" ? "" : "-mcp")
                    }
                  >
                    {key === "ui" ? "Rivet UI" : "MCP server"}
                  </a>
                </th>
                <td>{format(data[key].total)}</td>
                <td>{format(data[key].month)}</td>
              </tr>
            ))}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row">Combined</th>
              <td>{format(data.ui.total + data.mcp.total)}</td>
              <td>{format(data.ui.month + data.mcp.month)}</td>
            </tr>
          </tfoot>
        </table>
        <span>
          npm counts downloads since launch, including repeat and automated
          downloads.
        </span>
      </div>
    </details>
  );
}
