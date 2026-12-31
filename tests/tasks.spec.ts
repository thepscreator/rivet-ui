import { test, expect } from "@playwright/test";
test("all tasks render in Next.js and the store and clock respond", async ({
  page,
}) => {
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("http://127.0.0.1:3188/tasks");
  await expect(page.locator("section[data-name]")).toHaveCount(200);
  const cart = page.locator('[data-name="CartButton"]');
  await cart.getByRole("button").click();
  await expect(cart).toContainText("1 print · $18");
  const clock = page.locator('[data-name="Countdown"]');
  await clock.getByText("Start", { exact: true }).click();
  await expect(clock).toContainText("144", { timeout: 9000 });
  expect(errors).toEqual([]);
});
test("each Vite page mounts its task on demand", async ({ page, request }) => {
  test.setTimeout(300000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const { components } = await (await request.get("/catalog.json")).json();

  for (const { name, task } of components) {
    await page.goto("/components/" + name.toLowerCase() + "/");
    const demo = page.locator(".task");
    await expect(demo.locator("summary")).toHaveText(task);
    await demo.locator("summary").click();
    await expect(demo.locator(".task-view > div"), name).toBeVisible();
  }
  expect(errors).toEqual([]);
});
test("task view exposes source, accessible units and reset on mobile", async ({
  page,
}) => {
  await page.setViewportSize({ width: 375, height: 800 });
  await page.goto("/components/temperatureflame/");
  const demo = page.locator(".task");
  await demo.locator("summary").click();
  const slider = demo.getByRole("slider");
  await slider.press("End");
  await expect(slider).toHaveAttribute("aria-valuetext", "2.00");
  await demo.getByText("Reset", { exact: true }).click();
  await expect(slider).toHaveAttribute("aria-valuetext", "1.28");
  await demo.getByText("Native code").click();
  await expect(demo).toContainText("rivet-ui/native/recipes");
  await expect(demo).toContainText("temperature");
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(
    375,
  );
});
