import { execFileSync } from "node:child_process";
import { readFileSync, writeFileSync } from "node:fs";
import assert from "node:assert/strict";
const words = (s) => s.split(" ");
// Name, brief vocabulary, palette, heading, surface, density, motion ceiling,
// spacing unit, radius, composition, motion curve, and favorite component groups.
const themes = [
  [
    "Obsidian",
    "dark premium architectural minimal precise luxury fintech",
    "111218 f1f0ec c9b7ff",
    "Space Grotesk",
    "Matte graphite and hairlines",
    1,
    3,
    6,
    8,
    "Align figures on a strict baseline. Isolate the primary action in a slim rail.",
    "0.25,0.8,0.2,1",
    "Data|Spatial|Navigation",
  ],
  [
    "Aether",
    "glass ethereal airy translucent ambient weather meditation light",
    "eff6ff 142544 294eac",
    "Manrope",
    "Frosted panes with opaque type",
    0,
    4,
    8,
    20,
    "Reserve a single translucent plane for controls. Keep body copy on a solid surface.",
    "0.22,1,0.36,1",
    "Liquid Glass|Optics|Spatial",
  ],
  [
    "Atelier",
    "editorial magazine fashion luxury portfolio photography elegant art",
    "faf5eb 312119 90391b",
    "Bodoni Moda",
    "Warm ivory stock and dark ink",
    0,
    3,
    8,
    2,
    "Lead with an oversized title and offset caption. Let images share one edge.",
    "0.33,1,0.68,1",
    "Typography|Layout|Kinetic",
  ],
  [
    "Kinetic",
    "sport playful physical game fitness energetic interactive music tempo",
    "161d25 f6f8fa c6ff39",
    "Archivo Black",
    "Rubber keys and high contrast type",
    1,
    4,
    6,
    14,
    "Group tactile controls around one live score. Leave room around moving parts.",
    "0.2,0.9,0.3,1",
    "Physics|Motion|Scenes",
  ],
  [
    "Monolith",
    "brutalist bold industrial poster structural raw graphic",
    "f5f5f1 121212 9a240b",
    "Archivo Black",
    "Flat ink and square edges",
    1,
    3,
    8,
    0,
    "Use strong rules and a single scale jump. Give each row one clear action.",
    "0.4,0,0.2,1",
    "Typography|Components|Icons",
  ],
  [
    "Bloom",
    "organic garden human health wellness family friendly calm nature",
    "f0f6eb 163c2c 216045",
    "Lora",
    "Soft paper and botanical color",
    0,
    3,
    8,
    18,
    "Place a progress cue beside the next achievable step. Keep supporting text close.",
    "0.32,0.72,0,1",
    "Organic|Feedback|Forms",
  ],
  [
    "Signal",
    "data dashboard analytics developer admin enterprise banking dense ai monitoring table finance metrics",
    "101922 e6f4ff 51e1c1",
    "IBM Plex Sans",
    "Opaque panels and tabular numerals",
    2,
    2,
    4,
    5,
    "Align columns and pin filters above results. Reserve accent color for exceptions.",
    "0.2,0,0,1",
    "Data|AI Native|Navigation|Forms",
  ],
  [
    "Nocturne",
    "cinematic immersive mysterious night cinema movie film video dramatic dark",
    "100f20 faf1de ffb864",
    "DM Serif Display",
    "Deep shadow and warm light",
    0,
    5,
    8,
    12,
    "Frame one subject in negative space. Place quiet playback controls below it.",
    "0.65,0,0.35,1",
    "Cinematic|Scenes|Optics",
  ],
  [
    "Paper",
    "documentation docs reading writing journal text quiet publishing article accessible book",
    "fffdf6 23241f 37583c",
    "Source Serif 4",
    "Uncoated paper and pencil rules",
    1,
    1,
    6,
    4,
    "Use a single reading column near 65 characters. Move utilities to the margin.",
    "0.2,0,0,1",
    "Components|Data|Layout",
  ],
  [
    "Prism",
    "optical colorful colour color generative creative experimental dimensional design studio light",
    "180e2a fff6ff f4a3ff",
    "Space Grotesk",
    "Tinted glass and spectral edges",
    0,
    5,
    8,
    16,
    "Set one color experiment against a neutral workspace. Keep controls outside the artwork.",
    "0.16,1,0.3,1",
    "Optics|Liquid Glass|Spatial|Typography",
  ],
];
const collections = themes.map(
  ([
    name,
    tags,
    palette,
    font,
    material,
    density,
    cap,
    unit,
    radius,
    layout,
    easing,
    groups,
  ]) => {
    const [surface, ink, accent] = words(palette).map((x) => "#" + x);
    return {
      name,
      tags: words(tags),
      surface,
      ink,
      accent,
      font,
      material,
      density,
      cap,
      unit,
      radius,
      layout,
      easing,
      groups: groups.split("|"),
    };
  },
);
const principles = [
  "Give each section a single focal point. Group controls by the outcome they affect.",
  "Use type scale and alignment before adding containers. Break symmetry to establish priority.",
  "Keep critical controls conventional and stable. Reserve glass for one legible focal plane.",
  "Explain a change through motion. Use brief local feedback for repeated actions.",
  "Wait for real events before announcing progress, completion or success.",
  "Provide cancellation, recovery and a still alternative. Preserve focus across transitions.",
  "Prefer direct manipulation for reversible choices. Confirm destructive actions or offer reliable undo.",
  "Respect reduced motion and leave reading surfaces still. Avoid automatic decorative loops.",
  "Pair color changes with labels or icons. Test keyboard, touch and screen reader behavior.",
];
// A functional family carries use and exclusion guidance, state ownership and
// companion candidates. Individual bindings supply the concrete trigger and task.
const families = [
  [
    "disclosure",
    "secondary detail inspection expand",
    "Keep the summary visible when opening supporting content",
    "Never use hidden detail as access control",
    "Divider Badge",
    "Accordion ExpandableCard CrystalCard IceVault PaperUniverse StarlightTicket CitationStack ButterflyFold FoldSpace",
  ],
  [
    "message",
    "feedback status notice error warning",
    "Report a specific state change close to its source",
    "Avoid essential instructions in transient messages",
    "Button StatusDot",
    "Alert Toast Banner Tooltip NotificationStack",
  ],
  [
    "identity",
    "profile membership author presence",
    "Identify the participant alongside their name",
    "Avoid relying on an image or color alone",
    "ListItem Tooltip",
    "Avatar AvatarGroup StatusDot Badge",
  ],
  [
    "action",
    "primary submit action",
    "Expose one clear action with busy and disabled states",
    "Avoid competing primary buttons",
    "Spinner Alert",
    "Button PulseButton MagneticButton PortalButton BubbleLaunch",
  ],
  [
    "structure",
    "section container group",
    "Group related content by proximity",
    "Avoid nested decorative surfaces",
    "Button Divider",
    "Card Divider FeatureCard PricingCard",
  ],
  [
    "choice",
    "preferences select options filter",
    "Make selected values visible and reversible",
    "Avoid unordered options when order is important",
    "Badge Button",
    "Checkbox Select RadioGroup ChipGroup Toggle ColorPicker Rating TagInput HaloPicker PetalPicker DewCheckbox MagneticCheckbox GuardrailGate",
  ],
  [
    "dialog",
    "modal confirmation destructive recovery",
    "Keep the affected object in view and restore focus after closing",
    "Avoid blocking routine reversible edits",
    "Button Alert",
    "Dialog ConfirmButton UndoToast",
  ],
  [
    "field",
    "entry input form edit",
    "Use a persistent label and show the next required correction",
    "Never log secrets or substitute placeholders for labels",
    "Button Alert",
    "Input TextArea PasswordInput PinInput NumberInput Keypad PasswordMeter",
  ],
  [
    "progress",
    "completion loading progress",
    "Drive completion from measured work and label indeterminate waits",
    "Avoid invented percentages and unbounded animation",
    "StatusDot Alert",
    "Progress Spinner Skeleton GlassHourglass EclipseLoader RocketStage VineProgress AgentBloom ReasoningLoom ToolChain",
  ],
  [
    "adjustment",
    "range precision slider adjust",
    "Preview the changed quantity during adjustment and announce the unit",
    "Avoid precision-only drag interactions",
    "Stat NumberInput",
    "Slider RangePicker SeekBar AllocationSlider HorizonDial GravitySlider WaterLens PrismMixer TimeTravelSlider SunsetScrubber HourOfRain TemperatureFlame SpringScale PendulumTempo WindGrass CoralFan TunnelZoom",
  ],
  [
    "setting",
    "preference toggle enable switch",
    "Reflect a reversible setting immediately and persist the committed choice",
    "Avoid irreversible operations on a toggle",
    "Tooltip StatusDot",
    "Switch DuskSwitch TideSwitch LavaLamp AuroraCurtain CinemaShutter LighthouseBeacon MemoryReef HumanHandoff InkSwitch GyroLock FireflyJar FeatherSwitch",
  ],
  [
    "navigation",
    "route workspace navigation mode",
    "Keep the selected destination and its content synchronized",
    "Avoid resetting unrelated state on navigation",
    "Breadcrumbs Divider",
    "Tabs PrismSwitch Pagination Breadcrumbs Stepper Carousel Menu ActionBar TreeView Dock MercuryDock FluidTabs TrainWindow ElasticMenu GravityGrid HoloDeck ParallaxAtlas CubeNavigator",
  ],
  [
    "search",
    "find filter query search",
    "Update the results and explain empty matches",
    "Avoid triggering a remote request for every keystroke",
    "EmptyState PagedList",
    "SearchInput FilterList CommandPalette SearchButton RetrievalRadar",
  ],
  [
    "empty",
    "empty onboarding first use",
    "Explain why there is no content and give a useful next step",
    "Avoid showing an empty state before loading finishes",
    "Button SearchInput",
    "EmptyState",
  ],
  [
    "record",
    "table result list comparison",
    "Keep row order, headings and the selected record legible",
    "Avoid animating every row on updates",
    "SearchInput Pagination",
    "ListItem Timeline DataTable SortableTable PagedList ReorderList",
  ],
  [
    "metric",
    "data chart measurement telemetry",
    "Include the measured quantity and its time window",
    "Avoid treating missing values as zero",
    "Stat DataTable",
    "Stat BarChart NumberTicker BottleGauge NeuralOrb TokenGarden VoiceNebula ConfidenceHalo InferencePulse CostOrbit PressureGauge JellyfishPulse StreamRibbon",
  ],
  [
    "reference",
    "documentation reading reference",
    "Keep content selectable and close to its context",
    "Avoid moving text while it is being read",
    "Accordion Divider",
    "CodeBlock Shortcut Quote",
  ],
  [
    "reaction",
    "save like reaction notification",
    "Keep selected state and counts consistent on reversal or failure",
    "Avoid repeated celebration on routine taps",
    "Avatar StatusDot",
    "LikeButton BookmarkButton NotificationBell ReactionBar",
  ],
  [
    "study",
    "practice quiz poll review",
    "Show the consequence of a choice and allow another attempt",
    "Avoid revealing an answer before the learner acts",
    "Progress Button",
    "FlipCard QuizCard FlashcardDeck Poll Checklist",
  ],
  [
    "feature",
    "explore feature focus showcase",
    "Use one focal surface and expose the same action by keyboard or touch",
    "Avoid hover-only information",
    "Button Badge",
    "TiltCard SpotlightCard OrbitCard HelixCard CardFan PixelGrid",
  ],
  [
    "title",
    "headline title lettering type",
    "Animate short headings once or on deliberate replay",
    "Avoid body paragraphs and rapidly changing labels",
    "Quote Divider",
    "RevealText Typewriter ScrambleText StaggerText RotatingText TidalType SplitFlap GravityType OrbitType RibbonType EchoType StencilType ConstellationType",
  ],
  [
    "timer",
    "elapsed time countdown",
    "Tie updates to an actual clock and support pause and reset",
    "Avoid announcing every tick",
    "Progress Button",
    "Countdown Stopwatch",
  ],
  [
    "composer",
    "send message draft chat prompt",
    "Preserve unsent text on failure and block duplicate submission",
    "Avoid confirming delivery on press",
    "TextArea Alert",
    "ChatComposer SendButton CometSend PromptForge",
  ],
  [
    "scene",
    "event illustration interactive effect",
    "Reserve the effect for a meaningful event and let it settle",
    "Avoid repeating effects on every render",
    "Button StatusDot",
    "Waveform ConfettiBurst RadarSweep RippleField MeteorShower Aperture DominoRun BouncePad RipplePond",
  ],
  [
    "transfer",
    "file import export download upload",
    "Expose file selection or export only when the asset is ready",
    "Never claim completion until the operation succeeds",
    "Progress Alert",
    "DownloadButton UploadButton OrigamiUpload",
  ],
  [
    "remove",
    "delete remove discard destructive",
    "Preserve a recovery path and identify what will be removed",
    "Avoid using animation as confirmation",
    "UndoToast ConfirmButton",
    "TrashButton BlackHoleDelete",
  ],
  [
    "utility",
    "toolbar quick action",
    "Provide an accessible action name and update the affected object",
    "Avoid unexplained icons in high stakes tasks",
    "Tooltip Badge",
    "RefreshButton CartButton SparkButton MailButton ChartButton SunButton CodeButton",
  ],
  [
    "counter",
    "quantity step increment count",
    "Show the unit and respect both bounds",
    "Avoid lengthy stepping over large ranges",
    "Stat Button",
    "PearlStepper FilmReel NewtonCounter SeedCounter StackElevator",
  ],
  [
    "routing",
    "model routing source selection agent",
    "Display the active scope and its consequences before submission",
    "Avoid implying a network operation has already happened",
    "PromptForge TokenGarden",
    "AgentSwarm ContextGalaxy ModelCarousel EmbeddingMap",
  ],
];
const levels = [
  "Still",
  "Feedback",
  "Functional",
  "Expressive",
  "Cinematic",
  "Immersive",
];
const explicit = {
  DuskSwitch: [
    "HorizonDial PrismMixer AuroraCurtain",
    "theme daylight dark mode light night appearance",
  ],
  HorizonDial: ["DuskSwitch PrismMixer", "intensity angle detail creativity"],
  GravityGrid: ["FluidTabs FilterList", "layout rearrange grid stack"],
  BlackHoleDelete: ["ConfirmButton UndoToast", "delete discard collapse"],
  AgentBloom: ["ReasoningLoom HumanHandoff", "agent progress workflow"],
  TemperatureFlame: [
    "PromptForge ModelCarousel",
    "model sampling temperature creativity",
  ],
  Aperture: ["CinemaShutter DownloadButton", "capture camera shutter video"],
  PromptForge: ["TemperatureFlame AgentBloom", "generate prompt generation"],
  DownloadButton: ["CinemaShutter Toast", "download export"],
  ChatComposer: ["SendButton AgentBloom", "conversation chat message"],
  DataTable: ["SearchInput Pagination", "read rows report table"],
  SortableTable: ["SearchInput Pagination", "sort sortable columns ranking"],
  CartButton: ["Stat NumberInput", "shopping basket subtotal ecommerce"],
  PrismMixer: ["HorizonDial ColorPicker", "color warmth tint atmosphere"],
  ConfettiBurst: ["Badge Stat", "celebrate success milestone"],
  TokenGarden: ["PromptForge CostOrbit", "token budget context"],
  SeekBar: ["Waveform FilmReel", "audio scrub playback video music"],
  CommandPalette: ["Shortcut SearchInput", "keyboard shortcuts commands"],
};
const patterns = [
  [
    "generation",
    "AI image video generation rendering",
    "PromptForge|submit valid prompt|lock duplicate submission;TemperatureFlame|settings captured|freeze sampling parameters;NeuralOrb|inference started|show active request;AgentBloom|progress received|update measured progress;EclipseLoader|processing output|replace inference activity;CinemaShutter|asset ready|reveal preview;DownloadButton|export available|enable download",
    "Keep prompt and settings, show the failing stage and retry only that stage",
    "Abort the active request and ignore late results",
  ],
  [
    "checkout",
    "checkout shopping cart payment store",
    "CartButton|item added|update subtotal;NumberInput|quantity changed|recalculate total;ConfirmButton|order reviewed|request explicit approval;Spinner|payment pending|prevent a second charge;Alert|order confirmed|announce receipt",
    "Preserve cart and check transaction status before retrying",
    "Return to cart before authorization",
  ],
  [
    "search",
    "find search filter browse results",
    "SearchInput|query changed|debounce remote lookup;Skeleton|request started|reserve result space;PagedList|results received|replace results and announce count;Pagination|page changed|preserve active filters",
    "Keep the query and last good results, show retry or clear filters",
    "Cancel stale queries and ignore out of order responses",
  ],
  [
    "upload",
    "upload file import attachment",
    "OrigamiUpload|file selected|validate type and size;Progress|bytes received|show measured bytes;StatusDot|processing finished|mark ready;Toast|record saved|announce filename",
    "Keep the selected file if allowed and offer resume",
    "Abort transfer and remove incomplete records",
  ],
  [
    "delete",
    "remove delete discard archive",
    "ConfirmButton|object selected|name the item;BlackHoleDelete|removal confirmed|collapse the local preview;UndoToast|item archived|offer restore while reversible",
    "Restore the row and focus, then offer retry",
    "Keep selection and return focus to the trigger",
  ],
  [
    "theme",
    "switch theme appearance dark mode light",
    "DuskSwitch|drag begins|preview light from thumb position;PrismMixer|warmth adjusted|tint the preview;Button|apply pressed|persist one theme choice",
    "Revert to the last saved theme and offer retry",
    "Discard the preview and restore the saved palette",
  ],
  [
    "conversation",
    "chat assistant messages conversation",
    "ChatComposer|draft accepted|retain a copy;AgentBloom|request started|show pending state;StreamRibbon|response chunks received|show actual throughput;CitationStack|citations verified|enable source inspection",
    "Keep the draft and resume from the last acknowledged message",
    "Stop streaming and mark partial content",
  ],
  [
    "dashboard",
    "dashboard analytics monitoring data reports",
    "FilterList|scope changed|retain previous values;Skeleton|refresh pending|reserve chart bounds;BarChart|series ready|replace series;DataTable|rows ready|provide exact values",
    "Flag old data with its timestamp and offer refresh",
    "Restore the previous filter and series",
  ],
  [
    "onboarding",
    "signup register account onboarding form",
    "Stepper|step entered|focus its heading;Input|value entered|validate locally;Checkbox|terms accepted|enable submit;Button|submit pressed|send once;Alert|account created|announce next step",
    "Return focus to the first invalid field and retain nonsecret data",
    "Discard sensitive fields and return to the previous step",
  ],
  [
    "publishing",
    "publish release document writing editor",
    "TextArea|edit started|retain a draft;Checklist|checks completed|enable review;ConfirmButton|review accepted|submit revision;Badge|publish acknowledged|show live revision",
    "Keep the draft and resolve conflicting edits before retrying",
    "Leave the last published revision unchanged",
  ],
];
export function design(records, version) {
  const map = new Map(records.map((r) => [r.name, r])),
    profiles = {};
  const lookup = (name) => {
    assert(map.has(name), name);
    return name;
  };
  for (const [role, terms, ideal, avoid, companions, names] of families)
    for (const name of words(names)) {
      const r = map.get(lookup(name));
      assert(!profiles[name], name);
      const prop = r.web.props;
      const is = (list) => words(list).includes(name);
      const art = [
        "Optics",
        "AI Native",
        "Scenes",
        "Physics",
        "Cinematic",
        "Liquid Glass",
        "Spatial",
        "Organic",
        "Typography",
      ].includes(r.group);
      const motion =
        name === "DuskSwitch"
          ? 5
          : is(
                "BlackHoleDelete MeteorShower Aperture CinemaShutter ConfettiBurst PortalButton OrbitCard AuroraCurtain TunnelZoom DominoRun",
              )
            ? 4
            : art || ["Motion", "Kinetic"].includes(r.group)
              ? 3
              : is(
                    "Divider CodeBlock Shortcut Quote Card Badge Stat DataTable Avatar AvatarGroup FeatureCard StatusDot",
                  )
                ? 0
                : ["Icons", "Navigation"].includes(r.group) ||
                    is(
                      "Dialog Carousel Stepper Toast Progress Skeleton Spinner",
                    )
                  ? 2
                  : 1;
      const weight =
        motion >= 4
          ? 9
          : art
            ? 7
            : role === "title" || role === "feature"
              ? 6
              : role === "record" || role === "action"
                ? 5
                : motion === 0
                  ? 2
                  : 3;
      const event = [
        "onProgressChange",
        "onValueChange",
        "onReplay",
        "onConfirm",
        "onUndo",
        "onSend",
        "onRun",
        "onSelect",
        "onLap",
        "onComplete",
        "onPress",
        "onChange",
        "onClick",
      ].find(
        (k) =>
          k in prop &&
          ![
            "Accordion",
            "Alert",
            "Avatar",
            "Badge",
            "Progress",
            "Card",
            "Dialog",
            "Button",
          ].includes(name),
      );
      const trigger =
        {
          Button: "onClick",
          Accordion: "onToggle",
          Dialog: "onClose",
          ChatComposer: "onSend",
          AgentBloom: "progress",
          Input: "onChange",
          Select: "onChange",
          Slider: "onChange",
          Checkbox: "onChange",
          Switch: "onChange",
        }[name] ??
        event ??
        ("completed" in prop
          ? "completed"
          : "value" in prop
            ? "value"
            : "props");
      const tags = explicit[name]?.[1] || "";
      const scores = Object.fromEntries(
        collections.map((c) => [
          c.name,
          Math.max(
            1,
            Math.min(
              10,
              6 +
                Number(c.groups.includes(r.group)) * 3 +
                Number(
                  c.tags.some((t) =>
                    (tags + " " + r.task).toLowerCase().includes(t),
                  ),
                ) -
                Math.max(0, motion - c.cap) * 2,
            ),
          ),
        ]),
      );
      const fav = collections
        .filter((c) => scores[c.name] >= 8)
        .map((c) => c.name);
      const pairs = words(explicit[name]?.[0] || companions)
        .filter((x) => x !== name)
        .map(lookup);
      const frequency =
        role === "metric" || role === "progress"
          ? "event-driven"
          : ["field", "adjustment", "search", "counter"].includes(role)
            ? "frequent"
            : "deliberate";
      profiles[name] = {
        name,
        role,
        keywords: terms + " " + tags,
        personality:
          name === "DuskSwitch"
            ? ["immersive", "cinematic", "playful"]
            : [levels[motion].toLowerCase(), r.group, role],
        purpose: r.task,
        idealFor: [ideal, r.task],
        avoidFor: [
          avoid,
          ...(motion >= 4 ? ["Dense tables and repeated rows"] : []),
        ],
        visualWeight: weight,
        motion,
        level: levels[motion],
        interaction: {
          trigger,
          nativeTrigger:
            name === "Input"
              ? "onChangeText"
              : name === "Switch"
                ? "onValueChange"
                : trigger in r.native.props
                  ? trigger
                  : ([
                      "onPress",
                      "onValueChange",
                      "onChangeText",
                      "onChange",
                    ].find((key) => key in r.native.props) ?? "props"),
          scope:
            name === "DuskSwitch" ? "page" : weight >= 7 ? "section" : "local",
          frequency,
          effect: r.description,
        },
        pairsWith: pairs,
        collections: scores,
        preferred: fav,
      };
    }
  assert.deepEqual(Object.keys(profiles).sort(), [...map.keys()].sort());
  for (const p of Object.values(profiles)) {
    p.competesWith = Object.values(profiles)
      .filter(
        (q) =>
          p.name !== q.name &&
          q.motion >= 4 &&
          p.motion >= 4 &&
          !p.pairsWith.includes(q.name),
      )
      .map((q) => q.name);
  }
  const sequences = patterns.map(([id, tags, steps, failure, cancel]) => ({
    id,
    tags,
    steps: steps.split(";").map((s) => {
      const [name, event, effect] = s.split("|");
      return { name: lookup(name), event, effect };
    }),
    failure,
    cancel,
  }));
  const book = {
    version,
    levels,
    principles,
    profiles,
    collections,
    sequences,
  };
  const json = JSON.stringify(book);
  for (const path of ["ui/design.json", "docs/public/design.json"])
    writeFileSync(path, json + "\n");
  execFileSync("rustc", [
    "--edition=2021",
    "--crate-type=cdylib",
    "--target=wasm32-unknown-unknown",
    "-C",
    "opt-level=z",
    "-C",
    "panic=abort",
    "-C",
    "strip=symbols",
    "src/design.rs",
    "-o",
    "target/rivet.wasm",
  ]);
  const wasm = readFileSync("target/rivet.wasm");
  writeFileSync(
    "mcp/generated.ts",
    "// Generated by scripts/design.mjs\nexport const bytes = new Uint8Array([" +
      [...wasm].join(",") +
      "]);\nexport const book = JSON.parse(" +
      JSON.stringify(json) +
      ");\n",
  );
}
