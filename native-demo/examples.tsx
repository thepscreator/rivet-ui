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
} from "@thepscreator/rivet-ui/native";
export const examples = {
  Accordion: function AccordionDemo() {
    return <Accordion summary="Getting started">Install Rivet UI.</Accordion>;
  },
  Alert: function AlertDemo() {
    return <Alert variant="success">Project saved</Alert>;
  },
  Avatar: function AvatarDemo() {
    return <Avatar>JD</Avatar>;
  },
  Badge: function BadgeDemo() {
    return <Badge variant="success">Live</Badge>;
  },
  Button: function ButtonDemo() {
    return (
      <Button onPress={() => console.log("Create")}>Create project</Button>
    );
  },
  Card: function CardDemo() {
    return <Card>Workspace</Card>;
  },
  Checkbox: function CheckboxDemo() {
    const [value, set] = React.useState(false);
    return <Checkbox label="Notifications" value={value} onValueChange={set} />;
  },
  Dialog: function DialogDemo() {
    const [value, set] = React.useState(false);
    return (
      <>
        <Button onPress={() => set(true)}>Open</Button>
        <Dialog title="Details" visible={value} onClose={() => set(false)}>
          Project details
        </Dialog>
      </>
    );
  },
  Input: function InputDemo() {
    return <Input accessibilityLabel="Name" placeholder="Name" />;
  },
  Progress: function ProgressDemo() {
    return <Progress label="Progress" value={65} />;
  },
  Select: function SelectDemo() {
    const [value, set] = React.useState(0);
    return (
      <Select
        label="Role"
        items={["Editor", "Viewer"]}
        value={value}
        onChange={set}
      />
    );
  },
  Slider: function SliderDemo() {
    const [value, set] = React.useState(40);
    return <Slider label="Volume" value={value} onValueChange={set} />;
  },
  Switch: function SwitchDemo() {
    const [value, set] = React.useState(false);
    return (
      <Switch accessibilityLabel="Enabled" value={value} onValueChange={set} />
    );
  },
  Tabs: function TabsDemo() {
    const [value, set] = React.useState(0);
    return (
      <Tabs items={["Activity", "Settings"]} value={value} onChange={set} />
    );
  },
  DuskSwitch: function DuskSwitchDemo() {
    return (
      <DuskSwitch
        label="Dark mode"
        onValueChange={(dark) => console.log(dark ? "Night" : "Day")}
      />
    );
  },
  HorizonDial: function HorizonDialDemo() {
    return <HorizonDial label="Creativity" defaultValue={68} />;
  },
  PrismSwitch: function PrismSwitchDemo() {
    return (
      <PrismSwitch
        label="Work mode"
        items={["Ask", "Plan", "Build"]}
        defaultValue={1}
      />
    );
  },
  AgentBloom: function AgentBloomDemo() {
    return (
      <AgentBloom
        label="Sketching"
        status="working"
        detail="Exploring three layouts for the cover."
      />
    );
  },
  TextArea: function TextAreaDemo() {
    return <TextArea label="Notes" limit={240} />;
  },
  PasswordInput: function PasswordInputDemo() {
    return <PasswordInput label="Password" />;
  },
  SearchInput: function SearchInputDemo() {
    return <SearchInput label="Search projects" />;
  },
  PinInput: function PinInputDemo() {
    return <PinInput label="Verification code" length={6} />;
  },
  NumberInput: function NumberInputDemo() {
    return <NumberInput label="Seats" defaultValue={3} min={1} max={20} />;
  },
  RadioGroup: function RadioGroupDemo() {
    return <RadioGroup items={["Personal", "Team", "Business"]} />;
  },
  ChipGroup: function ChipGroupDemo() {
    return (
      <ChipGroup items={["Design", "Code", "Research"]} defaultValue={[0]} />
    );
  },
  Rating: function RatingDemo() {
    return <Rating label="Experience" defaultValue={4} />;
  },
  ColorPicker: function ColorPickerDemo() {
    return (
      <ColorPicker
        colors={["#cc400d", "#d88510", "#168370", "#4850b8", "#9b4887"]}
        defaultValue="#168370"
      />
    );
  },
  Toggle: function ToggleDemo() {
    return <Toggle label="Bold" />;
  },
  Pagination: function PaginationDemo() {
    return <Pagination total={12} defaultValue={1} />;
  },
  Breadcrumbs: function BreadcrumbsDemo() {
    return (
      <Breadcrumbs
        items={["Home", "Projects", "Rivet"]}
        onSelect={(i) => console.log(i)}
      />
    );
  },
  Stepper: function StepperDemo() {
    return <Stepper items={["Account", "Plan", "Review"]} defaultValue={1} />;
  },
  Carousel: function CarouselDemo() {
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
  Menu: function MenuDemo() {
    return (
      <Menu
        label="Actions"
        items={["Duplicate", "Archive"]}
        onSelect={(i) => console.log(i)}
      />
    );
  },
  ActionBar: function ActionBarDemo() {
    return (
      <ActionBar
        items={["Edit", "Share", "Save"]}
        onSelect={(i) => console.log(i)}
      />
    );
  },
  Tooltip: function TooltipDemo() {
    return (
      <Tooltip label="What is a seat?" message="One seat per team member." />
    );
  },
  Toast: function ToastDemo() {
    return <Toast message="Project saved" duration={8000} />;
  },
  Banner: function BannerDemo() {
    return <Banner message="Version 0.2 is ready to install." />;
  },
  EmptyState: function EmptyStateDemo() {
    return (
      <EmptyState
        title="No projects yet"
        message="Create a project to get started."
        action="Create project"
        onPress={() => console.log("Create")}
      />
    );
  },
  Spinner: function SpinnerDemo() {
    return <Spinner label="Saving changes" />;
  },
  Skeleton: function SkeletonDemo() {
    return <Skeleton lines={3} />;
  },
  StatusDot: function StatusDotDemo() {
    return <StatusDot label="Available" online />;
  },
  Divider: function DividerDemo() {
    return <Divider label="or continue with" />;
  },
  AvatarGroup: function AvatarGroupDemo() {
    return (
      <AvatarGroup
        names={["Ada Lee", "Kai Yu", "Maya Roy", "Sam Fox"]}
        limit={3}
      />
    );
  },
  Stat: function StatDemo() {
    return <Stat label="Monthly visits" amount="24,890" change={12.8} />;
  },
  ListItem: function ListItemDemo() {
    return (
      <ListItem
        title="Account settings"
        detail="Edit your profile"
        onPress={() => console.log("Edit")}
      />
    );
  },
  Timeline: function TimelineDemo() {
    return (
      <Timeline items={["Project created", "Review complete", "Released"]} />
    );
  },
  DataTable: function DataTableDemo() {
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
  CodeBlock: function CodeBlockDemo() {
    return <CodeBlock language="Rust" code="let count = 42;" />;
  },
  Shortcut: function ShortcutDemo() {
    return <Shortcut keys={["⌘", "Shift", "K"]} />;
  },
  Quote: function QuoteDemo() {
    return (
      <Quote
        text="Start with the smallest useful thing."
        author="Design notes"
      />
    );
  },
  BarChart: function BarChartDemo() {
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
  PricingCard: function PricingCardDemo() {
    return (
      <PricingCard
        title="Studio"
        price="$24 / month"
        features={["Unlimited projects", "Five seats"]}
        action="Choose Studio"
        onPress={() => console.log("Studio")}
      />
    );
  },
  FeatureCard: function FeatureCardDemo() {
    return (
      <FeatureCard
        icon="✦"
        title="Shared drafts"
        detail="Review changes together before launch."
      />
    );
  },
  LikeButton: function LikeButtonDemo() {
    return <LikeButton label="Like" />;
  },
  BookmarkButton: function BookmarkButtonDemo() {
    return <BookmarkButton label="Save" />;
  },
  NotificationBell: function NotificationBellDemo() {
    return <NotificationBell count={3} onPress={() => console.log("Inbox")} />;
  },
  FlipCard: function FlipCardDemo() {
    return (
      <FlipCard front="What is Rivet?" back="A Rust-powered UI library." />
    );
  },
  RevealText: function RevealTextDemo() {
    return <RevealText text="Build something remarkable." />;
  },
  PulseButton: function PulseButtonDemo() {
    return (
      <PulseButton
        label="Launch project"
        onPress={() => console.log("Launch")}
      />
    );
  },
  TiltCard: function TiltCardDemo() {
    return (
      <TiltCard
        title="Spacewalk"
        detail="Tilt the surface to explore"
        onPress={() => console.log("Open")}
      />
    );
  },
  SpotlightCard: function SpotlightCardDemo() {
    return (
      <SpotlightCard
        title="Northern lights"
        detail="Move the light across the card"
        onPress={() => console.log("Open")}
      />
    );
  },
  MagneticButton: function MagneticButtonDemo() {
    return (
      <MagneticButton title="Get started" onPress={() => console.log("Open")} />
    );
  },
  Typewriter: function TypewriterDemo() {
    return <Typewriter text="Hello, explorer." />;
  },
  ScrambleText: function ScrambleTextDemo() {
    return <ScrambleText text="Signal acquired" />;
  },
  NumberTicker: function NumberTickerDemo() {
    return <NumberTicker target={12500} prefix="$" />;
  },
  StaggerText: function StaggerTextDemo() {
    return <StaggerText text="Make room for wonder" />;
  },
  RotatingText: function RotatingTextDemo() {
    return <RotatingText items={["Design", "Build", "Deploy"]} />;
  },
  CommandPalette: function CommandPaletteDemo() {
    return (
      <CommandPalette
        items={["Design", "Build", "Deploy"]}
        onRun={(command) => console.log(command)}
      />
    );
  },
  TagInput: function TagInputDemo() {
    return <TagInput label="Topics" defaultValue={["Motion"]} />;
  },
  FilterList: function FilterListDemo() {
    return <FilterList items={["Design", "Build", "Deploy"]} />;
  },
  PasswordMeter: function PasswordMeterDemo() {
    return <PasswordMeter label="New password" />;
  },
  Checklist: function ChecklistDemo() {
    return (
      <Checklist items={["Design", "Build", "Deploy"]} defaultValue={[0]} />
    );
  },
  Poll: function PollDemo() {
    return (
      <Poll
        question="Next project?"
        options={["Studio", "Journal"]}
        votes={[12, 8]}
      />
    );
  },
  QuizCard: function QuizCardDemo() {
    return (
      <QuizCard
        question="Which planet has rings?"
        options={["Earth", "Saturn"]}
        answer="Saturn"
      />
    );
  },
  FlashcardDeck: function FlashcardDeckDemo() {
    return (
      <FlashcardDeck
        cards={[
          { front: "Capital of Japan?", back: "Tokyo" },
          { front: "Capital of France?", back: "Paris" },
        ]}
      />
    );
  },
  TreeView: function TreeViewDemo() {
    return (
      <TreeView
        nodes={[
          { label: "Source", children: ["main.rs", "lib.rs"] },
          { label: "Tests", children: ["ui.spec.ts"] },
        ]}
      />
    );
  },
  SortableTable: function SortableTableDemo() {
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
  PagedList: function PagedListDemo() {
    return <PagedList items={["Design", "Build", "Deploy"]} pageSize={2} />;
  },
  RangePicker: function RangePickerDemo() {
    return <RangePicker label="Price band" defaultValue={[20, 75]} />;
  },
  SeekBar: function SeekBarDemo() {
    return <SeekBar duration={180} label="Audio position" defaultValue={42} />;
  },
  Countdown: function CountdownDemo() {
    return <Countdown seconds={30} />;
  },
  Stopwatch: function StopwatchDemo() {
    return <Stopwatch label="Session" />;
  },
  ConfirmButton: function ConfirmButtonDemo() {
    return (
      <ConfirmButton
        label="Archive"
        onConfirm={() => console.log("Archived")}
      />
    );
  },
  UndoToast: function UndoToastDemo() {
    return (
      <UndoToast message="Item moved" onUndo={() => console.log("Restored")} />
    );
  },
  ReorderList: function ReorderListDemo() {
    return (
      <ReorderList
        label="Priority"
        defaultValue={["Inbox", "Review", "Done"]}
      />
    );
  },
  Dock: function DockDemo() {
    return <Dock items={["Design", "Build", "Deploy"]} />;
  },
  ExpandableCard: function ExpandableCardDemo() {
    return (
      <ExpandableCard
        title="Field notes"
        summary="Iceland, day 4"
        detail="The trail follows the coast to a black sand beach."
      />
    );
  },
  ReactionBar: function ReactionBarDemo() {
    return <ReactionBar items={["🔥", "🎉", "💡"]} />;
  },
  Keypad: function KeypadDemo() {
    return <Keypad maxDigits={6} />;
  },
  ChatComposer: function ChatComposerDemo() {
    return (
      <ChatComposer limit={240} onSend={(message) => console.log(message)} />
    );
  },
  NotificationStack: function NotificationStackDemo() {
    return (
      <NotificationStack
        title="Updates"
        defaultValue={["Build passed", "Preview ready"]}
      />
    );
  },
  AllocationSlider: function AllocationSliderDemo() {
    return <AllocationSlider left="Save" right="Spend" defaultValue={35} />;
  },
  OrbitCard: function OrbitCardDemo() {
    return (
      <OrbitCard
        label="Mission control"
        onPress={() => console.log("Mission control")}
      />
    );
  },
  Waveform: function WaveformDemo() {
    return (
      <Waveform
        label="Voice preview"
        onPress={() => console.log("Voice preview")}
      />
    );
  },
  ConfettiBurst: function ConfettiBurstDemo() {
    return (
      <ConfettiBurst
        label="Celebrate"
        onPress={() => console.log("Celebrate")}
      />
    );
  },
  RadarSweep: function RadarSweepDemo() {
    return (
      <RadarSweep
        label="Find devices"
        onPress={() => console.log("Find devices")}
      />
    );
  },
  HelixCard: function HelixCardDemo() {
    return (
      <HelixCard label="Sequence" onPress={() => console.log("Sequence")} />
    );
  },
  RippleField: function RippleFieldDemo() {
    return (
      <RippleField
        label="Send a signal"
        onPress={() => console.log("Send a signal")}
      />
    );
  },
  CardFan: function CardFanDemo() {
    return (
      <CardFan
        label="Browse collection"
        onPress={() => console.log("Browse collection")}
      />
    );
  },
  MeteorShower: function MeteorShowerDemo() {
    return (
      <MeteorShower
        label="Night sky"
        onPress={() => console.log("Night sky")}
      />
    );
  },
  PixelGrid: function PixelGridDemo() {
    return (
      <PixelGrid
        label="Explore pixels"
        onPress={() => console.log("Explore pixels")}
      />
    );
  },
  Aperture: function ApertureDemo() {
    return <Aperture label="Capture" onPress={() => console.log("Capture")} />;
  },
  DownloadButton: function DownloadButtonDemo() {
    return (
      <DownloadButton
        label="Download"
        onPress={() => console.log("Download")}
      />
    );
  },
  UploadButton: function UploadButtonDemo() {
    return (
      <UploadButton label="Upload" onPress={() => console.log("Upload")} />
    );
  },
  SendButton: function SendButtonDemo() {
    return <SendButton label="Send" onPress={() => console.log("Send")} />;
  },
  RefreshButton: function RefreshButtonDemo() {
    return (
      <RefreshButton label="Refresh" onPress={() => console.log("Refresh")} />
    );
  },
  TrashButton: function TrashButtonDemo() {
    return <TrashButton label="Remove" onPress={() => console.log("Remove")} />;
  },
  CartButton: function CartButtonDemo() {
    return (
      <CartButton
        label="Add to cart"
        onPress={() => console.log("Add to cart")}
      />
    );
  },
  SparkButton: function SparkButtonDemo() {
    return (
      <SparkButton label="Generate" onPress={() => console.log("Generate")} />
    );
  },
  MailButton: function MailButtonDemo() {
    return <MailButton label="Inbox" onPress={() => console.log("Inbox")} />;
  },
  ChartButton: function ChartButtonDemo() {
    return (
      <ChartButton label="Analytics" onPress={() => console.log("Analytics")} />
    );
  },
  SunButton: function SunButtonDemo() {
    return (
      <SunButton label="Light mode" onPress={() => console.log("Light mode")} />
    );
  },
  CodeButton: function CodeButtonDemo() {
    return <CodeButton label="Source" onPress={() => console.log("Source")} />;
  },
  SearchButton: function SearchButtonDemo() {
    return (
      <SearchButton label="Search" onPress={() => console.log("Search")} />
    );
  },
  MercuryDock: function MercuryDockDemo() {
    return (
      <MercuryDock
        label="Workspace"
        items={["Mail", "Files", "Notes"]}
        defaultValue={1}
      />
    );
  },
  GravitySlider: function GravitySliderDemo() {
    return <GravitySlider label="Pull" defaultValue={46} />;
  },
  FluidTabs: function FluidTabsDemo() {
    return (
      <FluidTabs
        label="Library"
        items={["All", "Saved", "New"]}
        defaultValue={1}
      />
    );
  },
  CrystalCard: function CrystalCardDemo() {
    return (
      <CrystalCard label="Obsidian" detail="Volcanic glass · specimen 07" />
    );
  },
  WaterLens: function WaterLensDemo() {
    return <WaterLens label="Magnification" defaultValue={62} />;
  },
  TideSwitch: function TideSwitchDemo() {
    return <TideSwitch label="Deep focus" />;
  },
  PrismMixer: function PrismMixerDemo() {
    return <PrismMixer label="Warmth" defaultValue={38} />;
  },
  GlassHourglass: function GlassHourglassDemo() {
    return <GlassHourglass label="Time elapsed" value={57} />;
  },
  DewCheckbox: function DewCheckboxDemo() {
    return <DewCheckbox label="Keep a copy" defaultValue />;
  },
  LavaLamp: function LavaLampDemo() {
    return <LavaLamp label="Ambient light" defaultValue />;
  },
  IceVault: function IceVaultDemo() {
    return (
      <IceVault
        label="Access policy"
        detail="Only invited editors can open this board."
      />
    );
  },
  PearlStepper: function PearlStepperDemo() {
    return <PearlStepper label="Pearls" defaultValue={4} />;
  },
  HaloPicker: function HaloPickerDemo() {
    return (
      <HaloPicker
        label="Finish"
        items={["Opal", "Amber", "Jade"]}
        defaultValue={1}
      />
    );
  },
  BottleGauge: function BottleGaugeDemo() {
    return <BottleGauge label="Reservoir" value={72} />;
  },
  BubbleLaunch: function BubbleLaunchDemo() {
    return (
      <BubbleLaunch label="Release" onPress={() => console.log("Launch")} />
    );
  },
  BlackHoleDelete: function BlackHoleDeleteDemo() {
    return (
      <BlackHoleDelete
        label="Discard draft"
        onPress={() => console.log("Discard")}
      />
    );
  },
  PortalButton: function PortalButtonDemo() {
    return (
      <PortalButton label="Enter studio" onPress={() => console.log("Enter")} />
    );
  },
  EclipseLoader: function EclipseLoaderDemo() {
    return <EclipseLoader label="Rendering" value={68} />;
  },
  PaperUniverse: function PaperUniverseDemo() {
    return (
      <PaperUniverse
        label="Field notes"
        detail="A paper city rises along the river."
      />
    );
  },
  TimeTravelSlider: function TimeTravelSliderDemo() {
    return <TimeTravelSlider label="Season" defaultValue={42} />;
  },
  FilmReel: function FilmReelDemo() {
    return <FilmReel label="Frame" defaultValue={3} />;
  },
  AuroraCurtain: function AuroraCurtainDemo() {
    return <AuroraCurtain label="Polar lights" defaultValue />;
  },
  StarlightTicket: function StarlightTicketDemo() {
    return (
      <StarlightTicket label="Admit one" detail="Row G · Seat 14 · Screen 3" />
    );
  },
  SunsetScrubber: function SunsetScrubberDemo() {
    return <SunsetScrubber label="Daylight" defaultValue={74} />;
  },
  CometSend: function CometSendDemo() {
    return <CometSend label="Transmit" onPress={() => console.log("Send")} />;
  },
  CinemaShutter: function CinemaShutterDemo() {
    return <CinemaShutter label="Blind preview" />;
  },
  LighthouseBeacon: function LighthouseBeaconDemo() {
    return <LighthouseBeacon label="Broadcast" defaultValue />;
  },
  TrainWindow: function TrainWindowDemo() {
    return (
      <TrainWindow
        label="Route"
        items={["Coast", "Valley", "City"]}
        defaultValue={1}
      />
    );
  },
  HourOfRain: function HourOfRainDemo() {
    return <HourOfRain label="Rainfall" defaultValue={58} />;
  },
  RocketStage: function RocketStageDemo() {
    return <RocketStage label="Ascent" value={35} />;
  },
  NeuralOrb: function NeuralOrbDemo() {
    return <NeuralOrb label="Agent activity" value={56} />;
  },
  AgentSwarm: function AgentSwarmDemo() {
    return (
      <AgentSwarm
        label="Active agent"
        items={["Plan", "Code", "Test"]}
        defaultValue={1}
      />
    );
  },
  ContextGalaxy: function ContextGalaxyDemo() {
    return (
      <ContextGalaxy
        label="Source"
        items={["Brief", "Docs", "Code"]}
        defaultValue={1}
      />
    );
  },
  TokenGarden: function TokenGardenDemo() {
    return <TokenGarden label="Context used" value={63} />;
  },
  ReasoningLoom: function ReasoningLoomDemo() {
    return (
      <ReasoningLoom
        label="Workflow"
        items={["Outline", "Draft", "Review"]}
        completed={2}
      />
    );
  },
  VoiceNebula: function VoiceNebulaDemo() {
    return <VoiceNebula label="Microphone level" value={73} />;
  },
  MemoryReef: function MemoryReefDemo() {
    return <MemoryReef label="Remember preferences" />;
  },
  ConfidenceHalo: function ConfidenceHaloDemo() {
    return <ConfidenceHalo label="Confidence" value={81} />;
  },
  PromptForge: function PromptForgeDemo() {
    return (
      <PromptForge label="Generate" onPress={() => console.log("Forge")} />
    );
  },
  GuardrailGate: function GuardrailGateDemo() {
    return <GuardrailGate label="Allow tool access" />;
  },
  ModelCarousel: function ModelCarouselDemo() {
    return (
      <ModelCarousel
        label="Model"
        items={["Fast", "Pro", "Local"]}
        defaultValue={1}
      />
    );
  },
  InferencePulse: function InferencePulseDemo() {
    return <InferencePulse label="Load" value={46} />;
  },
  CostOrbit: function CostOrbitDemo() {
    return <CostOrbit label="Budget spent" value={39} />;
  },
  RetrievalRadar: function RetrievalRadarDemo() {
    return (
      <RetrievalRadar
        label="Search scope"
        items={["Local", "Team", "Web"]}
        defaultValue={1}
      />
    );
  },
  CitationStack: function CitationStackDemo() {
    return <CitationStack label="Source 03" detail="Field report · Page 16" />;
  },
  ToolChain: function ToolChainDemo() {
    return (
      <ToolChain
        label="Tools"
        items={["Fetch", "Parse", "Index"]}
        completed={2}
      />
    );
  },
  TemperatureFlame: function TemperatureFlameDemo() {
    return <TemperatureFlame label="Temperature" defaultValue={64} />;
  },
  EmbeddingMap: function EmbeddingMapDemo() {
    return (
      <EmbeddingMap
        label="Cluster"
        items={["Ideas", "Facts", "Tasks"]}
        defaultValue={1}
      />
    );
  },
  StreamRibbon: function StreamRibbonDemo() {
    return <StreamRibbon label="Throughput" value={67} />;
  },
  HumanHandoff: function HumanHandoffDemo() {
    return <HumanHandoff label="Human review" defaultValue />;
  },
  ElasticMenu: function ElasticMenuDemo() {
    return (
      <ElasticMenu
        label="Destination"
        items={["Home", "Lab", "Me"]}
        defaultValue={1}
      />
    );
  },
  MagneticCheckbox: function MagneticCheckboxDemo() {
    return <MagneticCheckbox label="Snap to grid" />;
  },
  InkSwitch: function InkSwitchDemo() {
    return <InkSwitch label="Ink mode" defaultValue />;
  },
  OrigamiUpload: function OrigamiUploadDemo() {
    return (
      <OrigamiUpload
        label="Choose file"
        onPress={() => console.log("Choose")}
      />
    );
  },
  GravityGrid: function GravityGridDemo() {
    return (
      <GravityGrid
        label="Layout"
        items={["List", "Grid", "Stack"]}
        defaultValue={1}
      />
    );
  },
  NewtonCounter: function NewtonCounterDemo() {
    return <NewtonCounter label="Impacts" defaultValue={5} />;
  },
  SpringScale: function SpringScaleDemo() {
    return <SpringScale label="Tension" defaultValue={36} />;
  },
  DominoRun: function DominoRunDemo() {
    return (
      <DominoRun label="Run sequence" onPress={() => console.log("Start")} />
    );
  },
  PendulumTempo: function PendulumTempoDemo() {
    return <PendulumTempo label="Tempo" defaultValue={69} />;
  },
  GyroLock: function GyroLockDemo() {
    return <GyroLock label="Lock rotation" />;
  },
  PressureGauge: function PressureGaugeDemo() {
    return <PressureGauge label="Pressure" value={58} />;
  },
  BouncePad: function BouncePadDemo() {
    return <BouncePad label="Replay" onPress={() => console.log("Bounce")} />;
  },
  PetalPicker: function PetalPickerDemo() {
    return (
      <PetalPicker
        label="Bloom"
        items={["Bud", "Open", "Full"]}
        defaultValue={1}
      />
    );
  },
  FireflyJar: function FireflyJarDemo() {
    return <FireflyJar label="Night light" defaultValue />;
  },
  VineProgress: function VineProgressDemo() {
    return <VineProgress label="Growth" value={60} />;
  },
  ButterflyFold: function ButterflyFoldDemo() {
    return (
      <ButterflyFold
        label="Metamorphosis"
        detail="Wings expand after emergence."
      />
    );
  },
  RipplePond: function RipplePondDemo() {
    return (
      <RipplePond label="Send ripple" onPress={() => console.log("Tap")} />
    );
  },
  WindGrass: function WindGrassDemo() {
    return <WindGrass label="Wind" defaultValue={56} />;
  },
  SeedCounter: function SeedCounterDemo() {
    return <SeedCounter label="Seeds" defaultValue={6} />;
  },
  CoralFan: function CoralFanDemo() {
    return <CoralFan label="Branching" defaultValue={68} />;
  },
  JellyfishPulse: function JellyfishPulseDemo() {
    return <JellyfishPulse label="Pulse strength" value={48} />;
  },
  FeatherSwitch: function FeatherSwitchDemo() {
    return <FeatherSwitch label="Quiet mode" />;
  },
  TidalType: function TidalTypeDemo() {
    return <TidalType label="Tidal title" text="TIDAL" />;
  },
  SplitFlap: function SplitFlapDemo() {
    return <SplitFlap label="Departure" text="TOKYO" />;
  },
  GravityType: function GravityTypeDemo() {
    return <GravityType label="Title" text="DROP" />;
  },
  OrbitType: function OrbitTypeDemo() {
    return <OrbitType label="Seal" text="ORBIT" />;
  },
  RibbonType: function RibbonTypeDemo() {
    return <RibbonType label="Banner" text="HELLO" />;
  },
  EchoType: function EchoTypeDemo() {
    return <EchoType label="Echo" text="ECHO" />;
  },
  StencilType: function StencilTypeDemo() {
    return <StencilType label="Stamp" text="PRESS" />;
  },
  ConstellationType: function ConstellationTypeDemo() {
    return <ConstellationType label="Signal" text="NOVA" />;
  },
  HoloDeck: function HoloDeckDemo() {
    return (
      <HoloDeck label="View" items={["Top", "Side", "Iso"]} defaultValue={1} />
    );
  },
  TunnelZoom: function TunnelZoomDemo() {
    return <TunnelZoom label="Depth" defaultValue={52} />;
  },
  ParallaxAtlas: function ParallaxAtlasDemo() {
    return (
      <ParallaxAtlas
        label="Layer"
        items={["Sea", "Land", "Sky"]}
        defaultValue={1}
      />
    );
  },
  CubeNavigator: function CubeNavigatorDemo() {
    return (
      <CubeNavigator
        label="Face"
        items={["Front", "Side", "Top"]}
        defaultValue={1}
      />
    );
  },
  StackElevator: function StackElevatorDemo() {
    return <StackElevator label="Floor" defaultValue={4} />;
  },
  FoldSpace: function FoldSpaceDemo() {
    return <FoldSpace label="Dimensions" detail="24 × 18 × 12 cm" />;
  },
};
