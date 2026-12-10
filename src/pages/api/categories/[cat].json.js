import { catIds, catRecord, catTools, toolRecord, envelope, origin, jsonResponse } from '../../../lib/export.js';
export const getStaticPaths = () => catIds().map(cat => ({ params: { cat } }));
export function GET({ site, params }) { const b = origin(site), tools = catTools(params.cat).map(t => toolRecord(t, b)); return jsonResponse(envelope(b, { category: catRecord(params.cat, b), count: tools.length, tools })); }
