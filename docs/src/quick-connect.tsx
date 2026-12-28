import React, { useRef, useState } from "react";
import { ArrowUpRight, Check, Copy, Box, SquareTerminal } from "lucide-react";
import registry from "../../ui/catalog.json";
import "./quick-connect.css";

const url = registry.homepage + "/mcp";
const name = "rivet-ui";
export const cliCommands = {
  "Claude Code": `claude mcp add --transport http ${name} ${url}`,
  Codex: `codex mcp add ${name} --url ${url}`,
};
const links = {
  Cursor:
    "https://cursor.com/install-mcp?" +
    new URLSearchParams({ name, config: btoa(JSON.stringify({ url })) }),
  "VS Code":
    "vscode:mcp/install?" +
    encodeURIComponent(JSON.stringify({ name, type: "http", url })),
};
type Editor = keyof typeof links;
type TerminalClient = keyof typeof cliCommands;
type Choice = Editor | TerminalClient;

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
  const [copied, setCopied] = useState(false);
  const latest = useRef(0);
  const terminal =
    choice === "Codex" || choice === "Claude Code" ? choice : undefined;
  function select(client: Choice) {
    choose(client);
    setCopied(false);
    return ++latest.current;
  }
  async function copy(client: TerminalClient) {
    const id = select(client);
    try {
      await navigator.clipboard.writeText(cliCommands[client]);
      if (id === latest.current) setCopied(true);
    } catch {
      // Keep a selectable command on screen if clipboard access is unavailable.
    }
  }
  return (
    <section className="quick-connect" aria-label="Quick setup">
      <h2>Quick setup</h2>
      <div className="connect-options">
        {(["Cursor", "VS Code"] as const).map((client) => (
          <a
            key={client}
            href={links[client]}
            target={client === "Cursor" ? "_blank" : undefined}
            rel="noopener noreferrer"
            onClick={() => {
              select(client);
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
            onClick={() => copy(client)}
            aria-label={"Copy " + client + " install command"}
          >
            <Mark client={client} />
            <span>
              <strong>{client}</strong>
              <small>
                {choice === client && copied ? "Copied" : "Copy command"}
              </small>
            </span>
            {choice === client && copied ? <Check /> : <Copy />}
          </button>
        ))}
      </div>
      <div role="status" className="connect-note">
        {terminal ? (
          <>
            {copied ? "Command copied." : "Select and copy this command."} Run
            it{" "}
            {terminal === "Claude Code"
              ? "in your project folder"
              : "in a terminal"}{" "}
            with the {terminal} CLI installed, then reconnect {terminal}.
            <code dir="ltr">{cliCommands[terminal]}</code>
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
        ) : (
          "Confirm the install in your editor, or paste the copied command into your terminal."
        )}
      </div>
    </section>
  );
}
