import { book as raw, bytes } from "./generated.js";
type Profile = {
  name: string;
  role: string;
  purpose: string;
  keywords: string;
  motion: number;
  visualWeight: number;
  level: string;
  pairsWith: string[];
  competesWith: string[];
  idealFor: string[];
  avoidFor: string[];
  interaction: {
    trigger: string;
    nativeTrigger: string;
    frequency: string;
    scope: string;
    effect: string;
  };
  collections: Record<string, number>;
  preferred: string[];
};
type Theme = {
  name: string;
  tags: string[];
  font: string;
  material: string;
  density: number;
  cap: number;
  unit: number;
  radius: number;
  surface: string;
  ink: string;
  accent: string;
  layout: string;
  easing: string;
  groups: string[];
};
type Sequence = {
  id: string;
  tags: string;
  steps: { name: string; event: string; effect: string }[];
  failure: string;
  cancel: string;
};
export const library = raw as {
  version: string;
  profiles: Record<string, Profile>;
  collections: Theme[];
  levels: string[];
  sequences: Sequence[];
  principles: string[];
};
const { profiles, collections, sequences, levels, principles } = library;
const kernel = new WebAssembly.Instance(new WebAssembly.Module(bytes))
  .exports as Record<string, (...args: number[]) => number>;
export type ElementSpec = {
  name: string;
  section?: string;
  parent?: string;
  primary?: boolean;
  motion?: number;
  frequency?: "frequent" | "deliberate" | "event-driven";
  label?: string;
  targetSize?: number;
  foreground?: string;
  background?: string;
  largeText?: boolean;
  keyboard?: boolean;
  focusVisible?: boolean;
  reducedFallback?: boolean;
  autoPlay?: boolean;
  canPause?: boolean;
  durationMs?: number;
  simulatedProgress?: boolean;
  colorOnly?: boolean;
  layout?: string;
  binding?: string;
};
export type Brief = {
  brief?: string;
  platform?: "next" | "vite" | "native";
  collection?: string;
  density?: "open" | "balanced" | "dense";
  reducedMotion?: boolean;
  critical?: boolean;
  names?: string[];
  elements?: ElementSpec[];
  limit?: number;
  sequence?: string;
};
const norm = (s: string) => s.toLowerCase().replace(/[\s_-]/g, "");
const byName = new Map(Object.values(profiles).map((p) => [norm(p.name), p]));
const density = ["open", "balanced", "dense"];
function get(name: string) {
  const p = byName.get(norm(name));
  if (!p)
    throw Error("Unknown component " + name + ". Use rivet_search_components.");
  return p;
}
function tokens(t: Theme, platform: string, cap: number, d: number) {
  const scale = t.unit * (d === 2 ? 0.75 : d === 0 ? 1.25 : 1);
  const spacing = [1, 2, 3, 4, 6, 8].map((x) => Math.round(scale * x));
  const sizes =
    d === 2 ? [14, 16, 20, 28] : d === 1 ? [16, 19, 26, 40] : [16, 22, 36, 56];
  const durationMs = levels.map((_, i) => (i > cap ? 0 : kernel.duration(i)));
  const colors = {
    surface: t.surface,
    text: t.ink,
    accent: t.accent,
    onAccent: t.surface,
  };
  const values = {
    colors,
    spacing,
    radius: t.radius,
    headingFont: t.font,
    fontSizes: sizes,
    durationMs,
    easing: t.easing.split(",").map(Number),
  };
  return {
    ...values,
    platform,
    fontSetup:
      "Use a licensed local font or system fallback. No font files are included.",
    ...(platform === "native"
      ? {
          style: {
            backgroundColor: t.surface,
            padding: spacing[2],
            borderRadius: t.radius,
          },
          textStyle: { color: t.ink, fontSize: sizes[0] },
          minTarget: 48,
        }
      : {
          css:
            ":root { " +
            Object.entries({
              ...colors,
              radius: t.radius + "px",
              gap: spacing[2] + "px",
              heading: '"' + t.font + '", system-ui',
              ease: "cubic-bezier(" + t.easing + ")",
              duration: durationMs[Math.min(cap, 2)] + "ms",
            })
              .map(([k, v]) => "--rivet-" + k + ": " + v + ";")
              .join(" ") +
            " }",
          minTarget: 44,
        }),
  };
}
const stop = new Set(
  "for this with from the into that have want build create make design app website page interface and using you user use one".split(
    " ",
  ),
);
const terms = (s: string) => [
  ...new Set(
    (s.toLowerCase().match(/[a-z0-9]+/g) || [])
      .filter((w) => w.length > 1 && !stop.has(w))
      .map((w) => (w.length > 4 ? w.replace(/s$/, "") : w)),
  ),
];
const hits = (q: string[], text: string) => {
  const pool = new Set(terms(text));
  return q.filter((w) => pool.has(w));
};
const domains = [
  [
    "music audio sound track recording podcast",
    "Waveform SeekBar PendulumTempo VoiceNebula",
  ],
  ["music audio sound", "Waveform SeekBar PendulumTempo"],
  ["dark appearance theme", "DuskSwitch PrismMixer"],
  [
    "video cinematic film camera photography movie",
    "Aperture FilmReel CinemaShutter SeekBar DownloadButton",
  ],
  [
    "generation generate inference generative ai model assistant",
    "PromptForge TemperatureFlame NeuralOrb AgentBloom TokenGarden HumanHandoff",
  ],
  [
    "chat message conversation chatbot",
    "ChatComposer AgentBloom CitationStack StreamRibbon",
  ],
  [
    "shopping checkout cart store ecommerce pricing",
    "CartButton NumberInput PricingCard ConfirmButton Stat",
  ],
  [
    "dashboard analytics metrics banking finance reporting monitoring",
    "Stat BarChart DataTable SortableTable SearchInput Pagination",
  ],
  ["theme dark appearance night", "DuskSwitch Switch SunButton PrismMixer"],
  [
    "authentication login password registration signup",
    "Input PasswordInput PasswordMeter Button Checkbox PinInput",
  ],
  [
    "reading documentation docs article book writing",
    "Quote Accordion CodeBlock Shortcut SearchInput",
  ],
  [
    "portfolio hero showcase landing artwork",
    "SpotlightCard StaggerText TiltCard MagneticButton",
  ],
  [
    "upload attachment import file",
    "UploadButton OrigamiUpload Progress Alert",
  ],
  [
    "deletion delete discard archive remove",
    "ConfirmButton UndoToast TrashButton BlackHoleDelete",
  ],
  ["form medical contact survey", "Input TextArea Checkbox Button Alert"],
  [
    "food delivery restaurant grocery",
    "SearchInput FilterList CartButton NumberInput Stat",
  ],
  ["tracker timekeeping", "Stopwatch Countdown Timeline"],
  [
    "booking ticket travel",
    "StarlightTicket TrainWindow NumberInput ConfirmButton",
  ],
  [
    "image generation generative studio",
    "PromptForge TemperatureFlame AgentBloom DownloadButton",
  ],
  ["health garden habits wellness", "VineProgress Checklist Countdown Stat"],
  ["calendar time clock timer", "Countdown Stopwatch Timeline"],
  ["search library filter find", "SearchInput FilterList PagedList EmptyState"],
  [
    "layout gallery navigation spatial",
    "GravityGrid FluidTabs CardFan HoloDeck",
  ],
  ["data table sort rows columns", "SortableTable DataTable Pagination"],
  [
    "learning quiz study education",
    "QuizCard FlashcardDeck Progress Checklist",
  ],
];
export function plan(tool: string, input: Brief) {
  const text = input.brief || "",
    q = terms(text),
    platform = input.platform ?? "next",
    native = platform === "native";
  const sensitive =
    !!input.critical ||
    /\b(bank(ing)?|medical|payment|finance|financial|emergency|clinical|password|checkout|trading)\b/i.test(
      text,
    );
  const requested = input.density
    ? density.indexOf(input.density)
    : /\b(dense|table|dashboard|monitoring|admin)\b/i.test(text) || sensitive
      ? 2
      : /landing|portfolio|hero|immersive/i.test(text)
        ? 0
        : undefined;
  const themes = collections
    .map((t) => {
      const matched = hits(q, t.tags.join(" "));
      const cap = kernel.ceiling(
        requested ?? t.density,
        +sensitive,
        +!!input.reducedMotion,
        t.cap,
      );
      return {
        theme: t,
        matched,
        score:
          kernel.direction(
            matched.length +
              Number(
                t.name === "Paper" && /documentation|docs|reading/i.test(text),
              ) +
              Number(
                t.name === "Prism" && /generativ|studio|artwork/i.test(text),
              ) +
              Number(
                t.name === "Nocturne" && /dark mode|theme switch/i.test(text),
              ),
            requested ?? 1,
            t.density,
            t.cap,
            cap,
          ) +
          (t.name === "Paper" && !matched.length && requested === undefined
            ? 1
            : 0),
      };
    })
    .sort((a, b) => b.score - a.score);
  const chosen = input.collection
    ? themes.find(
        (t) => t.theme.name.toLowerCase() === input.collection!.toLowerCase(),
      )
    : themes[0];
  if (!chosen)
    throw Error(
      "Unknown collection. Choose " + collections.map((x) => x.name).join(", "),
    );
  const theme = chosen.theme,
    d = requested ?? theme.density;
  const cap = kernel.ceiling(d, +sensitive, +!!input.reducedMotion, theme.cap);
  const direction = (t: typeof chosen) => {
    const c = t.theme,
      den = requested ?? c.density,
      limit = kernel.ceiling(den, +sensitive, +!!input.reducedMotion, c.cap);
    return {
      collection: c.name,
      reason: t.matched.length
        ? "Matches " + t.matched.join(", ")
        : input.collection === c.name
          ? "Requested collection"
          : "Fit for " +
            density[den] +
            " spacing and " +
            levels[limit] +
            " motion",
      personality: c.tags.slice(0, 4),
      density: density[den],
      material: c.material,
      composition: c.layout,
      typography: c.font,
      palette: [c.surface, c.ink, c.accent],
      maxMotion: limit,
      motion: levels[limit],
      avoid:
        limit <= 2
          ? "Avoid large transitions and decorative loops"
          : "Keep competing effects out of the same section",
    };
  };
  const base = {
    version: library.version,
    platform,
    direction: direction(chosen),
  };
  if (tool === "design_direction")
    return { ...base, principles, available: collections.map((t) => t.name) };
  if (tool === "design_tokens")
    return { ...base, tokens: tokens(theme, platform, cap, d) };
  const nodes: ElementSpec[] = input.elements?.length
    ? input.elements
    : (input.names ?? []).map((name) => ({ name }));
  const existing = nodes.map((n) => get(n.name));
  for (const n of nodes)
    if (n.parent && !nodes.some((x) => x.name === n.parent))
      throw Error("Missing parent element " + n.parent);
  const domain = domains.filter(([keys]) => hits(q, keys).length);
  const rank = (c: Theme, limit: number) => {
    const ranked = Object.values(profiles)
      .map((p) => {
        const match = hits(
          q,
          p.name.replace(/([a-z])([A-Z])/g, "$1 $2") +
            " " +
            p.keywords +
            " " +
            p.purpose,
        );
        const exact =
          norm(text) === norm(p.name) ||
          (/[a-z][A-Z]/.test(p.name) && q.includes(p.name.toLowerCase()));
        const fits = domain.filter(([, names]) =>
          names.split(" ").includes(p.name),
        );
        const related = existing.filter(
          (e) => e.pairsWith.includes(p.name) || p.pairsWith.includes(e.name),
        );
        const domainTerms = fits.reduce((n, [k]) => n + hits(q, k).length, 0);
        const anchor = fits.filter(([, names]) =>
          names.startsWith(p.name + " "),
        ).length;
        const intent = kernel.relevance(
          match.length,
          domainTerms,
          anchor,
          +exact,
          +!!domain.length,
        );
        const score = kernel.rank(
          intent,
          p.collections[c.name],
          p.motion,
          p.visualWeight,
          limit,
          +(d === 2 || p.interaction.frequency === "frequent"),
          related.length,
        );
        const trigger = native
          ? p.interaction.nativeTrigger
          : p.interaction.trigger;
        return {
          name: p.name,
          role: p.role,
          score,
          relevant: !!(
            fits.length ||
            exact ||
            related.length ||
            (!domain.length && match.length)
          ),
          match,
          reason: [
            exact ? "Named in brief" : "",
            match.length ? "Matches " + match.join(", ") : "",
            ...fits.map(([k]) => "Useful for " + hits(q, k).join(", ")),
            related.length
              ? "Pairs with " + related.map((x) => x.name).join(", ")
              : "",
            c.name + " fit " + p.collections[c.name] + "/10",
            p.motion > limit ? "Use a still or simpler treatment" : "",
          ]
            .filter(Boolean)
            .join(". "),
          purpose: p.purpose,
          trigger,
          avoid: p.avoidFor,
          docs:
            "https://rivetui.pratham.si/components/" +
            p.name.toLowerCase() +
            "/",
        };
      })
      .filter((p) => !existing.some((e) => e.name === p.name))
      .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name, "en"));
    return ranked;
  };
  const ranked = ["recommend_components", "compose_interface"].includes(tool)
    ? rank(theme, cap)
    : [];
  const pool = ranked.some((x) => x.relevant)
    ? ranked.filter((x) => x.relevant)
    : ranked;
  if (tool === "alternatives")
    return {
      ...base,
      alternatives: themes
        .filter((x) => x !== chosen)
        .slice(0, 3)
        .map((t) => {
          const dir = direction(t);
          return {
            ...dir,
            components: rank(t.theme, dir.maxMotion)
              .slice(0, 3)
              .map((p) => p.name),
          };
        }),
    };
  if (tool === "recommend_components")
    return {
      ...base,
      recommendations: pool.slice(0, input.limit ?? 6),
      existing: existing.map((p) => p.name),
    };
  const budget = {
    maxLevel: cap,
    cinematic: cap >= 4 ? 1 : 0,
    expressive: cap >= 3 ? 2 : 0,
    rule: "Per section. Serialize scene changes. Repeated interactions stop at functional feedback.",
  };
  function motion(items: ElementSpec[]) {
    const used = new Map<string, { hero: number; accents: number }>();
    return items.map((n) => {
      const p = get(n.name),
        section = n.section || "main",
        usage = used.get(section) ?? { hero: 0, accents: 0 };
      const requested = n.motion ?? p.motion;
      const level = kernel.allocate(
        requested,
        cap,
        usage.hero,
        usage.accents,
        +((n.frequency ?? p.interaction.frequency) === "frequent"),
      );
      if (level >= 4) usage.hero++;
      if (level === 3) usage.accents++;
      used.set(section, usage);
      return {
        name: p.name,
        section,
        requested,
        level,
        treatment: levels[level],
        durationMs: kernel.duration(level),
        trigger:
          n.binding ||
          (native ? p.interaction.nativeTrigger : p.interaction.trigger),
        scope: p.interaction.scope,
        adjustment:
          level < requested
            ? "Use a simpler control or remove its decorative transition to meet the budget"
            : "Keep the requested treatment",
        fallback:
          "Update the final value and its label immediately. Preserve focus.",
      };
    });
  }
  if (tool === "motion_plan") return { ...base, budget, plan: motion(nodes) };
  if (tool === "get_sequence") {
    const seq = input.sequence
      ? sequences.find((s) => s.id === input.sequence)
      : sequences
          .map((s) => ({ s, score: hits(q, s.tags).length }))
          .sort((a, b) => b.score - a.score)
          .find((x) => x.score > 0)?.s;
    if (!seq)
      throw Error(
        "Specify a sequence: " + sequences.map((x) => x.id).join(", "),
      );
    const steps = motion(seq.steps.map((s) => ({ name: s.name })));
    return {
      ...base,
      id: seq.id,
      steps: seq.steps.map((s, i) => ({
        ...s,
        motion: steps[i],
        after: i ? seq.steps[i - 1].event : null,
      })),
      overlap:
        "Keep controls available while waiting. Replace the previous active indicator when the next event arrives.",
      failure: seq.failure,
      cancel: seq.cancel,
      retry:
        "Reuse the validated inputs. Ignore obsolete request IDs and avoid duplicate writes.",
      reducedMotion:
        "Skip transitions. Keep labels, focus and status announcements.",
    };
  }
  if (tool === "compose_interface") {
    const selected = [...nodes];
    const roles = new Set(existing.map((p) => p.role));
    // Represent every matched task before filling remaining slots.
    const anchors = domain
      .map(([, names]) => pool.find((p) => names.split(" ").includes(p.name)))
      .filter(Boolean);
    const priority = pool.filter((p) => anchors.includes(p));
    for (const item of [...priority, ...pool]) {
      if (selected.length >= Math.max(nodes.length, input.limit ?? 5)) break;
      if (
        roles.has(item.role) ||
        item.score < 0 ||
        existing.some((p) => p.name === item.name)
      )
        continue;

      if (sensitive && profiles[item.name].motion > 2) continue;
      if (
        profiles[item.name].motion >= 4 &&
        selected.some((s) => get(s.name).motion >= 4)
      )
        continue;
      if (
        ["Switch", "DuskSwitch", "SunButton"].includes(item.name) &&
        selected.some((s) =>
          ["Switch", "DuskSwitch", "SunButton"].includes(s.name),
        )
      )
        continue;
      selected.push({ name: item.name });
      roles.add(item.role);
    }
    if (!selected.length) selected.push({ name: "Button" });
    const layout = selected.map((n, i) => {
      const p = get(n.name),
        section =
          n.section ??
          ([
            "field",
            "composer",
            "setting",
            "choice",
            "adjustment",
            "search",
            "navigation",
          ].includes(p.role)
            ? "controls"
            : ["progress", "message", "empty"].includes(p.role)
              ? "feedback"
              : ["action", "transfer", "remove", "utility", "dialog"].includes(
                    p.role,
                  )
                ? "actions"
                : "content");
      return {
        ...n,
        name: p.name,
        section,
        primary: n.primary ?? (i === 0 && !nodes.some((x) => x.primary)),
        purpose: p.purpose,
        binding:
          n.binding ??
          (native ? p.interaction.nativeTrigger : p.interaction.trigger),
        pairsWith: p.pairsWith.filter((a) =>
          selected.some((z) => z.name === a),
        ),
      };
    });
    const order = ["controls", "content", "actions", "feedback"];
    layout.sort((a, b) => order.indexOf(a.section) - order.indexOf(b.section));
    return {
      ...base,
      layout,
      imports:
        "import { " +
        [...new Set(layout.map((n) => n.name))].join(", ") +
        ' } from "@thepscreator/rivet-ui' +
        (native ? "/native" : "") +
        '";',
      arrangement: native
        ? "Stack in reading order. Put the primary action above the safe area."
        : "Use one column on small screens. Keep related controls beside the main result on wider screens.",
      budget,
      motion: motion(layout),
      states: {
        empty: "Explain what input is needed.",
        pending: "Preserve geometry and show measured work.",
        error: "Keep user input and offer a safe retry.",
        success: "Announce the confirmed result and expose the next action.",
      },
      next: "Call rivet_get_examples with the selected names and mode recipe. Wire actions to actual application state.",
    };
  }
  const findings: {
    area: string;
    severity: string;
    component: string;
    issue: string;
    fix: string;
  }[] = [];
  const flag = (
    area: string,
    severity: string,
    component: string,
    issue: string,
    fix: string,
  ) => findings.push({ area, severity, component, issue, fix });
  const pairs = [];
  for (let i = 0; i < nodes.length; i++)
    for (let j = i + 1; j < nodes.length; j++) {
      const a = existing[i],
        b = existing[j],
        l = nodes[i],
        r = nodes[j],
        same = (l.section ?? "main") === (r.section ?? "main");
      const related =
        a.pairsWith.includes(b.name) || b.pairsWith.includes(a.name);
      const duplicate =
        a.role === b.role && !!l.binding && l.binding === r.binding;
      const result = kernel.pairing(
        +same,
        +related,
        +duplicate,
        a.visualWeight,
        b.visualWeight,
        l.motion ?? a.motion,
        r.motion ?? b.motion,
      );
      const pair = [a.name, b.name];
      const advice = [
        "No known conflict. Keep labels distinct.",
        "Connect their state through an explicit event.",
        "Separate the focal points or simplify the secondary one.",
        "Consolidate controls for the same binding.",
      ][result];
      pairs.push({
        pair,
        sameSection: same,
        relationship: ["neutral", "companion", "competition", "duplicate"][
          result
        ],
        advice,
      });
      if (result >= 2)
        flag(
          "cohesion",
          "warning",
          pair.join(" + "),
          result === 2 ? "Competing focal points" : "Repeated binding",
          advice,
        );
      if (same && l.primary && r.primary)
        flag(
          "hierarchy",
          "warning",
          pair.join(" + "),
          "Multiple primary actions",
          "Choose one primary action for this section.",
        );
    }
  if (tool === "check_compatibility") return { ...base, pairs };
  const plan = motion(nodes);
  nodes.forEach((n, i) => {
    const p = existing[i],
      name = p.name;
    const warn = (issue: string, fix: string, severity = "warning") =>
      flag("accessibility", severity, name, issue, fix);
    if (n.label !== undefined && !n.label.trim())
      warn(
        "Missing accessible name",
        "Supply a concise, persistent action label.",
        "critical",
      );
    if (n.keyboard === false && !native)
      warn(
        "No keyboard path",
        "Add keyboard operation and a focusable trigger.",
        "critical",
      );
    if (n.focusVisible === false)
      warn("Focus is hidden", "Provide a high contrast focus indicator.");
    if (n.targetSize !== undefined && n.targetSize < (native ? 48 : 44))
      warn(
        "Small hit area",
        "Expand the interactive area to the recommended " +
          (native ? 48 : 44) +
          (native ? " dp." : " CSS px."),
      );
    if (n.colorOnly)
      warn("State relies on color", "Add text or a distinct symbol.");
    if (n.reducedFallback === false && plan[i].requested > 0)
      warn(
        "Missing still treatment",
        "Honor reduced motion and show the final state.",
      );
    if (
      n.autoPlay &&
      !n.canPause &&
      (n.durationMs === undefined || n.durationMs > 5000)
    )
      warn(
        "Prolonged automatic movement",
        "Provide pause, stop or hide controls.",
      );
    if (n.foreground && n.background) {
      const lum = (hex: string) =>
        [1, 3, 5]
          .map((i) => parseInt(hex.slice(i, i + 2), 16) / 255)
          .map((x) => (x <= 0.04045 ? x / 12.92 : ((x + 0.055) / 1.055) ** 2.4))
          .reduce((s, v, k) => s + v * [0.2126, 0.7152, 0.0722][k], 0);
      const a = lum(n.foreground),
        b = lum(n.background),
        ratio = kernel.contrast(Math.max(a, b), Math.min(a, b)),
        min = n.largeText ? 3 : 4.5;
      if (ratio < min)
        warn(
          "Text contrast " + ratio.toFixed(2) + ":1",
          "Use at least " + min + ":1 contrast on the rendered background.",
          "critical",
        );
    }
    if (plan[i].requested > plan[i].level)
      flag(
        "motion",
        "warning",
        name,
        "Motion exceeds the budget",
        plan[i].adjustment,
      );
    if (n.simulatedProgress)
      flag(
        "cohesion",
        "critical",
        name,
        "Simulated result",
        "Bind to measured completion or show an indeterminate wait.",
      );
    if (
      n.layout &&
      i >= 2 &&
      nodes[i - 1].layout === n.layout &&
      nodes[i - 2].layout === n.layout
    )
      flag(
        "restraint",
        "note",
        name,
        "Repeated layout",
        "Check whether a single section or editorial row better reflects the content.",
      );
    const parent = n.parent && nodes.find((x) => x.name === n.parent);
    if (
      parent &&
      get(parent.name).role === "structure" &&
      p.role === "structure"
    )
      flag(
        "restraint",
        "warning",
        name,
        "Nested surfaces",
        "Remove one container and use spacing.",
      );
    if (
      n.primary &&
      nodes.some(
        (other, j) =>
          j !== i &&
          other.section === n.section &&
          !other.primary &&
          existing[j].visualWeight > p.visualWeight + 2,
      )
    )
      flag(
        "hierarchy",
        "warning",
        name,
        "Primary action is visually weaker",
        "Reduce emphasis on secondary controls.",
      );
  });
  const accessibility = tool === "accessibility_review";
  const relevant = accessibility
    ? findings.filter((f) => f.area === "accessibility")
    : findings;
  const scores = Object.fromEntries(
    (accessibility
      ? ["accessibility"]
      : ["hierarchy", "cohesion", "motion", "restraint", "accessibility"]
    ).map((k) => {
      const count = (s: string) =>
        relevant.filter((f) => f.area === k && f.severity === s).length;
      return [
        k,
        k === "accessibility" &&
        !nodes.some((n) =>
          [
            n.label,
            n.keyboard,
            n.targetSize,
            n.focusVisible,
            n.reducedFallback,
            n.colorOnly,
            n.autoPlay,
            n.foreground && n.background,
          ].some((x) => x !== undefined),
        )
          ? null
          : kernel.review(count("critical"), count("warning"), count("note")),
      ];
    }),
  );
  return {
    ...base,
    scores,
    findings: relevant,
    scope:
      "Heuristic review of supplied properties only. Missing evidence is not a pass. No screenshot or runtime inspection.",
    manualChecks: [
      "Verify reading order, labels and announcements with a screen reader.",
      "Test keyboard and touch operation, zoom and text scaling.",
      "Test reduced motion, error recovery, contrast over imagery and focus restoration.",
    ],
  };
}
