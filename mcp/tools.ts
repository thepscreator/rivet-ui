import type { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { plan, library, type Brief } from "./design.js";
const name = z.string().trim().min(1).max(80);
const color = z.string().regex(/^#[a-fA-F0-9]{6}$/);
const node = z.strictObject({
  name,
  section: name.optional(),
  parent: name.optional(),
  primary: z.boolean().optional(),
  motion: z.int().min(0).max(5).optional(),
  frequency: z.enum(["frequent", "deliberate", "event-driven"]).optional(),
  binding: name.optional(),
  label: z.string().max(200).optional(),
  targetSize: z.number().nonnegative().max(4096).optional(),
  foreground: color.optional(),
  background: color.optional(),
  largeText: z.boolean().optional(),
  keyboard: z.boolean().optional(),
  focusVisible: z.boolean().optional(),
  reducedFallback: z.boolean().optional(),
  autoPlay: z.boolean().optional(),
  canPause: z.boolean().optional(),
  durationMs: z.number().nonnegative().max(86400000).optional(),
  simulatedProgress: z.boolean().optional(),
  colorOnly: z.boolean().optional(),
  layout: name.optional(),
});
const base = {
  brief: z
    .string()
    .trim()
    .min(1)
    .max(1200)
    .optional()
    .describe("Product, audience and task. Omit private data."),
  platform: z.enum(["next", "vite", "native"]).default("next"),
  collection: name
    .optional()
    .describe(library.collections.map((t) => t.name).join(", ")),
  density: z.enum(["open", "balanced", "dense"]).optional(),
  reducedMotion: z.boolean().default(false),
  critical: z.boolean().default(false),
};
const context = {
  names: z.array(name).min(1).max(20).optional(),
  elements: z.array(node).min(1).max(20).optional(),
};
const count = { limit: z.int().min(1).max(12).optional() };
const definitions = [
  [
    "design_direction",
    "Establish one design direction from a brief. Returns personality, type, composition, materials, palette, principles and motion ceiling.",
    {},
  ],
  [
    "recommend_components",
    "Rank relevant components for a brief. Optional names specify existing components to complement.",
    { ...context, ...count },
  ],
  [
    "compose_interface",
    "Plan a screen with sections, primary action, state bindings, platform imports, states and motion. Names are components to retain.",
    { ...context, ...count },
  ],
  [
    "motion_plan",
    "Allocate a per-section motion budget in input priority order. Supply names or elements. Motion is 0 (still) through 5 (immersive).",
    context,
  ],
  [
    "get_sequence",
    "Get event-driven steps, concurrency, cancellation, failure, retry and reduced-motion guidance.",
    { sequence: z.enum(library.sequences.map((s) => s.id)).optional() },
  ],
  [
    "check_compatibility",
    "Compare named controls or elements. Give each element a section for context and binding for duplicate checks.",
    context,
  ],
  [
    "design_review",
    "Review an ordered component tree via elements. Heuristic scores and fixes cover hierarchy, restraint, compatibility, motion and accessibility.",
    context,
  ],
  [
    "accessibility_review",
    "Review supplied elements for accessible names, input, contrast (#RRGGBB), target size and motion. No certification or screenshot analysis.",
    context,
  ],
  [
    "design_tokens",
    "Produce palette, spacing, font scale, radius, easing, durations and CSS variables or native style values.",
    {},
  ],
  [
    "alternatives",
    "Compare three other directions and candidate components for the same brief.",
    {},
  ],
] as const;
export function registerDesign(server: McpServer) {
  for (const [tool, description, extra] of definitions) {
    server.registerTool(
      "rivet_" + tool,
      {
        description,
        title: tool.replaceAll("_", " "),
        inputSchema: z.strictObject({ ...base, ...extra }),
        annotations: {
          readOnlyHint: true,
          destructiveHint: false,
          idempotentHint: true,
          openWorldHint: false,
        },
      },
      (args) => {
        try {
          const request = args as Brief;
          if (request.names && request.elements)
            throw Error("Use names or elements, not both.");
          const length = request.elements?.length ?? request.names?.length ?? 0;
          if (tool === "check_compatibility" && length < 2)
            throw Error("Supply two or more names or elements.");
          if (
            ["motion_plan", "design_review", "accessibility_review"].includes(
              tool,
            ) &&
            !length
          )
            throw Error("Supply names or elements.");
          if (
            !length &&
            !request.brief &&
            !request.collection &&
            !request.sequence
          )
            throw Error("Give a brief, collection or sequence.");
          const data = plan(tool, request);
          return {
            structuredContent: data,
            content: [{ type: "text", text: JSON.stringify(data) }],
          };
        } catch (e) {
          return {
            isError: true,
            content: [
              {
                type: "text",
                text: e instanceof Error ? e.message : "Check design inputs.",
              },
            ],
          };
        }
      },
    );
  }
}
