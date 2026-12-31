import { test, expect } from "@playwright/test";
test("DuskSwitch previews light without persisting until release", async ({
  page,
}) => {
  await page.goto("/components/duskswitch/");
  const toggle = page.getByRole("switch", { name: "Dark mode" });
  const root = page.locator("html");
  const saved = () => page.evaluate(() => localStorage.theme);
  const progress = () =>
    root.evaluate((el) => Number(el.style.getPropertyValue("--night")));
  const bg = () => root.evaluate((el) => getComputedStyle(el).backgroundColor);
  await expect(toggle).toBeChecked();
  await expect.poll(saved).toBe("dark");
  const dark = await bg();
  const { x, y, width, height } = (await toggle.boundingBox())!;
  const move = (fraction: number) =>
    page.mouse.move(x + width * (0.19 + 0.62 * fraction), y + height / 2, {
      steps: 5,
    });
  await move(1);
  await page.mouse.down();
  await move(0.5);
  expect(await progress()).toBeCloseTo(0.5, 1);
  const middle = await bg();
  expect(middle).not.toEqual(dark);
  expect(await saved()).toBe("dark");
  await move(0.1);
  expect(await bg()).not.toEqual(middle);
  await move(0.8);
  await page.mouse.up();
  await expect(root).not.toHaveAttribute("data-twilight", /./);
  expect(await saved()).toBe("dark");
  expect(await bg()).toBe(dark);
  await move(1);
  await page.mouse.down();
  await move(0.25);
  await toggle.dispatchEvent("lostpointercapture");
  await page.mouse.up();
  await expect(root).not.toHaveAttribute("data-twilight", /./);
  expect(await saved()).toBe("dark");
  await toggle.press("Space");
  await expect(root).toHaveAttribute("data-twilight", /night|day/);
  await expect(root).not.toHaveAttribute("data-twilight", /./);
  expect(await saved()).toBe("light");
  await page.goto("/components/");
  const tile = page.locator('[data-component="DuskSwitch"]');
  await tile.scrollIntoViewIfNeeded();
  const preview = tile.getByRole("switch");
  await expect(preview).not.toBeChecked();
  await page.emulateMedia({ reducedMotion: "reduce" });
  await preview.click();
  await expect.poll(saved).toBe("dark");
  await expect(root).not.toHaveAttribute("data-twilight", /./);
});
