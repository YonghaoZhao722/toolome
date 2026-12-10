// Pure logic shared by the MCP server: filtering, ranking and result shaping over the
// records served at https://toolome.bio/api/tools.json (schema: https://toolome.bio/api/).
// The in-page WebMCP script (public/webmcp.js on the site) implements the same behavior.

export const LICENSE_CLASSES = ['permissive', 'copyleft', 'proprietary', 'non-commercial', 'mixed', 'unknown'];
const COMMERCIAL_OK = new Set(['permissive', 'copyleft', 'proprietary']);

export const summary = (r) => ({
  slug: r.slug, name: r.name, category: r.category, description: r.description,
  license: r.license, licenseClass: r.licenseClass, commercialUse: r.commercialUse, pricing: r.pricing,
  released: r.dates.released || r.dates.firstReleased || null,
  toolome: r.links.toolome, website: r.links.website, code: r.links.code, paperDoi: r.links.paperDoi, paper: r.links.paper,
});

const tokens = (q) => String(q || '').toLowerCase().split(/[^a-z0-9+.-]+/).filter(Boolean);

function score(r, toks) {
  const name = r.name.toLowerCase(), slug = r.slug, desc = r.description.toLowerCase();
  const tags = r.tags.map((t) => t.toLowerCase()), cat = (r.categoryName + ' ' + r.category).toLowerCase();
  let total = 0;
  for (const t of toks) {
    let s = 0;
    if (name === t || slug === t) s += 100;
    else if (name.includes(t) || slug.includes(t)) s += 20;
    if (tags.some((g) => g === t)) s += 8; else if (tags.some((g) => g.includes(t))) s += 4;
    if (desc.includes(t)) s += 3;
    if (cat.includes(t)) s += 1;
    if (!s) return 0; // every query token must match something
    total += s;
  }
  return total;
}

export function searchTools(records, { query, category, license_class, commercial_ok, limit } = {}) {
  const n = Math.max(1, Math.min(50, Number.isFinite(+limit) && limit != null ? Math.floor(+limit) : 10));
  const toks = tokens(query);
  let out = [];
  for (const r of records) {
    if (category && r.category !== category && !r.alsoIn.includes(category)) continue;
    if (license_class && r.licenseClass !== license_class) continue;
    if (commercial_ok != null && COMMERCIAL_OK.has(r.licenseClass) !== !!commercial_ok) continue;
    const s = toks.length ? score(r, toks) : 1;
    if (s) out.push([s, r]);
  }
  out.sort((a, b) => b[0] - a[0] || (b[1].dates.released || b[1].dates.firstReleased || '').localeCompare(a[1].dates.released || a[1].dates.firstReleased || '') || a[1].name.localeCompare(b[1].name));
  return { total: out.length, returned: Math.min(n, out.length), results: out.slice(0, n).map(([, r]) => summary(r)) };
}

export function recentTools(records, { days, category, limit } = {}, today = new Date()) {
  const d = Math.max(1, Math.min(365, Math.floor(+days) || 14));
  const from = new Date(today.getTime() - d * 864e5).toISOString().slice(0, 10), to = today.toISOString().slice(0, 10);
  const n = Math.max(1, Math.min(100, Math.floor(+limit) || 30));
  const l = records.filter((r) => { const x = r.dates.released || r.dates.firstReleased; return x && x >= from && x <= to && (!category || r.category === category || r.alsoIn.includes(category)); })
    .sort((a, b) => (b.dates.released || b.dates.firstReleased).localeCompare(a.dates.released || a.dates.firstReleased) || a.name.localeCompare(b.name));
  return { from, to, total: l.length, results: l.slice(0, n).map(summary) };
}
