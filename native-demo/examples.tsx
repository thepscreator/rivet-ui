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
};
