import React, { useState, useEffect, useRef } from "react";
import {
  Box,
  Txt,
  Tap,
  Edit,
  Motion,
  Segment,
  Bar,
  Grid,
  Busy,
  Glyph,
} from "./@platform.js";
type Control<T> = {
  value?: T;
  defaultValue?: T;
  onValueChange?: (next: T) => void;
  disabled?: boolean;
};
function useControl<T>(p: Control<T>, fallback: T): [T, (v: T) => void] {
  const [local, update] = useState(p.defaultValue ?? fallback);
  return [
    p.value ?? local,
    (v) => {
      if (!p.disabled) {
        if (p.value === undefined) update(v);
        p.onValueChange?.(v);
      }
    },
  ];
}
const clamp = (v: number, min: number, max: number) =>
  Math.max(min, Math.min(v, max));
export function TextArea(p: TextAreaProps) {
  // state TextArea
  const limit = Math.max(1, p.limit ?? 500);
  return (
    <Box kind="stack">
      <Edit
        label={p.label}
        multiline
        disabled={p.disabled}
        value={value}
        onEdit={set}
        limit={limit}
      />
      <Txt kind="muted">
        {value.length} / {limit}
      </Txt>
    </Box>
  );
}
export function PasswordInput(p: PasswordInputProps) {
  // state PasswordInput
  const [visible, show] = useState(false);
  return (
    <Box kind="row">
      <Edit
        label={p.label}
        secret={!visible}
        disabled={p.disabled}
        value={value}
        onEdit={set}
      />
      <Tap disabled={p.disabled} onPress={() => show(!visible)}>
        {visible ? "Hide" : "Show"}
      </Tap>
    </Box>
  );
}
export function SearchInput(p: SearchInputProps) {
  // state SearchInput
  return (
    <Box kind="row">
      <Edit label={p.label} disabled={p.disabled} value={value} onEdit={set} />
      <Tap disabled={!value || p.disabled} onPress={() => set("")}>
        Clear
      </Tap>
    </Box>
  );
}
export function PinInput(p: PinInputProps) {
  // state PinInput
  const length = clamp(p.length ?? 6, 1, 32);
  return (
    <Edit
      label={p.label}
      numeric
      limit={length}
      disabled={p.disabled}
      value={value}
      onEdit={(s) => set(s.replace(/\D/g, "").slice(0, length))}
    />
  );
}
export function NumberInput(p: NumberInputProps) {
  // state NumberInput
  const min = p.min ?? 0,
    max = Math.max(min, p.max ?? 999),
    n = clamp(value, min, max);
  return (
    <Box kind="row">
      <Tap
        label="Decrease"
        disabled={p.disabled || n <= min}
        onPress={() => set(Math.max(min, n - 1))}
      >
        −
      </Tap>
      <Txt>
        {p.label} · {n}
      </Txt>
      <Tap
        label="Increase"
        disabled={p.disabled || n >= max}
        onPress={() => set(Math.min(max, n + 1))}
      >
        +
      </Tap>
    </Box>
  );
}
export function RadioGroup(p: RadioGroupProps) {
  // state RadioGroup
  return (
    <Box kind="stack">
      {p.items.map((item, i) => (
        <Tap
          key={i}
          disabled={p.disabled}
          selected={value === i}
          onPress={() => set(i)}
        >
          {value === i ? "◉ " : "○ "}
          {item}
        </Tap>
      ))}
    </Box>
  );
}
export function ChipGroup(p: ChipGroupProps) {
  // state ChipGroup
  return (
    <Box kind="row">
      {p.items.map((item, i) => (
        <Tap
          key={i}
          disabled={p.disabled}
          selected={value.includes(i)}
          onPress={() =>
            set(
              value.includes(i) ? value.filter((x) => x !== i) : [...value, i],
            )
          }
        >
          {item}
        </Tap>
      ))}
    </Box>
  );
}
export function Rating(p: RatingProps) {
  // state Rating
  return (
    <Box kind="stack">
      <Txt>{p.label}</Txt>
      <Box kind="row">
        {[1, 2, 3, 4, 5].map((i) => (
          <Tap
            key={i}
            label={i + " stars"}
            selected={i <= value}
            disabled={p.disabled}
            onPress={() => set(i)}
          >
            {i <= value ? "★" : "☆"}
          </Tap>
        ))}
      </Box>
    </Box>
  );
}
export function ColorPicker(p: ColorPickerProps) {
  // state ColorPicker
  return (
    <Box kind="row">
      {p.colors.map((color, i) => (
        <Tap
          key={i}
          label={color}
          color={color}
          disabled={p.disabled}
          selected={value === color}
          onPress={() => set(color)}
        >
          {value === color ? "✓" : " "}
        </Tap>
      ))}
    </Box>
  );
}
export function Toggle(p: ToggleProps) {
  // state Toggle
  return (
    <Tap selected={value} disabled={p.disabled} onPress={() => set(!value)}>
      {p.label}
    </Tap>
  );
}
export function Pagination(p: PaginationProps) {
  // state Pagination
  const total = Math.max(1, Math.floor(p.total)),
    page = clamp(value, 1, total);
  return (
    <Box kind="row">
      <Tap disabled={p.disabled || page === 1} onPress={() => set(page - 1)}>
        Previous
      </Tap>
      <Txt>
        {page} / {total}
      </Txt>
      <Tap
        disabled={p.disabled || page === total}
        onPress={() => set(page + 1)}
      >
        Next
      </Tap>
    </Box>
  );
}
export function Breadcrumbs(p: BreadcrumbsProps) {
  // state Breadcrumbs
  return (
    <Box kind="row">
      {p.items.map((item, i) =>
        i === p.items.length - 1 ? (
          <Txt key={i}>{item}</Txt>
        ) : (
          <React.Fragment key={i}>
            <Tap onPress={() => p.onSelect(i)}>{item}</Tap>
            <Txt kind="muted">/</Txt>
          </React.Fragment>
        ),
      )}
    </Box>
  );
}
export function Stepper(p: StepperProps) {
  // state Stepper
  return (
    <Box kind="row">
      {p.items.map((item, i) => (
        <Tap
          key={i}
          disabled={p.disabled}
          selected={value === i}
          onPress={() => set(i)}
        >
          {value > i ? "✓" : i + 1} {item}
        </Tap>
      ))}
    </Box>
  );
}
export function Carousel(p: CarouselProps) {
  // state Carousel
  const n = p.items.length,
    index = clamp(value, 0, n - 1);
  return n ? (
    <Box kind="panel">
      <Motion key={index} effect="rise">
        <Txt kind="title">{p.items[index]}</Txt>
      </Motion>
      <Box kind="row">
        <Tap
          label="Previous slide"
          disabled={p.disabled || n < 2}
          onPress={() => set((index + n - 1) % n)}
        >
          ←
        </Tap>
        <Txt>
          {index + 1} / {n}
        </Txt>
        <Tap
          label="Next slide"
          disabled={p.disabled || n < 2}
          onPress={() => set((index + 1) % n)}
        >
          →
        </Tap>
      </Box>
    </Box>
  ) : null;
}
export function Menu(p: MenuProps) {
  // state Menu
  const [open, toggle] = useState(false);
  return (
    <Box kind="stack">
      <Tap selected={open} onPress={() => toggle(!open)}>
        {p.label} {open ? "⌃" : "⌄"}
      </Tap>
      {open && (
        <Box kind="panel">
          {p.items.map((item, i) => (
            <Tap
              key={i}
              onPress={() => {
                toggle(false);
                p.onSelect(i);
              }}
            >
              {item}
            </Tap>
          ))}
        </Box>
      )}
    </Box>
  );
}
export function ActionBar(p: ActionBarProps) {
  // state ActionBar
  return (
    <Box kind="row">
      {p.items.map((item, i) => (
        <Tap key={i} onPress={() => p.onSelect(i)}>
          {item}
        </Tap>
      ))}
    </Box>
  );
}
export function Tooltip(p: TooltipProps) {
  // state Tooltip
  const [open, show] = useState(false),
    [hover, focus] = useState(false);
  return (
    <Box kind="stack">
      <Tap
        onHover={(v) => {
          focus(v);
          if (!v) show(false);
        }}
        onPress={() => {
          show(!open);
          if (open) focus(false);
        }}
      >
        {p.label}
      </Tap>
      {(open || hover) && (
        <Box kind="panel">
          <Txt>{p.message}</Txt>
        </Box>
      )}
    </Box>
  );
}
function useDismiss(callback?: () => void, timeout?: number) {
  const [visible, show] = useState(true),
    fn = useRef(callback);
  useEffect(() => {
    fn.current = callback;
  }, [callback]);
  function dismiss() {
    show(false);
    fn.current?.();
  }
  useEffect(() => {
    if (visible && timeout && timeout > 0) {
      const timer = setTimeout(dismiss, timeout);
      return () => clearTimeout(timer);
    }
  }, [visible, timeout]);
  return [visible, dismiss] as const;
}
export function Toast(p: ToastProps) {
  // state Toast
  const [visible, close] = useDismiss(p.onDismiss, p.duration ?? 4000);
  return visible ? (
    <Motion effect="rise">
      <Box kind="dark">
        <Txt kind="light">{p.message}</Txt>
        <Tap label="Dismiss" onPress={close}>
          ×
        </Tap>
      </Box>
    </Motion>
  ) : null;
}
export function Banner(p: BannerProps) {
  // state Banner
  const [visible, close] = useDismiss(p.onDismiss);
  return visible ? (
    <Box kind="tint">
      <Txt>{p.message}</Txt>
      <Tap label="Dismiss" onPress={close}>
        ×
      </Tap>
    </Box>
  ) : null;
}
export function EmptyState(p: EmptyStateProps) {
  // state EmptyState
  return (
    <Box kind="panel">
      <Txt kind="title">{p.title}</Txt>
      <Txt kind="muted">{p.message}</Txt>
      <Tap primary onPress={p.onPress}>
        {p.action}
      </Tap>
    </Box>
  );
}
export function Spinner(p: SpinnerProps) {
  // state Spinner
  return (
    <Box kind="row">
      <Busy />
      <Txt>{p.label}</Txt>
    </Box>
  );
}
export function Skeleton(p: SkeletonProps) {
  // state Skeleton
  return (
    <Box kind="stack">
      {Array.from({ length: clamp(p.lines ?? 3, 1, 20) }, (_, i) => (
        <Bar key={i} fraction={i % 2 ? 0.65 : 1} muted />
      ))}
    </Box>
  );
}
export function StatusDot(p: StatusDotProps) {
  // state StatusDot
  return (
    <Box kind="row">
      <Txt kind={p.online ? "success" : "muted"}>●</Txt>
      <Txt>{p.label}</Txt>
    </Box>
  );
}
export function Divider(p: DividerProps) {
  // state Divider
  return (
    <Box kind="row">
      <Segment />
      {p.label && <Txt kind="muted">{p.label}</Txt>}
      <Segment />
    </Box>
  );
}
export function AvatarGroup(p: AvatarGroupProps) {
  // state AvatarGroup
  const limit = Math.max(1, p.limit ?? 4);
  return (
    <Box kind="row">
      {p.names.slice(0, limit).map((s, i) => (
        <Txt key={i} kind="avatar">
          {s
            .trim()
            .split(/\s+/)
            .slice(0, 2)
            .map((word) => word[0])
            .join("")
            .toUpperCase()}
        </Txt>
      ))}
      {p.names.length > limit && (
        <Txt kind="muted">+{p.names.length - limit}</Txt>
      )}
    </Box>
  );
}
export function Stat(p: StatProps) {
  // state Stat
  return (
    <Box kind="panel">
      <Txt kind="muted">{p.label}</Txt>
      <Box kind="row">
        <Txt kind="title">{p.amount}</Txt>
        {p.change != null && (
          <Txt kind={p.change >= 0 ? "success" : "accent"}>
            {p.change > 0 ? "+" : ""}
            {p.change}%
          </Txt>
        )}
      </Box>
    </Box>
  );
}
export function ListItem(p: ListItemProps) {
  // state ListItem
  return (
    <Box kind="row">
      <Box kind="stack">
        <Txt>{p.title}</Txt>
        <Txt kind="muted">{p.detail}</Txt>
      </Box>
      <Tap label={p.title} onPress={p.onPress}>
        →
      </Tap>
    </Box>
  );
}
export function Timeline(p: TimelineProps) {
  // state Timeline
  return (
    <Box kind="stack">
      {p.items.map((s, i) => (
        <Box kind="row" key={i}>
          <Txt kind="accent">{i + 1}.</Txt>
          <Txt>{s}</Txt>
        </Box>
      ))}
    </Box>
  );
}
export function DataTable(p: DataTableProps) {
  // state DataTable
  return <Grid headers={p.headers} rows={p.rows} />;
}
export function CodeBlock(p: CodeBlockProps) {
  // state CodeBlock
  return (
    <Box kind="dark">
      {p.language && <Txt kind="light">{p.language}</Txt>}
      <Txt kind="code">{p.code}</Txt>
    </Box>
  );
}
export function Shortcut(p: ShortcutProps) {
  // state Shortcut
  return (
    <Box kind="row">
      {p.keys.map((key, i) => (
        <Txt kind="key" key={i}>
          {key}
        </Txt>
      ))}
    </Box>
  );
}
export function Quote(p: QuoteProps) {
  // state Quote
  return (
    <Box kind="panel">
      <Txt kind="title">“{p.text}”</Txt>
      <Txt kind="muted">— {p.author}</Txt>
    </Box>
  );
}
export function BarChart(p: BarChartProps) {
  // state BarChart
  const max = p.data.reduce((a, b) => Math.max(a, b.amount), 1);
  return (
    <Box kind="stack">
      {p.data.map((item, i) => (
        <Box key={i} kind="stack">
          <Txt>
            {item.label} · {item.amount}
          </Txt>
          <Bar fraction={clamp(item.amount / max, 0, 1)} />
        </Box>
      ))}
    </Box>
  );
}
export function PricingCard(p: PricingCardProps) {
  // state PricingCard
  return (
    <Box kind="panel">
      <Txt kind="accent">{p.title}</Txt>
      <Txt kind="title">{p.price}</Txt>
      {p.features.map((s, i) => (
        <Txt key={i}>✓ {s}</Txt>
      ))}
      <Tap primary onPress={p.onPress}>
        {p.action}
      </Tap>
    </Box>
  );
}
export function FeatureCard(p: FeatureCardProps) {
  // state FeatureCard
  return (
    <Box kind="panel">
      <Txt kind="accent">{p.icon}</Txt>
      <Txt kind="title">{p.title}</Txt>
      <Txt kind="muted">{p.detail}</Txt>
    </Box>
  );
}
export function LikeButton(p: LikeButtonProps) {
  // state LikeButton
  return (
    <Tap
      effect="pop"
      disabled={p.disabled}
      selected={value}
      onPress={() => set(!value)}
    >
      <Glyph name="heart" active={value} /> {p.label}
    </Tap>
  );
}
export function BookmarkButton(p: BookmarkButtonProps) {
  // state BookmarkButton
  return (
    <Tap
      effect="rise"
      disabled={p.disabled}
      selected={value}
      onPress={() => set(!value)}
    >
      <Glyph name="bookmark" active={value} /> {p.label}
    </Tap>
  );
}
export function NotificationBell(p: NotificationBellProps) {
  // state NotificationBell
  const [read, mark] = useState(false);
  useEffect(() => mark(false), [p.count]);
  return (
    <Tap
      effect="ring"
      label={`Notifications, ${read ? 0 : p.count} unread`}
      onPress={() => {
        mark(true);
        p.onPress();
      }}
    >
      <Glyph name="bell" /> {read ? 0 : p.count}
    </Tap>
  );
}
export function FlipCard(p: FlipCardProps) {
  // state FlipCard
  return (
    <Motion key={String(value)} effect="flip">
      <Box kind="panel">
        <Txt kind="title">{value ? p.back : p.front}</Txt>
        <Tap disabled={p.disabled} onPress={() => set(!value)}>
          Flip card
        </Tap>
      </Box>
    </Motion>
  );
}
export function RevealText(p: RevealTextProps) {
  // state RevealText
  return (
    <Motion key={p.text} effect="rise">
      <Txt kind="title">{p.text}</Txt>
    </Motion>
  );
}
export function PulseButton(p: PulseButtonProps) {
  // state PulseButton
  return (
    <Tap primary effect="pop" onPress={p.onPress}>
      {p.label} ↗
    </Tap>
  );
}
