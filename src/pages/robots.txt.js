export function GET({ site }) { const b = new URL(import.meta.env.BASE_URL, site).href.replace(/\/$/, '');
 const bots=['*',
  // OpenAI
  'GPTBot','OAI-SearchBot','ChatGPT-User',
  // Anthropic
  'ClaudeBot','Claude-User','Claude-SearchBot','Claude-Web','anthropic-ai',
  // Perplexity, Google, Microsoft, Apple, Amazon, Meta, others
  'PerplexityBot','Perplexity-User','Google-Extended','Google-CloudVertexBot','GoogleOther','Googlebot','Bingbot','Applebot','Applebot-Extended','Amazonbot','Meta-ExternalAgent','Meta-ExternalFetcher','DuckAssistBot','MistralAI-User','cohere-ai','YouBot','CCBot'];
 return new Response('# AI crawlers and agents are welcome. Machine-readable data: /llms.txt, /llms-full.txt, /api/tools.json, /api/openapi.json\n\n'+bots.map(x=>`User-agent: ${x}\nAllow: /\n`).join('\n')+`\nSitemap: ${b}/sitemap.xml\n`, { headers: { 'Content-Type': 'text/plain; charset=utf-8' } }); }
