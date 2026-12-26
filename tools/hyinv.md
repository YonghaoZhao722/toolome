# HyInv (Tencent Hyra)

Tiny 1.96M-parameter ProteinMPNN-style inverse-folding model (backbone to sequence) trained with structure-reward RL by Tencent's Hyra 2.0 agent; CPU/GPU, fixed-position design, fused Triton fast path.

- Category: [Protein structure & design](https://toolome.bio/category/protein/) (also in: Bio LLM agents & copilots)
- Website: https://github.com/Tencent-Hunyuan/Hyra-results/tree/main/AI4Science/hyinv
- Code: https://github.com/Tencent-Hunyuan/Hyra-results
- License: MIT (code MIT (ProteinMPNN-derived); bundled weights ship in the MIT-licensed package; repo-level license Apache-2.0) — Permissive (commercial OK)
- Code license: MIT
- Weights license: bundled weights ship in the MIT-licensed package
- License source: https://github.com/Tencent-Hunyuan/Hyra-results/blob/main/AI4Science/hyinv/README.md
- Pricing: Open source
- Tags: inverse-folding, design, reinforcement-learning
- First public: 2026-11-02
- GitHub stars: 177
- Last checked: 2026-12-26

## Specs

- task: Inverse folding (sequence design)
- parameters: 1.96M
- weights: Yes (in repo, 7.8 MB safetensors)
- interface: CLI and Python package
- modalities: Protein backbone (N, CA, C, O), single or multiple chains
- gpu: Optional (runs on CPU or GPU)

## Comparisons

- [HyInv (Tencent Hyra) vs ProteinMPNN](https://toolome.bio/compare/proteinmpnn-vs-hyinv/)
- [HyInv (Tencent Hyra) vs LigandMPNN](https://toolome.bio/compare/ligandmpnn-vs-hyinv/)

---
HTML page: https://toolome.bio/tools/hyinv/
JSON: https://toolome.bio/api/tools/hyinv.json
All tools: https://toolome.bio/api/tools.json
