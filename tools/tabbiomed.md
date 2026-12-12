# TabBioMed

Benchmark of 94 curated public biomedical tabular datasets (EHR, drug discovery, omics, single-cell, systems biology) with fixed splits, preprocessing code, results for 23 models and a live leaderboard.

- Category: [Datasets & benchmarks](https://toolome.bio/category/datasets/) (also in: Clinical & biomedical LLMs)
- Website: https://huggingface.co/spaces/TabBioMed/leaderboard
- Code: https://github.com/AI-sandbox/TabBioMed
- Paper: https://arxiv.org/abs/2611.23779 (arXiv preprint 2026)
- License: Apache-2.0 (Code Apache-2.0 (GitHub API). The HF dataset is tagged license 'other': each dataset keeps its original license and attribution (per-dataset NOTICE.md). No model weights of its own; benchmarks third-party models (e.g. TabPFN, TabICL) under their own licenses) — Permissive (commercial OK)
- Code license: Apache-2.0
- Weights license: Code Apache-2.0 (GitHub API). The HF dataset is tagged license 'other': each dataset keeps its original license and attribution (per-dataset NOTICE.md). No model weights of its own
- License source: https://api.github.com/repos/AI-sandbox/TabBioMed
- Pricing: Open source
- Tags: benchmark, tabular, tabular-foundation-models, omics, ehr
- Released: 2026-11-18
- GitHub stars: 24
- Last checked: 2026-12-12

## Specs

- size: 94 datasets across eight biomedical domains; 23 model implementations
- modality: Biomedical tabular data (EHR, drug discovery, genomics, transcriptomics, proteomics, metabolomics, single-cell omics, systems biology)
- task: Classification, regression and multi-target prediction; model selection under compute budgets
- baselines: Linear/kernel/KNN/trees, XGBoost, LightGBM, CatBoost, MLP, RealMLP, TabM, TabPFNv2.5, RealTabPFNv2.5, TabPFN-Wide, TabICL, TabDPT, HyperFast, iLTM, xRFM
- interface: Python package with tabbiomed CLI (data download/verify, run, Slurm jobs, results consolidation)
- access: Code on GitHub; datasets with stored splits on Hugging Face (TabBioMed/TabBioMed); leaderboard on HF Spaces

---
HTML page: https://toolome.bio/tools/tabbiomed/
JSON: https://toolome.bio/api/tools/tabbiomed.json
All tools: https://toolome.bio/api/tools.json
