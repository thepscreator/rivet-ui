import React, { useState } from "react";
import {
  ArrowUpRight,
  Download,
  FolderPlus,
  Box,
  SquareTerminal,
} from "lucide-react";
import registry from "./generated/catalog.json";
import "./quick-connect.css";
import {
  canPick,
  selectProject,
  targets,
  install,
  download,
  ConfigError,
  type ProjectClient,
} from "./project-install";

const url = registry.homepage + "/mcp";
const name = "rivet-ui";
const links = {
  Cursor:
    "https://cursor.com/install-mcp?" +
    new URLSearchParams({ name, config: btoa(JSON.stringify({ url })) }),
  "VS Code":
    "vscode:mcp/install?" +
    encodeURIComponent(JSON.stringify({ name, type: "http", url })),
};
type Editor = keyof typeof links;

type Choice = Editor | ProjectClient;

function Mark({ client }: { client: Choice }) {
  return (
    <span className="connect-mark" aria-hidden="true">
      {client === "Cursor" ? (
        <Box />
      ) : client === "Codex" ? (
        <SquareTerminal />
      ) : client === "VS Code" ? (
        <svg viewBox="0 0 24 24" fill="currentColor">
          <path d="M18 1 7.6 10 3 6.4 1 7.5v9L3 18l4.6-4L18 23l5-2V3L18 1ZM4 10l2.1 2L4 14v-4Zm14-3v10l-7-5 7-5Z" />
        </svg>
      ) : (
        <svg
          viewBox="0 0 24 24"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
        >
          {Array.from({ length: 14 }, (_, i) => (
            <path
              key={i}
              transform={`rotate(${(i * 360) / 14} 12 12)`}
              d={i % 2 ? "M12 12V3" : "M12 12V1.6"}
            />
          ))}
        </svg>
      )}
    </span>
  );
}

export function QuickConnect({
  onEditor,
}: {
  onEditor?: (client: Editor) => void;
}) {
  const [choice, choose] = useState<Choice>();
  const [folder, setFolder] = useState<FileSystemDirectoryHandle>();
  const [busy, setBusy] = useState(false);
  const [message, note] = useState("");
  const [failed, fail] = useState(false);
  async function setup(client: ProjectClient, zip = false) {
    if (busy) return;
    choose(client);
    setBusy(true);
    fail(false);
    const path = targets[client];
    const finish =
      client === "Codex"
        ? "Reopen the project in Codex. Project configuration applies only to trusted projects."
        : "Reopen the project in Claude Code and approve Rivet UI when prompted.";
    note(
      zip
        ? "Preparing configuration…"
        : folder
          ? "Saving configuration…"
          : "Choose your project root and allow editing.",
    );
    try {
      if (zip) {
        await download(client);
        note(
          "Extract the ZIP in your project root. It contains " +
            path +
            ". If that file exists, merge the Rivet entry instead of replacing it. " +
            finish,
        );
      } else {
        const current = folder ?? (await selectProject());
        const result = await install(client, current);
        setFolder(current);
        note(client + " " + result + " in " + path + ". " + finish);
      }
    } catch (error) {
      const cancelled =
        error instanceof DOMException && error.name === "AbortError";
      fail(!cancelled && !zip);
      note(
        cancelled
          ? "Setup canceled."
          : error instanceof ConfigError
            ? error.message
            : zip
              ? "Download unavailable. Use the configuration in the MCP guide."
              : "Couldn’t update " +
                path +
                ". Check folder permissions or download the configuration.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <section className="quick-connect" aria-label="Quick setup">
      <h2>Quick setup</h2>
      {folder && (
        <div className="project-folder">
          <FolderPlus aria-hidden />
          Project <strong>{folder.name}</strong>
          <button
            disabled={busy}
            onClick={() => {
              setFolder(undefined);
              choose(undefined);
              note("");
              fail(false);
            }}
          >
            Forget folder
          </button>
        </div>
      )}
      <div className="connect-options">
        {(["Cursor", "VS Code"] as const).map((client) => (
          <a
            key={client}
            href={links[client]}
            target={client === "Cursor" ? "_blank" : undefined}
            rel="noopener noreferrer"
            onClick={() => {
              choose(client);
              note("");
              fail(false);
              onEditor?.(client);
            }}
          >
            <Mark client={client} />
            <span>
              <strong>{client}</strong>
              <small>Open installer</small>
            </span>
            <ArrowUpRight />
          </a>
        ))}
        {(["Claude Code", "Codex"] as const).map((client) => (
          <button
            key={client}
            disabled={busy}
            onClick={() => setup(client, !canPick)}
            aria-label={
              canPick
                ? "Install for " + client
                : "Download " + client + " configuration"
            }
          >
            <Mark client={client} />
            <span>
              <strong>{client}</strong>
              <small>{canPick ? "Install in project" : "Download ZIP"}</small>
            </span>
            {canPick ? <FolderPlus /> : <Download />}
          </button>
        ))}
      </div>
      <div role="status" className="connect-note">
        {choice === "Claude Code" || choice === "Codex" ? (
          <>
            {message}{" "}
            {failed && (
              <button onClick={() => setup(choice, true)}>
                Download configuration ZIP
              </button>
            )}
          </>
        ) : choice ? (
          <>
            Review the hosted URL in {choice} and confirm installation. If the
            editor didn’t open,{" "}
            {onEditor ? (
              <button
                type="button"
                onClick={() => {
                  onEditor(choice as Editor);
                  document
                    .querySelector(".client-config")
                    ?.scrollIntoView({ block: "center" });
                }}
              >
                show the {choice} configuration
              </button>
            ) : (
              <a href="#mcp-server">see the MCP guide</a>
            )}
            .
          </>
        ) : canPick ? (
          "For Claude Code or Codex, choose your project folder and allow editing. Only .mcp.json or .codex/config.toml is updated. Your files stay on this device."
        ) : (
          "For Claude Code or Codex, extract the configuration ZIP in your project folder. Use desktop Chrome or Edge for direct setup."
        )}
      </div>
    </section>
  );
}
