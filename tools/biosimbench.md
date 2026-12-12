# BioSimBench

CellType benchmark that scores language models on predicting held-out cellular responses to drugs, gene knockdowns and immune signals against real lab measurements; paired with BioSimGym RL training environments.

- Category: [Datasets & benchmarks](https://toolome.bio/category/datasets/) (also in: Drug discovery & molecules, Single-cell & foundation models)
- Website: https://www.celltype.com/biosimbench
- License: public leaderboard and evaluation site; no SPDX license file confirmed from a primary source as of 2026-11-05 — Unknown
- License source: https://www.celltype.com/biosimbench
- Pricing: No cost (research use)
- Tags: benchmark, perturbation, virtual-cell, drug
- Released: 2026-11-04
- Last checked: 2026-12-12

## Specs

- tracks: Five: new drugs/cell contexts, gene knockdown, drug-response, immune-signal response, research agent with tools
- scoring: Perturbation-specific F1 vs held-out lab measurements; research-agent episode reward separate
- size: About 60 cases per prediction track (immune 27; drug-response extended panel 820); 296 research-agent episodes
- training: BioSimGym RL environments (NVIDIA NeMo RL interfaces)
- access: Web leaderboard at celltype.com/biosimbench

---
HTML page: https://toolome.bio/tools/biosimbench/
JSON: https://toolome.bio/api/tools/biosimbench.json
All tools: https://toolome.bio/api/tools.json
