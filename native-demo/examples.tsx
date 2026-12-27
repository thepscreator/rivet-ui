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
};
