import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
export async function verifyDesign(client, run) {
  const book = JSON.parse(
    readFileSync(new URL("../ui/design.json", import.meta.url)),
  );
  const catalog = JSON.parse(
    readFileSync(new URL("../ui/catalog.json", import.meta.url)),
  );
  const call = (name, params) => run(client, name, params);
  for (const platform of ["next","vite","native"]) {
    const input={brief:"Cinematic AI video generation studio",platform};
    const project=await call("export_project",input);
    const expected=await call("compose_interface",input);
    assert.deepEqual(project.components,expected.layout.map(n=>n.name));
    const screen=project.files[project.entry];
    assert.match(screen,/New scene/);
    assert.match(screen,/changeScene/);
    assert.equal(screen.includes("styles.css"),platform!=="native");
    assert.equal(project.entry,platform==="next"?"app/page.tsx":"App.tsx");
    assert.equal(JSON.parse(project.files["package.json"]).dependencies[catalog.package],catalog.version);
  }
  const escaped=await call("export_project",{brief:'login form "</script> ${notCode}',platform:"vite"});
  assert.ok(!escaped.files["App.tsx"].includes("</script>"));
  const remote = JSON.parse(
    (await client.readResource({ uri: "rivet://ui/design" })).contents[0].text,
  );
  assert.deepEqual(remote, book);
  assert.equal(remote.collections.length, 10);
  assert.equal(remote.version, catalog.version);
  assert.equal(Object.keys(remote.profiles).length, 200);
  for (const item of catalog.components) {
    const p = book.profiles[item.name];
    assert.equal(item.task, p.purpose);
    for (const c of book.collections)
      assert.ok(p.collections[c.name] >= 1 && p.collections[c.name] <= 10);
    for (const mate of [...p.pairsWith, ...p.competesWith])
      assert.ok(mate !== p.name && book.profiles[mate]);
    assert.ok(p.motion >= 0 && p.motion <= 5);
  }
  for (const c of book.collections) {
    const { tokens } = await call("design_tokens", {
      platform: "native",
      collection: c.name,
    });
    assert.equal(tokens.style.backgroundColor, c.surface);
    assert.equal(tokens.css, undefined);
  }
  const web = await call("design_tokens", {
    platform: "vite",
    collection: "Paper",
    reducedMotion: true,
  });
  assert.ok(web.tokens.durationMs.every((n) => n === 0));
  assert.match(web.tokens.css, /--rivet-accent/);
  const brief = "Cinematic AI video generation studio";
  const direction = await call("design_direction", { brief });
  assert.equal(direction.direction.collection, "Nocturne");
  assert.equal(direction.available.length, 10);
  const ideas = await call("recommend_components", {
    brief: "AI music production dashboard",
  });
  assert.ok(ideas.recommendations.some((x) => x.name === "Waveform"));
  const video = await call("compose_interface", { brief, platform: "native" });
  assert.ok(video.layout.some((x) => x.name === "Aperture"));
  assert.match(video.imports, /rivet-ui\/native/);
  assert.equal(video.layout.filter((x) => x.primary).length, 1);
  const names = ["DuskSwitch", "Aperture", "MeteorShower", "AgentBloom"];
  const motion = await call("motion_plan", { names, collection: "Nocturne" });
  assert.deepEqual(
    motion.plan.map((p) => p.level),
    [5, 3, 3, 2],
  );
  const quiet = await call("motion_plan", { names, reducedMotion: true });
  assert.ok(quiet.plan.every((p) => p.durationMs === 0));
  const bank = await call("motion_plan", {
    names,
    brief: "banking dashboard",
    collection: "Prism",
  });
  assert.ok(bank.plan.every((p) => p.level <= 2));
  const comparison = await call("check_compatibility", { names });
  assert.equal(comparison.pairs[0].relationship, "competition");
  const separate = await call("check_compatibility", {
    elements: [
      { name: "DuskSwitch", section: "nav" },
      { name: "Aperture", section: "hero" },
    ],
  });
  assert.equal(separate.pairs[0].relationship, "neutral");
  const alternative = await call("alternatives", { brief });
  assert.equal(
    new Set(alternative.alternatives.map((a) => a.collection)).size,
    3,
  );
  const poor = [
    {
      name: "Button",
      label: "",
      primary: true,
      foreground: "#aaaaaa",
      background: "#ffffff",
      keyboard: false,
      targetSize: 24,
    },
    { name: "AgentBloom", simulatedProgress: true, primary: true },
  ];
  const report = await call("design_review", { elements: poor });
  assert.ok(
    report.scores.cohesion < 100 &&
      report.scores.hierarchy < 100 &&
      report.scores.accessibility < 100,
  );
  const access = await call("accessibility_review", { elements: poor });
  assert.equal(access.findings.length, 4);
  assert.equal(
    (await call("accessibility_review", { names: ["Button"] })).scores
      .accessibility,
    null,
  );
  for (const sequence of book.sequences) {
    const flow = await call("get_sequence", {
      sequence: sequence.id,
      reducedMotion: true,
    });
    assert.ok(
      flow.failure &&
        flow.cancel &&
        flow.retry &&
        flow.steps.every((s) => s.event && s.motion.durationMs === 0),
    );
  }
  for (const [name, args] of [
    ["motion_plan", { names: ["Missing"] }],
    ["design_tokens", { collection: "unknown" }],
    ["design_review", { elements: [{ name: "Button", motion: 7 }] }],
    [
      "accessibility_review",
      { elements: [{ name: "Input", background: "white" }] },
    ],
    ["check_compatibility", { names: ["Card"] }],
  ]) {
    const res = await client.callTool({
      name: "rivet_" + name,
      arguments: args,
    });
    assert.ok(res.isError, name);
  }
}
