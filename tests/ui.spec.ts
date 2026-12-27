import { test, expect } from "@playwright/test";
test("preview and example stay in sync", async ({ page }) => {
  await page.setViewportSize({ width: 1360, height: 900 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await page.screenshot({ path: test.info().outputPath("desktop.png") });
  await page.getByLabel("Variant").selectOption("danger");
  await page.getByRole("combobox", { name: "Size" }).selectOption("large");
  const button = page.getByRole("button", { name: "Create project" });
  await expect(button).toHaveClass(/rv-large rv-danger/);
  await button.click();
  await expect(page.getByRole("status")).toHaveText("Clicked 1 time");
  await page.getByLabel("Loading").check();
  await expect(button).toBeDisabled();
  await page.getByRole("button", { name: "Code", exact: true }).click();
  await expect(page.locator(".play pre")).toContainText(
    'variant="danger" size="large" loading',
  );
  await page.getByLabel("Reset preview").click();
  await expect(button).toBeEnabled();
  await expect(button).toHaveClass(/rv-medium rv-primary/);
});
test("phone navigation and search", async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 812 });
  await page.goto("/");
  await page.evaluate(() => document.fonts.ready.then(() => true));
  await page.screenshot({ path: test.info().outputPath("mobile.png") });
  await page.getByLabel("Menu", { exact: true }).click();
  await page.getByRole("link", { name: "Switch", exact: true }).click();
  await page.locator(".stage input").press("Space");
  await expect(page.getByLabel("Checked")).not.toBeChecked();
  await page.keyboard.press("Control+k");
  await page.getByRole("searchbox").fill("dialog");
  await page.keyboard.press("Enter");
  await page.getByText("Open dialog", { exact: true }).click();
  await expect(page.getByRole("dialog")).toBeVisible();
  await page.keyboard.press("Escape");
  await expect(page.getByRole("dialog")).toHaveCount(0);
  await page.getByLabel("Toggle theme").click();
  await page.reload();
  await expect(page.locator("html")).toHaveAttribute("data-theme", "dark");
  for (const hash of await page
    .locator("aside a")
    .evaluateAll((links) => links.map((l) => l.getAttribute("href")))) {
    await page.goto("/" + hash);
    await page.waitForFunction(
      () =>
        location.hash ===
        "#" +
          document
            .querySelector("h1")
            ?.textContent?.toLowerCase()
            .replace(" ", "-"),
    );
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      hash!,
    ).toBeLessThanOrEqual(375);
  }
});
test("Next renders HTML and hydrates", async ({ page, request }) => {
  const url = "http://127.0.0.1:3188";
  expect(await (await request.get(url)).text()).toContain(
    "rv-button rv-medium rv-primary",
  );
  await page.goto(url);
  await page.getByLabel("Project name").fill("Sample");
  await page.getByRole("button", { name: "Create project" }).click();
  await expect(page.getByRole("status")).toContainText("Sample created");
});
test("Next SSR, hydration and catalog interactions", async ({
  page,
  request,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  const { components } = await (await request.get("/catalog.json")).json();
  expect(components.length).toBeGreaterThanOrEqual(110);
  const url = "http://127.0.0.1:3188/catalog";
  const html = await (await request.get(url)).text();
  for (const { name } of components)
    expect(html).toContain('data-name="' + name + '"');
  await page.goto(url);
  await expect(page.locator("section[data-name]")).toHaveCount(
    components.length,
  );
  await page.getByLabel("Increase", { exact: true }).click();
  await expect(page.getByText("Seats · 4")).toBeVisible();
  await page.getByText("Flip card").click();
  await expect(page.getByText("A Rust-powered UI library.")).toBeVisible();
  await page.getByLabel("Verification code").fill("a1b234");
  await expect(page.getByLabel("Verification code")).toHaveValue("1234");
  expect(errors).toEqual([]);
});
test("Vite examples, docs and agent manifest", async ({ page, request }) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const { components } = await (await request.get("/catalog.json")).json();
  await page.goto("/");
  for (const { name, native } of components) {
    await page.goto("/#" + name.toLowerCase());
    await expect(page.locator("h1")).toHaveText(name);
    await expect(page.locator(".stage")).toBeVisible();
    await page.locator(".usage").getByText("React Native").click();
    await expect(page.locator(".block pre")).toHaveText(native.example);
  }
  await page.goto("/#likebutton");
  const like = page.locator(".stage button");
  await like.click();
  await expect(like).toHaveAttribute("aria-pressed", "true");
  await page.goto("/#carousel");
  await page.getByLabel("Next slide").click();
  await expect(
    page.getByText("Invite collaborators", { exact: true }),
  ).toBeVisible();
  await page.goto("/#ai-agents");
  await expect(page.locator("a[download]")).toHaveAttribute(
    "href",
    "/catalog.json",
  );
  expect(errors).toEqual([]);
});
test("motion replay, tracking, reduced motion and input", async ({ page }) => {
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await page.goto("/#orbitcard");
  const layer = page.locator(".rv-layerbox > span").first();
  await page.locator(".rv-scene").hover();
  await expect(layer).toHaveCSS("animation-name", "rv-excursion");
  await page.locator(".rv-scene").press("Enter");
  await expect(page.locator(".stage [role=status]")).toBeVisible();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await expect(layer).toHaveCSS("animation-name", "none");
  await page.goto("/#tiltcard");
  const card = page.locator(".rv-tilt");
  await card.hover({ position: { x: 24, y: 24 } });
  await expect(card.locator("span")).toHaveCSS("transform", "none");
  await page.emulateMedia({ reducedMotion: "no-preference" });
  await card.hover({ position: { x: 36, y: 36 } });
  await expect(card).toHaveAttribute("style", /perspective/);
  await page.goto("/#taginput");
  await page.locator(".stage input").fill("Rust");
  await page.getByText("Add tag", { exact: true }).click();
  await page.getByLabel("Remove Rust").click();
  await expect(page.getByLabel("Remove Rust")).toHaveCount(0);
  await page.goto("/#rangepicker");
  await page.getByLabel("Price band minimum").press("End");
  await expect(page.getByLabel("Price band minimum")).toHaveValue("75");
});
