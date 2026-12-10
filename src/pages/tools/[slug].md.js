import { tools } from '../../lib/site.js';
import { toolMarkdown, origin, textResponse } from '../../lib/export.js';
export const getStaticPaths = () => tools.map(t => ({ params: { slug: t.slug }, props: { t } }));
export function GET({ site, props }) { return textResponse(toolMarkdown(props.t, origin(site)), 'text/markdown'); }
