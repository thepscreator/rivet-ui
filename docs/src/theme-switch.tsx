import React, { useEffect, useRef } from "react";
import { DuskSwitch } from "@thepscreator/rivet-ui";
import "./twilight.css";

export type ThemeProps = { dark: boolean; theme: (dark: boolean) => void };

// Preview only. App persists the chosen theme through its normal state change.
function clear() {
  const root = document.documentElement;
  delete root.dataset.twilight;
  root.style.removeProperty("--night");
}

export function ThemeSwitch({ dark, theme }: ThemeProps) {
  const progress = useRef(+dark);
  function preview(t: number) {
    progress.current = t;
    if (t === +dark) return clear();
    const root = document.documentElement;
    root.dataset.twilight = t >= 0.53 ? "night" : "day";
    root.style.setProperty("--night", String(t));
  }
  useEffect(() => {
    if (progress.current === +dark) clear();
  }, [dark]);
  useEffect(() => clear, []);
  return (
    <DuskSwitch
      label="Dark mode"
      value={dark}
      onProgressChange={preview}
      onValueChange={theme}
    />
  );
}
