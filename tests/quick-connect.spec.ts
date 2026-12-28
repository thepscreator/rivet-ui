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
test("Copy CLI commands, with manual recovery and mobile layout", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/#ai-agents");
  for (const [client, command] of [
    ["Claude Code", "claude mcp add --transport http rivet-ui "],
    ["Codex", "codex mcp add rivet-ui --url "],
  ]) {
    await page
      .getByRole("button", { name: "Copy " + client + " install command" })
      .click();
    await expect(page.locator(".connect-note")).toContainText(
      "Command copied.",
    );
    expect(await page.evaluate(() => navigator.clipboard.readText())).toBe(
      command + url,
    );
  }
  await page.evaluate(() =>
    Object.defineProperty(navigator, "clipboard", { value: undefined }),
  );
  await page
    .getByRole("button", { name: "Copy Claude Code install command" })
    .click();
  await expect(page.locator(".connect-note")).toContainText("Select and copy");
  await expect(page.locator(".connect-note code")).toHaveText(
    "claude mcp add --transport http rivet-ui " + url,
  );
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(375);
});
