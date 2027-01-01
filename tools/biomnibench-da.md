# BiomniBench-DA

Phylo's process-level benchmark for LLM agents doing real biomedical data analysis: 100 tasks (50 public, 50 held out) each built from a dataset and open question from a published study (single-cell and bulk RNA-seq, proteomics, genomics, clinical cohorts), graded by expert task-specific rubrics on the full analysis trace, not only the final answer. v2.0.0 (Dec 2026) revises 25 tasks, uses self-contained Harbor 0.25.0 tasks and benchmarks 24 models.

- Category: [Datasets & benchmarks](https://toolome.bio/category/datasets/) (also in: Bio LLM agents & copilots)
- Website: https://huggingface.co/datasets/phylobio/BiomniBench-DA
- Paper: https://doi.org/10.64898/2026.05.12.724604 (bioRxiv preprint 2026)
- DOI: 10.64898/2026.05.12.724604
- License: CC-BY-4.0 (Dataset card license CC-BY-4.0; Hugging Face access gated (accept conditions); bioRxiv preprint CC-BY) — Permissive (commercial OK)
- Code license: CC-BY-4.0
- License source: https://huggingface.co/api/datasets/phylobio/BiomniBench-DA
- Pricing: Open source
- Tags: benchmark, agents, llm-evaluation, data-analysis
- Released: 2026-12-03
- Last checked: 2026-12-04

## Specs

- size: 100 tasks (50 public, 50 private), 17 task types, 5 disease areas + general biology; full public download ~83 GB
- modality: Biomedical datasets from published studies (single-cell and bulk RNA-seq, proteomics, genomics, clinical cohorts) + open research questions
- protocol: Harbor 0.25.0 tasks with agent and verifier containers; agent writes answer.txt and trace.md; LLM judge (default GPT-6.1 Sol, high effort) scores against 100-point expert rubrics; internet allowed
- results: v2 leaderboard (mean@3): Claude Sonnet 5.5 75.9%, GPT-6 Astra 74.2%, GPT-6.2 Astra 73.8%, Claude Opus 5.5 73.8%; best open model Kimi K3.1 Pro 71.8%
- access: Hugging Face phylobio/BiomniBench-DA (gated), tag v2.0.0; v1.0.0 preserved at tag v1.0.0

---
HTML page: https://toolome.bio/tools/biomnibench-da/
JSON: https://toolome.bio/api/tools/biomnibench-da.json
All tools: https://toolome.bio/api/tools.json
