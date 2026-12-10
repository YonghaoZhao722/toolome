import { catIds, catRecord, envelope, origin, jsonResponse } from '../../lib/export.js';
export function GET({ site }) { const b = origin(site), categories = catIds().map(c => catRecord(c, b)); return jsonResponse(envelope(b, { count: categories.length, categories })); }
