import React, { useMemo, useState, useRef } from "react";
import { Copy, Download, Check } from "lucide-react";
import { exportProject, type Selection } from "../../mcp/export";
import catalog from "./generated/catalog.json";
import "./export-panel.css";

type Platform = "next" | "vite" | "native";
export default function ExportPanel({
  selection,
  platform,
  onPlatform,
}: {
  selection: Selection;
  platform: Platform;
  onPlatform: (value: Platform) => void;
}) {
  const project = useMemo(
    () => exportProject(selection, platform, catalog),
    [selection, platform],
  );
  const [file, select] = useState("");
  const [notice, report] = useState({ text: "", source: "" });
  const editor = useRef<HTMLTextAreaElement>(null);
  const path = Object.keys(project.files).includes(file) ? file : project.entry;
  const code = project.files[path];
  const message = notice.source === code ? notice.text : "";
  async function copy() {
    try {
      await navigator.clipboard.writeText(code);
      report({ text: "Copied", source: code });
    } catch {
      editor.current?.focus();
      editor.current?.select();
      report({
        text: "Code selected. Use your device’s Copy command.",
        source: code,
      });
    }
  }
  async function download() {
    try {
      await saveZip(project.files, platform);
      report({ text: "ZIP prepared", source: code });
    } catch {
      report({
        text: "Download failed. Retry or copy individual files.",
        source: code,
      });
    }
  }
  return (
    <div id="rivet-export">
      <div className="source-nav">
        <label>
          Target
          <select
            value={platform}
            onChange={(e) => {
              select("");
              report({ text: "", source: "" });
              onPlatform(e.target.value as Platform);
            }}
          >
            <option value="next">Next.js</option>
            <option value="vite">Vite</option>
            <option value="native">React Native</option>
          </select>
        </label>
        <label>
          File
          <select value={path} onChange={(e) => select(e.target.value)}>
            {Object.keys(project.files).map((name) => (
              <option key={name}>{name}</option>
            ))}
          </select>
        </label>
        <button onClick={copy}>
          {message === "Copied" ? <Check size={16} /> : <Copy size={16} />}Copy{" "}
          {path === project.entry ? "screen" : "file"}
        </button>
        <button onClick={download}>
          <Download size={16} />
          Download ZIP
        </button>
      </div>
      <textarea
        spellCheck={false}
        readOnly
        ref={editor}
        aria-label="Project source"
        key={path}
        value={code}
        wrap="off"
      />
      <div className="source-help">
        Unzip the project, then run <code>{project.commands.join(" && ")}</code>
        .{" "}
        {platform === "native"
          ? "Use an Expo SDK 55 client. Motion follows device settings."
          : "Use Node.js 22.13 or newer."}{" "}
        The screen starts with fresh sample data.
      </div>
      <div role="status">{message}</div>
    </div>
  );
}

export async function saveZip(
  files: Record<string, string>,
  platform: Platform,
) {
  const { strToU8, zipSync } = await import("fflate");
  const bytes = zipSync(
    Object.fromEntries(
      Object.entries(files).map(([name, value]) => [name, strToU8(value)]),
    ),
  );
  const url = URL.createObjectURL(
    new Blob([new Uint8Array(bytes)], { type: "application/zip" }),
  );
  const a = document.createElement("a");
  a.href = url;
  a.download = "rivet-" + platform + ".zip";
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 30000);
}
