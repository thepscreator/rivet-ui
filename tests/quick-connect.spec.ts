import { test, expect } from "@playwright/test";
const url = "https://thepscreator-rivet-ui.vercel.app/mcp";
test("Hosted installers carry only Rivet HTTP configuration", async ({
  page,
}) => {
  await page.goto("/#mcp-server");
  const setup = page.locator(".quick-connect");
  const cursor = new URL(
    (await setup.getByRole("link", { name: /Cursor/ }).getAttribute("href"))!,
  );
  expect(cursor.origin + cursor.pathname).toBe(
    "https://cursor.com/install-mcp",
  );
  expect(cursor.searchParams.get("name")).toBe("rivet-ui");
  expect(
    JSON.parse(
      Buffer.from(cursor.searchParams.get("config")!, "base64").toString(),
    ),
  ).toEqual({ url });
  const vs = setup.getByRole("link", { name: /VS Code/ });
  const vscode = new URL((await vs.getAttribute("href"))!);
  expect(vscode.protocol + vscode.pathname).toBe("vscode:mcp/install");
  expect(JSON.parse(decodeURIComponent(vscode.search.slice(1)))).toEqual({
    name: "rivet-ui",
    type: "http",
    url,
  });
  // Check the fallback without attempting to launch or configure the user's editor.
  await vs.evaluate((el) =>
    el.addEventListener("click", (e) => e.preventDefault(), { once: true }),
  );
  await vs.click();
  await setup
    .getByRole("button", { name: "show the VS Code configuration" })
    .click();
  await expect(page.locator(".client-config pre")).toContainText('"servers"');
  await page.getByRole("button", { name: "Cursor", exact: true }).click();
  expect(
    JSON.parse(await page.locator(".client-config pre").innerText()),
  ).toEqual({ mcpServers: { "rivet-ui": { url } } });
  await page.getByRole("button", { name: "Local server" }).click();
  await expect(setup).toHaveCount(0);
});
import { unzipSync, strFromU8 } from "fflate";
import { readFile } from "node:fs/promises";
import { parse } from "smol-toml";

test("Folder setup uses browser file handles, preserves settings, and supports both clients", async ({
  page,
}) => {
  // The native chooser is outside the automated browser. Supply real sandboxed handles.
  await page.addInitScript(() =>
    Object.defineProperty(window, "showDirectoryPicker", {
      value: async () => {
        const root = await navigator.storage.getDirectory();
        return root.getDirectoryHandle("example", { create: true });
      },
    }),
  );
  await page.goto("/#mcp-server");
  await page.evaluate(async () => {
    const root = await (
      await navigator.storage.getDirectory()
    ).getDirectoryHandle("example", { create: true });
    const dir = await root.getDirectoryHandle(".codex", { create: true });
    const file = await dir.getFileHandle("config.toml", { create: true });
    const stream = await file.createWritable();
    await stream.write(
      '# retain this comment\n[mcp_servers.other]\nurl = "https://other.example/mcp"\n',
    );
    await stream.close();
  });
  for (const client of ["Codex", "Claude Code"]) {
    const button = page.getByRole("button", { name: "Install for " + client });
    await button.click();
    await expect(page.locator(".connect-note")).toContainText(
      client + " configured",
    );
    await expect(page.locator(".project-folder")).toContainText("example");
    await button.click();
    await expect(page.locator(".connect-note")).toContainText(
      "already configured",
    );
  }
  const [codex, claude] = await page.evaluate(async () => {
    const root = await (
      await navigator.storage.getDirectory()
    ).getDirectoryHandle("example");
    const folder = await root.getDirectoryHandle(".codex");
    return Promise.all(
      [
        folder.getFileHandle("config.toml"),
        root.getFileHandle(".mcp.json"),
      ].map(async (file) => (await (await file).getFile()).text()),
    );
  });
  expect(codex).toContain("# retain this comment");
  expect(parse(codex).mcp_servers).toEqual({
    other: { url: "https://other.example/mcp" },
    "rivet-ui": { url },
  });
  expect(JSON.parse(claude)).toEqual({
    mcpServers: { "rivet-ui": { type: "http", url } },
  });
  await page.getByText("Forget folder").click();
  await expect(page.locator(".project-folder")).toHaveCount(0);
});
test("Existing Claude settings, conflicts, malformed input and cancellation", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, "showDirectoryPicker", {
      configurable: true,
      value: async () => navigator.storage.getDirectory(),
    }),
  );
  await page.goto("/#ai-agents");
  const install = page.getByRole("button", { name: "Install for Claude Code" });
  for (const input of [
    '{"mcpServers":{"other":{"command":"other"}},"number":1234567890123456789}',
    '{"mcpServers":{"rivet-ui":{"url":"https://other.example"}}}',
    '{"unfinished":',
  ]) {
    await page.evaluate(async (text) => {
      const file = await (
        await navigator.storage.getDirectory()
      ).getFileHandle(".mcp.json", { create: true });
      const w = await file.createWritable();
      await w.write(text);
      await w.close();
    }, input);
    await install.click();
    await expect(page.locator(".connect-note")).toContainText(
      /configured|different|couldn’t be safely merged/,
    );
    const after = await page.evaluate(async () =>
      (
        await (
          await (
            await navigator.storage.getDirectory()
          ).getFileHandle(".mcp.json")
        ).getFile()
      ).text(),
    );
    if (input.includes("number")) {
      expect(after).toContain("1234567890123456789");
      expect(JSON.parse(after).mcpServers).toEqual({
        other: { command: "other" },
        "rivet-ui": { type: "http", url },
      });
    } else expect(after).toBe(input);
  }
  await page.getByText("Forget folder").click();
  await page.evaluate(() =>
    Object.defineProperty(window, "showDirectoryPicker", {
      value: async () => {
        throw new DOMException("cancel", "AbortError");
      },
    }),
  );
  await install.click();
  await expect(page.locator(".connect-note")).toHaveText("Setup canceled.");
});
test("Unsupported browsers get project ZIPs with only the chosen client configuration", async ({
  page,
}) => {
  await page.addInitScript(() =>
    Object.defineProperty(window, "showDirectoryPicker", { value: undefined }),
  );
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/#ai-agents");
  for (const [client, path] of [
    ["Claude Code", ".mcp.json"],
    ["Codex", ".codex/config.toml"],
  ]) {
    const download = page.waitForEvent("download");
    await page
      .getByRole("button", { name: "Download " + client + " configuration" })
      .click();
    const files = unzipSync(await readFile(await (await download).path()));
    expect(Object.keys(files)).toEqual([path]);
    const data = strFromU8(files[path]);
    if (client === "Codex")
      expect(parse(data)).toEqual({ mcp_servers: { "rivet-ui": { url } } });
    else
      expect(JSON.parse(data)).toEqual({
        mcpServers: { "rivet-ui": { type: "http", url } },
      });
  }
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(375);
});
