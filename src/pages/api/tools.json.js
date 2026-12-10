import { allRecords, envelope, origin, jsonResponse } from '../../lib/export.js';
export function GET({ site }) { const b = origin(site), tools = allRecords(b); return jsonResponse(envelope(b, { count: tools.length, tools })); }
