import React, { useEffect, useRef, useState } from "react";
import {
  View,
  Text,
  Pressable,
  TextInput,
  Animated,
  AccessibilityInfo,
  ScrollView,
  ActivityIndicator,
  Platform,
  type TextStyle,
  type ViewStyle,
} from "react-native";
import type {
  BoxProps,
  TxtProps,
  TapProps,
  EditProps,
  GridProps,
  MotionProps,
  BarProps,
  Effect,
} from "./primitives.js";
import { accent } from "./tokens.js";
const line = "#dddde2",
  ink = "#202027";
const row: ViewStyle = {
  flexDirection: "row",
  flexWrap: "wrap",
  alignItems: "center",
};
const panel: ViewStyle = {
  backgroundColor: "white",
  padding: 18,
  borderRadius: 14,
  borderWidth: 1,
  borderColor: line,
};
const mono = Platform.OS === "ios" ? "Menlo" : "monospace";
export function Box({ kind, children }: BoxProps) {
  return (
    <View
      style={[
        { gap: 10, maxWidth: "100%" },
        kind === "panel" && panel,
        kind === "row" && row,
        kind === "dark" && { ...panel, ...row, backgroundColor: ink },
        kind === "tint" && { ...panel, ...row, backgroundColor: "#ffede3" },
      ]}
    >
      {children}
    </View>
  );
}
const styles: Record<NonNullable<TxtProps["kind"]>, TextStyle> = {
  title: { fontSize: 22, fontWeight: "600" },
  muted: { color: "#676773", fontSize: 13 },
  accent: { color: accent, fontWeight: "600", fontSize: 17 },
  success: { color: "#14734c" },
  light: { color: "white" },
  code: { fontFamily: mono, color: "white" },
  key: {
    fontFamily: mono,
    padding: 6,
    borderWidth: 1,
    borderBottomWidth: 3,
    borderColor: line,
    borderRadius: 6,
  },
  avatar: {
    color: "#a63409",
    backgroundColor: "#ffe4d8",
    borderRadius: 20,
    overflow: "hidden",
    width: 40,
    lineHeight: 40,
    textAlign: "center",
  },
};
export function Txt({ kind, children }: TxtProps) {
  return (
    <Text
      selectable={kind === "code"}
      style={[
        { color: ink, fontSize: 14, flexShrink: 1 },
        kind && styles[kind],
      ]}
    >
      {children}
    </Text>
  );
}
function Animate({
  effect,
  children,
  trigger,
}: {
  effect: Effect;
  children: React.ReactNode;
  trigger: number;
}) {
  const t = useRef(new Animated.Value(1)).current;
  useEffect(() => {
    if (!trigger) return;
    let active = true;
    AccessibilityInfo.isReduceMotionEnabled().then((reduced) => {
      if (!active || reduced) return;
      t.setValue(0);
      Animated.timing(t, {
        toValue: 1,
        duration: 380,
        useNativeDriver: true,
      }).start();
    });
    return () => {
      active = false;
      t.stopAnimation();
      t.setValue(1);
    };
  }, [trigger, t]);
  const transform =
    effect === "ring"
      ? [
          {
            rotate: t.interpolate({
              inputRange: [0, 0.25, 0.5, 0.75, 1],
              outputRange: ["0deg", "12deg", "-10deg", "6deg", "0deg"],
            }),
          },
        ]
      : effect === "flip"
        ? [
            { perspective: 550 },
            {
              rotateY: t.interpolate({
                inputRange: [0, 1],
                outputRange: ["85deg", "0deg"],
              }),
            },
          ]
        : effect === "pop"
          ? [
              {
                scale: t.interpolate({
                  inputRange: [0, 0.4, 1],
                  outputRange: [1, 1.12, 1],
                }),
              },
            ]
          : [
              {
                translateY: t.interpolate({
                  inputRange: [0, 1],
                  outputRange: [9, 0],
                }),
              },
            ];
  return (
    <Animated.View style={{ transform, maxWidth: "100%" }}>
      {children}
    </Animated.View>
  );
}
export function Motion(p: MotionProps) {
  return <Animate {...p} trigger={1} />;
}
export function Tap(p: TapProps) {
  const [tick, pulse] = useState(0);
  const button = (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={p.label}
      disabled={p.disabled}
      accessibilityState={{ selected: p.selected, disabled: p.disabled }}
      onPress={() => {
        if (p.effect) pulse((i) => i + 1);
        p.onPress();
      }}
      style={({ pressed }) => ({
        maxWidth: "100%",
        minHeight: 44,
        minWidth: 44,
        paddingHorizontal: 12,
        alignItems: "center",
        justifyContent: "center",
        borderWidth: p.color && p.selected ? 3 : 1,
        borderColor: p.color && p.selected ? ink : line,
        borderRadius: 10,
        backgroundColor:
          p.color ?? (p.primary || p.selected ? accent : "white"),
        opacity: p.disabled ? 0.5 : pressed ? 0.78 : 1,
      })}
    >
      <Text
        style={{
          fontWeight: "600",
          color: p.color || p.primary || p.selected ? "white" : ink,
        }}
      >
        {p.children}
      </Text>
    </Pressable>
  );
  return p.effect ? (
    <Animate effect={p.effect} trigger={tick}>
      {button}
    </Animate>
  ) : (
    button
  );
}
export function Edit(p: EditProps) {
  return (
    <TextInput
      placeholder={p.label}
      placeholderTextColor="#686870"
      accessibilityLabel={p.label}
      keyboardType={p.numeric ? "number-pad" : "default"}
      maxLength={p.limit}
      secureTextEntry={p.secret}
      multiline={p.multiline}
      value={p.value}
      onChangeText={p.onEdit}
      editable={!p.disabled}
      style={{
        width: 210,
        maxWidth: "100%",
        minHeight: p.multiline ? 96 : 44,
        color: ink,
        backgroundColor: "white",
        padding: 10,
        borderRadius: 10,
        borderWidth: 1,
        borderColor: line,
      }}
    />
  );
}
export function Segment() {
  return <View style={{ height: 1, width: 64, backgroundColor: line }} />;
}
export function Busy() {
  return <ActivityIndicator color={accent} />;
}
export function Bar({ fraction, muted }: BarProps) {
  return (
    <View
      style={{
        width: 220,
        maxWidth: "100%",
        borderRadius: 10,
        backgroundColor: muted ? "transparent" : "#eee",
      }}
    >
      <View
        style={{
          width: `${fraction * 100}%`,
          height: muted ? 16 : 10,
          borderRadius: 10,
          backgroundColor: muted ? line : accent,
        }}
      />
    </View>
  );
}
export function Grid({ headers, rows }: GridProps) {
  return (
    <ScrollView horizontal>
      <View>
        {[headers, ...rows].map((r, i) => (
          <View
            key={i}
            style={{
              flexDirection: "row",
              backgroundColor: i ? "white" : "#f4f4f6",
            }}
          >
            {r.map((s, j) => (
              <Text
                key={j}
                style={{
                  width: 128,
                  padding: 10,
                  fontWeight: i ? "400" : "600",
                  color: ink,
                }}
              >
                {s}
              </Text>
            ))}
          </View>
        ))}
      </View>
    </ScrollView>
  );
}
export function Glyph({
  name,
  active,
}: {
  name: "heart" | "bookmark" | "bell";
  active?: boolean;
}) {
  return {
    heart: active ? "♥" : "♡",
    bookmark: active ? "✓" : "＋",
    bell: "🔔",
  }[name];
}
