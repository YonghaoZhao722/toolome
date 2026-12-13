import { licBadge } from './site.js';
import { dateOf, stars, weightsOf, BENCH } from './seo.js';
// Short factual comparison paragraph built only from tools.json and leaderboards.json fields.
export const contrast = (list) => {
  const s=[]; const dated=list.filter(t=>dateOf(t)).sort((a,b)=>dateOf(a).localeCompare(dateOf(b)));
  if (dated.length>=2) s.push(dated.at(-1).name+' is the most recent ('+dateOf(dated.at(-1))+') and '+dated[0].name+' the oldest ('+dateOf(dated[0])+').');
  const gh=list.filter(t=>stars(t)>=0).sort((a,b)=>stars(b)-stars(a));
  if (gh.length>=2) s.push('By GitHub stars, '+gh[0].name+' leads ('+stars(gh[0]).toLocaleString('en-US')+')'+(gh.length>2?', followed by '+gh[1].name+' ('+stars(gh[1]).toLocaleString('en-US')+')':' over '+gh[1].name+' ('+stars(gh[1]).toLocaleString('en-US')+')')+'.');
  const groups={}; for (const t of list) (groups[licBadge(t)] ||= []).push(t.name);
  const g=Object.entries(groups); if (g.length>1) s.push('Commercial use differs: '+g.map(([k,v])=>v.join(', ')+' ('+k+')').join('; ')+'.'); else if (g.length===1) s.push((list.length===2?'Both':'All '+list.length)+' have the same commercial-use status: '+g[0][0]+'.');
  const closed=list.filter(t=>/^(No|Not)/i.test(weightsOf(t))); if (closed.length && closed.length<list.length) s.push(closed.map(t=>t.name).join(', ')+(closed.length>1?' do':' does')+' not release model weights.');
  const b=list.filter(t=>BENCH[t.slug]); if (b.length) s.push('Reported benchmark results are listed below for '+b.map(t=>t.name).join(', ')+'.');
  return s.join(' ');
};
