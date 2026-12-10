import { catIds, catMarkdown, origin, textResponse } from '../../lib/export.js';
export const getStaticPaths = () => catIds().map(cat => ({ params: { cat } }));
export function GET({ site, params }) { return textResponse(catMarkdown(params.cat, origin(site)), 'text/markdown'); }
