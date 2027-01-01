# Rivet UI

Typed React bindings generated from the rivet-ui Rust crate. The package contains compiled ES modules, declarations, and a shared stylesheet. React is a peer dependency. Applications consuming the archive need no Rust toolchain.

## Next.js and Vite

See the [interactive docs](https://thepscreator-rivet-ui.vercel.app/) and [agent guide](https://thepscreator-rivet-ui.vercel.app/llms.txt). Install from your project directory.

```sh
npm install @thepscreator/rivet-ui
```

Import the CSS once in app/layout.tsx (Next.js App Router), pages/_app.tsx (Pages Router), or src/main.tsx (Vite).

```tsx
import "@thepscreator/rivet-ui/styles.css";
```

Use a client component for event handlers in the App Router.

```tsx
"use client";
import { useState } from "react";
import { Button, Switch, Card } from "@thepscreator/rivet-ui";

export function Settings() {
  const [enabled, setEnabled] = useState(false);
  return (
    <Card>
      <label>
        <Switch checked={enabled} onChange={event => setEnabled(event.target.checked)} />
        Notifications
      </label>
      <Button disabled={!enabled} onClick={() => setEnabled(false)}>Reset</Button>
    </Card>
  );
}
```

| Component | Web API |
| --- | --- |
| Button | Defaults to type="button". Set type="submit" for forms. Variants are primary, secondary, outline, ghost and danger. Loading disables the button and sets aria-busy. |
| Alert, Badge | Use neutral, success, warning or danger as the variant. Alert announces status politely. |
| Avatar | Pass initials or an image with appropriate alt text as children. |
| Card | A styled div with standard HTML props. |
| Input, Select | Native input and select. Use children for option elements. |
| Checkbox, Switch | Native checkbox inputs. Read event.target.checked in onChange. |
| Progress, Slider | Native progress and range. The default maximum is 100. |
| Accordion | Details element with a required summary prop. |
| Dialog | Use a dialog ref with showModal() and close(). Supply an accessible name and a close button. |
| Tabs | Controlled group of toggle buttons. Pass items as strings, value as a zero-based index, and onChange to update it. Render the corresponding view in your app. |

Button, Input, Select and Avatar accept small, medium (default) or large as size. Supply labels for inputs. Use CSS custom properties on a parent to theme controls.

```css
.brand {
  --rv-accent: #5140bc;
  --rv-radius: 10px;
  --rv-surface: white;
  --rv-text: #222;
  --rv-soft: #f1f1f3;
  --rv-line: #dedee2;
  --rv-track: #c6c7cd;
}
```

## React Native

Use Metro with package exports enabled. Import from the native entry without CSS. Button wraps Pressable, Card wraps View, Input wraps TextInput and Switch wraps the native Switch. Use native event props and style overrides.

```tsx
import { Button, Card, Input, Switch } from "@thepscreator/rivet-ui/native";
import { useState } from "react";

export default function Profile() {
  const [active, setActive] = useState(false);
  return (
    <Card>
      <Input accessibilityLabel="Name" placeholder="Name" />
      <Switch accessibilityLabel="Active" value={active} onValueChange={setActive} />
      <Button onPress={() => setActive(true)}>Enable</Button>
    </Card>
  );
}
```

## AI agents and offline lookup

The [public JSON catalog](https://thepscreator-rivet-ui.vercel.app/catalog.json) includes the npm install command and the GitHub repository. Fetch [one component](https://thepscreator-rivet-ui.vercel.app/components/button.json) by its lowercase name to load only its web and native examples.

Once installed, use the package executable from the consuming project. The commands work without an API key or an external service.

```sh
npx --no-install rivet-ui list
npx --no-install rivet-ui list Motion
npx --no-install rivet-ui Rating next
npx --no-install rivet-ui Select native tsx
```

Omit the final tsx argument for JSON with the import, stylesheet, props and example. The web, vite and next targets share one implementation. For direct access use `require("@thepscreator/rivet-ui/catalog.json")` in a Node tooling script. Keep the catalog out of application bundles. The package also includes llms.txt. Use the declaration files for inherited platform props.

## Shared catalog

All 200 components are available in both entry points. The original 14 controls in the table above follow platform conventions. The following 186 additions share their prop contracts across targets.

| Group | Components |
| --- | --- |
| Forms | TextArea, PasswordInput, SearchInput, PinInput, NumberInput, RadioGroup, ChipGroup, Rating, ColorPicker, Toggle, TagInput, PasswordMeter, Checklist, RangePicker, SeekBar, Keypad, ChatComposer, AllocationSlider |
| Navigation | Pagination, Breadcrumbs, Stepper, Carousel, Menu, ActionBar, CommandPalette, TreeView, Dock |
| Feedback | Tooltip, Toast, Banner, EmptyState, Spinner, Skeleton, StatusDot, QuizCard, Countdown, ConfirmButton, UndoToast, NotificationStack |
| Layout | Divider, PricingCard, FeatureCard, ExpandableCard |
| Data | AvatarGroup, Stat, ListItem, Timeline, DataTable, CodeBlock, Shortcut, Quote, BarChart, FilterList, Poll, FlashcardDeck, SortableTable, PagedList, Stopwatch, ReorderList |
| Motion | LikeButton, BookmarkButton, NotificationBell, FlipCard, RevealText, PulseButton, TiltCard, SpotlightCard, MagneticButton, ReactionBar |
| Kinetic | Typewriter, ScrambleText, NumberTicker, StaggerText, RotatingText |
| Liquid Glass | MercuryDock, GravitySlider, FluidTabs, CrystalCard, WaterLens, TideSwitch, PrismMixer, GlassHourglass, DewCheckbox, LavaLamp, IceVault, PearlStepper, HaloPicker, BottleGauge, BubbleLaunch |
| Cinematic | BlackHoleDelete, PortalButton, EclipseLoader, PaperUniverse, TimeTravelSlider, FilmReel, AuroraCurtain, StarlightTicket, SunsetScrubber, CometSend, CinemaShutter, LighthouseBeacon, TrainWindow, HourOfRain, RocketStage |
| AI Native | NeuralOrb, AgentSwarm, ContextGalaxy, TokenGarden, ReasoningLoom, VoiceNebula, MemoryReef, ConfidenceHalo, PromptForge, GuardrailGate, ModelCarousel, InferencePulse, CostOrbit, RetrievalRadar, CitationStack, ToolChain, TemperatureFlame, EmbeddingMap, StreamRibbon, HumanHandoff |
| Physics | ElasticMenu, MagneticCheckbox, InkSwitch, OrigamiUpload, GravityGrid, NewtonCounter, SpringScale, DominoRun, PendulumTempo, GyroLock, PressureGauge, BouncePad |
| Organic | PetalPicker, FireflyJar, VineProgress, ButterflyFold, RipplePond, WindGrass, SeedCounter, CoralFan, JellyfishPulse, FeatherSwitch |
| Typography | TidalType, SplitFlap, GravityType, OrbitType, RibbonType, EchoType, StencilType, ConstellationType |
| Spatial | HoloDeck, TunnelZoom, ParallaxAtlas, CubeNavigator, StackElevator, FoldSpace |
| Optics | DuskSwitch, HorizonDial, PrismSwitch, AgentBloom |
| Scenes | OrbitCard, Waveform, ConfettiBurst, RadarSweep, HelixCard, RippleField, CardFan, MeteorShower, PixelGrid, Aperture |
| Icons | DownloadButton, UploadButton, SendButton, RefreshButton, TrashButton, CartButton, SparkButton, MailButton, ChartButton, SunButton, CodeButton, SearchButton |

### Motion and interaction

[Scenes](https://thepscreator-rivet-ui.vercel.app/#orbitcard) and [animated icons](https://thepscreator-rivet-ui.vercel.app/#sendbutton) replay on hover, keyboard focus or activation on web and on press in React Native. Pass a CSS or native color string as accent. TiltCard, SpotlightCard and MagneticButton respond to pointer movement or touch. New motion effects respect the system reduced motion setting. NumberTicker, Typewriter and ScrambleText accept durationMs.

```tsx
"use client";
import { OrbitCard } from "@thepscreator/rivet-ui";
import "@thepscreator/rivet-ui/styles.css";

export function Explore({ open }: { open: () => void }) {
  return <OrbitCard label="Explore" accent="#ff8142" onPress={open} />;
}
```

For React Native import OrbitCard from @thepscreator/rivet-ui/native and omit CSS. Use the offline CLI to discover more examples with `npx --no-install rivet-ui list Scenes`. RangePicker accepts a pair of percentages, SeekBar uses seconds and FlashcardDeck uses a zero-based index. TagInput, ReorderList and NotificationStack take arrays of strings.

For the new stateful controls, use value and onValueChange together, or defaultValue for internal state. Pagination starts at 1. Stepper, RadioGroup and Carousel use zero-based indices. ChipGroup uses an array of indices. Actions use onPress on both platforms. Set Toast duration to zero to keep it visible until dismissed.

```tsx
"use client";
import { useState } from "react";
import { Rating } from "@thepscreator/rivet-ui";

export default function Review() {
  const [rating, setRating] = useState(3);
  return <Rating label="Experience" value={rating} onValueChange={setRating} />;
}
```

For native Checkbox, Switch and Slider, pass value and onValueChange. Native Select and Tabs take items, value and onChange. Native Dialog takes title, visible and onClose. Native Progress needs a label and value. See the CLI for per-component examples.

### Optics

Use DuskSwitch as a controlled theme selector. Pass the current dark-mode boolean as `value` and the app's theme setter as `onValueChange`. Tap or drag the sky. The web switch supports Space and Enter. A drag previews the change until release.

Use the optional `onProgressChange` callback for a continuous preview. It follows the visible position from day (0) to night (1), including the settling animation. On web, set a CSS variable on your own container. On mobile, use the same normalized progress to interpolate colors. Save the preference in `onValueChange` only.

```tsx
<DuskSwitch
  label="Dark mode"
  value={dark}
  onValueChange={setDark}
  onProgressChange={t => page.current?.style.setProperty("--night", String(t))}
/>
```

```css
.page {
  background: linear-gradient(90deg, #090b1b calc(var(--night, 0) * 120% - 20%),
    #f5efe5 calc(var(--night, 0) * 120%));
}
```

HorizonDial emits whole numbers from 0 to 100. Convert the result to your model's supported range. PrismSwitch takes three short labels and returns their zero-based index. Drive AgentBloom with actual `idle`, `working`, `waiting`, `complete` or `error` events. Its boolean value controls whether the public summary is expanded. Keep private reasoning and credentials out of that summary.

Web uses canvas, SVG and CSS. React Native uses layered views and Animated with simplified scenery. Motion follows the device's reduced-motion setting.

#### Show what a control changes

Pass `valueText` to HorizonDial when the displayed unit differs from the 0–100 control position. The same text is available to assistive technology. PrismSwitch takes three short mode names and a zero-based index. On the web, use the left and right arrow keys to change the selected mode.

AgentBloom accepts optional measured `progress` from 0 to 100. The petals and percentage show the same value. Omit progress when the total is unknown. Use explicit status events to indicate completion or errors.

```tsx
<HorizonDial label="Detail" value={density} valueText={lines + " lines"} onValueChange={setDensity} />
<PrismSwitch label="Pattern" items={["Waves","Bloom","Orbit"]} value={mode} onValueChange={setMode} />
<AgentBloom label="Drawing" status={drawn === lines ? "complete" : "working"}
  progress={lines ? 100 * drawn / lines : undefined} detail={drawn + " of " + lines + " lines"} />
```

### Illustrated controls in 0.4.0

Use one expressive control for the most important interaction on a screen. Pair it with simple text and standard controls. The seven collections share motion preferences and typed props on both platforms. Web draws the artwork on canvas while native renders it with views and text. Native gradients and curves are simplified. Each scene rests between interactions and respects reduced motion.

- Use a zero-based index for three choices. Supply three short labels via `items`. Step counters cover 0–10. Sliders and read-only meters cover 0–100.
- Set `completed` to the count of finished steps, from 0 to 3. Use real measurements for the AI Native signals. For example, pass `Math.round(100 * used / capacity)` to TokenGarden when capacity is positive.
- Connect `onPress` to your actual action. OrigamiUpload requests your file picker. BlackHoleDelete needs your confirmation or undo logic. Neither performs file operations by itself.
- For illustrated typography, use short display copy up to 16 characters. Press to replay the animation. Keep longer text in a selectable heading nearby.

### Task recipes in 1.0.0

Each of the 200 components has an optional, self-contained task. On a component page, open the task below the preview. Try the interaction, reset it, or take the web or native code. The examples keep state local. Connect your own data, authentication, file picker and backend when adapting them. Sample meters illustrate input ranges and do not query a model or microphone.

```tsx
"use client";
import { CartButtonTask } from "@thepscreator/rivet-ui/recipes";

export default function Prints() {
  return <CartButtonTask />;
}
```

Use the same named import from `@thepscreator/rivet-ui/native/recipes` on React Native. The regular component entries stay independent. Use `rivet-ui TemperatureFlame native recipe` to retrieve editable TSX, or read `task`, `native.recipeImport` and `native.recipe` from the component record.

Pass `valueText` to illustrated sliders, counters and gauges to present domain units. Countdown calls `onComplete` once when it finishes. Stopwatch passes elapsed milliseconds to `onLap`. Illustrated titles accept `onReplay` for the replay gesture. Handle completion separately from a button press for asynchronous work.

## Choosing components in 1.0

The [design planner](https://rivetui.pratham.si/docs/ai-agents/#design-intelligence) and the Rivet MCP tools share one set of principles. Inspect a component's design disclosure in the docs or read the optional data export without loading the planner into your app.

```js
const design = require("@thepscreator/rivet-ui/design.json");
const dusk = design.profiles.DuskSwitch;
console.log(dusk.pairsWith, dusk.interaction, dusk.collections.Nocturne);
```

Each of the 200 profiles rates fit across Obsidian, Aether, Atelier, Kinetic, Monolith, Bloom, Signal, Nocturne, Paper and Prism. Higher fit (1–10) indicates a better stylistic match. Check task suitability and accessibility first. Motion ranges from 0 (still) to 5 (immersive). Apply reduced-motion fallbacks in the host app. Data and recommendations have no side effects on rendering.
