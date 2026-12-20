#!/usr/bin/env node
// Ping IndexNow (Bing, Yandex, Seznam, Naver, Yep; shared index) with Toolome URLs.
//
// Usage:
//   node scripts/ping-indexnow.mjs                      # URLs in dist/sitemap.xml (or live sitemap) with lastmod = today
//   node scripts/ping-indexnow.mjs --since 2026-12-19   # sitemap URLs with lastmod >= date
//   node scripts/ping-indexnow.mjs --all               # every URL in the sitemap
//   node scripts/ping-indexnow.mjs --changed-since origin/gh-pages   # URLs whose deployed HTML/file differs from a git ref of gh-pages
//   node scripts/ping-indexnow.mjs /tools/foo/ https://toolome.bio/compare/a-vs-b/   # explicit URLs or paths
//   node scripts/ping-indexnow.mjs --urls urls.txt     # one URL or path per line
//   add --dry-run to print the payload without sending; --live-sitemap to read https://toolome.bio/sitemap.xml
//
// Daily intake: after scripts/deploy-pages.sh, run
//   node scripts/ping-indexnow.mjs --changed-since <gh-pages commit before deploy>
// or simply
//   node scripts/ping-indexnow.mjs --since $(date +%F)
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';

const HOST = 'toolome.bio';
const KEY = '461d6104678a4c28b98f8b4fe143f4f2';
const KEY_LOCATION = 'https://' + HOST + '/' + KEY + '.txt';
const ENDPOINT = 'https://api.indexnow.org/indexnow';
const ROOT = path.resolve(path.dirname(new URL(import.meta.url).pathname), '..');
const DIST = path.join(ROOT, 'dist');

const args = process.argv.slice(2);
const opt = (name) => { const i = args.indexOf(name); if (i < 0) return undefined; const v = args[i + 1]; args.splice(i, v && !v.startsWith('--') ? 2 : 1); return v ?? true; };
const flag = (name) => { const i = args.indexOf(name); if (i < 0) return false; args.splice(i, 1); return true; };
const dry = flag('--dry-run');
const all = flag('--all');
const liveSitemap = flag('--live-sitemap');
const since = opt('--since');
const changedSince = opt('--changed-since');
const urlsFile = opt('--urls');

const norm = (s) => { s = s.trim(); if (!s) return null; if (s.startsWith('/')) s = 'https://' + HOST + s; const u = new URL(s); if (u.hostname !== HOST) throw new Error('URL not on ' + HOST + ': ' + s); u.hash = ''; return u.href; };

async function sitemap() {
  const local = path.join(DIST, 'sitemap.xml');
  if (!liveSitemap && fs.existsSync(local)) return fs.readFileSync(local, 'utf8');
  const r = await fetch('https://' + HOST + '/sitemap.xml'); if (!r.ok) throw new Error('sitemap HTTP ' + r.status);
  return r.text();
}
const parseSitemap = (xml) => [...xml.matchAll(/<url>(.*?)<\/url>/gs)].map((m) => ({ loc: /<loc>(.*?)<\/loc>/.exec(m[1])[1], lastmod: (/<lastmod>(.*?)<\/lastmod>/.exec(m[1]) || [])[1] || '' }));

// Map a sitemap URL to its file in dist/ (or gh-pages tree).
const fileFor = (loc) => { const p = new URL(loc).pathname; if (p.endsWith('/')) return p.slice(1) + 'index.html'; return p.slice(1); };

function changedFiles(ref) {
  // Compare dist/ with the tree of <ref> (a gh-pages commit/branch). Returns set of changed or new paths.
  const out = execFileSync('git', ['ls-tree', '-r', ref], { cwd: ROOT, encoding: 'utf8', maxBuffer: 64 << 20 });
  const old = new Map(out.split('\n').filter(Boolean).map((l) => { const [meta, p] = l.split('\t'); return [p, meta.split(' ')[2]]; }));
  const changed = new Set();
  const walk = (d) => { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const f = path.join(d, e.name); if (e.isDirectory()) walk(f); else {
    const rel = path.relative(DIST, f).split(path.sep).join('/');
    const sha = execFileSync('git', ['hash-object', f], { encoding: 'utf8' }).trim();
    if (old.get(rel) !== sha) changed.add(rel); } } };
  walk(DIST);
  return changed;
}

let urls = [];
const explicit = [...args];
if (urlsFile) explicit.push(...fs.readFileSync(urlsFile, 'utf8').split('\n'));
if (explicit.filter((s) => s.trim()).length) {
  urls = explicit.map(norm).filter(Boolean);
} else {
  const entries = parseSitemap(await sitemap());
  if (changedSince) {
    const ch = changedFiles(changedSince);
    urls = entries.filter((e) => ch.has(fileFor(e.loc))).map((e) => e.loc);
    // Hashed assets and non-page files are ignored; pages are what search engines index.
  } else if (all) urls = entries.map((e) => e.loc);
  else {
    const d = typeof since === 'string' ? since : new Date().toLocaleDateString('en-CA', { timeZone: 'America/Denver' });
    urls = entries.filter((e) => e.lastmod >= d).map((e) => e.loc);
    console.error('Selected sitemap URLs with lastmod >= ' + d);
  }
}
urls = [...new Set(urls)];
if (!urls.length) { console.log('IndexNow: no URLs to submit.'); process.exit(0); }
console.log('IndexNow: ' + urls.length + ' URL(s)');
for (const u of urls) console.log('  ' + u);
if (dry) { console.log('Dry run: nothing sent.'); process.exit(0); }

let worst = 0;
for (let i = 0; i < urls.length; i += 10000) {
  const body = { host: HOST, key: KEY, keyLocation: KEY_LOCATION, urlList: urls.slice(i, i + 10000) };
  const r = await fetch(ENDPOINT, { method: 'POST', headers: { 'Content-Type': 'application/json; charset=utf-8' }, body: JSON.stringify(body) });
  const txt = (await r.text()).trim();
  console.log('IndexNow response: HTTP ' + r.status + (txt ? ' ' + txt.slice(0, 300) : ''));
  if (!(r.status === 200 || r.status === 202)) worst = 1;
}
process.exit(worst);
