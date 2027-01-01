import { test, expect } from "@playwright/test";
test("preview and example stay in sync", async ({ page }) => {
  await page.setViewportSize({ width: 1360, height: 900 });
  await page.goto("/#button");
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
  await page.goto("/#button");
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
  await expect(page.locator("html")).toHaveAttribute("data-theme", "light");
  for (const path of await page
    .locator("aside a")
    .evaluateAll((links) => links.map((l) => l.getAttribute("href")!))) {
    if (path === "/components/") continue;
    await page.goto(path);
    await expect(page.locator("h1")).toHaveText(
      new RegExp("^" + path.split("/")[2].replaceAll("-", " ") + "$", "i"),
    );
    expect(
      await page.evaluate(() => document.documentElement.scrollWidth),
      path,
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
  test.setTimeout(180000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  page.on("console", (m) => {
    if (m.type() === "error") errors.push(m.text());
  });
  const { components } = await (await request.get("/catalog.json")).json();
  expect(components.length).toBe(200);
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
  test.setTimeout(180000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const { components } = await (await request.get("/catalog.json")).json();
  await page.goto("/#button");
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
test("live gallery mounts every component and preserves bookmarks", async ({
  page,
  request,
  context,
}) => {
  test.setTimeout(60000);
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  test.setTimeout(180000);
  const errors: string[] = [];
  page.on("pageerror", (e) => errors.push(e.message));
  const { components } = await (await request.get("/catalog.json")).json();
  await page.goto("/#components");
  await expect(page.locator(".tile")).toHaveCount(components.length);
  await page.getByRole("button", { name: "Copy install command" }).click();
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toBe("npm install @thepscreator/rivet-ui");
  await page.getByLabel("Copy TiltCard TSX").click();
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain("import { TiltCard }");
  await page.getByLabel("Save TiltCard", { exact: true }).click();
  await page.reload();
  await page.getByText("Saved 1", { exact: true }).click();
  await expect(page.locator(".tile")).toHaveCount(1);
  await page.getByLabel("Unsave TiltCard").click();
  await page.getByText("Browse all components").click();
  await page.getByText("More", { exact: true }).first().click();
  await page.locator(".choices").getByText("Basics").click();
  await expect(page.locator(".tile")).toHaveCount(14);
  await page.locator(".categories button").first().click();
  for (const name of await page
    .locator(".tile")
    .evaluateAll((tiles) =>
      tiles.map((t) => t.getAttribute("data-component")),
    )) {
    const card = page.locator('[data-component="' + name + '"]');
    await card.scrollIntoViewIfNeeded();
    await expect(card.locator(".live").first()).toBeAttached();
    await expect(card.locator(".live > *").first(), name!).toBeAttached();
  }
  expect(errors).toEqual([]);
  await page.locator(".filters").scrollIntoViewIfNeeded();
  await page.locator(".filters").getByText("Scenes", { exact: true }).click();
  await page.getByLabel("Open OrbitCard").click();
  await page.locator(".usage").getByText("React Native").click();
  await page.getByLabel("Copy for AI").click();
  await expect
    .poll(() => page.evaluate(() => navigator.clipboard.readText()))
    .toContain("rivet-ui/native");
  await expect(page.locator(".agent-tools a")).toHaveAttribute(
    "href",
    "/components/orbitcard.json",
  );
  await page.goBack();
  await expect(page.locator(".tile")).toHaveCount(10);
});
test("mobile gallery search, menu and touch", async ({ browser }) => {
  const page = await browser.newPage({
    viewport: { width: 375, height: 812 },
    hasTouch: true,
  });
  await page.goto("/#components");
  await page.getByLabel("Menu", { exact: true }).tap();
  await page.locator("aside").getByText("AI Agents", { exact: true }).tap();
  await expect(page.locator("h1")).toHaveText("AI Agents");
  await page.getByLabel("Menu", { exact: true }).tap();
  await page.locator("aside").getByText("All components").tap();
  await page.locator('[data-component="TiltCard"]').scrollIntoViewIfNeeded();
  await page.locator(".rv-tilt").tap();
  await expect(page.locator(".sample [role=status]").first()).toBeVisible();
  await page.getByLabel("Replay TiltCard").tap();
  await page.getByRole("button", { name: "Search documentation" }).tap();
  await page.getByRole("searchbox").fill("magnetic button");
  await page.keyboard.press("Enter");
  await expect(page.locator("h1")).toHaveText("MagneticButton");
  await page.close();
});
test("component records are discoverable without JavaScript", async ({
  browser,
}) => {
  const page = await browser.newPage({ javaScriptEnabled: false });
  await page.goto("/");
  await expect(page.locator("noscript li a")).toHaveCount(200);
  await expect(
    page.locator('noscript a[href="/components/tiltcard.json"]'),
  ).toHaveText("TiltCard");
  await page.close();
});
test("MCP guide builds read-only and project-scoped client configurations", async ({
  page,
  request,
}) => {
  await page.goto("/#ai-agents");
  await page
    .getByRole("link", { name: "Connect the Rivet MCP server" })
    .click();
  await expect(page.locator("h1")).toHaveText("MCP Server");
  const config = page.locator(".client-config pre");
  const url = "https://thepscreator-rivet-ui.vercel.app/mcp";
  await expect(page.locator(".endpoint pre")).toHaveText(url);
  await expect(page.getByRole("link", { name: "official MCP Registry" })).toHaveAttribute(
    "href", "https://registry.modelcontextprotocol.io/?q=io.github.thepscreator%2Frivet-ui",
  );
  await expect(page.getByRole("link", { name: "Registry metadata (JSON)" })).toHaveAttribute(
    "href", "https://registry.modelcontextprotocol.io/v0.1/servers/io.github.thepscreator%2Frivet-ui/versions/latest",
  );
  await expect(config).toHaveText('[mcp_servers.rivet-ui]\nurl = "' + url + '"');
  await page.getByRole("button", { name: "Claude Code", exact: true }).click();
  expect(JSON.parse(await config.innerText()).mcpServers["rivet-ui"]).toEqual({type:"http", url});
  await page.getByRole("button", { name: "VS Code", exact: true }).click();
  expect(JSON.parse(await config.innerText()).servers["rivet-ui"]).toEqual({
    type: "http",
    url,
  });
  await page.getByRole("button", { name: "JSON", exact: true }).click();
  expect(JSON.parse(await config.innerText()).mcpServers["rivet-ui"]).toEqual({
    url,
  });
  await page.getByRole("button", { name: "Local server" }).click();
  await page.getByRole("button", { name: "Codex", exact: true }).click();
  await expect(config).toHaveText(
    "codex mcp add rivet-ui -- npx -y @thepscreator/rivet-ui-mcp@1.4.0",
  );
  await page.getByRole("button", { name: "Claude Code", exact: true }).click();
  await expect(config).toContainText("claude mcp add --transport stdio");
  await page.getByRole("button", { name: "VS Code", exact: true }).click();
  const vscode = JSON.parse(await config.innerText());
  expect(vscode.servers["rivet-ui"].type).toBe("stdio");
  await page.getByText("Enable npm installation in one project").click();
  await page.getByRole("button", { name: "JSON", exact: true }).click();
  const json = JSON.parse(await config.innerText());
  expect(json.mcpServers["rivet-ui"].args).toEqual([
    "-y",
    "@thepscreator/rivet-ui-mcp@1.4.0",
    "--project",
    "/absolute/path/to/app",
  ]);
  await page.setViewportSize({ width: 375, height: 812 });
  expect(
    await page.evaluate(() => document.documentElement.scrollWidth),
  ).toBeLessThanOrEqual(375);
  expect(await (await request.get("/llms.txt")).text()).toContain(
    "rivet_get_component",
  );
});

test("landing page switches installers and opens the catalog", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("button", { name: "pnpm", exact: true }).click();
  await expect(page.locator(".install-line code")).toHaveText("pnpm add @thepscreator/rivet-ui");
  const clock = page.getByRole("switch", {name:"Dark mode", exact:true});
  await clock.click();
  await expect(clock).not.toBeChecked();
  await expect(page.locator("html")).toHaveAttribute("data-theme","light");
  await page.getByRole("button", {name:"Grid",exact:true}).click();
  await expect(page.locator(".rack")).toHaveAttribute("data-layout","1");
  await page.getByRole("button", {name:/Remove selection/}).click();
  await page.getByRole("button", {name:"Restore DuskSwitch"}).click();
  await page.getByRole("button", {name:"Native code"}).click();
  await expect(page.locator(".try pre").first()).toContainText("/native/recipes");
  await page.getByText("Explore components").click();
  await expect(page.locator(".tile")).toHaveCount(200);
  await page.locator(".brand").click();
  await expect(page.locator(".release-link")).toBeVisible();
  await page.setViewportSize({ width: 375, height: 812 });
  await page.getByLabel("Menu", { exact: true }).click();
  await page.getByRole("button", { name: "FAQ" }).click();
  await expect(page.locator("#questions h2")).toBeInViewport();
  expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBe(375);
});

test("search crawlers receive complete HTML and canonical URLs", async ({request})=>{
  const origin="https://rivetui.pratham.si";
  const xml=await (await request.get("/sitemap.xml")).text();
  const paths=[...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map(m=>new URL(m[1]));
  expect(new Set(paths.map(p=>p.href)).size).toBe(208);
  for(const url of paths){
    expect(url.origin).toBe(origin);
    expect(url.hash).toBe("");
    const response=await request.get(url.pathname);
    expect(response.status()).toBe(200);
    const html=await response.text();
    expect(html).toContain('<link rel="canonical" href="'+url.href+'"');
    expect(html).toContain('application/ld+json');
    expect(html.match(/<h1[ >]/g)).toHaveLength(1);
    if(url.pathname.startsWith("/components/") && url.pathname!=="/components/"){
      expect(html).toContain('class="usage"');
    }
  }
});

test("Optics supports scrubbing, keyboard control, theme binding and reduced motion", async ({page})=>{
 await page.goto("/components/duskswitch/")
 const toggle=page.getByRole("switch",{name:"Dark mode"})
 await expect(toggle).toBeChecked()
 const box=(await toggle.boundingBox())!
 const at=(x:number)=>page.mouse.move(box.x+x*box.width,box.y+box.height/2,{steps:6})
 await at(.81)
 await page.mouse.down()
 await at(.5)
 await expect(toggle).toBeChecked()
 await at(.24)
 await page.mouse.up()
 await expect(toggle).not.toBeChecked()
 await expect(page.locator("html")).toHaveAttribute("data-theme","light")
 await page.emulateMedia({reducedMotion:"reduce"})
 await toggle.press("Space")
 await expect(toggle).toBeChecked()
 await expect(page.locator("html")).toHaveAttribute("data-theme","dark")
 await page.goto("/components/")
 await page.locator(".filters").getByText("Optics",{exact:true}).click()
 await expect(page.locator(".tile")).toHaveCount(4)
 const slider=page.getByRole("slider",{name:"Creativity"})
 await slider.press("ArrowRight")
 await expect(slider).toHaveValue("69")
 await page.getByRole("button",{name:"Build",exact:true}).click()
 await expect(page.getByRole("button",{name:"Build",exact:true})).toHaveAttribute("aria-pressed","true")
 await page.locator(".rv-bloom").click()
 await expect(page.getByText("Exploring three layouts for the cover.")).toBeVisible()
 expect(await page.locator(".rv-bloom").evaluate(el=>el.getAnimations({subtree:true}).length)).toBe(0)
})

test("Save artwork exports the active landscape in both themes", async ({ page }) => {
  await page.goto("/");
  const save = page.getByRole("button", { name: "Save artwork" });
  const theme = page.getByRole("switch", { name: "Dark mode", exact: true });
  const images: Buffer[] = [];
  for (const dark of [true, false]) {
    if (await theme.isChecked() !== dark) await theme.click();
    const pending = page.waitForEvent("download", { timeout: 10000 });
    await save.click();
    const download = await pending;
    expect(download.suggestedFilename()).toBe("rivet-horizon.png");
    const chunks: Buffer[] = [];
    for await (const chunk of await download.createReadStream()) chunks.push(chunk);
    const png = Buffer.concat(chunks);
    expect(png.subarray(0, 8).toString("hex")).toBe("89504e470d0a1a0a");
    expect(png.readUInt32BE(16)).toBeGreaterThan(300);
    expect(png.readUInt32BE(20)).toBeGreaterThan(300);
    images.push(png);
  }
  expect(images[0].equals(images[1])).toBe(false);
});
