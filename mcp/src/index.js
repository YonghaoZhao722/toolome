#!/usr/bin/env node
// Toolome MCP server (stdio). Data source: https://toolome.bio/api/tools.json
import { McpServer } from '@modelcontextprotocol/sdk/server/mcp.js';
import { StdioServerTransport } from '@modelcontextprotocol/sdk/server/stdio.js';
import { z } from 'zod';
import { LICENSE_CLASSES, searchTools, recentTools, summary } from './core.js';
import { loadTools, loadCategories, loadTool, baseUrl } from './data.js';

const server = new McpServer({ name: 'toolome', version: '0.1.0' });
const ok = (o) => ({ content: [{ type: 'text', text: JSON.stringify(o, null, 1) }] });
const fail = (m) => ({ isError: true, content: [{ type: 'text', text: m }] });
const RO = { readOnlyHint: true, idempotentHint: true, openWorldHint: false };

server.registerTool('search_tools', {
  title: 'Search Toolome',
  description: 'Search the Toolome directory of hand-verified AI tools for biology (single-cell, spatial omics, protein design, genomics, drug discovery, imaging, CRISPR and more). Matches the query against name, tags, description and category; all query words must match. Returns compact records with license, commercial-use class, code and paper (DOI) links. Use get_tool for the full record.',
  inputSchema: {
    query: z.string().optional().describe('Free-text query, e.g. "spatial deconvolution" or "binder design". Omit to list by filters only.'),
    category: z.string().optional().describe('Category id from list_categories, e.g. "protein" or "single-cell".'),
    license_class: z.enum(LICENSE_CLASSES).optional().describe('Toolome license class.'),
    commercial_ok: z.boolean().optional().describe('true: permissive, copyleft or proprietary (commercial use allowed or by vendor license). false: non-commercial, mixed or unknown terms.'),
    limit: z.number().int().min(1).max(50).optional().describe('Max results (default 10).'),
  },
  annotations: RO,
}, async (args) => {
  try { const { records, dataVersion } = await loadTools(); return ok({ dataVersion, ...searchTools(records, args) }); }
  catch (e) { return fail(`Could not load Toolome data: ${e.message}`); }
});

server.registerTool('get_tool', {
  title: 'Get a Toolome tool',
  description: 'Get the full Toolome record for one tool by slug: description, tags, category, license (code and weights when they differ), commercial-use class, pricing, website, GitHub repository, paper URL and DOI, dates, GitHub stars and category-specific specs.',
  inputSchema: { slug: z.string().regex(/^[a-z0-9][a-z0-9-]*$/).describe('Tool slug, e.g. "scgpt" (from search_tools results).') },
  annotations: RO,
}, async ({ slug }) => {
  try {
    const r = await loadTool(slug);
    if (!r) return fail(`No tool with slug "${slug}". Use search_tools to find slugs.`);
    return ok(r);
  } catch (e) { return fail(`Could not load Toolome data: ${e.message}`); }
});

server.registerTool('list_categories', {
  title: 'List Toolome categories',
  description: 'List Toolome categories with id, name, description and tool count. Category ids are used by the category filter of search_tools and recent_tools.',
  inputSchema: {},
  annotations: RO,
}, async () => {
  try { const c = await loadCategories(); return ok({ dataVersion: c.dataVersion, categories: c.categories.map(({ id, name, description, count, links }) => ({ id, name, description, count, toolome: links.toolome })) }); }
  catch (e) { return fail(`Could not load Toolome data: ${e.message}`); }
});

server.registerTool('recent_tools', {
  title: 'Recently released tools',
  description: 'List tools whose release date (or first public date) falls in the last N days, newest first.',
  inputSchema: {
    days: z.number().int().min(1).max(365).optional().describe('Window in days (default 14).'),
    category: z.string().optional().describe('Category id from list_categories.'),
    limit: z.number().int().min(1).max(100).optional().describe('Max results (default 30).'),
  },
  annotations: RO,
}, async (args) => {
  try { const { records, dataVersion } = await loadTools(); return ok({ dataVersion, ...recentTools(records, args) }); }
  catch (e) { return fail(`Could not load Toolome data: ${e.message}`); }
});

if (process.argv.includes('--version')) { console.log('toolome-mcp 0.1.0'); process.exit(0); }
await server.connect(new StdioServerTransport());
console.error(`toolome-mcp ready (data: ${baseUrl}/api/tools.json)`);
