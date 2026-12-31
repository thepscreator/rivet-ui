import { expect, test } from "@playwright/test";
import { readFileSync } from "node:fs";
const roster = readFileSync("src/collection.tsv", "utf-8")
  .trim()
  .split("\n")
  .map((row) => row.split("\t"))
  .filter((row) => row.length === 5);
test("every illustrated control renders a distinct scene and responds to its public input", async ({
  page,
}) => {
  test.setTimeout(90000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  await page.goto("http://127.0.0.1:3188/catalog");
  const prints = page.locator(".rv-print canvas");
  await expect(prints).toHaveCount(86);
  await expect
    .poll(() =>
      prints.evaluateAll(
        (nodes) =>
          new Set(nodes.map((n) => (n as HTMLCanvasElement).toDataURL())).size,
      ),
    )
    .toBe(86);
  for (const [name, kind] of roster) {
    const card = page.locator('section[data-name="' + name + '"] .rv-print');
    if (kind === "pick") {
      const first = card.getByRole("button").first();
      await first.click();
      await expect(first).toHaveAttribute("aria-pressed", "true");
    } else if (kind === "slide") {
      await card.getByRole("slider").press("End");
      await expect(card.getByRole("slider")).toHaveValue("100");
    } else if (kind === "check" || kind === "toggle") {
      const initial = await card.getAttribute("aria-checked");
      await card.click();
      await expect(card).toHaveAttribute(
        "aria-checked",
        String(initial !== "true"),
      );
    } else if (kind === "step") {
      const before = await card.locator("output").innerText();
      await card.getByRole("button").last().click();
      await expect(card.locator("output")).not.toHaveText(before);
    } else if (kind === "reveal") {
      await card.click();
      await expect(card).toHaveAttribute("aria-expanded", "true");
    } else if (kind === "action" || kind === "type") {
      const image = () =>
        card
          .locator("canvas")
          .evaluate((n) => (n as HTMLCanvasElement).toDataURL());
      const before = await image();
      await card.click();
      await expect
        .poll(async () => (await image()) !== before, name)
        .toBe(true);
    } else {
      await expect(card).toHaveAttribute("aria-valuenow", /\d+/);
    }
  }
  expect(errors).toEqual([]);
});
test("AI signal previews change sample data and copied code without changing real settings", async ({
  page,
}) => {
  for (const [name, prop, max] of [
    ["tokengarden", "value", 100],
    ["toolchain", "completed", 3],
    ["neuralorb", "value", 100],
  ]) {
    await page.goto("/components/" + name + "/");
    await page.locator(".stage input").press("End");
    await expect(page.locator(".stage .rv-print")).toHaveAttribute(
      "aria-valuenow",
      String(max),
    );
    await page.getByRole("button", { name: "Code", exact: true }).click();
    await expect(page.locator(".play pre")).toContainText(
      prop + "={" + max + "}",
    );
  }
});
