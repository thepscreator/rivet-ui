import { test, expect } from "@playwright/test";
test("planner uses the same direction, motion and collection guidance on mobile", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 850 });
  await page.goto("/docs/ai-agents/");
  await page.getByText("Try the design planner").click();
  const lab = page.locator(".d-lab");
  await expect(lab.locator("strong")).toHaveText("Nocturne");
  await lab.getByLabel("Product brief").fill("AI music production dashboard");
  await expect(lab).toContainText("Waveform");
  await lab.getByLabel("Collection").selectOption("Prism");
  await lab.getByLabel("Platform").selectOption("native");
  await lab.getByLabel("Reduce motion").check();
  await expect(lab).toContainText("Motion ≤ 0/5");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    375,
  );
  await lab.getByText("Use this MCP request").click();
  expect(
    JSON.parse(await lab.locator("pre").innerText()).arguments.platform,
  ).toBe("native");
  await page.goto("/components/duskswitch/");
  await page.getByText("Design guidance for DuskSwitch").click();
  await expect(page.locator(".d-scores span")).toHaveCount(10);
  await expect(page.locator(".d-profile")).toContainText("Immersive");
});

test("landing planner adapts the agent handoff to the brief, platform and motion", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/");
  await page.getByRole("link", { name: "Try the planner" }).click();
  const planner = page.locator("#direction");
  const title = planner.locator("h3");
  await expect(title).toHaveText("Nocturne");
  await expect(planner.locator(".score a")).toHaveCount(5);
  await planner.getByRole("button", { name: "Finance" }).click();
  await expect(title).not.toHaveText("Nocturne");
  await planner.locator("textarea").fill("");
  const copy = planner.getByRole("button", { name: "Copy plan for agent" });
  await expect(copy).toBeDisabled();
  await planner.locator("textarea").fill("Daily running log");
  await page.setViewportSize({ width: 375, height: 812 });
  const collections = planner.getByRole("combobox", { name: "Collection" });
  const names = await collections.locator("option").allTextContents();
  expect(names.length).toBe(11);
  for (const name of names.slice(1)) {
    await collections.selectOption({ label: name });
    await expect(title).toHaveText(name);
    expect(
      await planner
        .locator(".score-cover path")
        .first()
        .evaluate((p) => (p as SVGPathElement).getTotalLength()),
    ).toBeGreaterThan(10000);
  }
  await planner.getByLabel("Reduced motion").check();
  await expect(planner.locator(".score a small")).toHaveText(
    Array(await planner.locator(".score a").count()).fill("0 ms"),
  );
  for (const platform of ["Vite", "Next.js", "React Native"]) {
    await planner.getByLabel("Platform").selectOption({ label: platform });
    await copy.click();
    await expect(planner.getByText("Plan copied")).toBeVisible();
    const plan = await page.evaluate(() => navigator.clipboard.readText());
    expect(plan).toContain(platform);
    expect(plan).toContain("Daily running log");
    expect(plan).toContain(
      platform === "React Native" ? "rivet-ui/native" : "rivet-ui/styles.css",
    );
    expect(plan).toContain("0 ms");
  }
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    375,
  );
});

test("live composition follows the planner and shares state across components", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("/");
  await page.getByRole("link", { name: "Try the planner" }).click();
  await page.getByRole("link", { name: /Try live preview/ }).click();
  const live = page.locator("#live-preview");
  const sample = live.getByLabel("Preview brief");
  async function matchesPlan() {
    const expected = (await page.locator(".score a span").allTextContents())
      .map((t) => t.trim())
      .sort();
    expect(expected.length).toBeGreaterThan(0);
    expect(
      await live
        .locator("[data-part]")
        .evaluateAll((els) =>
          els.map((el) => el.getAttribute("data-part")).sort(),
        ),
    ).toEqual(expected);
  }
  await matchesPlan();
  const sun = live.locator(".scene-frame circle");
  const x = await sun.getAttribute("cx");
  await live.getByRole("button", { name: /New scene/ }).click();
  await expect(sun).not.toHaveAttribute("cx", x!);
  await live.getByRole("button", { name: /Next frame/ }).click();
  await expect(live.locator(".scene-frame")).toHaveAttribute(
    "aria-label",
    "Landscape frame 2",
  );
  const download = page.waitForEvent("download");
  await live.getByRole("button", { name: /Save SVG/ }).click();
  expect((await download).suggestedFilename()).toBe("rivet-frame-2.svg");
  await live.getByLabel("Reset preview").click();
  await expect(live.locator(".scene-frame")).toHaveAttribute(
    "aria-label",
    "Landscape frame 1",
  );
  await sample.selectOption({ label: "Finance" });
  await matchesPlan();
  await live.getByRole("button", { name: "Next", exact: true }).click();
  await expect(live.locator("table")).toContainText("Sun");
  await live.getByLabel("Search day or amount").fill("Wed");
  await expect(live.locator("[data-part=Stat]")).toContainText("$1,800");
  await expect(live.locator("tbody tr")).toHaveCount(1);
  await page.setViewportSize({ width: 375, height: 812 });
  await sample.selectOption({ label: "Wellness" });
  await matchesPlan();
  await live.getByRole("button", { name: /Dim the lights/ }).click();
  await expect(live.locator("[data-part=Stat]")).toContainText("33%");
  await expect(
    live.locator("[data-part=VineProgress] [aria-valuenow]"),
  ).toHaveAttribute("aria-valuenow", "33");
  await page.locator("#product-brief").fill("login form");
  await matchesPlan();
  await live.getByLabel("Display name").fill("Rivet");
  await live.getByRole("button", { name: "Continue" }).click();
  await expect(live.locator("[data-part=Alert]")).toContainText(
    "Welcome, Rivet",
  );
  for (const brief of [
    "team chat",
    "music player",
    "product checkout",
    "Daily running log",
    "photo gallery",
    "task manager",
  ]) {
    await page.locator("#product-brief").fill(brief);
    await expect(live.locator(".scene-title")).toHaveText(brief);
    await matchesPlan();
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
    ).toBe(375);
  }
  await page
    .getByLabel("Platform", { exact: false })
    .first()
    .selectOption("native");
  await expect(live.locator(".scene-window")).toHaveAttribute(
    "data-mobile",
    "true",
  );
  await live.getByLabel("Desktop width").click();
  await expect(live.locator(".scene-window")).toHaveAttribute(
    "data-mobile",
    "false",
  );
  await page.getByLabel("Reduced motion").check();
  await expect(live).toHaveAttribute("data-still", "true");
  expect(errors).toEqual([]);
});

test("direct preview link loads the lazy planner", async ({ page }) => {
  await page.goto("/#live-preview");
  await expect(page.locator(".scene-bar")).toBeInViewport();
  await expect(page.locator("#live-preview [data-part]")).toHaveCount(5);
});

import { readFileSync } from "node:fs";
import { strFromU8, unzipSync } from "fflate";
test("project exports copy the same screen included in each ZIP", async ({
  page,
  context,
}) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await page.goto("/#live-preview");
  await page.getByRole("button", { name: "Get code", exact: true }).click();
  const panel = page.locator("#rivet-export");
  for (const target of ["next", "vite", "native"]) {
    await panel.getByRole("combobox", { name: "Target" }).selectOption(target);
    await panel.getByRole("button", { name: "Copy screen" }).click();
    await expect(panel.getByRole("status")).toHaveText("Copied");
    const text = await page.evaluate(() => navigator.clipboard.readText());
    const event = page.waitForEvent("download");
    await panel.getByRole("button", { name: "Download ZIP" }).click();
    const download = await event;
    expect(download.suggestedFilename()).toBe("rivet-" + target + ".zip");
    const files = unzipSync(readFileSync(await download.path()));
    expect(
      strFromU8(files[target === "next" ? "app/page.tsx" : "App.tsx"]),
    ).toEqual(text);
    expect(text).toContain("New scene");
    expect(text.includes("styles.css")).toBe(target !== "native");
    expect(
      files[
        target === "next"
          ? "app/layout.tsx"
          : target === "native"
            ? "index.js"
            : "main.tsx"
      ],
    ).toBeTruthy();
    expect(
      JSON.parse(strFromU8(files["package.json"])).dependencies[
        "@thepscreator/rivet-ui"
      ],
    ).toBe("1.0.0");
  }
  await page.setViewportSize({ width: 375, height: 812 });
  await page.getByLabel("Preview brief").selectOption({ label: "Finance" });
  await expect(panel.locator("textarea")).toHaveValue(/Matching revenue/);
  await panel
    .getByRole("combobox", { name: "File" })
    .selectOption("package.json");
  await expect(panel.locator("textarea")).toHaveValue(/expo start/);
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    375,
  );
});
