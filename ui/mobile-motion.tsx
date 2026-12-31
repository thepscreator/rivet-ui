import React, { useRef, useState, useEffect } from "react";
import {
  AccessibilityInfo,
  Animated,
  Pressable,
  Text,
  View,
  type GestureResponderEvent,
} from "react-native";
import {
  colors,
  type ArtProps,
  type SurfaceProps,
  type EntryProps,
  type TrackProps,
} from "./primitives.js";
import { accent } from "./tokens.js";

// Share one system listener and initial bridge query across all mounted effects.
const observers = new Set<() => void>();
let reducedMotion = true;
let subscription:
  ReturnType<typeof AccessibilityInfo.addEventListener> | undefined;
function subscribe(notify: () => void) {
  observers.add(notify);
  if (observers.size === 1) {
    function sync(next: boolean) {
      reducedMotion = next;
      observers.forEach((callback) => callback());
    }
    const current = (subscription = AccessibilityInfo.addEventListener(
      "reduceMotionChanged",
      sync,
    ));
    AccessibilityInfo.isReduceMotionEnabled()
      .then((next) => {
        if (subscription === current) sync(next);
      })
      .catch(() => {});
  }
  return () => {
    observers.delete(notify);
    if (!observers.size) {
      subscription?.remove();
      subscription = undefined;
      reducedMotion = true;
    }
  };
}
export function useReduced() {
  return React.useSyncExternalStore(
    subscribe,
    () => reducedMotion,
    () => true,
  );
}
function usePhase(duration: number, delay = 0) {
  const reduced = useReduced();
  const [phase] = useState(() => new Animated.Value(1));
  function play() {
    if (reduced) return;
    phase.stopAnimation();
    phase.setValue(0);
    Animated.timing(phase, {
      duration,
      delay,
      toValue: 1,
      useNativeDriver: true,
      isInteraction: false,
    }).start();
  }
  useEffect(() => {
    if (reduced) phase.setValue(1);
    else play();
    return () => phase.stopAnimation();
  }, [reduced, phase, duration, delay]);
  return { phase, play };
}
export function Artwork(p: ArtProps) {
  const { phase, play } = usePhase(p.large ? 1100 : 600);
  const layers = React.useMemo(
    () =>
      p.layers.map(
        ([x, y, w, h, r, round, c, dx, dy, angle, size, delay], i) => {
          const color = p.large
            ? Math.abs(c) === 1 && p.accent
              ? p.accent
              : colors[Math.abs(c) - 1]
            : (p.accent ?? "#27272c");
          const inputRange = [delay / 100, 0.5 + delay / 100, 1];
          function tween(n: number, peak: number) {
            return phase.interpolate({
              inputRange,
              outputRange: [n, peak, n],
              extrapolate: "clamp",
            });
          }
          return (
            <Animated.View
              key={i}
              style={{
                position: "absolute",
                left: x - w / 2,
                top: y - h / 2,
                width: w,
                height: h,
                borderRadius: round,
                borderColor: color,
                borderWidth: c < 0 ? 1.7 : 0,
                backgroundColor: c < 0 ? "transparent" : color,
                transform: [
                  { translateX: tween(0, dx) },
                  { translateY: tween(0, dy) },
                  {
                    rotate: phase.interpolate({
                      inputRange,
                      outputRange: [r + "deg", r + angle + "deg", r + "deg"],
                      extrapolate: "clamp",
                    }),
                  },
                  { scale: tween(1, size / 100) },
                ],
              }}
            />
          );
        },
      ),
    [phase, p.layers, p.accent, p.large],
  );
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={p.label}
      disabled={p.disabled}
      onPress={() => {
        play();
        p.onPress();
      }}
      style={({ pressed }) => ({
        alignSelf: "center",
        maxWidth: "100%",
        gap: 10,
        alignItems: "center",
        flexDirection: p.large ? "column" : "row",
        backgroundColor: p.large ? "#15151c" : "white",
        borderWidth: 1,
        borderColor: p.large ? "#373740" : "#ddd",
        padding: p.large ? 18 : 12,
        borderRadius: p.large ? 20 : 12,
        overflow: "hidden",
        opacity: p.disabled ? 0.5 : pressed ? 0.85 : 1,
      })}
    >
      <View
        pointerEvents="none"
        style={{ width: p.large ? 220 : 24, height: p.large ? 104 : 24 }}
      >
        {layers}
      </View>
      <Text style={{ color: p.large ? "white" : "#202027", fontWeight: "600" }}>
        {p.label}
      </Text>
    </Pressable>
  );
}
export function Surface(p: SurfaceProps) {
  const reduced = useReduced();
  const size = useRef([1, 1]);
  const [xy] = useState(() => new Animated.ValueXY());
  function move(e: GestureResponderEvent) {
    if (reduced || p.disabled) return;
    const [w, h] = size.current;
    if (!w || !h) return;
    xy.setValue({
      x: e.nativeEvent.locationX / w - 0.5,
      y: e.nativeEvent.locationY / h - 0.5,
    });
  }
  function reset() {
    if (reduced) {
      xy.setValue({ x: 0, y: 0 });
      return;
    }
    Animated.spring(xy, {
      toValue: { x: 0, y: 0 },
      useNativeDriver: true,
      friction: 7,
      isInteraction: false,
    }).start();
  }
  const tilt = (v: Animated.Value, n: number) =>
    v.interpolate({
      inputRange: [-0.5, 0.5],
      outputRange: [-n + "deg", n + "deg"],
      extrapolate: "clamp",
    });
  return (
    <Pressable
      accessibilityRole="button"
      onLayout={(e) =>
        (size.current = [
          e.nativeEvent.layout.width,
          e.nativeEvent.layout.height,
        ])
      }
      onPressIn={move}
      onTouchMove={move}
      onPressOut={reset}
      onPress={p.onPress}
      disabled={p.disabled}
      style={{ alignSelf: "center", maxWidth: "100%" }}
    >
      <Animated.View
        pointerEvents="none"
        style={{
          padding: 22,
          gap: 9,
          borderRadius: 16,
          overflow: "hidden",
          backgroundColor: p.kind === "magnet" ? accent : "#181820",
          transform:
            p.kind === "magnet"
              ? [
                  { translateX: Animated.multiply(xy.x, 24) },
                  { translateY: Animated.multiply(xy.y, 20) },
                ]
              : [
                  { perspective: 540 },
                  { rotateX: tilt(xy.y, -11) },
                  { rotateY: tilt(xy.x, 12) },
                ],
        }}
      >
        {p.kind === "spot" && (
          <Animated.View
            style={{
              position: "absolute",
              width: 130,
              height: 130,
              borderRadius: 65,
              backgroundColor: "#8166ff77",
              transform: [
                { translateX: Animated.multiply(xy.x, 200) },
                { translateY: Animated.multiply(xy.y, 100) },
              ],
            }}
          />
        )}
        <Text style={{ color: "white", fontSize: 19, fontWeight: "600" }}>
          {p.title}
        </Text>
        {p.detail && <Text style={{ color: "#dedee8" }}>{p.detail}</Text>}
      </Animated.View>
    </Pressable>
  );
}
export function Entry({ mode, delay, children }: EntryProps) {
  const { phase } = usePhase(450, delay);
  return (
    <Animated.View
      style={{
        opacity: phase,
        transform: [
          {
            translateY: phase.interpolate({
              inputRange: [0, 1],
              outputRange: [mode === "drop" ? -18 : 12, 0],
            }),
          },
          {
            rotate: phase.interpolate({
              inputRange: [0, 1],
              outputRange: [mode === "spin" ? "-45deg" : "0deg", "0deg"],
            }),
          },
        ],
      }}
    >
      {children}
    </Animated.View>
  );
}
export function Track(p: TrackProps) {
  const width = useRef(0);
  function move(e: GestureResponderEvent) {
    if (width.current && !p.disabled)
      p.change(
        Math.max(
          0,
          Math.min(
            100,
            Math.round((100 * e.nativeEvent.locationX) / width.current),
          ),
        ),
      );
  }
  return (
    <View
      accessible
      accessibilityRole="adjustable"
      accessibilityLabel={p.label}
      accessibilityValue={{ min: 0, max: 100, now: p.value, text: p.valueText }}
      accessibilityActions={[{ name: "increment" }, { name: "decrement" }]}
      accessibilityState={{ disabled: p.disabled }}
      onAccessibilityAction={(e) =>
        !p.disabled &&
        p.change(
          Math.min(
            100,
            Math.max(
              0,
              p.value + (e.nativeEvent.actionName === "increment" ? 5 : -5),
            ),
          ),
        )
      }
      onLayout={(e) => (width.current = e.nativeEvent.layout.width)}
      onStartShouldSetResponder={() => !p.disabled}
      onResponderGrant={move}
      onResponderMove={move}
      style={{
        width: 220,
        maxWidth: "100%",
        height: 44,
        justifyContent: "center",
      }}
    >
      <View
        pointerEvents="none"
        style={{ height: 6, borderRadius: 3, backgroundColor: "#ddd" }}
      >
        <View
          style={{ width: `${p.value}%`, height: 6, backgroundColor: accent }}
        />
        <View
          style={{
            position: "absolute",
            left: `${p.value}%`,
            marginLeft: -9,
            top: -6,
            width: 18,
            height: 18,
            borderRadius: 9,
            backgroundColor: accent,
          }}
        />
      </View>
    </View>
  );
}
