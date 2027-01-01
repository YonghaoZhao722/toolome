# Promera-2

Generative model from Divergence Labs for VHH nanobody design and biomolecular co-folding, with sequence refinement, scoring, and diversity-aware selection.

- Category: [Protein structure & design](https://toolome.bio/category/protein/)
- Website: https://github.com/DivergenceLabs/promera2
- Code: https://github.com/DivergenceLabs/promera2
- Paper: https://www.biorxiv.org/content/10.64898/2026.12.23.776524 (bioRxiv preprint 2026)
- License: MIT (Code MIT; weights: MIT; derived code retains licenses from Boltz and alphafold3-pytorch (MIT), ESM (MIT/Apache-2.0), and PyTorch3D (BSD-3-Clause); bundled BenchBench-NanobodyDesign assets use Apache-2.0; dependencies, including NVIDIA cuEquivariance and ESM-C 6B, have separate terms) — Unknown
- Code license: MIT
- Weights license: weights: MIT
- License source: https://github.com/DivergenceLabs/promera2/blob/main/README.md#license
- Pricing: Open source
- Tags: protein-design, nanobody-design, antibody-design, binder-design, structure-prediction, co-folding
- Released: 2026-12-17
- GitHub stars: 48
- Last checked: 2026-12-29

## Specs

- task: De novo VHH nanobody design, refinement, scoring, and biomolecular co-folding
- input: Target protein chains with optional epitope hotspots; target and framework structures for some configurations; tinyprot JSON schemas for co-folding
- output: Designed VHH sequences (design.json), co-folded structures (CIF), and confidence scores (pTM, ipTM, chain-pair ipTM, ipSAE)
- modalities: VHH nanobodies, protein targets, general biomolecular complexes
- architecture: Co-folding model tailored for backpropagation-based design; diffusion-based co-folding and four-critic scoring
- msa: Not used for design or scoring; co-folding requires pre-fetched MSAs for protein chains by default
- weights: Yes (MIT)
- interface: CLI (python -m promera2); optional Modal runner and SLURM runner

---
HTML page: https://toolome.bio/tools/promera-2/
JSON: https://toolome.bio/api/tools/promera-2.json
All tools: https://toolome.bio/api/tools.json
