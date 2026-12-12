# CellularAI

Illumina BioInsight AI Lab algorithm that predicts transcriptome-wide single-cell responses to genetic perturbations in unseen cell types and synthesizes integer-count perturbed cells; winning method of the Arc Institute Virtual Cell Challenge 2026.

- Category: [Single-cell & foundation models](https://toolome.bio/category/single-cell/)
- Website: https://www.illumina.com/science/genomics-research/articles/introducing-the-cellularai-algorithm--predicting-single-cell-res.html
- Code: https://github.com/Illumina/CellularAI
- License: Apache-2.0 (code Apache-2.0 (GitHub); the training summary bundle derived from the Illumina Billion Cell Atlas is access-controlled and requested from Illumina, so full predictions need that bundle, while the synthetic example runs without it) — Permissive (commercial OK)
- Code license: Apache-2.0
- License source: https://api.github.com/repos/Illumina/CellularAI
- Pricing: Open source
- Tags: perturbation-prediction, virtual-cell, perturb-seq, single-cell, crispr
- Released: 2026-11-19
- GitHub stars: 35
- Last checked: 2026-12-12

## Specs

- task: Predict CRISPRi perturbation responses for unseen cellular contexts; output prediction.h5ad with 400 synthetic cells per perturbation by default
- interface: Python 3.12 package (pip install -e .), task YAML, h5ad inputs
- gpu: Not required (CPU; Linux for multi-worker stages)
- performance: 2x vs mean-expression baseline (Illumina blog)

---
HTML page: https://toolome.bio/tools/cellularai/
JSON: https://toolome.bio/api/tools/cellularai.json
All tools: https://toolome.bio/api/tools.json
