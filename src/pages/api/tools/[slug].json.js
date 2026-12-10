import { tools } from '../../../lib/site.js';
import { toolRecord, envelope, origin, jsonResponse } from '../../../lib/export.js';
export const getStaticPaths = () => tools.map(t => ({ params: { slug: t.slug }, props: { t } }));
export function GET({ site, props }) { const b = origin(site); return jsonResponse(envelope(b, { tool: toolRecord(props.t, b) })); }
