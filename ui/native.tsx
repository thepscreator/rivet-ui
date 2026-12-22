import * as React from "react";
import {
  Pressable,
  Text,
  View,
  TextInput,
  ActivityIndicator,
  Switch as NativeSwitch,
  type PressableProps,
  type ViewProps,
  type TextInputProps,
  type SwitchProps,
} from "react-native";
import { accent, heights, type ButtonVariant } from "./tokens.js";
type Size = keyof typeof heights;
type ButtonProps = PressableProps & {
  size?: Size;
  variant?: ButtonVariant;
  loading?: boolean;
};
export function Button({
  variant = "primary",
  size = "medium",
  loading = false,
  disabled,
  style,
  children,
  ...rest
}: ButtonProps) {
  const backgroundColor = {
    primary: accent,
    danger: "#ca3036",
    secondary: "#f1f1f3",
    outline: "white",
    ghost: "transparent",
  }[variant];
  const color =
    variant === "primary" || variant === "danger" ? "white" : "#19191d";
  return (
    <Pressable
      accessibilityRole="button"
      {...rest}
      accessibilityState={{
        ...rest.accessibilityState,
        disabled: !!disabled || loading,
        busy: loading,
      }}
      disabled={disabled || loading}
      style={(state) => [
        {
          backgroundColor,
          borderRadius: 9,
          borderWidth: variant === "outline" ? 1 : 0,
          borderColor: "#dedee2",
          minHeight: Math.max(44, heights[size]),
          paddingHorizontal: 16,
          flexDirection: "row",
          gap: 8,
          alignItems: "center",
          justifyContent: "center",
          opacity: disabled ? 0.5 : state.pressed ? 0.8 : 1,
        },
        typeof style === "function" ? style(state) : style,
      ]}
    >
      {(state) => {
        const content =
          typeof children === "function" ? children(state) : children;
        return (
          <>
            {loading && <ActivityIndicator color={color} />}
            {typeof content === "string" || typeof content === "number" ? (
              <Text style={{ color, fontWeight: "600" }}>{content}</Text>
            ) : (
              content
            )}
          </>
        );
      }}
    </Pressable>
  );
}
export function Card({ style, children, ...props }: ViewProps) {
  return (
    <View
      {...props}
      style={[
        {
          padding: 20,
          borderWidth: 1,
          borderColor: "#dedee2",
          backgroundColor: "white",
          borderRadius: 13,
        },
        style,
      ]}
    >
      {wrap(children)}
    </View>
  );
}
export function Input({
  size = "medium",
  style,
  ...props
}: TextInputProps & { size?: Size }) {
  return (
    <TextInput
      {...props}
      style={[
        {
          minHeight: Math.max(44, heights[size]),
          borderWidth: 1,
          borderColor: "#dedee2",
          borderRadius: 9,
          paddingHorizontal: 14,
          color: "#19191d",
          backgroundColor: "white",
        },
        style,
      ]}
    />
  );
}
export function Switch(props: SwitchProps) {
  return (
    <NativeSwitch trackColor={{ true: accent, false: "#c6c7cd" }} {...props} />
  );
}
export * from "./mobile-components.js";
import { Modal } from "react-native";
import { Box, Tap, Txt } from "./mobile.js";
function wrap(content: React.ReactNode) {
  return typeof content === "string" || typeof content === "number" ? (
    <Txt>{content}</Txt>
  ) : (
    content
  );
}
type Content = { children: React.ReactNode };
type Tone = Content & {
  variant?: "neutral" | "success" | "warning" | "danger";
};
function Notice({
  children,
  variant = "neutral",
  compact = false,
}: Tone & { compact?: boolean }) {
  const [bg, fg] = {
    neutral: ["#f2f2f4", "#242429"],
    success: ["#d9f7e7", "#14643d"],
    warning: ["#fff0cc", "#824500"],
    danger: ["#ffe3e3", "#991d23"],
  }[variant];
  return (
    <View
      accessibilityLiveRegion={compact ? "none" : "polite"}
      style={{
        padding: compact ? 6 : 14,
        borderRadius: compact ? 20 : 10,
        backgroundColor: bg,
        alignSelf: compact ? "flex-start" : "stretch",
      }}
    >
      <Text style={{ fontSize: compact ? 12 : 14, color: fg }}>{children}</Text>
    </View>
  );
}
export function Alert(p: Tone) {
  return <Notice {...p} />;
}
export function Badge(p: Tone) {
  return <Notice {...p} compact />;
}
export function Avatar({
  children,
  size = "medium",
}: Content & { size?: Size }) {
  const d = heights[size];
  return (
    <View
      style={{
        width: d,
        height: d,
        borderRadius: d / 2,
        overflow: "hidden",
        backgroundColor: "#ffe4d8",
        alignItems: "center",
        justifyContent: "center",
      }}
    >
      {wrap(children)}
    </View>
  );
}
export function Accordion({
  summary,
  children,
  defaultOpen = false,
}: Content & { summary: string; defaultOpen?: boolean }) {
  const [open, set] = React.useState(defaultOpen);
  return (
    <Box kind="stack">
      <Pressable
        accessibilityRole="button"
        accessibilityState={{ expanded: open }}
        onPress={() => set(!open)}
        style={{ padding: 14, backgroundColor: "#eee", borderRadius: 8 }}
      >
        <Txt>
          {summary} {open ? "−" : "+"}
        </Txt>
      </Pressable>
      {open && wrap(children)}
    </Box>
  );
}
export function Checkbox({
  value,
  onValueChange,
  label,
  disabled = false,
}: {
  value: boolean;
  onValueChange: (v: boolean) => void;
  label: string;
  disabled?: boolean;
}) {
  return (
    <Pressable
      accessibilityRole="checkbox"
      accessibilityLabel={label}
      accessibilityState={{ checked: value, disabled }}
      disabled={disabled}
      onPress={() => onValueChange(!value)}
      style={{ paddingVertical: 12, opacity: disabled ? 0.45 : 1 }}
    >
      <Txt>
        {value ? "☑" : "☐"} {label}
      </Txt>
    </Pressable>
  );
}
export function Dialog({
  visible,
  onClose,
  title,
  children,
}: Content & { visible: boolean; onClose: () => void; title: string }) {
  return (
    <Modal
      visible={visible}
      transparent
      animationType="fade"
      onRequestClose={onClose}
    >
      <View
        accessibilityViewIsModal
        style={{
          flex: 1,
          padding: 20,
          backgroundColor: "#0006",
          justifyContent: "center",
        }}
      >
        <Card style={{ gap: 14 }}>
          <Txt kind="title">{title}</Txt>
          {wrap(children)}
          <Button onPress={onClose}>Close</Button>
        </Card>
      </View>
    </Modal>
  );
}
export function Progress({
  value,
  max = 100,
  label,
}: {
  value: number;
  max?: number;
  label: string;
}) {
  const end = Math.max(1, max),
    now = Math.max(0, Math.min(end, value));
  return (
    <View
      accessibilityRole="progressbar"
      accessible
      accessibilityLabel={label}
      accessibilityValue={{ min: 0, max: end, now }}
      style={{
        backgroundColor: "#eee",
        height: 10,
        borderRadius: 8,
        width: 220,
        maxWidth: "100%",
      }}
    >
      <View
        style={{
          width: `${(now / end) * 100}%`,
          backgroundColor: accent,
          height: 10,
          borderRadius: 8,
        }}
      />
    </View>
  );
}
type Options = {
  items: readonly string[];
  value: number;
  onChange: (index: number) => void;
  disabled?: boolean;
};
export function Tabs({ items, value, onChange, disabled }: Options) {
  return (
    <Box kind="row">
      {items.map((item, i) => (
        <Tap
          key={i}
          selected={i === value}
          disabled={disabled}
          onPress={() => onChange(i)}
        >
          {item}
        </Tap>
      ))}
    </Box>
  );
}
export function Select({ label, ...props }: Options & { label: string }) {
  const [open, set] = React.useState(false);
  return (
    <Box kind="stack">
      <Tap disabled={props.disabled} onPress={() => set(!open)}>
        {label} · {props.items[props.value] ?? "Choose"} ⌄
      </Tap>
      {open && (
        <Tabs
          {...props}
          onChange={(i) => {
            set(false);
            props.onChange(i);
          }}
        />
      )}
    </Box>
  );
}
export function Slider({
  value,
  onValueChange,
  label,
  min = 0,
  max = 100,
  step = 1,
  disabled = false,
}: {
  value: number;
  onValueChange: (v: number) => void;
  label: string;
  min?: number;
  max?: number;
  step?: number;
  disabled?: boolean;
}) {
  const width = React.useRef(0);
  const end = Math.max(min + 1, max),
    now = Math.min(end, Math.max(min, value)),
    unit = step > 0 ? step : 1;
  function change(next: number) {
    if (!disabled) onValueChange(Math.min(end, Math.max(min, next)));
  }
  function move(x: number) {
    if (width.current)
      change(min + Math.round(((end - min) * x) / width.current / unit) * unit);
  }
  const offset = `${((now - min) / (end - min)) * 100}%` as const;
  return (
    <View
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={label}
      accessibilityValue={{ min, max: end, now }}
      accessibilityState={{ disabled }}
      accessibilityActions={[{ name: "increment" }, { name: "decrement" }]}
      onAccessibilityAction={(e) =>
        change(now + (e.nativeEvent.actionName === "increment" ? unit : -unit))
      }
      onLayout={(e) => (width.current = e.nativeEvent.layout.width)}
      onStartShouldSetResponder={() => !disabled}
      onResponderGrant={(e) => move(e.nativeEvent.locationX)}
      onResponderMove={(e) => move(e.nativeEvent.locationX)}
      style={{
        width: 220,
        maxWidth: "100%",
        height: 44,
        justifyContent: "center",
        opacity: disabled ? 0.5 : 1,
      }}
    >
      <View
        pointerEvents="none"
        style={{ height: 6, backgroundColor: "#ddd", borderRadius: 4 }}
      >
        <View
          style={{
            width: offset,
            backgroundColor: accent,
            height: 6,
            borderRadius: 4,
          }}
        />
        <View
          style={{
            position: "absolute",
            left: offset,
            marginLeft: -10,
            top: -7,
            backgroundColor: accent,
            width: 20,
            height: 20,
            borderRadius: 10,
          }}
        />
      </View>
    </View>
  );
}
