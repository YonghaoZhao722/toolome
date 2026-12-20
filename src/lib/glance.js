import { bySlug, licBadge, licAnswer } from './site.js';
import FACTS from '../data/tool-facts.json';
// Long-tail fields for tool pages. Commercial use is derived from license data; weights/compute fall back to specs.
export const glanceOf = (t) => {
  const f = FACTS[t.slug] || {}; const sp = t.specs || {};
  return {
    commercial: licBadge(t) + '. ' + licAnswer(t),
    weights: f.weights || (sp.weights ? String(sp.weights) : ''),
    compute: f.compute || [sp.gpu, sp.compute, sp.hardware].filter(x => x && typeof x === 'string').join('; '),
    vs: f.vs && bySlug[f.vs.slug] ? { ...f.vs, name: bySlug[f.vs.slug].name } : null,
    sources: f.sources || [], checked: f.checked || '', curated: !!FACTS[t.slug] };
};
