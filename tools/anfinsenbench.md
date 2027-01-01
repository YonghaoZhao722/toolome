# AnfinsenBench

Ligo Biosciences benchmark that tests general-purpose LLM coding agents on protein structure prediction without pretrained structure models or internet: 730 tasks on 340 systems split into MSA to contacts, contacts to all-atom structure, and MSA to structure, across monomers, low-homology monomers, protein-protein, antibody-antigen, protein-ligand, protein-DNA and protein-RNA complexes; public leaderboard with every attempt.

- Category: [Datasets & benchmarks](https://toolome.bio/category/datasets/) (also in: Bio LLM agents & copilots, Protein structure & design)
- Website: https://ligo.bio/posts/agents-closer-to-protein-folding/
- Paper: https://papers.ligo.bio/protein-folding (Preprint 2026)
- License: Proprietary (No license stated; benchmark task files and harness not released as of 2026-12-02 (blog, paper and leaderboard only)) — Unknown
- License source: https://leaderboards.ligo.bio/
- Pricing: Research release
- Tags: benchmark, agents, structure-prediction, llm-evaluation, protein-folding
- Released: 2026-12-01
- Last checked: 2026-12-02

## Specs

- size: 730 tasks on 340 systems: 50 post-cutoff 2026 monomers, 50 low-homology 2026 monomers, 50 protein-protein, 50 antibody-antigen, 50 PoseBusters protein-ligand, 50 protein-DNA, 40 protein-RNA
- tasks: MSA to within-chain contacts; contacts to all-atom structure; MSA to structure end to end
- metric: Reward 0-1: top-L long-range contact precision; for structures half mean of TM-score and all-atom lDDT, half unit-specific score (DockQ, interface lDDT, ligand pose)
- results: Overall reward GPT-6.2 Astra 0.44, Claude Fable 5.2 0.34, Gemini 4 Neon 0.33; with true contacts Astra reaches mean TM 0.98 on 2026 monomers vs 0.62 from MSA alone
- access: Leaderboard with all 730 tasks and 2,190 attempts at leaderboards.ligo.bio; task data/harness not released

---
HTML page: https://toolome.bio/tools/anfinsenbench/
JSON: https://toolome.bio/api/tools/anfinsenbench.json
All tools: https://toolome.bio/api/tools.json
