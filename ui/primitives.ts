import type { ReactNode } from "react";
type Children = { children: ReactNode };
export type BoxProps = Children & {
  kind: "row" | "stack" | "panel" | "dark" | "tint";
};
export type TxtProps = Children & {
  kind?:
    | "title"
    | "muted"
    | "accent"
    | "light"
    | "success"
    | "avatar"
    | "code"
    | "key";
};
export type Effect = "rise" | "flip" | "pop" | "ring";
export type TapProps = Children & {
  label?: string;
  selected?: boolean;
  disabled?: boolean;
  primary?: boolean;
  color?: string;
  effect?: Effect;
  onPress: () => void;
  onHover?: (v: boolean) => void;
};
export type EditProps = {
  label: string;
  value: string;
  disabled?: boolean;
  numeric?: boolean;
  limit?: number;
  secret?: boolean;
  multiline?: boolean;
  onEdit: (s: string) => void;
};
export type GridProps = {
  headers: readonly string[];
  rows: readonly (readonly string[])[];
};
export type MotionProps = Children & { effect: Effect };
export type BarProps = { fraction: number; muted?: boolean };

export type Layer = readonly [
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
  number,
];
export type ArtProps = {
  label: string;
  onPress: () => void;
  disabled?: boolean;
  accent?: string;
  large: boolean;
  layers: readonly Layer[];
};
export type SurfaceProps = {
  kind: "tilt" | "magnet" | "spot";
  title: string;
  detail?: string;
  onPress: () => void;
  disabled?: boolean;
};
export type TrackProps = {
  valueText?: string;
  label: string;
  value: number;
  change: (n: number) => void;
  disabled?: boolean;
};
export type EntryProps = Children & {
  delay: number;
  mode: "word" | "drop" | "spin";
};
export const colors = [
  "#ff7744",
  "#ffbd75",
  "#9c92fe",
  "#64e0ce",
  "#f8fafc",
  "#f399c5",
];
