import test from "node:test";
import assert from "node:assert/strict";
import { counts } from "../docs/api/downloads.mjs";

function fixture(edit = () => {}) {
  return async (url) => {
    const [, period, name] = url.match(/point\/([^/]+)\/(.+)$/);
    const [start, end] =
      period === "last-month"
        ? ["2026-11-29", "2026-12-28"]
        : period.split(":");
    const record = {
      package: name,
      start,
      end,
      downloads: name.endsWith("-mcp") ? 254 : 680,
    };
    edit(record, period);
    return Response.json(record);
  };
}
test("combines package counts without adding the rolling month twice", async () => {
  const result = await counts(fixture());
  assert.equal(result.ui.total + result.mcp.total, 934);
  assert.equal(result.ui.month + result.mcp.month, 934);
  assert.equal(result.end, "2026-12-28");
});
test("rejects inconsistent reporting dates and missing data", async () => {
  await assert.rejects(
    counts(
      fixture((r) => {
        if (r.package.endsWith("-mcp")) r.end = "2026-12-27";
      }),
    ),
  );
  await assert.rejects(
    counts(
      fixture((r) => {
        r.downloads = null;
      }),
    ),
  );
  await assert.rejects(counts(async () => new Response(null, { status: 503 })));
});
test("a legitimate zero is preserved", async () => {
  const result = await counts(
    fixture((r) => {
      r.downloads = 0;
    }),
  );
  assert.equal(result.ui.total, 0);
});
