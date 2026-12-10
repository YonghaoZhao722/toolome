import { tools } from '../../lib/site.js';
import { origin, catIds, SCHEMA_VERSION, jsonResponse, dataVersion } from '../../lib/export.js';
const str = (description, extra = {}) => ({ type: 'string', description, ...extra });
const nstr = (description, extra = {}) => ({ type: ['string', 'null'], description, ...extra });
const TOOL_SCHEMA = {
  type: 'object',
  required: ['id', 'slug', 'name', 'category', 'description', 'license', 'links', 'dates'],
  properties: {
    id: str('Stable identifier; equal to slug'), slug: str('URL slug, stable across releases'), name: str('Tool name'),
    category: str('Primary category id (see /api/categories.json)'), categoryName: str('Primary category display name'),
    alsoIn: { type: 'array', items: { type: 'string' }, description: 'Additional category ids' },
    description: str('One-line description'), tags: { type: 'array', items: { type: 'string' } },
    license: str('License as published, e.g. MIT, Apache-2.0, or a custom-terms summary'),
    licenseSpdx: nstr('SPDX identifier when the license is a standard one'),
    licenseClass: { type: 'string', enum: ['permissive', 'copyleft', 'proprietary', 'non-commercial', 'mixed', 'unknown'], description: "Toolome's classification of the license" },
    commercialUse: str('Human-readable commercial-use label derived from licenseClass'),
    licenseCode: nstr('License of the code, when code and weights differ'), licenseWeights: nstr('License of model weights, when stated'), licenseNote: nstr('Additional license note, as text'),
    pricing: str('Open source, Open source (non-commercial), Paid, Contact, and similar'),
    links: { type: 'object', properties: {
      toolome: str('Toolome HTML page', { format: 'uri' }), markdown: str('Markdown version', { format: 'uri' }), json: str('This record as JSON', { format: 'uri' }),
      website: str('Official website or primary URL', { format: 'uri' }), code: nstr('GitHub repository', { format: 'uri' }), licenseSource: nstr('Page where the license was verified', { format: 'uri' }),
      paper: nstr('Paper URL', { format: 'uri' }), paperDoi: nstr('Paper DOI as https://doi.org/... when the paper link is a DOI', { format: 'uri' }) } },
    paper: { type: ['object', 'null'], properties: { url: str('Paper URL'), doi: nstr('Bare DOI, e.g. 10.1038/s41592-024-02201-0'), venue: nstr('Journal or conference'), year: { type: ['integer', 'null'] } } },
    dates: { type: 'object', properties: { added: str('Date added to Toolome (YYYY-MM-DD)'), lastChecked: str('Last date the links were verified'), released: nstr('Release date for newly released tools'), firstReleased: nstr('First public date'), lastModified: str('Last real data change') } },
    archived: { type: 'boolean', description: 'GitHub repository is archived' }, githubStars: { type: ['integer', 'null'] },
    specs: { type: 'object', additionalProperties: true, description: 'Category-specific specs (architecture, species, interface, ...); keys vary' },
  },
};
export function GET({ site }) {
  const b = origin(site);
  const ok = (desc, schema, type = 'application/json') => ({ 200: { description: desc, content: { [type]: { schema } } } });
  const slug = { name: 'slug', in: 'path', required: true, schema: { type: 'string', enum: tools.map(t => t.slug) }, description: 'Tool slug' };
  const cat = { name: 'category', in: 'path', required: true, schema: { type: 'string', enum: catIds() }, description: 'Category id' };
  const env = (props) => ({ type: 'object', properties: { schemaVersion: { type: 'string', const: SCHEMA_VERSION }, dataVersion: { type: 'string' }, site: { type: 'object' }, ...props } });
  const CatRec = { $ref: '#/components/schemas/Category' }, ToolRec = { $ref: '#/components/schemas/Tool' };
  return jsonResponse({
    openapi: '3.1.0',
    info: { title: 'Toolome static data API', version: SCHEMA_VERSION, description: `Read-only JSON, generated at build time from the Toolome directory of AI tools for biology (${tools.length} tools, data version ${dataVersion()}). Static files: no authentication, no query parameters; filter client-side. Documentation: ${b}/api/. The same data is exposed to agents as WebMCP tools in every page (${b}/webmcp.js) and as an MCP stdio server (toolome-mcp, source in the repository's mcp folder).` },
    servers: [{ url: b }],
    paths: {
      '/api/tools.json': { get: { operationId: 'listTools', summary: 'All tools', responses: ok('All tools', env({ count: { type: 'integer' }, tools: { type: 'array', items: ToolRec } })) } },
      '/api/tools/{slug}.json': { get: { operationId: 'getTool', summary: 'One tool', parameters: [slug], responses: ok('One tool', env({ tool: ToolRec })) } },
      '/api/categories.json': { get: { operationId: 'listCategories', summary: 'Categories with counts', responses: ok('Categories', env({ count: { type: 'integer' }, categories: { type: 'array', items: CatRec } })) } },
      '/api/categories/{category}.json': { get: { operationId: 'getCategory', summary: 'Tools in one category (includes tools listed via alsoIn)', parameters: [cat], responses: ok('Category and its tools', env({ category: CatRec, count: { type: 'integer' }, tools: { type: 'array', items: ToolRec } })) } },
      '/tools/{slug}.md': { get: { operationId: 'getToolMarkdown', summary: 'One tool as Markdown', parameters: [slug], responses: ok('Markdown', { type: 'string' }, 'text/markdown') } },
      '/category/{category}.md': { get: { operationId: 'getCategoryMarkdown', summary: 'One category as a Markdown list', parameters: [cat], responses: ok('Markdown', { type: 'string' }, 'text/markdown') } },
      '/llms-full.txt': { get: { operationId: 'getFullList', summary: 'All tools, one Markdown line each', responses: ok('Markdown text', { type: 'string' }, 'text/plain') } },
    },
    components: { schemas: {
      Tool: TOOL_SCHEMA,
      Category: { type: 'object', properties: { id: { type: 'string' }, name: { type: 'string' }, description: { type: 'string' }, count: { type: 'integer' }, links: { type: 'object', properties: { toolome: { type: 'string' }, markdown: { type: 'string' }, json: { type: 'string' } } } } },
    } },
  });
}
