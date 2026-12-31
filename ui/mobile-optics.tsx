import React, { useRef, useEffect, useState } from "react";
import {
  Animated,
  Pressable,
  View,
  Text,
  PanResponder,
  type GestureResponderEvent,
} from "react-native";
import { useReduced } from "./mobile-motion.js";
import {
  phases,
  type SkyProps,
  type PrismProps,
  type BloomProps,
  type DuskProps,
} from "./optics.js";
function useSlide(value: number) {
  const phase = useRef(new Animated.Value(value)).current;
  const reduced = useReduced();
  useEffect(() => {
    if (reduced) {
      phase.setValue(value);
      return;
    }
    const animation = Animated.spring(phase, {
      toValue: value,
      damping: 18,
      stiffness: 130,
      useNativeDriver: true,
    });
    animation.start();
    return () => animation.stop();
  }, [phase, value, reduced]);
  return phase;
}
const frame = {
  width: 300,
  maxWidth: "100%",
  borderRadius: 26,
  overflow: "hidden",
} as const;
const rim = {
  borderWidth: 1,
  borderColor: "#ffffff99",
  backgroundColor: "#ffffff26",
  borderRadius: 60,
} as const;
const white = { color: "white", fontWeight: "600" } as const;
export function Dusk({
  label,
  value,
  set,
  disabled,
  onProgressChange,
}: DuskProps) {
  const progress = useRef(onProgressChange);
  useEffect(() => {
    progress.current = onProgressChange;
  }, [onProgressChange]);
  const [w, width] = useState(300);
  const phase = useSlide(+value);
  const reduced = useReduced();
  const watching = !!onProgressChange;
  useEffect(() => {
    if (!watching) return;
    const id = phase.addListener(({ value: n }) =>
      progress.current?.(Math.max(0, Math.min(1, n))),
    );
    return () => phase.removeListener(id);
  }, [phase, watching]);
  const pos = useRef(+value);
  const live = useRef({ w, value, set, disabled, reduced });
  live.current = { w, value, set, disabled, reduced };
  const pan = useRef(
    PanResponder.create({
      onMoveShouldSetPanResponder: (_, g) =>
        !live.current.disabled &&
        Math.abs(g.dx) > 5 &&
        Math.abs(g.dx) > Math.abs(g.dy),
      onPanResponderMove: (_, g) => {
        const { w, value } = live.current;
        pos.current = Math.max(
          0,
          Math.min(1, +value + g.dx / Math.max(1, w - 112)),
        );
        phase.setValue(pos.current);
      },
      onPanResponderRelease: () => {
        const { value, set, disabled, reduced } = live.current;
        if (!disabled && value !== pos.current >= 0.5) set(!value);
        Animated.timing(phase, {
          toValue: +value,
          duration: reduced ? 0 : 220,
          useNativeDriver: true,
        }).start();
      },
      onPanResponderTerminate: () => phase.setValue(+live.current.value),
    }),
  ).current;
  return (
    <View
      {...pan.panHandlers}
      style={{
        ...frame,
        borderRadius: 60,
        backgroundColor: "#ff9554",
        opacity: disabled ? 0.5 : 1,
      }}
      onLayout={(e) => width(e.nativeEvent.layout.width)}
    >
      <Pressable
        disabled={disabled}
        accessibilityRole="switch"
        accessibilityLabel={label}
        accessibilityState={{ checked: value, disabled }}
        onPress={() => set(!value)}
        style={{ height: 112, overflow: "hidden" }}
      >
        {Array.from({ length: 16 }, (_, i) => (
          <Animated.View
            key={i}
            style={{
              position: "absolute",
              left: (w * i) / 16,
              width: w / 16 + 1,
              height: 112,
              backgroundColor: "#192467",
              opacity: phase.interpolate({
                inputRange: [i / 20, (i + 5) / 20],
                outputRange: [0, 1],
                extrapolate: "clamp",
              }),
            }}
          >
            <Text
              style={{
                color: "white",
                fontSize: i % 3 ? 8 : 14,
                top: (i * 17) % 40,
              }}
            >
              ✦
            </Text>
          </Animated.View>
        ))}
        {[0, 1, 2, 3, 4, 5].map((i) => (
          <View
            key={i}
            style={{
              position: "absolute",
              width: 94,
              height: 94,
              left: (i * w) / 5 - 47,
              top: 50 + ((i * 19) % 30),
              transform: [{ rotate: "45deg" }],
              backgroundColor: i % 2 ? "#592454" : "#8e4667",
            }}
          />
        ))}
        <Animated.View
          style={{
            ...rim,
            position: "absolute",
            width: 72,
            height: 72,
            left: 20,
            top: 12,
            alignItems: "center",
            justifyContent: "center",
            overflow: "hidden",
            transform: [
              { translateX: Animated.multiply(phase, Math.max(0, w - 112)) },
              {
                translateY: phase.interpolate({
                  inputRange: [0, 0.5, 1],
                  outputRange: [0, -10, 0],
                }),
              },
            ],
          }}
        >
          <View
            style={{
              width: 56,
              height: 56,
              borderRadius: 28,
              backgroundColor: "#fffad0",
              overflow: "hidden",
            }}
          >
            <Animated.View
              style={{
                width: 54,
                height: 54,
                borderRadius: 27,
                backgroundColor: "#192467",
                top: -9,
                transform: [
                  {
                    translateX: phase.interpolate({
                      inputRange: [0, 1],
                      outputRange: [56, 12],
                    }),
                  },
                ],
              }}
            />
          </View>
        </Animated.View>
        <View
          style={{
            position: "absolute",
            bottom: 0,
            width: "100%",
            height: 31,
            backgroundColor: "#252557ba",
          }}
        >
          {[0, 1, 2, 3, 4].map((i) => (
            <Animated.View
              key={i}
              style={{
                height: 1,
                marginTop: 4,
                width: 38 - i * 5,
                left: 36 + i * 2,
                backgroundColor: "#fff7bd",
                transform: [{ translateX: Animated.multiply(phase, w - 112) }],
              }}
            />
          ))}
        </View>
      </Pressable>
    </View>
  );
}
export function Sky({ label, value, set, disabled, valueText }: SkyProps) {
  const [w, width] = useState(300);
  const update = (n: number) => set(Math.max(0, Math.min(100, Math.round(n))));
  function move(e: GestureResponderEvent) {
    update(((e.nativeEvent.locationX - 22) * 100) / Math.max(1, w - 44));
  }
  return (
    <View
      accessible
      accessibilityLabel={label}
      accessibilityRole="adjustable"
      accessibilityValue={{ min: 0, max: 100, now: value, text: valueText }}
      accessibilityState={{ disabled }}
      accessibilityActions={[{ name: "increment" }, { name: "decrement" }]}
      onAccessibilityAction={(e) =>
        update(value + (e.nativeEvent.actionName === "increment" ? 1 : -1))
      }
      onLayout={(e) => width(e.nativeEvent.layout.width)}
      onStartShouldSetResponder={() => !disabled}
      onResponderGrant={move}
      onResponderMove={move}
      style={{
        ...frame,
        height: 176,
        backgroundColor: "#a74478",
        opacity: disabled ? 0.5 : 1,
      }}
    >
      <View pointerEvents="none" style={{ flex: 1 }}>
        <Text style={{ ...white, margin: 18 }}>
          {label} · {valueText ?? value}
        </Text>
        <View
          style={{
            position: "absolute",
            top: 71 - value * 0.24,
            left: ((w - 44) * value) / 100 - 12,
            height: 68,
            width: 68,
            borderRadius: 34,
            backgroundColor: "#fff39b",
          }}
        />
        <View
          style={{
            position: "absolute",
            bottom: 0,
            height: 88,
            width: "100%",
            backgroundColor: "#29163edb",
            borderTopWidth: 1,
            borderColor: "#ffc295",
          }}
        >
          <View
            style={{
              marginHorizontal: 22,
              marginTop: 50,
              flexDirection: "row",
              justifyContent: "space-between",
            }}
          >
            {Array.from({ length: 26 }, (_, i) => (
              <View
                key={i}
                style={{ width: 1, height: 12, backgroundColor: "white" }}
              />
            ))}
          </View>
          <View
            style={{
              ...rim,
              position: "absolute",
              top: 36,
              left: 10 + ((w - 44) * value) / 100,
              width: 24,
              height: 40,
            }}
          />
        </View>
      </View>
    </View>
  );
}
export function Prism({ items, label, set, value, disabled }: PrismProps) {
  const [w, width] = useState(300);
  const phase = useSlide(value);
  return (
    <View
      onLayout={(e) => width(e.nativeEvent.layout.width)}
      style={{
        ...frame,
        flexDirection: "row",
        backgroundColor: "#401e78",
        padding: 6,
        borderRadius: 40,
        opacity: disabled ? 0.5 : 1,
      }}
    >
      {Array.from({ length: 36 }, (_, i) => (
        <View
          key={i}
          style={{
            position: "absolute",
            top: -12,
            left: (i * w) / 36 - 6,
            height: 96,
            width: w / 36,
            transform: [{ rotate: "-18deg" }],
            backgroundColor: ["#20647b", "#883587", "#c74839"][
              Math.floor(i / 12)
            ],
            opacity: i % 2 ? 0.85 : 0.6,
          }}
        />
      ))}
      <Animated.View
        style={{
          ...rim,
          position: "absolute",
          top: 6,
          bottom: 6,
          left: 6,
          width: (w - 12) / 3,
          transform: [{ translateX: Animated.multiply(phase, (w - 12) / 3) }],
        }}
      />
      {items.map((name, i) => (
        <Pressable
          key={i}
          accessibilityLabel={label + ", " + name}
          accessibilityRole="radio"
          accessibilityState={{ checked: i === value, disabled }}
          disabled={disabled}
          onPress={() => set(i)}
          style={{ flex: 1, paddingVertical: 16, alignItems: "center" }}
        >
          <Text style={white}>{name}</Text>
        </Pressable>
      ))}
    </View>
  );
}
export function Bloom({
  progress,
  label,
  status,
  value,
  set,
  detail,
  disabled,
}: BloomProps) {
  const [color, count, spread] = phases[status];
  const phase = useSlide(+value);
  const reduced = useReduced();
  const turn = useRef(new Animated.Value(0)).current;
  useEffect(() => {
    if (status !== "working" || reduced || value) return;
    const loop = Animated.loop(
      Animated.timing(turn, {
        toValue: 1,
        duration: 9000,
        useNativeDriver: true,
        isInteraction: false,
      }),
    );
    loop.start();
    return () => loop.stop();
  }, [reduced, status, value, turn]);
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ expanded: value, disabled }}
      disabled={disabled}
      onPress={() => set(!value)}
      style={{
        ...frame,
        minHeight: 180,
        backgroundColor: "#081517",
        padding: 18,
        justifyContent: "space-between",
        opacity: disabled ? 0.5 : 1,
      }}
    >
      <Animated.View
        style={{
          alignSelf: "center",
          position: "absolute",
          top: 6,
          width: 128,
          height: 128,
          opacity: phase.interpolate({
            inputRange: [0, 1],
            outputRange: [1, 0.18],
          }),
          transform: [
            { scale: Animated.add(1, phase) },
            {
              rotate: turn.interpolate({
                inputRange: [0, 1],
                outputRange: ["0deg", "360deg"],
              }),
            },
          ],
        }}
      >
        {Array.from({ length: count }, (_, i) => (
          <View
            key={i}
            style={{
              position: "absolute",
              inset: 0,
              alignItems: "center",
              transform: [{ rotate: (360 * i) / count + "deg" }],
            }}
          >
            <View
              style={{
                width: 39,
                height: 72,
                marginTop: 26 - spread * 24,
                opacity:
                  progress === undefined || i * 100 < count * progress
                    ? 1
                    : 0.18,
                borderWidth: 1,
                borderColor: color,
                borderRadius: 36,
                transform: [{ rotate: "24deg" }],
              }}
            />
          </View>
        ))}
      </Animated.View>
      <Text style={{ color: "white", fontSize: 18 }}>
        {value ? detail : ""}
      </Text>
      <Text style={white}>
        {label}{" "}
        <Text style={{ color }}>
          {status}
          {progress !== undefined && " " + progress + "%"}
        </Text>{" "}
        {value ? "−" : "+"}
      </Text>
    </Pressable>
  );
}
