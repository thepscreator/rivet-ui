import React, { useState } from "react";
import { View, Text, Pressable, StyleSheet } from "react-native";
import { Track, useReduced } from "./mobile-motion.js";
import { model, picture, useFilm, type Input } from "./instrument.js";
const s = StyleSheet.create({
  panel: {
    backgroundColor: "#11131b",
    width: 280,
    maxWidth: "100%",
    overflow: "hidden",
    borderRadius: 20,
  },
  row: {
    flexDirection: "row",
    alignItems: "center",
    justifyContent: "space-between",
    paddingHorizontal: 10,
    minHeight: 46,
    gap: 4,
  },
  text: { color: "white", fontWeight: "600", fontSize: 13, flexShrink: 1 },
  btn: {
    minWidth: 42,
    minHeight: 44,
    justifyContent: "center",
    alignItems: "center",
    borderRadius: 14,
  },
});
export function Instrument(p: Input) {
  const { v, t, k, max, read, caption } = model(p);
  const { label, disabled } = p;
  const [image, show] = useState(() => picture(p, t, 0));
  const [scale, size] = useState(1);
  const press = useFilm(p, useReduced(), (x, m) => show(picture(p, x, m)));
  const art = (
    <View
      pointerEvents="none"
      importantForAccessibility="no-hide-descendants"
      accessibilityElementsHidden
      style={{
        height: 116 * scale,
        overflow: "hidden",
        backgroundColor: image.bg,
      }}
      onLayout={(e) => size(e.nativeEvent.layout.width / 280)}
    >
      <View
        style={{
          width: 280,
          height: 116,
          transformOrigin: "top left",
          transform: [{ scale }],
        }}
      >
        <View
          style={{
            ...StyleSheet.absoluteFillObject,
            backgroundColor: image.light,
            opacity: 0.56,
          }}
        />
        {image.shapes.map(({ x, y, w, h, c, a, r, edge, alpha, text }, i) => {
          const style = {
            position: "absolute",
            left: x - w / 2,
            top: y - (r === 999 ? w : h) / 2,
            width: w,
            height: r === 999 ? w : h,
            opacity: alpha,
            transform: [
              { rotate: a + "rad" },
              { scaleY: r === 999 ? h / w : 1 },
            ],
          } as const;
          if (text)
            return (
              <Text
                key={i}
                allowFontScaling={false}
                style={{
                  ...style,
                  transform: [...style.transform],
                  fontWeight: "bold",
                  fontSize: h * 0.86,
                  color: c,
                  textAlign: "center",
                  lineHeight: h,
                }}
              >
                {text}
              </Text>
            );
          return (
            <View
              key={i}
              style={{
                ...style,
                transform: [...style.transform],
                backgroundColor: edge ? "transparent" : c,
                borderRadius: r,
                borderWidth: edge,
                borderColor: c,
              }}
            />
          );
        })}
      </View>
    </View>
  );
  const row = (
    <View style={s.row}>
      <Text style={s.text}>{label}</Text>
      <Text style={s.text}>{caption}</Text>
    </View>
  );
  const btn = (name: string, text: string, i: number, off = false) => (
    <Pressable
      key={i}
      accessibilityLabel={name}
      accessibilityRole="button"
      disabled={disabled || off}
      accessibilityState={{
        selected: k === "pick" ? v === i : undefined,
        disabled: disabled || off,
      }}
      onPress={() => p.change?.(i)}
      style={[
        s.btn,
        {
          flexGrow: k === "pick" ? 1 : 0,
          backgroundColor: v === i ? "#ffffff33" : "transparent",
          opacity: off ? 0.4 : 1,
        },
      ]}
    >
      <Text style={s.text}>{text}</Text>
    </Pressable>
  );
  if (k === "pick")
    return (
      <View style={s.panel}>
        {art}
        <View style={s.row}>
          {p.items!.map((item, i) => btn(label + " " + item, item, i))}
        </View>
      </View>
    );
  if (k === "step")
    return (
      <View style={s.panel}>
        {art}
        <View style={s.row}>
          {btn("Decrease " + label, "−", v - 1, v === 0)}
          <Text style={s.text}>
            {label} · {caption}
          </Text>
          {btn("Increase " + label, "+", v + 1, v === max)}
        </View>
      </View>
    );
  if (k === "slide")
    return (
      <View style={s.panel}>
        {art}
        {row}
        <View style={{ paddingHorizontal: 12 }}>
          <Track
            valueText={p.valueText}
            label={label}
            value={v}
            change={p.change!}
            disabled={disabled}
          />
        </View>
      </View>
    );
  if (read)
    return (
      <View
        style={s.panel}
        accessible
        accessibilityRole="progressbar"
        accessibilityLabel={label}
        accessibilityValue={{ now: v, max, min: 0, text: caption }}
      >
        {art}
        {row}
        <View
          style={{
            height: 3,
            width: (100 * t + "%") as `${number}%`,
            backgroundColor: "#acfcdb",
          }}
        />
      </View>
    );
  return (
    <Pressable
      style={s.panel}
      disabled={disabled}
      accessibilityRole={
        k === "check" ? "checkbox" : k === "toggle" ? "switch" : "button"
      }
      accessibilityLabel={[label, p.text, k === "reveal" && v ? p.detail : null]
        .filter(Boolean)
        .join(" ")}
      accessibilityState={{
        checked: k === "toggle" || k === "check" ? !!v : undefined,
        expanded: k === "reveal" ? !!v : undefined,
        disabled,
      }}
      onPress={press}
    >
      {art}
      {row}
      {k === "reveal" && !!v && (
        <Text style={[s.text, { padding: 12 }]}>{p.detail}</Text>
      )}
    </Pressable>
  );
}
