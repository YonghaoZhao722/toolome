# DogmaBench

Execution-grounded benchmark (SEEK-Bio; Rice and NCSU) evaluating AI agents on 46 long-horizon biomolecular research tasks built from published wet-lab studies across DNA (10), RNA (11), protein (12), and cross-modal complexes (13), graded in isolated Harbor containers with offline verification. Releases 1,012 open agent trajectories across 16 frontier configurations.

- Category: [Datasets & benchmarks](https://toolome.bio/category/datasets/) (also in: Bio LLM agents & copilots)
- Website: https://dogmabench.com/
- Code: https://github.com/SEEK-Bio/DogmaBench
- Paper: https://arxiv.org/abs/2612.40388 (arXiv preprint 2026)
- License: Apache-2.0 (Code (GitHub SEEK-Bio/DogmaBench) and dataset (Hugging Face SEEK-Bio/DogmaBench) are both licensed under Apache-2.0) — Permissive (commercial OK)
- Code license: Apache-2.0
- License source: https://github.com/SEEK-Bio/DogmaBench
- Pricing: Open source
- Tags: benchmark, agents, llm-evaluation, biomolecular-research
- Released: 2026-12-24
- GitHub stars: 32
- Last checked: 2026-12-25

## Specs

- task: Evaluating AI agents on end-to-end biomolecular research and design workflows across DNA, RNA, protein, and cross-modal complexes
- input: Primary experimental readouts or macromolecular structures and a research task prompt inside an isolated Harbor container
- output: Executable analysis and design outputs verified offline for scientific accuracy and CLI reproducibility
- size: 46 curated tasks (10 DNA, 11 RNA, 12 Protein, 13 Cross-Modal) and 1,012 open trajectories
- modality: DNA, RNA, protein, and cross-modal biomolecular complexes
- protocol: Harbor / Terminal-Bench-Science isolated container specification with offline verifiers; reports Pass@1 resolution rate and Scientific Completion
- results: v0.1 leaderboard (16 agent configs): GPT-6.2 Astra max Codex 67.4% (31/46), GPT-6 Astra max Codex 63.0% (29/46), GPT-6.1 Terra max Codex 56.5% (26/46), Gemini 4 Hydrogen xhigh Antigravity 50.0% (23/46), Claude Opus 5 max Claude Code 43.5% (20/46)
- access: GitHub SEEK-Bio/DogmaBench, Hugging Face datasets SEEK-Bio/DogmaBench and SEEK-Bio/DogmaBench-Trajectories, leaderboard at dogmabench.com

---
HTML page: https://toolome.bio/tools/dogmabench/
JSON: https://toolome.bio/api/tools/dogmabench.json
All tools: https://toolome.bio/api/tools.json
