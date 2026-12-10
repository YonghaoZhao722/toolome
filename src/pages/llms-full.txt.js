import { tools, CATS, PAIRS, pairSlug } from '../lib/site.js';
import { origin, toolLine, textResponse, dataVersion, catIds } from '../lib/export.js';
import { byNewest } from '../lib/site.js';
export function GET({ site }) {
  const b = origin(site);
  let s = `# Toolome: full tool list\n\n> Curated, hand-verified directory of AI tools for biology. ${tools.length} tools, each listed once under its primary category. Data version ${dataVersion()}. Structured data: ${b}/api/tools.json. Source: ${b}/\n\nEach line: [name](Toolome page): description. License, code repository, paper DOI (or paper URL), website.\n\n`;
  for (const c of catIds()) {
    const l = byNewest(tools.filter(t => t.category === c));
    s += `## ${CATS[c][0]}\n\n` + l.map(t => toolLine(t, b)).join('\n') + '\n\n';
  }
  s += `## Comparisons\n\n` + PAIRS.map(p => `- ${b}/compare/${pairSlug(p)}/`).join('\n') + '\n';
  return textResponse(s);
}
