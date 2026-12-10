// Machine-readable exports (JSON API, Markdown, llms*.txt), all generated from tools.json at build time.
import LM from '../data/lastmod.json';
import { tools, CATS, INTRO, licText, licClass, licBadge, licParts, byNewest, inCat, bySlug, pairsFor, pairSlug, SITE } from './site.js';

export const SCHEMA_VERSION = '1.0';
const SPDX = /^(MIT|Apache-2\.0|BSD-[23]-Clause(-Clear)?|A?GPL-[23]\.0|LGPL-[23]\.[01]|MPL-2\.0|CC-BY-4\.0|CC-BY-SA-4\.0|CC0-1\.0|CC-BY-NC(-SA|-ND)?-4\.0|PolyForm-Strict-1\.0)$/;
export const origin = (site) => new URL(import.meta.env.BASE_URL, site).href.replace(/\/$/, '');
export const doiOf = (p) => { const m = /^https?:\/\/(?:dx\.)?doi\.org\/(10\..+)$/i.exec(p || ''); return m ? decodeURIComponent(m[1]) : null; };
export const lastModified = (t) => LM[t.slug] || t.added;
export const catIds = () => Object.keys(CATS);
export const catTools = (c) => byNewest(tools.filter(t => inCat(t, c)));

export function toolRecord(t, b) {
  const lp = licParts(t), doi = doiOf(t.paper), sp = t.specs || {};
  return {
    id: t.slug, slug: t.slug, name: t.name,
    category: t.category, categoryName: CATS[t.category][0], alsoIn: t.alsoIn || [],
    description: t.description, tags: t.tags,
    license: licText(t), licenseSpdx: SPDX.test(t.license) ? t.license : null,
    licenseClass: licClass(t), commercialUse: licBadge(t),
    licenseCode: lp.code || null, licenseWeights: lp.weights || null, licenseNote: t.licenseNote || null,
    pricing: t.pricing,
    links: {
      toolome: `${b}/tools/${t.slug}/`, markdown: `${b}/tools/${t.slug}.md`, json: `${b}/api/tools/${t.slug}.json`,
      website: t.url, code: t.github || null, licenseSource: t.licenseSource || null,
      paper: t.paper || null, paperDoi: doi ? `https://doi.org/${doi}` : null,
    },
    paper: t.paper ? { url: t.paper, doi, venue: t.paperVenue || null, year: t.paperYear || null } : null,
    dates: { added: t.added, lastChecked: t.lastChecked, released: t.released || null, firstReleased: t.firstReleased || null, lastModified: lastModified(t) },
    archived: !!t.archived, githubStars: t.github && sp.stars != null ? sp.stars : null,
    specs: sp,
  };
}
export const allRecords = (b) => byNewest(tools).map(t => toolRecord(t, b));

export function catRecord(c, b) {
  const l = tools.filter(t => inCat(t, c));
  return { id: c, name: CATS[c][0], description: INTRO[c] || '', count: l.length,
    links: { toolome: `${b}/category/${c}/`, markdown: `${b}/category/${c}.md`, json: `${b}/api/categories/${c}.json` } };
}
export const siteMeta = (b) => ({ name: 'Toolome', url: `${b}/`, description: 'Curated, hand-verified directory of AI tools for biology.', repository: SITE.repo, docs: `${b}/api/` });
export const dataVersion = () => tools.map(lastModified).sort().at(-1);
export const envelope = (b, extra) => ({ schemaVersion: SCHEMA_VERSION, dataVersion: dataVersion(), site: siteMeta(b), ...extra });
export const jsonResponse = (o) => new Response(JSON.stringify(o, null, 1) + '\n', { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
export const textResponse = (s, type = 'text/plain') => new Response(s, { headers: { 'Content-Type': type + '; charset=utf-8' } });

// ---- Markdown ----
const lic = (r) => `${r.license}${r.licenseClass ? ` — ${r.commercialUse}` : ''}`;
export function toolMarkdown(t, b) {
  const r = toolRecord(t, b), L = r.links;
  let s = `# ${r.name}\n\n${r.description}\n\n`;
  s += `- Category: [${r.categoryName}](${b}/category/${r.category}/)${r.alsoIn.length ? ` (also in: ${r.alsoIn.map(c => CATS[c][0]).join(', ')})` : ''}\n`;
  s += `- Website: ${L.website}\n`;
  if (L.code) s += `- Code: ${L.code}\n`;
  if (L.paper) s += `- Paper: ${L.paper}${r.paper.venue ? ` (${r.paper.venue}${r.paper.year ? ' ' + r.paper.year : ''})` : ''}\n`;
  if (r.paper?.doi) s += `- DOI: ${r.paper.doi}\n`;
  s += `- License: ${lic(r)}\n`;
  if (r.licenseCode) s += `- Code license: ${r.licenseCode}\n`;
  if (r.licenseWeights) s += `- Weights license: ${r.licenseWeights}\n`;
  if (L.licenseSource) s += `- License source: ${L.licenseSource}\n`;
  s += `- Pricing: ${r.pricing}\n- Tags: ${r.tags.join(', ')}\n`;
  if (r.dates.released) s += `- Released: ${r.dates.released}\n`; else if (r.dates.firstReleased) s += `- First public: ${r.dates.firstReleased}\n`;
  if (r.githubStars != null) s += `- GitHub stars: ${r.githubStars}\n`;
  if (r.archived) s += `- Note: the GitHub repository is archived (read-only)\n`;
  s += `- Last checked: ${r.dates.lastChecked}\n`;
  const ex = Object.entries(r.specs).filter(([k, v]) => !['stars', 'starsChecked'].includes(k) && v != null && typeof v !== 'object');
  if (ex.length) s += `\n## Specs\n\n` + ex.map(([k, v]) => `- ${k}: ${v}`).join('\n') + '\n';
  const pr = pairsFor(t.slug);
  if (pr.length) s += `\n## Comparisons\n\n` + pr.map(p => { const o = bySlug[p[0] === t.slug ? p[1] : p[0]]; return `- [${t.name} vs ${o.name}](${b}/compare/${pairSlug(p)}/)`; }).join('\n') + '\n';
  s += `\n---\nHTML page: ${L.toolome}\nJSON: ${L.json}\nAll tools: ${b}/api/tools.json\n`;
  return s;
}
export function catMarkdown(c, b) {
  const l = catTools(c);
  let s = `# ${CATS[c][0]}\n\n${INTRO[c] || ''}\n\n${l.length} tools. HTML page: ${b}/category/${c}/ · JSON: ${b}/api/categories/${c}.json\n\n`;
  for (const t of l) s += toolLine(t, b) + '\n';
  return s;
}
export function toolLine(t, b) {
  const r = toolRecord(t, b), L = r.links;
  let s = `- [${r.name}](${L.toolome}): ${r.description} License: ${r.license}.`;
  if (L.code) s += ` Code: ${L.code}.`;
  if (L.paperDoi) s += ` DOI: ${L.paperDoi}.`; else if (L.paper) s += ` Paper: ${L.paper}.`;
  if (L.website !== L.code) s += ` Website: ${L.website}.`;
  if (r.alsoIn.length) s += ` Also in: ${r.alsoIn.map(c => CATS[c][0]).join(', ')}.`;
  return s;
}
