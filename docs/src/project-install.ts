import registry from "./generated/catalog.json";

export const targets = {
  "Claude Code": ".mcp.json",
  Codex: ".codex/config.toml",
} as const;
export type ProjectClient = keyof typeof targets;
const endpoint = registry.homepage + "/mcp";
const entry = { type: "http", url: endpoint };
const key = "rivet-ui";
export const projectConfigs = {
  "Claude Code":
    JSON.stringify({ mcpServers: { [key]: entry } }, null, 2) + "\n",
  Codex: '[mcp_servers.rivet-ui]\nurl = "' + endpoint + '"\n',
};
type FolderWindow = Window & {
  showDirectoryPicker?: (opts: {
    mode: "readwrite";
  }) => Promise<FileSystemDirectoryHandle>;
};
export const canPick = typeof window !== "undefined" &&
  typeof (window as FolderWindow).showDirectoryPicker === "function" &&
  window.self === window.top;

export class ConfigError extends Error {}
const invalid = () =>
  new ConfigError(
    "The existing configuration couldn’t be safely merged. Check the file format and try again.",
  );
function object(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}
function existing(servers: unknown, client: ProjectClient) {
  if (servers === undefined) return false;
  if (!object(servers)) throw invalid();
  if (!Object.prototype.hasOwnProperty.call(servers, key)) return false;
  const current = servers[key];
  if (
    object(current) &&
    current.url === endpoint &&
    !("command" in current) &&
    current.enabled !== false &&
    (client === "Codex" || current.type === "http")
  )
    return true;
  throw new ConfigError(
    "A different or disabled rivet-ui entry already exists. Review it in your project settings.",
  );
}
async function merge(client: ProjectClient, text: string) {
  if (!text.trim()) return projectConfigs[client];
  const eol = text.includes("\r\n") ? "\r\n" : "\n";
  if (client === "Codex") {
    const { parse } = await import("smol-toml");
    try {
      if (existing(parse(text).mcp_servers, client)) return text;
      const next =
        text + eol + eol + projectConfigs.Codex.replaceAll("\n", eol);
      if (!existing(parse(next).mcp_servers, client)) throw invalid();
      return next;
    } catch (error) {
      if (error instanceof ConfigError) throw error;
      throw invalid();
    }
  }
  // Keep existing credentials, number literals, ordering and formatting intact.
  const { parseTree } = await import("jsonc-parser");
  let config: unknown;
  try {
    config = JSON.parse(text);
  } catch {
    throw invalid();
  }
  if (!object(config)) throw invalid();
  const tree = parseTree(text);
  const fields =
    tree?.children?.filter(
      (node) => node.children?.[0].value === "mcpServers",
    ) ?? [];
  if (fields.length > 1) throw invalid();
  if (existing(config.mcpServers, client)) return text;
  const parent = fields.length ? fields[0].children?.[1] : tree;
  if (!parent || parent.type !== "object") throw invalid();
  const indent = fields.length ? "    " : "  ";
  const field = fields.length
    ? '"rivet-ui": ' + JSON.stringify(entry)
    : '"mcpServers": ' + JSON.stringify({ [key]: entry });
  const pos = parent.offset + 1;
  const next =
    text.slice(0, pos) +
    eol +
    indent +
    field +
    (parent.children?.length ? "," : eol) +
    text.slice(pos);
  if (!existing(JSON.parse(next).mcpServers, client)) throw invalid();
  return next;
}
async function read(handle: FileSystemFileHandle) {
  const file = await handle.getFile();
  if (file.size > 1024 * 1024)
    throw new ConfigError(
      "This configuration exceeds the 1 MB installation limit.",
    );
  const bytes = await file.arrayBuffer();
  try {
    return new TextDecoder("utf-8", { fatal: true, ignoreBOM: true }).decode(
      bytes,
    );
  } catch {
    throw invalid();
  }
}
export async function selectProject() {
  const directory = await (window as FolderWindow).showDirectoryPicker!({
    mode: "readwrite",
  });
  if (
    directory.name === ".codex" ||
    directory.name === ".claude" ||
    directory.name === ".git"
  )
    throw new ConfigError(
      "Choose the project root instead of a settings folder.",
    );
  return directory;
}
export async function install(
  client: ProjectClient,
  directory: FileSystemDirectoryHandle,
) {
  const claude = client === "Claude Code";
  const folder = claude
    ? directory
    : await directory.getDirectoryHandle(".codex", { create: true });
  const file = await folder.getFileHandle(
    claude ? ".mcp.json" : "config.toml",
    { create: true },
  );
  const original = await read(file);
  const next = await merge(client, original);
  if (original === next) return "already configured";
  const stream = await file.createWritable();
  try {
    if ((await read(file)) !== original)
      throw new ConfigError("The file changed during setup. Try again.");
    await stream.write(next);
    await stream.close();
  } catch (error) {
    await stream.abort().catch(() => {});
    throw error;
  }
  if ((await read(file)) !== next)
    throw new ConfigError(
      "Couldn’t verify the saved configuration. Check the file before retrying.",
    );
  return "configured";
}
export async function download(client: ProjectClient) {
  const { strToU8, zipSync } = await import("fflate");
  const bytes = zipSync({ [targets[client]]: strToU8(projectConfigs[client]) });
  const link = document.createElement("a");
  link.href = URL.createObjectURL(
    new Blob([new Uint8Array(bytes)], { type: "application/zip" }),
  );
  link.download =
    client === "Codex" ? "rivet-ui-codex.zip" : "rivet-ui-claude-code.zip";
  link.click();
  setTimeout(() => URL.revokeObjectURL(link.href), 30000);
}
