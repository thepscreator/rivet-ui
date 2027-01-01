import React, { useState, useEffect, useRef } from "react";
import type { plan } from "../../mcp/design";
import type { exportProject } from "../../mcp/export";
import { ArrowRight, Check, Download } from "lucide-react";

export type Tool = (id: number, name: string, args: object) => Promise<unknown>;
type Result = ReturnType<typeof plan>;
type Composition = Extract<Result, { layout: unknown }>;
type Report = Extract<Result, { findings: unknown }>;
type Pairs = Extract<Result, { pairs: unknown }>;
type Project = ReturnType<typeof exportProject>;
const tools = [
  "compose_interface",
  "check_compatibility",
  "design_review",
  "motion_plan",
  "export_project",
];
const stages = [
  "Choose a hierarchy",
  "Compare components",
  "Review accessibility",
  "Set motion",
  "Generate project",
];
const targets = { next: "Next.js", vite: "Vite", native: "React Native" };

export function Review({
  call,
  brief,
  platform,
  collection,
  reduced,
}: {
  call: Tool;
  brief: string;
  platform: keyof typeof targets;
  collection: string;
  reduced: boolean;
}) {
  const [lines, set] = useState<React.ReactNode[]>([]);
  const [busy, working] = useState(false);
  const [error, fail] = useState("");
  const [project, save] = useState<Project>();
  const active = useRef(true);
  useEffect(() => {
    active.current = true;
    return () => {
      active.current = false;
    };
  }, []);
  async function run() {
    working(true);
    fail("");
    set([]);
    save(undefined);
    const input = { brief, platform, collection, reducedMotion: reduced };
    const add = (node: React.ReactNode) => set((old) => [...old, node]);
    async function request<T>(i: number, args: object) {
      if (!active.current) throw Error();
      return (await call(i + 10, tools[i], args)) as T;
    }
    try {
      const composed = await request<Composition>(0, { ...input, limit: 5 });
      const [background, foreground] = composed.direction.palette;
      const elements = composed.layout.map(({ name, section, primary }) => ({
        name,
        section,
        primary,
        background,
        foreground,
      }));
      add(
        <>
          {composed.direction.composition}
          {composed.layout.map((n) => (
            <div key={n.name}>
              <b>
                {n.primary ? "Primary" : n.section} · {n.name}
              </b>{" "}
              — {n.purpose}
            </div>
          ))}
        </>,
      );
      const context = { ...input, elements };
      if (elements.length > 1) {
        const { pairs } = await request<Pairs>(1, context);
        const priority = pairs.filter((p) => p.relationship !== "neutral");
        add(
          <>
            {pairs.length} pairs checked.{" "}
            {priority.length === 0 ? "No known conflicts." : ""}
            {priority.map((p) => (
              <div key={p.pair.join()}>
                <b>{p.pair.join(" + ")}</b> · {p.relationship}. {p.advice}
              </div>
            ))}
          </>,
        );
      } else add("Only one component. No pairs to check.");
      const review = await request<Report>(2, context);
      add(
        <>
          {foreground} on {background} · {review.findings.length} findings
          {review.findings.map((f, i) => (
            <div key={i}>
              <b>
                {f.component} · {f.issue}
              </b>{" "}
              — {f.fix}
            </div>
          ))}
          <div>
            Checks cover the supplied layout and palette.{" "}
            {review.manualChecks[0]}
          </div>
        </>,
      );
      const motion = await request<Extract<Result, { plan: unknown }>>(
        3,
        context,
      );
      add(
        <>
          {motion.plan.map((m) => (
            <div key={m.name}>
              <b>{m.name}</b> · {m.durationMs} ms · {m.treatment} · {m.trigger}
            </div>
          ))}
        </>,
      );
      const output = await request<Project>(4, { ...input, limit: 5 });
      add(
        <>
          {Object.keys(output.files).length} files · {output.entry}
          <div>{output.commands.join(" && ")}</div>
        </>,
      );
      save(output);
    } catch {
      fail(
        "The hosted request failed. Retry the review or use Get code in the local preview.",
      );
    } finally {
      working(false);
    }
  }
  return (
    <section
      className="inspection"
      data-still={reduced}
      aria-label="Hosted design review"
    >
      <div>
        <div className="index">Rivet MCP 1.4.0 / 15 tools</div>
        <h2>
          Why this <em>design?</em>
        </h2>
        <p>
          Follow a coding agent’s workflow through five live MCP calls. Review
          the choices behind your {targets[platform]} project before you
          download it.
        </p>
        <blockquote>{brief}</blockquote>
        <small>
          {collection} · {targets[platform]} ·{" "}
          {reduced ? "Still" : "Adaptive motion"}
        </small>
        <button className="pill" disabled={busy} onClick={run}>
          {busy
            ? "Reviewing…"
            : lines.length
              ? "Run again"
              : "Run design review"}{" "}
          <ArrowRight size={17} />
        </button>
        <small>
          This sends your brief and settings to Rivet’s hosted MCP server. Leave
          out private details.
        </small>
        <div role="status">
          {busy
            ? stages[lines.length]
            : error || (project ? "Project ready" : "")}
        </div>
      </div>
      <ol>
        {stages.map((stage, i) => (
          <li key={stage} data-active={busy && lines.length === i}>
            <div>
              {lines[i] ? <Check size={20} /> : String(i + 1).padStart(2, "0")}
            </div>
            <div>
              <strong>{stage}</strong>
              <code>rivet_{tools[i]}</code>
              {lines[i] && <div className="observation">{lines[i]}</div>}
              {i === 4 && project && (
                <button
                  className="pill"
                  onClick={async () => {
                    try {
                      const { saveZip } = await import("./export-panel");
                      await saveZip(project.files, platform);
                      fail("");
                    } catch {
                      fail("ZIP unavailable. Retry the download.");
                    }
                  }}
                >
                  <Download size={16} /> Download {targets[platform]} ZIP
                </button>
              )}
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}
