import tools from '../data/tools.json';
import LB from '../data/leaderboards.json';
// Curated task groups for /best/<task>, /alternatives/<slug> and generated /compare pairs.
// Membership is hand-picked (same task, real competitors), never inferred from tags alone.
export const TASKS = [
 ['protein-structure-prediction','Protein structure prediction','protein',['alphafold2','alphafold-server-alphafold-3','boltz','chai-1','protenix','openfold','openfold3','colabfold','rosettafold','rosettafold-all-atom','esm-2-esmfold','simplefold2','mol-1','dynahelix','ofold','talkfold']],
 ['protein-binder-design','Protein binder design','protein',['rfdiffusion','bindcraft','boltzgen','rfdiffusion3','rfd4-proteina','prompteina','la-proteina','proteina','proteina-complexa','promera-2']],
 ['antibody-language-models','Antibody language models','protein',['ablang','ablang2','antiberty']],
 ['antibody-structure-prediction','Antibody structure prediction','protein',['igfold','immunebuilder','torchx']],
 ['protein-inverse-folding','Protein inverse folding (sequence design)','protein',['proteinmpnn','ligandmpnn','hyinv','inverseflow']],
 ['protein-language-models','Protein language models','protein',['esm-2-esmfold','esm3','prottrans','saprot','progen2','hyplm-flash','recamplify','tape','proteinmoe','proteinsage']],
 ['enzyme-design','Enzyme design','protein',['rfdiffusion2','alphaprotein-novo','disco','rexzyme','deva','artios']],
 ['protein-conformational-ensembles','Protein dynamics and conformational ensembles','protein',['bioemu','bioemu2','oridynamics','starling','idpfold2']],
 ['protein-ligand-cofolding','Protein–ligand co-folding and binding affinity','drug-discovery',['boltz','chai-1','isodde','opendde','nesso-1','novaatom-lite','simplefold2','protenix','rosettafold-all-atom','ocdde']],
 ['single-cell-foundation-models','Single-cell foundation models','single-cell',['scgpt','geneformer','scfoundation','uce-universal-cell-embeddings','transcriptformer','tahoe-x1','stack','bloom-allen','cellgemma','cell2sentence']],
 ['perturbation-response-prediction','Perturbation response prediction (virtual cell)','single-cell',['gears','state','pie','celloracle','cellularai','cellgemma','zo-1','tahoe-x1','stack','devo','bridge-genentech']],
 ['single-cell-integration','Single-cell data integration and batch correction','single-cell',['scvi-tools','harmony','seurat','glue','scanpy']],
 ['spatial-deconvolution','Spatial transcriptomics deconvolution and mapping','spatial',['tangram','cell2location','rctd-spacexr','coral']],
 ['spatial-domain-detection','Spatial domain detection','spatial',['stagate','graphst','bayesspace','spagcn','banksy','novae','cellcharter']],
 ['cell-segmentation','Cell segmentation','imaging',['cellpose','stardist','micro-sam','cellsam','deepcell-tf','yeastsam','biomedparse']],
 ['pathology-foundation-models','Pathology foundation models','imaging',['uni','conch','prov-gigapath','atlas-2','genbio-pathfm','titan','chief','threads']],
 ['dna-language-models','DNA language models','genomics',['evo-2','evo','nucleotide-transformer','hyenadna','dnabert-2','caduceus','nucleotide-transformer-v3-ntv3','carbon','gpn-msa']],
 ['sequence-to-function-models','Sequence-to-function (regulatory genomics) models','genomics',['enformer','borzoi','alphagenome','basenji','sei','chrombpnet','bpnet','cherimoya','alphagenome-2']],
 ['variant-effect-prediction','Variant effect prediction','genomics',['alphamissense','eve','primateai-3d','gpn-msa','gpn-star','seal']],
 ['small-variant-calling','Small-variant calling','sequencing',['deepvariant','clair3','pepper-margin-deepvariant','deepsomatic','clairs-to']],
 ['structural-variant-calling','Structural variant calling','sequencing',['sniffles2','hitsv','svpg']],
 ['metagenomic-binning','Metagenomic binning','microbiome',['semibin','vamb','comebin','metacat']],
 ['metagenomic-taxonomic-profiling','Metagenomic taxonomic profiling','microbiome',['metaphlan','kraken2','sylph','gtdb-tk']],
 ['de-novo-peptide-sequencing','De novo peptide sequencing','proteomics',['casanovo','instanovo','instanovo-fm','massnet','alphanovo']],
 ['metabolite-annotation','Small-molecule MS/MS annotation and spectrum prediction','proteomics',['sirius','iceberg-2','glacier','ms2deepscore','dreams']],
 ['rna-secondary-structure','RNA secondary structure prediction','rna',['viennarna','eternafold','spot-rna','ufold','structrfm']],
 ['rna-3d-structure','RNA 3D structure prediction','rna',['rhofold','rnapro','rnabpflow','nucleo']],
 ['structure-based-drug-design','Structure-based molecule generation','drug-discovery',['diffsbdd','pocket2mol','pocketgen','reinvent-4','logos-v1-5']],
 ['molecular-property-prediction','Molecular property prediction','drug-discovery',['chemprop','deepchem','chemeleon','torchdrug']],
 ['crispr-guide-design','CRISPR guide design','crispr',['crispor','chopchop','rule-set-3']],
 ['prime-editing-design','Prime editing design','crispr',['pridict','deepprime','optiprime']],
 ['medical-llms','Medical and biomedical LLMs','clinical',['meditron','medgemma','medgemma-2','biomistral','huatuogpt-o1','baichuan-m2','meditronfo','ling-3-0-flash-sante','lingsante-3-1-flash']],
 ['medical-image-segmentation','Medical image segmentation','clinical',['medsam','medsam2','biomedparse']],
 ['literature-research-agents','Literature research assistants','agents',['paperqa2','elicit','consensus','futurehouse-platform','rbai-scholar']],
 ['ai-scientist-agents','AI scientist agents for biology','agents',['biomni','kosmos','bios','robin','biomni-lab','claude-science','biodiscoveryagent','openscientist','tooluniverse','sequora']],
].map(([slug,name,cat,members])=>({slug,name,cat,members}));
const low=x=>/^[A-Z][a-z]/.test(x)?x.charAt(0).toLowerCase()+x.slice(1):x;
export const lowFirst=low;
const LABELS = {"protein-structure-prediction": ["Best protein structure prediction tools", "Protein structure prediction"], "protein-binder-design": ["Best protein binder design tools", "Protein binder design"], "antibody-language-models": ["Best antibody language models", "Antibody language models"], "antibody-structure-prediction": ["Best antibody structure prediction tools", "Antibody structure prediction"], "protein-inverse-folding": ["Best tools for protein inverse folding", "Protein inverse folding"], "protein-language-models": ["Best protein language models", "Protein language models"], "enzyme-design": ["Best enzyme design tools", "Enzyme design"], "protein-conformational-ensembles": ["Best tools for protein dynamics and ensembles", "Protein dynamics and ensembles"], "protein-ligand-cofolding": ["Best protein\u2013ligand co-folding tools", "Protein\u2013ligand co-folding"], "single-cell-foundation-models": ["Best single-cell foundation models", "Single-cell foundation models"], "perturbation-response-prediction": ["Best tools for perturbation prediction", "Perturbation prediction"], "single-cell-integration": ["Best tools for single-cell integration and batch correction", "Single-cell integration and batch correction"], "spatial-deconvolution": ["Best spatial deconvolution tools", "Spatial deconvolution"], "spatial-domain-detection": ["Best spatial domain detection tools", "Spatial domain detection"], "cell-segmentation": ["Best cell segmentation tools", "Cell segmentation"], "pathology-foundation-models": ["Best pathology foundation models", "Pathology foundation models"], "dna-language-models": ["Best DNA language models", "DNA language models"], "sequence-to-function-models": ["Best sequence-to-function models", "Sequence-to-function models"], "variant-effect-prediction": ["Best variant effect prediction tools", "Variant effect prediction"], "small-variant-calling": ["Best small-variant callers", "Small-variant calling"], "structural-variant-calling": ["Best structural variant callers", "Structural variant calling"], "metagenomic-binning": ["Best metagenomic binning tools", "Metagenomic binning"], "metagenomic-taxonomic-profiling": ["Best metagenomic profiling tools", "Metagenomic taxonomic profiling"], "de-novo-peptide-sequencing": ["Best de novo peptide sequencing tools", "De novo peptide sequencing"], "metabolite-annotation": ["Best metabolite annotation tools", "MS/MS metabolite annotation"], "rna-secondary-structure": ["Best RNA secondary structure prediction tools", "RNA secondary structure"], "rna-3d-structure": ["Best RNA 3D structure prediction tools", "RNA 3D structure"], "structure-based-drug-design": ["Best structure-based molecule generation tools", "Structure-based molecule generation"], "molecular-property-prediction": ["Best molecular property prediction tools", "Molecular property prediction"], "crispr-guide-design": ["Best CRISPR guide design tools", "CRISPR guide design"], "prime-editing-design": ["Best prime editing design tools", "Prime editing design"], "medical-llms": ["Best medical LLMs", "Medical LLMs"], "medical-image-segmentation": ["Best medical image segmentation models", "Medical image segmentation"], "literature-research-agents": ["Best literature research assistants", "Literature research assistants"], "ai-scientist-agents": ["Best AI scientist agents for biology", "AI scientist agents"]};
const by = Object.fromEntries(tools.map(t=>[t.slug,t]));
export const dateOf = t => t.released||t.firstReleased||'';
export const orgOf = t => t.github ? t.github.replace('https://github.com/','').split('/')[0] : null;
// "Real data": license + a release date + code or paper + a task/input spec.
export const hasData = t => !!(t && t.license && dateOf(t) && (t.github||t.paper) && t.specs && (t.specs.task||t.specs.tasks||t.specs.input||t.specs.modality||t.specs.modalities||t.specs.architecture||t.specs.corpus));
for (const k of TASKS) k.list = k.members.map(s=>by[s]).filter(Boolean);
for (const k of TASKS) { const [a,b]=LABELS[k.slug]||['Best '+k.name.toLowerCase()+' tools',k.name]; k.label=a; k.short=b; }
export const bestLabel = k => k.label;
export const BEST = TASKS.filter(k=>k.list.filter(hasData).length>=3);
export const stars = t => t.specs?.stars ?? -1;
export const weightsOf = t => { const w=t.specs?.weights; if (w) return String(w); if (t.pricing==='Open source' && t.github) return 'Code open (no separate weights noted)'; return t.github ? 'Code on GitHub' : 'Not released'; };
export const ioOf = t => { const s=t.specs||{}; return [s.input||s.modality||s.modalities||s.corpus||'', s.output||s.task||s.tasks||''].map(x=>typeof x==='string'?x:''); };
// Benchmark results per tool slug, from leaderboards.json (only rows linked to a Toolome tool).
export const BENCH = {};
for (const b of LB.benchmarks) for (const tb of b.tables) for (const r of tb.rows) if (r.slug) (BENCH[r.slug] ||= []).push({bench:b.name, lb:b.slug, table:tb.title, metric:tb.metric.split(' (')[0], name:r.name, value:tb.cols.map((c,i)=>c+': '+r.values[i]).join(', '), source:tb.source, status:tb.status});
export const tasksFor = slug => BEST.filter(k=>k.members.includes(slug));
// Alternatives: tool has real data and at least 3 real-data competitors across its task groups.
export const altsOf = t => { const seen=new Set([t.slug]); const out=[]; for (const k of tasksFor(t.slug)) for (const x of k.list) if (!seen.has(x.slug) && hasData(x)) { seen.add(x.slug); out.push(x); } return out.sort((a,b)=>stars(b)-stars(a)||dateOf(b).localeCompare(dateOf(a))).slice(0,8); };
export const ALTS = tools.filter(t=>hasData(t) && tasksFor(t.slug).length && altsOf(t).length>=3);
export const hasAlts = slug => ALTS.some(t=>t.slug===slug);
// Generated compare pairs: top 3 real-data tools by GitHub stars (or newest when no repo) within each task group.
export const genPairs = (existing) => { const key=p=>[...p].sort().join('|'); const have=new Set(existing.map(key)); const out=[]; const blurb={};
 for (const k of BEST) { const top=k.list.filter(hasData).sort((a,b)=>stars(b)-stars(a)||dateOf(b).localeCompare(dateOf(a))).slice(0,3);
  for (let i=0;i<top.length;i++) for (let j=i+1;j<top.length;j++){ const p=[top[i].slug,top[j].slug]; if (have.has(key(p))) continue; have.add(key(p)); out.push(p); blurb[p.join('-')]='Two '+low(k.short)+' tools'+(orgOf(top[i])&&orgOf(top[j])?' from '+orgOf(top[i])+' and '+orgOf(top[j]):'')+'.'; } }
 return {pairs:out, blurb}; };
export const pairTask = (a,b) => BEST.find(k=>k.members.includes(a)&&k.members.includes(b));
export { LB };
