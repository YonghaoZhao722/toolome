# AlphaGenome 2

Google DeepMind's cell-type-conditioned DNA model: from 1 Mb of sequence it predicts expression, accessibility, histone marks, splicing and methylation per cell type, and adapts to your own scRNA-seq without retraining.

- Category: [Genomics & DNA models](https://toolome.bio/category/genomics/) (also in: Single-cell & foundation models)
- Website: https://deepmind.google/science/alphagenome/
- License: Apache-2.0 SDK; model API-only (alphagenome Python SDK (v2.0.0) is Apache-2.0; model weights not released; API access and outputs may be used for non-commercial purposes under the AlphaGenome Terms of Service (no training other models on outputs); commercial use via private preview / Google Cloud) — Unknown
- License source: https://github.com/google-deepmind/alphagenome
- Pricing: No cost (research use)
- Tags: variant-effect, sequence-to-function, single-cell, regulatory-genomics, api
- Released: 2026-11-11
- Last checked: 2026-12-12

## Specs

- task: Cell-type- and state-conditioned prediction of gene expression, chromatin accessibility, histone marks, splicing and DNA methylation; variant and interval scoring; enhancer-to-gene linking
- representation: 1 Mb DNA sequence input, conditioned at every layer on a biological condition from a reference catalog or a cell-state embedding from user scRNA-seq
- trainingData: Human and mouse bulk and single-cell data, 107M+ cell profiles across 68 tissues (637 human and 311 mouse cell types)
- weights: Not released (AlphaGenome API, alphagenome.models.v2)

---
HTML page: https://toolome.bio/tools/alphagenome-2/
JSON: https://toolome.bio/api/tools/alphagenome-2.json
All tools: https://toolome.bio/api/tools.json
