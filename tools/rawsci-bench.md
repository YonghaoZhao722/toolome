# RawSci-Bench

Benchmark that hands frontier general-purpose language models the raw records of 54 scientific benchmarks (protein/RNA/DNA sequences, SMILES, NMR and MS/MS peak lists, single-cell expression, EEG/ECG/fMRI, CIF files, clinical series and images) with no tools, no code execution and no fine-tuning, scores each answer with the benchmark's own metric, and ranks it among 1,667 published domain-specialist scores.

- Category: [Datasets & benchmarks](https://toolome.bio/category/datasets/)
- Website: https://kejunying-lab.github.io/RawSci-Bench/
- Code: https://github.com/kejunying-lab/RawSci-Bench
- Paper: https://kejunying-lab.github.io/RawSci-Bench/RawSci-Bench_paper.pdf (Preprint 2026)
- License: MIT (Code, harness, benchmark cards, native scorers and all result tables under MIT (LICENSE, Copyright 2026 Kejun Albert Ying); each source scientific dataset retains its own license per task card.json and source-manifest.json) — Permissive (commercial OK)
- Code license: MIT
- License source: https://raw.githubusercontent.com/kejunying-lab/RawSci-Bench/main/LICENSE
- Pricing: Open source
- Tags: benchmark, llm-evaluation, foundation-models, multimodal, raw-data
- Released: 2026-11-27
- GitHub stars: 4
- Last checked: 2026-12-10

## Specs

- size: 54 raw-record benchmarks across 6 domains and 18 record types, plus 2 post-cutoff controls; 24,020 scored answers; 1,667 verified published specialist scores on 48 ranked benchmarks
- scoring: Each benchmark keeps its own test split, units, question and native scorer; models answer a sample of test units in a single-turn pure LLM call in an empty directory with tools/code/web disabled; skill rescales each metric so 0 is trivial baseline and 1 is the ceiling, 95% intervals, paired record-removal and ablation controls
- results: Best of 7 models equals/beats every published specialist on 14 of 48 benchmarks, >=half on 20, >=1 on 34 (903 of 1,667 scores); Claude Fable 5.2 median skill 0.522 (top); 20 of 36 sparse/symbolic benchmarks in upper half vs 0 of 12 dense waveform/image
- access: GitHub repo (rawbench harness, per-task card.json/checks.json/scorer.py, data CSVs); interactive explorer and paper PDF on the project site

---
HTML page: https://toolome.bio/tools/rawsci-bench/
JSON: https://toolome.bio/api/tools/rawsci-bench.json
All tools: https://toolome.bio/api/tools.json
