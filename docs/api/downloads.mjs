const day = 86400000;
const iso = (ms) => new Date(ms).toISOString().slice(0, 10);
const first = Date.parse("2026-12-01"); // Both packages launched in December.
const packages = ["@thepscreator/rivet-ui", "@thepscreator/rivet-ui-mcp"];

export async function counts(read = fetch) {
  const signal = AbortSignal.timeout(7500);
  async function point(name, period) {
    const res = await read(
      "https://api.npmjs.org/downloads/point/" + period + "/" + name,
      { signal },
    );
    if (!res.ok) throw Error("npm unavailable");
    const data = await res.json();
    if (
      data.package !== name ||
      !Number.isSafeInteger(data.downloads) ||
      data.downloads < 0 ||
      iso(Date.parse(data.start)) !== data.start ||
      iso(Date.parse(data.end)) !== data.end ||
      (period !== "last-month" && period !== data.start + ":" + data.end)
    )
      throw Error("Invalid npm response");
    return data;
  }
  const recent = await Promise.all(
    packages.map((name) => point(name, "last-month")),
  );
  const { start, end } = recent[0];
  if (
    Date.parse(end) - Date.parse(start) !== 29 * day ||
    recent[1].start !== start ||
    recent[1].end !== end ||
    Date.parse(end) > Date.now() ||
    Date.parse(end) < first
  )
    throw Error("Mismatched npm dates");
  // Query complete, non-overlapping windows, even after the first year.
  const rows = await Promise.all(
    recent.map(async (row) => {
      let total = 0;
      for (let from = first; from <= Date.parse(end); from += 365 * day) {
        const to = Math.min(from + 364 * day, Date.parse(end));
        const part = await point(row.package, iso(from) + ":" + iso(to));
        total += part.downloads;
      }
      if (total < row.downloads) throw Error("Incomplete history");
      return { total, month: row.downloads };
    }),
  );
  return { end, ui: rows[0], mcp: rows[1] };
}
export default {
  async fetch() {
    try {
      return Response.json(await counts(), {
        headers: {
          "Cache-Control":
            "public, max-age=600, s-maxage=21600, stale-while-revalidate=86400",
        },
      });
    } catch {
      return Response.json(
        { error: "Downloads unavailable" },
        { status: 503, headers: { "Cache-Control": "no-store" } },
      );
    }
  },
};
