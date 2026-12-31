import {
  Artwork,
  Entry,
  Surface,
  Track,
  useReduced,
} from "./@platform-motion.js";
export function TiltCard(p: TiltCardProps) {
  // state TiltCard
  return <Surface {...p} kind="tilt" />;
}
export function SpotlightCard(p: SpotlightCardProps) {
  // state SpotlightCard
  return <Surface {...p} kind="spot" />;
}
export function MagneticButton(p: MagneticButtonProps) {
  // state MagneticButton
  return <Surface {...p} kind="magnet" />;
}

function useReveal(duration: number, identity: string | number) {
  const reduced = useReduced();
  const [fraction, update] = useState(1);
  useEffect(() => {
    if (reduced || duration <= 0) return;
    const start = Date.now();
    update(0);
    const timer = setInterval(() => {
      const t = Math.min(1, (Date.now() - start) / duration);
      update(t);
      if (t >= 1) clearInterval(timer);
    }, 32);
    return () => clearInterval(timer);
  }, [duration, identity, reduced]);
  return reduced ? 1 : fraction;
}

export function Typewriter(p: TypewriterProps) {
  // state Typewriter
  const letters = Array.from(p.text);
  const t = useReveal(p.durationMs ?? 1200, p.text);
  return (
    <Txt kind="title">
      {letters.slice(0, Math.floor(t * letters.length)).join("")}
      {t < 1 ? "▍" : ""}
    </Txt>
  );
}
export function ScrambleText(p: ScrambleTextProps) {
  // state ScrambleText
  const t = useReveal(p.durationMs ?? 900, p.text);
  const chars = Array.from(p.text);
  return (
    <Txt kind="code">
      {chars
        .map((c, i) =>
          i < t * chars.length || c === " "
            ? c
            : "#$@%&*+"[(i + Math.floor(t * 30)) % 7],
        )
        .join("")}
    </Txt>
  );
}
export function NumberTicker(p: NumberTickerProps) {
  // state NumberTicker
  const t = useReveal(p.durationMs ?? 900, p.target);
  return (
    <Txt kind="title">
      {p.prefix}
      {Math.round(p.target * (1 - (1 - t) ** 3))}
    </Txt>
  );
}
export function StaggerText(p: StaggerTextProps) {
  // state StaggerText
  return (
    <Box kind="row">
      {p.text.split(/\s+/).map((w, i) => (
        <Entry key={i + w} mode="word" delay={Math.min(i, 15) * 70}>
          <Txt kind="title">{w}</Txt>
        </Entry>
      ))}
    </Box>
  );
}
export function RotatingText(p: RotatingTextProps) {
  // state RotatingText
  return (
    <Box kind="row">
      <Entry key={value} mode="spin" delay={0}>
        <Txt kind="title">{p.items[value] ?? "—"}</Txt>
      </Entry>
      <Tap
        disabled={p.disabled || p.items.length < 2}
        onPress={() => set((value + 1) % p.items.length)}
      >
        Next word
      </Tap>
    </Box>
  );
}
export function CommandPalette(p: CommandPaletteProps) {
  // state CommandPalette
  const [query, filter] = useState("");
  const matches = p.items.filter((x) =>
    x.toLowerCase().includes(query.trim().toLowerCase()),
  );
  return (
    <Box kind="panel">
      <Edit label="Find command" value={query} onEdit={filter} />
      {matches.length === 0 && <Txt>No commands found</Txt>}
      {matches.map((x, i) => (
        <Tap
          key={i}
          effect="rise"
          onPress={() => {
            filter("");
            p.onRun(x);
          }}
        >
          {x}
        </Tap>
      ))}
    </Box>
  );
}
export function TagInput(p: TagInputProps) {
  // state TagInput
  const [draft, edit] = useState("");
  const tag = draft.trim();
  return (
    <Box kind="panel">
      <Edit label={p.label} disabled={p.disabled} value={draft} onEdit={edit} />
      <Box kind="row">
        {value.map((x, i) => (
          <Tap
            key={i}
            disabled={p.disabled}
            label={"Remove " + x}
            onPress={() => set(value.filter((_, j) => j !== i))}
          >
            {x} ×
          </Tap>
        ))}
        <Tap
          primary
          disabled={p.disabled || !tag || value.includes(tag)}
          onPress={() => {
            set([...value, tag]);
            edit("");
          }}
        >
          Add tag
        </Tap>
      </Box>
    </Box>
  );
}
export function FilterList(p: FilterListProps) {
  // state FilterList
  const results = p.items.filter((x) =>
    x.toLowerCase().includes(value.toLowerCase()),
  );
  return (
    <Box kind="panel">
      <Edit
        label="Filter items"
        value={value}
        onEdit={set}
        disabled={p.disabled}
      />
      <Txt kind="muted">{results.length} results</Txt>
      {results.map((x, i) => (
        <Entry key={x + i} mode="drop" delay={0}>
          <Txt>{x}</Txt>
        </Entry>
      ))}
    </Box>
  );
}
export function PasswordMeter(p: PasswordMeterProps) {
  // state PasswordMeter
  const rules = [
    value.length >= 12,
    /\d/.test(value),
    /[^a-zA-Z0-9\s]/.test(value),
  ];
  return (
    <Box kind="panel">
      <Edit
        secret
        label={p.label}
        value={value}
        onEdit={set}
        disabled={p.disabled}
      />
      <Bar fraction={rules.filter(Boolean).length / 3} />
      {["12 characters", "One digit", "One symbol"].map((x, i) => (
        <Txt kind={rules[i] ? "success" : "muted"} key={x}>
          {rules[i] ? "✓ " : "○ "}
          {x}
        </Txt>
      ))}
    </Box>
  );
}
export function Checklist(p: ChecklistProps) {
  // state Checklist
  const n = p.items.filter((_, i) => value.includes(i)).length;
  return (
    <Box kind="panel">
      <Txt>
        {n} of {p.items.length} done
      </Txt>
      <Bar fraction={n / (p.items.length || 1)} />
      {p.items.map((x, i) => (
        <Tap
          key={i}
          selected={value.includes(i)}
          disabled={p.disabled}
          onPress={() =>
            set(
              value.includes(i) ? value.filter((j) => i !== j) : [...value, i],
            )
          }
        >
          {value.includes(i) ? "✓ " : "○ "}
          {x}
        </Tap>
      ))}
    </Box>
  );
}
export function Poll(p: PollProps) {
  // state Poll
  const counts = p.options.map(
    (x, i) => (p.votes[i] ?? 0) + Number(value === x),
  );
  const total = counts.reduce((a, b) => a + b, 0) || 1;
  return (
    <Box kind="panel">
      <Txt kind="title">{p.question}</Txt>
      {p.options.map((x, i) => (
        <Box key={i} kind="stack">
          <Tap
            disabled={p.disabled}
            selected={value === x}
            onPress={() => set(x)}
          >
            {x} · {Math.round((counts[i] / total) * 100)}%
          </Tap>
          <Bar fraction={counts[i] / total} />
        </Box>
      ))}
    </Box>
  );
}
export function QuizCard(p: QuizCardProps) {
  // state QuizCard
  return (
    <Box kind="panel">
      <Txt kind="title">{p.question}</Txt>
      {p.options.map((x, i) => (
        <Tap
          key={i}
          selected={value === x}
          disabled={p.disabled}
          onPress={() => set(x)}
        >
          {x}
        </Tap>
      ))}
      {!!value && (
        <Entry mode="spin" delay={0} key={value}>
          <Txt>{value === p.answer ? "Correct!" : "Try again"}</Txt>
        </Entry>
      )}
    </Box>
  );
}
export function FlashcardDeck(p: FlashcardDeckProps) {
  // state FlashcardDeck
  const [shown, show] = useState<number | null>(null);
  const c = p.cards[value];
  return (
    <Box kind="panel">
      <Entry key={value + ":" + shown} mode="drop" delay={0}>
        <Txt kind="title">{shown === value ? c?.back : c?.front}</Txt>
      </Entry>
      <Box kind="row">
        <Tap
          disabled={p.disabled || !c}
          onPress={() => show(shown === value ? null : value)}
        >
          {shown === value ? "Question" : "Answer"}
        </Tap>
        <Tap
          disabled={p.disabled || p.cards.length < 2}
          onPress={() => {
            show(null);
            set((value + 1) % p.cards.length);
          }}
        >
          Next card
        </Tap>
      </Box>
    </Box>
  );
}
export function TreeView(p: TreeViewProps) {
  // state TreeView
  return (
    <Box kind="panel">
      {p.nodes.map((node, i) => (
        <Box kind="stack" key={i}>
          <Tap
            disabled={p.disabled}
            selected={value.includes(i)}
            onPress={() =>
              set(
                value.includes(i)
                  ? value.filter((j) => j !== i)
                  : [...value, i],
              )
            }
          >
            {value.includes(i) ? "− " : "+ "}
            {node.label}
          </Tap>
          {value.includes(i) &&
            node.children.map((x, j) => (
              <Entry key={j} mode="drop" delay={Math.min(j, 8) * 40}>
                <Txt>└ {x}</Txt>
              </Entry>
            ))}
        </Box>
      ))}
    </Box>
  );
}
export function SortableTable(p: SortableTableProps) {
  // state SortableTable
  const [order, sort] = useState(0);
  const col = Math.abs(order) - 1;
  const rows = order
    ? [...p.rows].sort(
        (a, b) =>
          Math.sign(order) *
          (a[col] ?? "").localeCompare(b[col] ?? "", "en", { numeric: true }),
      )
    : p.rows;
  return (
    <Box kind="panel">
      <Box kind="row">
        {p.headers.map((x, i) => (
          <Tap
            key={i}
            selected={i === col}
            onPress={() => sort(order === i + 1 ? -order : i + 1)}
          >
            {x}
            {i === col ? (order > 0 ? " ↑" : " ↓") : ""}
          </Tap>
        ))}
      </Box>
      <Grid headers={p.headers} rows={rows} />
    </Box>
  );
}
export function PagedList(p: PagedListProps) {
  // state PagedList
  const size = Math.max(1, Math.floor(p.pageSize));
  const pages = Math.ceil(p.items.length / size);
  const page = Math.min(Math.max(0, pages - 1), Math.max(0, value));
  return (
    <Box kind="panel">
      <Entry mode="drop" delay={0} key={page}>
        <Box kind="stack">
          {p.items.slice(page * size, (page + 1) * size).map((x, i) => (
            <Txt key={i}>{x}</Txt>
          ))}
        </Box>
      </Entry>
      <Box kind="row">
        <Tap disabled={p.disabled || page === 0} onPress={() => set(page - 1)}>
          Back
        </Tap>
        <Txt>
          {pages ? page + 1 : 0} / {pages}
        </Txt>
        <Tap
          disabled={p.disabled || page + 1 >= pages}
          onPress={() => set(page + 1)}
        >
          More
        </Tap>
      </Box>
    </Box>
  );
}
export function RangePicker(p: RangePickerProps) {
  // state RangePicker
  const lo = value[0] ?? 0,
    hi = value[1] ?? 100;
  return (
    <Box kind="panel">
      <Txt>
        {p.label} · {lo}–{hi}
      </Txt>
      <Track
        disabled={p.disabled}
        label={p.label + " minimum"}
        value={lo}
        change={(n) => set([Math.min(n, hi), hi])}
      />
      <Track
        disabled={p.disabled}
        label={p.label + " maximum"}
        value={hi}
        change={(n) => set([lo, Math.max(n, lo)])}
      />
    </Box>
  );
}
function clockText(n: number) {
  return Math.floor(n / 60) + ":" + String(Math.floor(n % 60)).padStart(2, "0");
}
export function SeekBar(p: SeekBarProps) {
  // state SeekBar
  return (
    <Box kind="panel">
      <Txt>
        {p.label} · {clockText(value)} / {clockText(p.duration)}
      </Txt>
      <Track
        label={p.label}
        valueText={clockText(value) + " / " + clockText(p.duration)}
        disabled={p.disabled || p.duration <= 0}
        value={(value / Math.max(1, p.duration)) * 100}
        change={(n) => set(Math.round((n * p.duration) / 100))}
      />
    </Box>
  );
}
function useClock(limit: number) {
  const [start, run] = useState<number | null>(null);
  const [elapsed, update] = useState(0);
  useEffect(() => {
    if (start === null) return;
    const id = setInterval(() => {
      const ms = Date.now() - start;
      update(Math.min(limit, ms));
      if (ms >= limit) run(null);
    }, 100);
    return () => clearInterval(id);
  }, [start, limit]);
  return {
    elapsed,
    running: start !== null,
    toggle: () => run(start === null ? Date.now() - elapsed : null),
    reset: () => {
      run(null);
      update(0);
    },
  };
}
export function Countdown(p: CountdownProps) {
  // state Countdown
  const limit = Math.max(0, p.seconds) * 1000;
  const c = useClock(limit);
  const fired = useRef(false);
  useEffect(() => {
    if (!limit || c.elapsed < limit) fired.current = false;
    else if (!fired.current) {
      fired.current = true;
      p.onComplete?.();
    }
  }, [limit,c.elapsed,p.onComplete]);
  return (
    <Box kind="panel">
      <Txt kind="title">
        {clockText(Math.ceil(Math.max(0, limit - c.elapsed) / 1000))}
      </Txt>
      <Bar fraction={Math.max(0, 1 - c.elapsed / (limit || 1))} />
      <Box kind="row">
        <Tap disabled={c.elapsed >= limit} onPress={c.toggle}>
          {c.running ? "Pause" : "Start"}
        </Tap>
        <Tap onPress={c.reset}>Reset timer</Tap>
      </Box>
    </Box>
  );
}
export function Stopwatch(p: StopwatchProps) {
  // state Stopwatch
  const c = useClock(Infinity);
  const [laps, save] = useState<number[]>([]);
  return (
    <Box kind="panel">
      <Txt kind="title">
        {p.label} · {clockText(c.elapsed / 1000)}.
        {Math.floor((c.elapsed % 1000) / 100)}
      </Txt>
      <Box kind="row">
        <Tap onPress={c.toggle}>{c.running ? "Pause" : "Start"}</Tap>
        <Tap disabled={!c.running} onPress={() => {save([...laps, c.elapsed]); p.onLap?.(c.elapsed)}}>
          Lap
        </Tap>
        <Tap
          onPress={() => {
            save([]);
            c.reset();
          }}
        >
          Clear
        </Tap>
      </Box>
      {laps.map((ms, i) => (
        <Txt key={i}>
          Lap {i + 1} · {(ms / 1000).toFixed(1)}s
        </Txt>
      ))}
    </Box>
  );
}
export function ConfirmButton(p: ConfirmButtonProps) {
  // state ConfirmButton
  const [armed, arm] = useState(false);
  return (
    <Box kind="row">
      <Tap
        primary
        disabled={p.disabled}
        onPress={() => {
          arm(!armed);
          if (armed) p.onConfirm();
        }}
      >
        {armed ? "Confirm " + p.label : p.label}
      </Tap>
      {armed && <Tap onPress={() => arm(false)}>Cancel</Tap>}
    </Box>
  );
}
export function UndoToast(p: UndoToastProps) {
  // state UndoToast
  const [hidden, hide] = useState(false);
  return hidden ? null : (
    <Entry mode="drop" delay={0}>
      <Box kind="panel">
        <Txt>{p.message}</Txt>
        <Box kind="row">
          <Tap
            onPress={() => {
              hide(true);
              p.onUndo();
            }}
          >
            Undo
          </Tap>
          <Tap onPress={() => hide(true)}>Dismiss</Tap>
        </Box>
      </Box>
    </Entry>
  );
}
export function ReorderList(p: ReorderListProps) {
  // state ReorderList
  function move(i: number, j: number) {
    const copy = value.slice();
    [copy[i], copy[j]] = [copy[j], copy[i]];
    set(copy);
  }
  return (
    <Box kind="panel">
      <Txt kind="title">{p.label}</Txt>
      {value.map((x, i) => (
        <Box kind="row" key={i}>
          <Entry mode="drop" key={x} delay={0}>
            <Txt>{x}</Txt>
          </Entry>
          <Tap
            label={"Move " + x + " up"}
            disabled={p.disabled || i === 0}
            onPress={() => move(i, i - 1)}
          >
            ↑
          </Tap>
          <Tap
            label={"Move " + x + " down"}
            disabled={p.disabled || i === value.length - 1}
            onPress={() => move(i, i + 1)}
          >
            ↓
          </Tap>
        </Box>
      ))}
    </Box>
  );
}
export function Dock(p: DockProps) {
  // state Dock
  const [hover, preview] = useState<number | null>(null);
  return (
    <Box kind="stack">
      <Entry key={hover ?? value} delay={0} mode="spin">
        <Txt kind="title">{p.items[hover ?? value]}</Txt>
      </Entry>
      <Box kind="row">
        {p.items.map((x, i) => (
          <Tap
            key={i}
            effect="rise"
            disabled={p.disabled}
            selected={value === i}
            onHover={(v) => preview(v ? i : null)}
            onPress={() => set(i)}
          >
            {x}
          </Tap>
        ))}
      </Box>
    </Box>
  );
}
export function ExpandableCard(p: ExpandableCardProps) {
  // state ExpandableCard
  return (
    <Box kind="panel">
      <Txt kind="title">{p.title}</Txt>
      <Txt>{p.summary}</Txt>
      {value && (
        <Entry mode="word" delay={0}>
          <Txt>{p.detail}</Txt>
        </Entry>
      )}
      <Tap disabled={p.disabled} onPress={() => set(!value)}>
        {value ? "Show less" : "Read more"}
      </Tap>
    </Box>
  );
}
export function ReactionBar(p: ReactionBarProps) {
  // state ReactionBar
  return (
    <Box kind="stack">
      <Entry key={value} delay={0} mode="spin">
        <Txt kind="title">{value || "React"}</Txt>
      </Entry>
      <Box kind="row">
        {p.items.map((x, i) => (
          <Tap
            key={i}
            effect="pop"
            selected={value === x}
            disabled={p.disabled}
            onPress={() => set(value === x ? "" : x)}
          >
            {x}
          </Tap>
        ))}
      </Box>
    </Box>
  );
}
export function Keypad(p: KeypadProps) {
  // state Keypad
  return (
    <Box kind="panel">
      <Txt kind="title">{value || "—"}</Txt>
      {["123", "456", "789", "C0←"].map((row) => (
        <Box key={row} kind="row">
          {Array.from(row, (x) => (
            <Tap
              key={x}
              disabled={
                p.disabled || (/^[0-9]$/.test(x) && value.length >= p.maxDigits)
              }
              onPress={() =>
                set(x === "C" ? "" : x === "←" ? value.slice(0, -1) : value + x)
              }
            >
              {x}
            </Tap>
          ))}
        </Box>
      ))}
    </Box>
  );
}
export function ChatComposer(p: ChatComposerProps) {
  // state ChatComposer
  return (
    <Box kind="panel">
      <Edit
        label="Message"
        multiline
        limit={p.limit}
        disabled={p.disabled}
        value={value}
        onEdit={set}
      />
      <Box kind="row">
        <Txt>
          {value.length} / {p.limit}
        </Txt>
        <Tap
          disabled={p.disabled || !value.trim() || value.length > p.limit}
          primary
          onPress={() => {
            p.onSend(value.trim());
            set("");
          }}
        >
          Send message
        </Tap>
      </Box>
    </Box>
  );
}
export function NotificationStack(p: NotificationStackProps) {
  // state NotificationStack
  return (
    <Box kind="panel">
      <Txt kind="title">
        {p.title} · {value.length}
      </Txt>
      {value.map((x, i) => (
        <Entry key={i + x} mode="drop" delay={Math.min(i, 8) * 65}>
          <Box kind="row">
            <Txt>{x}</Txt>
            <Tap
              label={"Dismiss " + x}
              disabled={p.disabled}
              onPress={() => set(value.filter((_, j) => i !== j))}
            >
              ×
            </Tap>
          </Box>
        </Entry>
      ))}
      <Tap disabled={p.disabled || !value.length} onPress={() => set([])}>
        Clear all
      </Tap>
    </Box>
  );
}
export function AllocationSlider(p: AllocationSliderProps) {
  // state AllocationSlider
  return (
    <Box kind="panel">
      <Txt>
        {p.left} · {value}%
      </Txt>
      <Bar fraction={value / 100} />
      <Track label={p.left} disabled={p.disabled} value={value} change={set} />
      <Bar muted fraction={1 - value / 100} />
      <Txt>
        {p.right} · {100 - value}%
      </Txt>
    </Box>
  );
}

import { Sky, Prism, Bloom, Dusk } from "./@platform-optics.js";
export function HorizonDial(p: HorizonDialProps) {
  // state HorizonDial
  return (
    <Sky
      {...p}
      value={
        Number.isFinite(value)
          ? Math.min(100, Math.max(0, Math.round(value)))
          : 0
      }
      set={set}
    />
  );
}
export function PrismSwitch(p: PrismSwitchProps) {
  // state PrismSwitch
  return (
    <Prism {...p} value={value === 1 || value === 2 ? value : 0} set={set} />
  );
}
export function AgentBloom(p: AgentBloomProps) {
  // state AgentBloom
  const progress = p.progress;
  return (
    <Bloom
      {...p}
      progress={
        progress !== undefined && Number.isFinite(progress)
          ? Math.max(0, Math.min(100, Math.round(progress)))
          : undefined
      }
      value={value}
      set={set}
    />
  );
}
export function DuskSwitch(p: DuskSwitchProps) {
  // state DuskSwitch
  return <Dusk {...p} value={value} set={set} />;
}
