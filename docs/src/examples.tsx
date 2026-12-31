"use client";
import React from "react";
import {
  Accordion,
  Alert,
  Avatar,
  Badge,
  Button,
  Card,
  Checkbox,
  Dialog,
  Input,
  Progress,
  Select,
  Slider,
  Switch,
  Tabs,
  DuskSwitch,
  HorizonDial,
  PrismSwitch,
  AgentBloom,
  TextArea,
  PasswordInput,
  SearchInput,
  PinInput,
  NumberInput,
  RadioGroup,
  ChipGroup,
  Rating,
  ColorPicker,
  Toggle,
  Pagination,
  Breadcrumbs,
  Stepper,
  Carousel,
  Menu,
  ActionBar,
  Tooltip,
  Toast,
  Banner,
  EmptyState,
  Spinner,
  Skeleton,
  StatusDot,
  Divider,
  AvatarGroup,
  Stat,
  ListItem,
  Timeline,
  DataTable,
  CodeBlock,
  Shortcut,
  Quote,
  BarChart,
  PricingCard,
  FeatureCard,
  LikeButton,
  BookmarkButton,
  NotificationBell,
  FlipCard,
  RevealText,
  PulseButton,
  TiltCard,
  SpotlightCard,
  MagneticButton,
  Typewriter,
  ScrambleText,
  NumberTicker,
  StaggerText,
  RotatingText,
  CommandPalette,
  TagInput,
  FilterList,
  PasswordMeter,
  Checklist,
  Poll,
  QuizCard,
  FlashcardDeck,
  TreeView,
  SortableTable,
  PagedList,
  RangePicker,
  SeekBar,
  Countdown,
  Stopwatch,
  ConfirmButton,
  UndoToast,
  ReorderList,
  Dock,
  ExpandableCard,
  ReactionBar,
  Keypad,
  ChatComposer,
  NotificationStack,
  AllocationSlider,
  OrbitCard,
  Waveform,
  ConfettiBurst,
  RadarSweep,
  HelixCard,
  RippleField,
  CardFan,
  MeteorShower,
  PixelGrid,
  Aperture,
  DownloadButton,
  UploadButton,
  SendButton,
  RefreshButton,
  TrashButton,
  CartButton,
  SparkButton,
  MailButton,
  ChartButton,
  SunButton,
  CodeButton,
  SearchButton,
  MercuryDock,
  GravitySlider,
  FluidTabs,
  CrystalCard,
  WaterLens,
  TideSwitch,
  PrismMixer,
  GlassHourglass,
  DewCheckbox,
  LavaLamp,
  IceVault,
  PearlStepper,
  HaloPicker,
  BottleGauge,
  BubbleLaunch,
  BlackHoleDelete,
  PortalButton,
  EclipseLoader,
  PaperUniverse,
  TimeTravelSlider,
  FilmReel,
  AuroraCurtain,
  StarlightTicket,
  SunsetScrubber,
  CometSend,
  CinemaShutter,
  LighthouseBeacon,
  TrainWindow,
  HourOfRain,
  RocketStage,
  NeuralOrb,
  AgentSwarm,
  ContextGalaxy,
  TokenGarden,
  ReasoningLoom,
  VoiceNebula,
  MemoryReef,
  ConfidenceHalo,
  PromptForge,
  GuardrailGate,
  ModelCarousel,
  InferencePulse,
  CostOrbit,
  RetrievalRadar,
  CitationStack,
  ToolChain,
  TemperatureFlame,
  EmbeddingMap,
  StreamRibbon,
  HumanHandoff,
  ElasticMenu,
  MagneticCheckbox,
  InkSwitch,
  OrigamiUpload,
  GravityGrid,
  NewtonCounter,
  SpringScale,
  DominoRun,
  PendulumTempo,
  GyroLock,
  PressureGauge,
  BouncePad,
  PetalPicker,
  FireflyJar,
  VineProgress,
  ButterflyFold,
  RipplePond,
  WindGrass,
  SeedCounter,
  CoralFan,
  JellyfishPulse,
  FeatherSwitch,
  TidalType,
  SplitFlap,
  GravityType,
  OrbitType,
  RibbonType,
  EchoType,
  StencilType,
  ConstellationType,
  HoloDeck,
  TunnelZoom,
  ParallaxAtlas,
  CubeNavigator,
  StackElevator,
  FoldSpace,
} from "@thepscreator/rivet-ui";
export const examples = {
  Accordion: function AccordionDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <Accordion summary="Getting started">Install Rivet UI.</Accordion>;
  },
  Alert: function AlertDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <Alert variant="success">Project saved</Alert>;
  },
  Avatar: function AvatarDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <Avatar>JD</Avatar>;
  },
  Badge: function BadgeDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <Badge variant="success">Live</Badge>;
  },
  Button: function ButtonDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <Button onClick={() => onAction("Create")}>Create project</Button>;
  },
  Card: function CardDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <Card>Workspace</Card>;
  },
  Checkbox: function CheckboxDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <label>
        <Checkbox /> Notifications
      </label>
    );
  },
  Dialog: function DialogDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    const ref = React.useRef<HTMLDialogElement>(null);
    return (
      <>
        {" "}
        <button onClick={() => ref.current?.showModal()}>Open</button>
        <Dialog ref={ref} aria-label="Details">
          Details<button onClick={() => ref.current?.close()}>Close</button>
        </Dialog>
      </>
    );
  },
  Input: function InputDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <Input aria-label="Name" placeholder="Name" />;
  },
  Progress: function ProgressDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <Progress aria-label="Progress" value={65} />;
  },
  Select: function SelectDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <Select aria-label="Role">
        <option>Editor</option>
        <option>Viewer</option>
      </Select>
    );
  },
  Slider: function SliderDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <Slider aria-label="Volume" defaultValue={40} />;
  },
  Switch: function SwitchDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <Switch aria-label="Enabled" />;
  },
  Tabs: function TabsDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    const [value, set] = React.useState(0);
    return (
      <Tabs items={["Activity", "Settings"]} value={value} onChange={set} />
    );
  },
  DuskSwitch: function DuskSwitchDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <DuskSwitch
        label="Dark mode"
        onValueChange={(dark) => onAction(dark ? "Night" : "Day")}
      />
    );
  },
  HorizonDial: function HorizonDialDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <HorizonDial label="Creativity" defaultValue={68} />;
  },
  PrismSwitch: function PrismSwitchDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <PrismSwitch
        label="Work mode"
        items={["Ask", "Plan", "Build"]}
        defaultValue={1}
      />
    );
  },
  AgentBloom: function AgentBloomDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <AgentBloom
        label="Sketching"
        status="working"
        detail="Exploring three layouts for the cover."
      />
    );
  },
  TextArea: function TextAreaDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <TextArea label="Notes" limit={240} />;
  },
  PasswordInput: function PasswordInputDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <PasswordInput label="Password" />;
  },
  SearchInput: function SearchInputDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <SearchInput label="Search projects" />;
  },
  PinInput: function PinInputDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <PinInput label="Verification code" length={6} />;
  },
  NumberInput: function NumberInputDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <NumberInput label="Seats" defaultValue={3} min={1} max={20} />;
  },
  RadioGroup: function RadioGroupDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <RadioGroup items={["Personal", "Team", "Business"]} />;
  },
  ChipGroup: function ChipGroupDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <ChipGroup items={["Design", "Code", "Research"]} defaultValue={[0]} />
    );
  },
  Rating: function RatingDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <Rating label="Experience" defaultValue={4} />;
  },
  ColorPicker: function ColorPickerDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <ColorPicker
        colors={["#cc400d", "#d88510", "#168370", "#4850b8", "#9b4887"]}
        defaultValue="#168370"
      />
    );
  },
  Toggle: function ToggleDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <Toggle label="Bold" />;
  },
  Pagination: function PaginationDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <Pagination total={12} defaultValue={1} />;
  },
  Breadcrumbs: function BreadcrumbsDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <Breadcrumbs
        items={["Home", "Projects", "Rivet"]}
        onSelect={(i) => onAction(i)}
      />
    );
  },
  Stepper: function StepperDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <Stepper items={["Account", "Plan", "Review"]} defaultValue={1} />;
  },
  Carousel: function CarouselDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <Carousel
        items={[
          "Build your workspace",
          "Invite collaborators",
          "Publish a project",
        ]}
      />
    );
  },
  Menu: function MenuDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <Menu
        label="Actions"
        items={["Duplicate", "Archive"]}
        onSelect={(i) => onAction(i)}
      />
    );
  },
  ActionBar: function ActionBarDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <ActionBar
        items={["Edit", "Share", "Save"]}
        onSelect={(i) => onAction(i)}
      />
    );
  },
  Tooltip: function TooltipDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <Tooltip label="What is a seat?" message="One seat per team member." />
    );
  },
  Toast: function ToastDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <Toast message="Project saved" duration={8000} />;
  },
  Banner: function BannerDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <Banner message="Version 0.2 is ready to install." />;
  },
  EmptyState: function EmptyStateDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <EmptyState
        title="No projects yet"
        message="Create a project to get started."
        action="Create project"
        onPress={() => onAction("Create")}
      />
    );
  },
  Spinner: function SpinnerDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <Spinner label="Saving changes" />;
  },
  Skeleton: function SkeletonDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <Skeleton lines={3} />;
  },
  StatusDot: function StatusDotDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <StatusDot label="Available" online />;
  },
  Divider: function DividerDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <Divider label="or continue with" />;
  },
  AvatarGroup: function AvatarGroupDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <AvatarGroup
        names={["Ada Lee", "Kai Yu", "Maya Roy", "Sam Fox"]}
        limit={3}
      />
    );
  },
  Stat: function StatDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <Stat label="Monthly visits" amount="24,890" change={12.8} />;
  },
  ListItem: function ListItemDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <ListItem
        title="Account settings"
        detail="Edit your profile"
        onPress={() => onAction("Edit")}
      />
    );
  },
  Timeline: function TimelineDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <Timeline items={["Project created", "Review complete", "Released"]} />
    );
  },
  DataTable: function DataTableDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <DataTable
        headers={["Project", "Status"]}
        rows={[
          ["Rivet", "Live"],
          ["Studio", "Draft"],
        ]}
      />
    );
  },
  CodeBlock: function CodeBlockDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <CodeBlock language="Rust" code="let count = 42;" />;
  },
  Shortcut: function ShortcutDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <Shortcut keys={["⌘", "Shift", "K"]} />;
  },
  Quote: function QuoteDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <Quote
        text="Start with the smallest useful thing."
        author="Design notes"
      />
    );
  },
  BarChart: function BarChartDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <BarChart
        data={[
          { label: "Mon", amount: 28 },
          { label: "Tue", amount: 46 },
          { label: "Wed", amount: 34 },
        ]}
      />
    );
  },
  PricingCard: function PricingCardDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <PricingCard
        title="Studio"
        price="$24 / month"
        features={["Unlimited projects", "Five seats"]}
        action="Choose Studio"
        onPress={() => onAction("Studio")}
      />
    );
  },
  FeatureCard: function FeatureCardDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <FeatureCard
        icon="✦"
        title="Shared drafts"
        detail="Review changes together before launch."
      />
    );
  },
  LikeButton: function LikeButtonDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <LikeButton label="Like" />;
  },
  BookmarkButton: function BookmarkButtonDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <BookmarkButton label="Save" />;
  },
  NotificationBell: function NotificationBellDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <NotificationBell count={3} onPress={() => onAction("Inbox")} />;
  },
  FlipCard: function FlipCardDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <FlipCard front="What is Rivet?" back="A Rust-powered UI library." />
    );
  },
  RevealText: function RevealTextDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <RevealText text="Build something remarkable." />;
  },
  PulseButton: function PulseButtonDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <PulseButton label="Launch project" onPress={() => onAction("Launch")} />
    );
  },
  TiltCard: function TiltCardDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <TiltCard
        title="Spacewalk"
        detail="Tilt the surface to explore"
        onPress={() => onAction("Open")}
      />
    );
  },
  SpotlightCard: function SpotlightCardDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <SpotlightCard
        title="Northern lights"
        detail="Move the light across the card"
        onPress={() => onAction("Open")}
      />
    );
  },
  MagneticButton: function MagneticButtonDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <MagneticButton title="Get started" onPress={() => onAction("Open")} />
    );
  },
  Typewriter: function TypewriterDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <Typewriter text="Hello, explorer." />;
  },
  ScrambleText: function ScrambleTextDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <ScrambleText text="Signal acquired" />;
  },
  NumberTicker: function NumberTickerDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <NumberTicker target={12500} prefix="$" />;
  },
  StaggerText: function StaggerTextDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <StaggerText text="Make room for wonder" />;
  },
  RotatingText: function RotatingTextDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <RotatingText items={["Design", "Build", "Deploy"]} />;
  },
  CommandPalette: function CommandPaletteDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <CommandPalette
        items={["Design", "Build", "Deploy"]}
        onRun={(command) => onAction(command)}
      />
    );
  },
  TagInput: function TagInputDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <TagInput label="Topics" defaultValue={["Motion"]} />;
  },
  FilterList: function FilterListDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <FilterList items={["Design", "Build", "Deploy"]} />;
  },
  PasswordMeter: function PasswordMeterDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <PasswordMeter label="New password" />;
  },
  Checklist: function ChecklistDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <Checklist items={["Design", "Build", "Deploy"]} defaultValue={[0]} />
    );
  },
  Poll: function PollDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <Poll
        question="Next project?"
        options={["Studio", "Journal"]}
        votes={[12, 8]}
      />
    );
  },
  QuizCard: function QuizCardDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <QuizCard
        question="Which planet has rings?"
        options={["Earth", "Saturn"]}
        answer="Saturn"
      />
    );
  },
  FlashcardDeck: function FlashcardDeckDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <FlashcardDeck
        cards={[
          { front: "Capital of Japan?", back: "Tokyo" },
          { front: "Capital of France?", back: "Paris" },
        ]}
      />
    );
  },
  TreeView: function TreeViewDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <TreeView
        nodes={[
          { label: "Source", children: ["main.rs", "lib.rs"] },
          { label: "Tests", children: ["ui.spec.ts"] },
        ]}
      />
    );
  },
  SortableTable: function SortableTableDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <SortableTable
        headers={["Project", "Stars"]}
        rows={[
          ["Atlas", "42"],
          ["Dawn", "130"],
        ]}
      />
    );
  },
  PagedList: function PagedListDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <PagedList items={["Design", "Build", "Deploy"]} pageSize={2} />;
  },
  RangePicker: function RangePickerDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <RangePicker label="Price band" defaultValue={[20, 75]} />;
  },
  SeekBar: function SeekBarDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <SeekBar duration={180} label="Audio position" defaultValue={42} />;
  },
  Countdown: function CountdownDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <Countdown seconds={30} />;
  },
  Stopwatch: function StopwatchDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <Stopwatch label="Session" />;
  },
  ConfirmButton: function ConfirmButtonDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <ConfirmButton label="Archive" onConfirm={() => onAction("Archived")} />
    );
  },
  UndoToast: function UndoToastDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <UndoToast message="Item moved" onUndo={() => onAction("Restored")} />
    );
  },
  ReorderList: function ReorderListDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <ReorderList
        label="Priority"
        defaultValue={["Inbox", "Review", "Done"]}
      />
    );
  },
  Dock: function DockDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <Dock items={["Design", "Build", "Deploy"]} />;
  },
  ExpandableCard: function ExpandableCardDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <ExpandableCard
        title="Field notes"
        summary="Iceland, day 4"
        detail="The trail follows the coast to a black sand beach."
      />
    );
  },
  ReactionBar: function ReactionBarDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <ReactionBar items={["🔥", "🎉", "💡"]} />;
  },
  Keypad: function KeypadDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <Keypad maxDigits={6} />;
  },
  ChatComposer: function ChatComposerDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <ChatComposer limit={240} onSend={(message) => onAction(message)} />;
  },
  NotificationStack: function NotificationStackDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <NotificationStack
        title="Updates"
        defaultValue={["Build passed", "Preview ready"]}
      />
    );
  },
  AllocationSlider: function AllocationSliderDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <AllocationSlider left="Save" right="Spend" defaultValue={35} />;
  },
  OrbitCard: function OrbitCardDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <OrbitCard
        label="Mission control"
        onPress={() => onAction("Mission control")}
      />
    );
  },
  Waveform: function WaveformDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <Waveform
        label="Voice preview"
        onPress={() => onAction("Voice preview")}
      />
    );
  },
  ConfettiBurst: function ConfettiBurstDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <ConfettiBurst label="Celebrate" onPress={() => onAction("Celebrate")} />
    );
  },
  RadarSweep: function RadarSweepDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <RadarSweep
        label="Find devices"
        onPress={() => onAction("Find devices")}
      />
    );
  },
  HelixCard: function HelixCardDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <HelixCard label="Sequence" onPress={() => onAction("Sequence")} />;
  },
  RippleField: function RippleFieldDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <RippleField
        label="Send a signal"
        onPress={() => onAction("Send a signal")}
      />
    );
  },
  CardFan: function CardFanDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <CardFan
        label="Browse collection"
        onPress={() => onAction("Browse collection")}
      />
    );
  },
  MeteorShower: function MeteorShowerDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <MeteorShower label="Night sky" onPress={() => onAction("Night sky")} />
    );
  },
  PixelGrid: function PixelGridDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <PixelGrid
        label="Explore pixels"
        onPress={() => onAction("Explore pixels")}
      />
    );
  },
  Aperture: function ApertureDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <Aperture label="Capture" onPress={() => onAction("Capture")} />;
  },
  DownloadButton: function DownloadButtonDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <DownloadButton label="Download" onPress={() => onAction("Download")} />
    );
  },
  UploadButton: function UploadButtonDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <UploadButton label="Upload" onPress={() => onAction("Upload")} />;
  },
  SendButton: function SendButtonDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <SendButton label="Send" onPress={() => onAction("Send")} />;
  },
  RefreshButton: function RefreshButtonDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <RefreshButton label="Refresh" onPress={() => onAction("Refresh")} />
    );
  },
  TrashButton: function TrashButtonDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <TrashButton label="Remove" onPress={() => onAction("Remove")} />;
  },
  CartButton: function CartButtonDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <CartButton label="Add to cart" onPress={() => onAction("Add to cart")} />
    );
  },
  SparkButton: function SparkButtonDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <SparkButton label="Generate" onPress={() => onAction("Generate")} />
    );
  },
  MailButton: function MailButtonDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <MailButton label="Inbox" onPress={() => onAction("Inbox")} />;
  },
  ChartButton: function ChartButtonDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <ChartButton label="Analytics" onPress={() => onAction("Analytics")} />
    );
  },
  SunButton: function SunButtonDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <SunButton label="Light mode" onPress={() => onAction("Light mode")} />
    );
  },
  CodeButton: function CodeButtonDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <CodeButton label="Source" onPress={() => onAction("Source")} />;
  },
  SearchButton: function SearchButtonDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <SearchButton label="Search" onPress={() => onAction("Search")} />;
  },
  MercuryDock: function MercuryDockDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <MercuryDock
        label="Workspace"
        items={["Mail", "Files", "Notes"]}
        defaultValue={1}
      />
    );
  },
  GravitySlider: function GravitySliderDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <GravitySlider label="Pull" defaultValue={46} />;
  },
  FluidTabs: function FluidTabsDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <FluidTabs
        label="Library"
        items={["All", "Saved", "New"]}
        defaultValue={1}
      />
    );
  },
  CrystalCard: function CrystalCardDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <CrystalCard label="Obsidian" detail="Volcanic glass · specimen 07" />
    );
  },
  WaterLens: function WaterLensDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <WaterLens label="Magnification" defaultValue={62} />;
  },
  TideSwitch: function TideSwitchDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <TideSwitch label="Deep focus" />;
  },
  PrismMixer: function PrismMixerDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <PrismMixer label="Warmth" defaultValue={38} />;
  },
  GlassHourglass: function GlassHourglassDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <GlassHourglass label="Time elapsed" value={sample ?? 57} />;
  },
  DewCheckbox: function DewCheckboxDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <DewCheckbox label="Keep a copy" defaultValue />;
  },
  LavaLamp: function LavaLampDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <LavaLamp label="Ambient light" defaultValue />;
  },
  IceVault: function IceVaultDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <IceVault
        label="Access policy"
        detail="Only invited editors can open this board."
      />
    );
  },
  PearlStepper: function PearlStepperDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <PearlStepper label="Pearls" defaultValue={4} />;
  },
  HaloPicker: function HaloPickerDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <HaloPicker
        label="Finish"
        items={["Opal", "Amber", "Jade"]}
        defaultValue={1}
      />
    );
  },
  BottleGauge: function BottleGaugeDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <BottleGauge label="Reservoir" value={sample ?? 72} />;
  },
  BubbleLaunch: function BubbleLaunchDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <BubbleLaunch label="Release" onPress={() => onAction("Launch")} />;
  },
  BlackHoleDelete: function BlackHoleDeleteDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <BlackHoleDelete
        label="Discard draft"
        onPress={() => onAction("Discard")}
      />
    );
  },
  PortalButton: function PortalButtonDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <PortalButton label="Enter studio" onPress={() => onAction("Enter")} />
    );
  },
  EclipseLoader: function EclipseLoaderDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <EclipseLoader label="Rendering" value={sample ?? 68} />;
  },
  PaperUniverse: function PaperUniverseDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <PaperUniverse
        label="Field notes"
        detail="A paper city rises along the river."
      />
    );
  },
  TimeTravelSlider: function TimeTravelSliderDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <TimeTravelSlider label="Season" defaultValue={42} />;
  },
  FilmReel: function FilmReelDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <FilmReel label="Frame" defaultValue={3} />;
  },
  AuroraCurtain: function AuroraCurtainDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <AuroraCurtain label="Polar lights" defaultValue />;
  },
  StarlightTicket: function StarlightTicketDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <StarlightTicket label="Admit one" detail="Row G · Seat 14 · Screen 3" />
    );
  },
  SunsetScrubber: function SunsetScrubberDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <SunsetScrubber label="Daylight" defaultValue={74} />;
  },
  CometSend: function CometSendDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <CometSend label="Transmit" onPress={() => onAction("Send")} />;
  },
  CinemaShutter: function CinemaShutterDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <CinemaShutter label="Blind preview" />;
  },
  LighthouseBeacon: function LighthouseBeaconDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <LighthouseBeacon label="Broadcast" defaultValue />;
  },
  TrainWindow: function TrainWindowDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <TrainWindow
        label="Route"
        items={["Coast", "Valley", "City"]}
        defaultValue={1}
      />
    );
  },
  HourOfRain: function HourOfRainDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <HourOfRain label="Rainfall" defaultValue={58} />;
  },
  RocketStage: function RocketStageDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <RocketStage label="Ascent" value={sample ?? 35} />;
  },
  NeuralOrb: function NeuralOrbDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <NeuralOrb label="Agent activity" value={sample ?? 56} />;
  },
  AgentSwarm: function AgentSwarmDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <AgentSwarm
        label="Active agent"
        items={["Plan", "Code", "Test"]}
        defaultValue={1}
      />
    );
  },
  ContextGalaxy: function ContextGalaxyDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <ContextGalaxy
        label="Source"
        items={["Brief", "Docs", "Code"]}
        defaultValue={1}
      />
    );
  },
  TokenGarden: function TokenGardenDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <TokenGarden label="Context used" value={sample ?? 63} />;
  },
  ReasoningLoom: function ReasoningLoomDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <ReasoningLoom
        label="Workflow"
        items={["Outline", "Draft", "Review"]}
        completed={sample ?? 2}
      />
    );
  },
  VoiceNebula: function VoiceNebulaDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <VoiceNebula label="Microphone level" value={sample ?? 73} />;
  },
  MemoryReef: function MemoryReefDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <MemoryReef label="Remember preferences" />;
  },
  ConfidenceHalo: function ConfidenceHaloDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <ConfidenceHalo label="Confidence" value={sample ?? 81} />;
  },
  PromptForge: function PromptForgeDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <PromptForge label="Generate" onPress={() => onAction("Forge")} />;
  },
  GuardrailGate: function GuardrailGateDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <GuardrailGate label="Allow tool access" />;
  },
  ModelCarousel: function ModelCarouselDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <ModelCarousel
        label="Model"
        items={["Fast", "Pro", "Local"]}
        defaultValue={1}
      />
    );
  },
  InferencePulse: function InferencePulseDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <InferencePulse label="Load" value={sample ?? 46} />;
  },
  CostOrbit: function CostOrbitDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <CostOrbit label="Budget spent" value={sample ?? 39} />;
  },
  RetrievalRadar: function RetrievalRadarDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <RetrievalRadar
        label="Search scope"
        items={["Local", "Team", "Web"]}
        defaultValue={1}
      />
    );
  },
  CitationStack: function CitationStackDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <CitationStack label="Source 03" detail="Field report · Page 16" />;
  },
  ToolChain: function ToolChainDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <ToolChain
        label="Tools"
        items={["Fetch", "Parse", "Index"]}
        completed={sample ?? 2}
      />
    );
  },
  TemperatureFlame: function TemperatureFlameDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <TemperatureFlame label="Temperature" defaultValue={64} />;
  },
  EmbeddingMap: function EmbeddingMapDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <EmbeddingMap
        label="Cluster"
        items={["Ideas", "Facts", "Tasks"]}
        defaultValue={1}
      />
    );
  },
  StreamRibbon: function StreamRibbonDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <StreamRibbon label="Throughput" value={sample ?? 67} />;
  },
  HumanHandoff: function HumanHandoffDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <HumanHandoff label="Human review" defaultValue />;
  },
  ElasticMenu: function ElasticMenuDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <ElasticMenu
        label="Destination"
        items={["Home", "Lab", "Me"]}
        defaultValue={1}
      />
    );
  },
  MagneticCheckbox: function MagneticCheckboxDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <MagneticCheckbox label="Snap to grid" />;
  },
  InkSwitch: function InkSwitchDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <InkSwitch label="Ink mode" defaultValue />;
  },
  OrigamiUpload: function OrigamiUploadDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <OrigamiUpload label="Choose file" onPress={() => onAction("Choose")} />
    );
  },
  GravityGrid: function GravityGridDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <GravityGrid
        label="Layout"
        items={["List", "Grid", "Stack"]}
        defaultValue={1}
      />
    );
  },
  NewtonCounter: function NewtonCounterDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <NewtonCounter label="Impacts" defaultValue={5} />;
  },
  SpringScale: function SpringScaleDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <SpringScale label="Tension" defaultValue={36} />;
  },
  DominoRun: function DominoRunDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <DominoRun label="Run sequence" onPress={() => onAction("Start")} />;
  },
  PendulumTempo: function PendulumTempoDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <PendulumTempo label="Tempo" defaultValue={69} />;
  },
  GyroLock: function GyroLockDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <GyroLock label="Lock rotation" />;
  },
  PressureGauge: function PressureGaugeDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <PressureGauge label="Pressure" value={sample ?? 58} />;
  },
  BouncePad: function BouncePadDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <BouncePad label="Replay" onPress={() => onAction("Bounce")} />;
  },
  PetalPicker: function PetalPickerDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <PetalPicker
        label="Bloom"
        items={["Bud", "Open", "Full"]}
        defaultValue={1}
      />
    );
  },
  FireflyJar: function FireflyJarDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <FireflyJar label="Night light" defaultValue />;
  },
  VineProgress: function VineProgressDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <VineProgress label="Growth" value={sample ?? 60} />;
  },
  ButterflyFold: function ButterflyFoldDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <ButterflyFold
        label="Metamorphosis"
        detail="Wings expand after emergence."
      />
    );
  },
  RipplePond: function RipplePondDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <RipplePond label="Send ripple" onPress={() => onAction("Tap")} />;
  },
  WindGrass: function WindGrassDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <WindGrass label="Wind" defaultValue={56} />;
  },
  SeedCounter: function SeedCounterDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <SeedCounter label="Seeds" defaultValue={6} />;
  },
  CoralFan: function CoralFanDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <CoralFan label="Branching" defaultValue={68} />;
  },
  JellyfishPulse: function JellyfishPulseDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <JellyfishPulse label="Pulse strength" value={sample ?? 48} />;
  },
  FeatherSwitch: function FeatherSwitchDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <FeatherSwitch label="Quiet mode" />;
  },
  TidalType: function TidalTypeDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <TidalType label="Tidal title" text="TIDAL" />;
  },
  SplitFlap: function SplitFlapDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <SplitFlap label="Departure" text="TOKYO" />;
  },
  GravityType: function GravityTypeDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <GravityType label="Title" text="DROP" />;
  },
  OrbitType: function OrbitTypeDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <OrbitType label="Seal" text="ORBIT" />;
  },
  RibbonType: function RibbonTypeDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <RibbonType label="Banner" text="HELLO" />;
  },
  EchoType: function EchoTypeDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <EchoType label="Echo" text="ECHO" />;
  },
  StencilType: function StencilTypeDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <StencilType label="Stamp" text="PRESS" />;
  },
  ConstellationType: function ConstellationTypeDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <ConstellationType label="Signal" text="NOVA" />;
  },
  HoloDeck: function HoloDeckDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <HoloDeck label="View" items={["Top", "Side", "Iso"]} defaultValue={1} />
    );
  },
  TunnelZoom: function TunnelZoomDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <TunnelZoom label="Depth" defaultValue={52} />;
  },
  ParallaxAtlas: function ParallaxAtlasDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <ParallaxAtlas
        label="Layer"
        items={["Sea", "Land", "Sky"]}
        defaultValue={1}
      />
    );
  },
  CubeNavigator: function CubeNavigatorDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return (
      <CubeNavigator
        label="Face"
        items={["Front", "Side", "Top"]}
        defaultValue={1}
      />
    );
  },
  StackElevator: function StackElevatorDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <StackElevator label="Floor" defaultValue={4} />;
  },
  FoldSpace: function FoldSpaceDemo({
    sample,
    onAction = console.log,
  }: { sample?: number; onAction?: (message: string | number) => void } = {}) {
    return <FoldSpace label="Dimensions" detail="24 × 18 × 12 cm" />;
  },
};
