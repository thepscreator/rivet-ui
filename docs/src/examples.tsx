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
} from "@thepscreator/rivet-ui";
export const examples = {
  Accordion: function AccordionDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <Accordion summary="Getting started">Install Rivet UI.</Accordion>;
  },
  Alert: function AlertDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <Alert variant="success">Project saved</Alert>;
  },
  Avatar: function AvatarDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <Avatar>JD</Avatar>;
  },
  Badge: function BadgeDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <Badge variant="success">Live</Badge>;
  },
  Button: function ButtonDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <Button onClick={() => onAction("Create")}>Create project</Button>;
  },
  Card: function CardDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <Card>Workspace</Card>;
  },
  Checkbox: function CheckboxDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return (
      <label>
        <Checkbox /> Notifications
      </label>
    );
  },
  Dialog: function DialogDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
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
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <Input aria-label="Name" placeholder="Name" />;
  },
  Progress: function ProgressDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <Progress aria-label="Progress" value={65} />;
  },
  Select: function SelectDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return (
      <Select aria-label="Role">
        <option>Editor</option>
        <option>Viewer</option>
      </Select>
    );
  },
  Slider: function SliderDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <Slider aria-label="Volume" defaultValue={40} />;
  },
  Switch: function SwitchDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <Switch aria-label="Enabled" />;
  },
  Tabs: function TabsDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    const [value, set] = React.useState(0);
    return (
      <Tabs items={["Activity", "Settings"]} value={value} onChange={set} />
    );
  },
  TextArea: function TextAreaDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <TextArea label="Notes" limit={240} />;
  },
  PasswordInput: function PasswordInputDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <PasswordInput label="Password" />;
  },
  SearchInput: function SearchInputDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <SearchInput label="Search projects" />;
  },
  PinInput: function PinInputDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <PinInput label="Verification code" length={6} />;
  },
  NumberInput: function NumberInputDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <NumberInput label="Seats" defaultValue={3} min={1} max={20} />;
  },
  RadioGroup: function RadioGroupDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <RadioGroup items={["Personal", "Team", "Business"]} />;
  },
  ChipGroup: function ChipGroupDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return (
      <ChipGroup items={["Design", "Code", "Research"]} defaultValue={[0]} />
    );
  },
  Rating: function RatingDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <Rating label="Experience" defaultValue={4} />;
  },
  ColorPicker: function ColorPickerDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return (
      <ColorPicker
        colors={["#cc400d", "#d88510", "#168370", "#4850b8", "#9b4887"]}
        defaultValue="#168370"
      />
    );
  },
  Toggle: function ToggleDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <Toggle label="Bold" />;
  },
  Pagination: function PaginationDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <Pagination total={12} defaultValue={1} />;
  },
  Breadcrumbs: function BreadcrumbsDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return (
      <Breadcrumbs
        items={["Home", "Projects", "Rivet"]}
        onSelect={(i) => onAction(i)}
      />
    );
  },
  Stepper: function StepperDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <Stepper items={["Account", "Plan", "Review"]} defaultValue={1} />;
  },
  Carousel: function CarouselDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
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
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return (
      <Menu
        label="Actions"
        items={["Duplicate", "Archive"]}
        onSelect={(i) => onAction(i)}
      />
    );
  },
  ActionBar: function ActionBarDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return (
      <ActionBar
        items={["Edit", "Share", "Save"]}
        onSelect={(i) => onAction(i)}
      />
    );
  },
  Tooltip: function TooltipDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return (
      <Tooltip label="What is a seat?" message="One seat per team member." />
    );
  },
  Toast: function ToastDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <Toast message="Project saved" duration={8000} />;
  },
  Banner: function BannerDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <Banner message="Version 0.2 is ready to install." />;
  },
  EmptyState: function EmptyStateDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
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
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <Spinner label="Saving changes" />;
  },
  Skeleton: function SkeletonDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <Skeleton lines={3} />;
  },
  StatusDot: function StatusDotDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <StatusDot label="Available" online />;
  },
  Divider: function DividerDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <Divider label="or continue with" />;
  },
  AvatarGroup: function AvatarGroupDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return (
      <AvatarGroup
        names={["Ada Lee", "Kai Yu", "Maya Roy", "Sam Fox"]}
        limit={3}
      />
    );
  },
  Stat: function StatDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <Stat label="Monthly visits" amount="24,890" change={12.8} />;
  },
  ListItem: function ListItemDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return (
      <ListItem
        title="Account settings"
        detail="Edit your profile"
        onPress={() => onAction("Edit")}
      />
    );
  },
  Timeline: function TimelineDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return (
      <Timeline items={["Project created", "Review complete", "Released"]} />
    );
  },
  DataTable: function DataTableDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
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
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <CodeBlock language="Rust" code="let count = 42;" />;
  },
  Shortcut: function ShortcutDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <Shortcut keys={["⌘", "Shift", "K"]} />;
  },
  Quote: function QuoteDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return (
      <Quote
        text="Start with the smallest useful thing."
        author="Design notes"
      />
    );
  },
  BarChart: function BarChartDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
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
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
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
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return (
      <FeatureCard
        icon="✦"
        title="Shared drafts"
        detail="Review changes together before launch."
      />
    );
  },
  LikeButton: function LikeButtonDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <LikeButton label="Like" />;
  },
  BookmarkButton: function BookmarkButtonDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <BookmarkButton label="Save" />;
  },
  NotificationBell: function NotificationBellDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <NotificationBell count={3} onPress={() => onAction("Inbox")} />;
  },
  FlipCard: function FlipCardDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return (
      <FlipCard front="What is Rivet?" back="A Rust-powered UI library." />
    );
  },
  RevealText: function RevealTextDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return <RevealText text="Build something remarkable." />;
  },
  PulseButton: function PulseButtonDemo({
    onAction = console.log,
  }: { onAction?: (message: string | number) => void } = {}) {
    return (
      <PulseButton label="Launch project" onPress={() => onAction("Launch")} />
    );
  },
};
