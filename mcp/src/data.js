// Data access: reads https://toolome.bio/api/*.json (override with TOOLOME_BASE_URL) and caches
// tools.json on disk keyed by dataVersion. The small categories.json is fetched to learn the current
// dataVersion; the large tools.json is re-downloaded only when that version changes.
import { promises as fs } from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const BASE = (process.env.TOOLOME_BASE_URL || 'https://toolome.bio').replace(/\/$/, '');
const CACHE_DIR = process.env.TOOLOME_CACHE_DIR || path.join(os.tmpdir(), 'toolome-mcp-cache');
const RECHECK_MS = 60 * 60 * 1000;
const UA = 'toolome-mcp/0.1';

async function getJson(url) {
  const res = await fetch(url, { headers: { 'User-Agent': UA, Accept: 'application/json' }, signal: AbortSignal.timeout(30000) });
  if (!res.ok) throw new Error(`GET ${url} -> HTTP ${res.status}`);
  return res.json();
}

let mem = null; // { dataVersion, records, checkedAt }
let categoriesMem = null;

async function readDisk() { try { return JSON.parse(await fs.readFile(path.join(CACHE_DIR, 'tools.json'), 'utf8')); } catch { return null; } }
async function writeDisk(o) { try { await fs.mkdir(CACHE_DIR, { recursive: true }); await fs.writeFile(path.join(CACHE_DIR, 'tools.json'), JSON.stringify(o)); } catch { /* cache is optional */ } }

export async function loadTools() {
  if (mem && Date.now() - mem.checkedAt < RECHECK_MS) return mem;
  let latest = null;
  try { categoriesMem = await getJson(`${BASE}/api/categories.json`); latest = categoriesMem.dataVersion; } catch { /* offline: fall back to cache */ }
  if (mem && latest && mem.dataVersion === latest) { mem.checkedAt = Date.now(); return mem; }
  const disk = await readDisk();
  if (disk && (!latest || disk.dataVersion === latest)) { mem = { ...disk, checkedAt: Date.now(), source: 'disk-cache' }; return mem; }
  try {
    const j = await getJson(`${BASE}/api/tools.json`);
    mem = { dataVersion: j.dataVersion, records: j.tools, checkedAt: Date.now(), source: 'network' };
    await writeDisk({ dataVersion: mem.dataVersion, records: mem.records });
    return mem;
  } catch (e) {
    if (disk) { mem = { ...disk, checkedAt: Date.now(), source: 'stale-disk-cache' }; return mem; }
    throw e;
  }
}
export async function loadCategories() {
  const { records, dataVersion } = await loadTools();
  if (categoriesMem) return categoriesMem;
  try { return (categoriesMem = await getJson(`${BASE}/api/categories.json`)); } catch { /* offline: derive from cached records */ }
  const m = new Map();
  for (const r of records) for (const id of [r.category, ...r.alsoIn]) { const c = m.get(id) || { id, name: id === r.category ? r.categoryName : id, description: '', count: 0, links: { toolome: `${BASE}/category/${id}/` } }; if (id === r.category) c.name = r.categoryName; c.count++; m.set(id, c); }
  return { dataVersion, categories: [...m.values()] };
}
export async function loadTool(slug) {
  const { records } = await loadTools();
  const r = records.find((x) => x.slug === slug);
  return r || null;
}
export const baseUrl = BASE;
