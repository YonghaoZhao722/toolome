// Scripted MCP client: spawns the server over stdio, lists tools, runs search/get/list/recent.
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import assert from 'node:assert/strict';
const t = new StdioClientTransport({ command: process.execPath, args: [new URL('../src/index.js', import.meta.url).pathname], env: { ...process.env } });
const c = new Client({ name: 'smoke', version: '0' });
await c.connect(t);
const tools = (await c.listTools()).tools.map((x) => x.name).sort();
assert.deepEqual(tools, ['get_tool', 'list_categories', 'recent_tools', 'search_tools']);
const j = async (name, args) => { const r = await c.callTool({ name, arguments: args }); assert.ok(!r.isError, r.content[0].text); return JSON.parse(r.content[0].text); };
const s = await j('search_tools', { query: 'spatial deconvolution', limit: 3 }); assert.ok(s.total > 0 && s.results.length <= 3); console.log('search:', s.total, s.results.map((x) => x.slug));
const f = await j('search_tools', { category: 'protein', commercial_ok: true, license_class: 'permissive', limit: 50 }); assert.ok(f.results.every((x) => x.licenseClass === 'permissive')); console.log('filtered:', f.total);
const g = await j('get_tool', { slug: 'scgpt' }); assert.equal(g.slug, 'scgpt'); assert.ok(g.links.toolome); console.log('get_tool:', g.name, g.license);
const cats = await j('list_categories', {}); assert.equal(cats.categories.length, 16); console.log('categories:', cats.categories.length);
const r = await j('recent_tools', { days: 30 }); console.log('recent(30d):', r.total);
const bad = await c.callTool({ name: 'get_tool', arguments: { slug: 'nope-nope' } }); assert.equal(bad.isError, true);
await c.close(); console.log('OK');
