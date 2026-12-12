# tmol

GPU-native PyTorch implementation of the Rosetta energy function (RosettaGenFF): batched, differentiable all-atom scoring, packing, minimization and FastRelax for proteins, nucleic acids and ligands, usable as a reward in generative design.

- Category: [Protein structure & design](https://toolome.bio/category/protein/)
- Website: https://rosettacommons.github.io/tmol/
- Code: https://github.com/RosettaCommons/tmol
- Paper: https://arxiv.org/abs/2611.21857 (arXiv preprint 2026)
- License: BSD-3-Clause (code BSD-3-Clause (GitHub license and PyPI metadata); no separate learned model weights (parameterized Rosetta energy function)) — Permissive (commercial OK)
- Code license: BSD-3-Clause
- Weights license: no separate learned model weights (parameterized Rosetta energy function)
- License source: https://api.github.com/repos/RosettaCommons/tmol
- Pricing: Open source
- Tags: energy-function, rosetta, differentiable, pytorch, protein-design
- Released: 2026-11-11
- GitHub stars: 166
- Last checked: 2026-12-12

## Specs

- task: All-atom scoring (beta2016 / RosettaGenFF), side-chain packing, Cartesian/torsion minimization, FastRelax, gradients through coordinates
- interface: Python package (pip install tmol; tmol[cu12] / tmol[cu13] for CUDA), Colab tutorial notebooks
- gpu: Optional: CPU (incl. Apple silicon) or NVIDIA CUDA 12/13; Python 3.12+, PyTorch 2.11+
- performance: Up to 362-fold batched throughput increase (authors' benchmark)

---
HTML page: https://toolome.bio/tools/tmol/
JSON: https://toolome.bio/api/tools/tmol.json
All tools: https://toolome.bio/api/tools.json
