# Bolero

Arc Institute cell-state-conditioned sequence-to-function model that predicts cell-state-specific chromatin accessibility and transcript abundance from DNA, using a frozen Borzoi/Flashzoi backbone with LoRA adapters generated from a cell-state embedding.

- Category: [Genomics & DNA models](https://toolome.bio/category/genomics/)
- Website: https://liuhlab.github.io/bolero/
- Code: https://github.com/liuhlab/bolero
- Paper: https://doi.org/10.64898/2026.10.19.760026 (bioRxiv 2026)
- DOI: 10.64898/2026.10.19.760026
- License: MIT (code MIT (GitHub LICENSE); model weights MIT (Hugging Face model card metadata)) — Permissive (commercial OK)
- Code license: MIT
- Weights license: model weights MIT (Hugging Face model card metadata)
- License source: https://github.com/liuhlab/bolero/blob/main/LICENSE
- Pricing: Open source
- Tags: sequence-to-function, chromatin-accessibility, borzoi, cell-state, enhancer-design
- Released: 2026-10-20
- GitHub stars: 17
- Last checked: 2026-11-09

## Specs

- context: 524 kb
- resolution: 32 bp
- tasks: Cell-state-specific chromatin accessibility and transcript abundance, variant scoring, enhancer design
- species: 6 mammals incl. human, mouse
- interface: Package (pixi), Hugging Face weights

---
HTML page: https://toolome.bio/tools/bolero/
JSON: https://toolome.bio/api/tools/bolero.json
All tools: https://toolome.bio/api/tools.json
