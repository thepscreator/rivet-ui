export type SkyProps = {
  valueText?: string;
  label: string;
  disabled?: boolean;
  value: number;
  set: (n: number) => void;
};
export type PrismProps = SkyProps & { items: readonly string[] };
export const phases = {
  idle: ["#b7caff", 8, 0.33],
  working: ["#aeffbd", 18, 0.76],
  waiting: ["#ffca77", 12, 0.49],
  complete: ["#5dffea", 24, 0.93],
  error: ["#ff877a", 5, 0.62],
} as const;
export type BloomProps = {
  progress?: number;
  label: string;
  status: keyof typeof phases;
  detail: string;
  disabled?: boolean;
  value: boolean;
  set: (expanded: boolean) => void;
};
export type DuskProps = Omit<BloomProps, "status" | "detail" | "progress"> & {
  onProgressChange?: (progress: number) => void;
};
