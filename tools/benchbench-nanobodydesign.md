# BenchBench-NanobodyDesign

Divergence Labs and Benchling wet-lab benchmark of seven open-source nanobody design methods on 16 targets under matched conditions and SPR assays; 2,685 designs tested, 176 bound. Open sequences, sensorgrams and code.

- Category: [Datasets & benchmarks](https://toolome.bio/category/datasets/) (also in: Protein structure & design)
- Website: https://www.benchling.com/benchbench/nanobodydesign
- Code: https://github.com/Benchling-Labs/benchbench-nanobodydesign
- Paper: https://divergencelabs.com/publications/vhh-benchmark.pdf (Divergence Labs preprint 2026)
- License: Apache-2.0 (Code Apache-2.0 (GitHub LICENSE); dataset benchling/benchbench-nanobodydesign CC-BY-4.0 (HF card)) — Permissive (commercial OK)
- Code license: Apache-2.0
- License source: https://github.com/Benchling-Labs/benchbench-nanobodydesign
- Pricing: Open source
- Tags: benchmark, nanobody, antibody-design, protein-design, spr, wet-lab
- Released: 2026-12-10
- GitHub stars: 4
- Last checked: 2026-12-11

## Specs

- task: Evaluate de novo nanobody (VHH) design methods by experimental binding
- scope: 7 methods (BindCraft2, BoltzGen, ESMFold2, Germinal, mBER, Promera-2, RFD4-Proteina) x 16 therapeutic targets; up to 24 designs per method and target; no epitope specified; 15 shared VHH frameworks; 192 H100 GPU-hours per method and target
- assay: Every design synthesized and measured by SPR (Carterra LSA, 1,000 nM top concentration) by a CRO; binder calls by the measuring lab
- results: 2,685 designs tested, 176 binders, median apparent KD 310 nM; best methods find binders for up to 14 of 16 targets and reach per-design success up to 14.4%; mean ipTM from an independent cofolding model correlates with per-design success (r = 0.81)
- access: Code on GitHub; sequences and sensorgrams on Hugging Face (benchling/benchbench-nanobodydesign); leaderboard on benchling.com
- size: 2,685 designs across 7 methods and 16 targets; 176 binders
- modality: Nanobody (VHH) sequences, predicted structures, SPR sensorgrams and binder calls

---
HTML page: https://toolome.bio/tools/benchbench-nanobodydesign/
JSON: https://toolome.bio/api/tools/benchbench-nanobodydesign.json
All tools: https://toolome.bio/api/tools.json
