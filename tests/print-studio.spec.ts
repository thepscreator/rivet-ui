import { test, expect } from "@playwright/test";
import { readFile } from "node:fs/promises";

test("print controls update the drawing, progress, ink and exported paths", async ({
  page,
}) => {
  await page.goto("/components/horizondial/");
  await page.getByText("Try HorizonDial in the print studio").click();
  const lab = page.locator(".print-lab");
  const art = lab.locator(".print-sheet > svg");
  const slider = lab.getByRole("slider", { name: "Detail" });
  await slider.press("End");
  await expect(slider).toHaveAttribute("aria-valuetext", "80 lines");
  await expect(art.locator("path")).toHaveCount(80);
  await lab
    .getByRole("button", { name: "Bloom", exact: true })
    .press("ArrowRight");
  await expect(lab.getByRole("button", { name: "Orbit" })).toHaveAttribute(
    "aria-pressed",
    "true",
  );
  await expect(lab.locator(".rv-bloom")).toHaveAttribute(
    "data-phase",
    "working",
  );
  await expect(lab.locator(".rv-bloom")).toHaveAttribute(
    "data-phase",
    "complete",
  );
  await lab.locator(".rv-bloom").click();
  await expect(lab.locator(".rv-bloom-detail")).toContainText(
    "Orbit · 80 of 80 lines",
  );
  await lab.getByText("Adjust ink").click();
  const heat = lab.getByRole("slider", { name: "Warmth" });
  await heat.press("Home");
  await expect(lab.locator(".rv-bloom-detail")).toContainText("Warmth 0%");
  await lab.getByRole("switch").click();
  await expect(heat).toBeDisabled();
  const download = page.waitForEvent("download");
  await lab.getByText("Download SVG").click();
  const file = await download;
  expect(file.suggestedFilename()).toBe("rivet-orbit-80.svg");
  const xml = await readFile(await file.path(), "utf8");
  expect(xml.match(/<path /g)).toHaveLength(80);
  expect(xml).toContain('stroke="#1e1b26"');
  await page.setViewportSize({ width: 375, height: 812 });
  await page.emulateMedia({ reducedMotion: "reduce" });
  await lab.getByText("Waves").click();
  await expect(art).toHaveAttribute("aria-label", "Waves line study");
  await expect(lab.locator(".rv-bloom")).toHaveAttribute(
    "data-phase",
    "complete",
  );
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(375);
});
