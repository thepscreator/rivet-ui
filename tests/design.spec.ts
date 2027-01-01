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
