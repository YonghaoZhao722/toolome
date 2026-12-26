# OCDDE

BAAI OpenComplex drug design harness on the OpenComplex2 v2.5 ensemble model: cryptic pockets, docking and binding modes, within-series affinity ranking and target screening from sequence and SMILES.

- Category: [Drug discovery & molecules](https://toolome.bio/category/drug-discovery/) (also in: Protein structure & design)
- Website: https://github.com/ocx-lab/ocdde
- Code: https://github.com/ocx-lab/ocdde
- Paper: https://github.com/ocx-lab/ocdde/blob/main/docs/ocdde-technical-report.pdf (Technical report 2026)
- License: Apache-2.0 (Code Apache-2.0 (ocx-lab/ocdde LICENSE); OpenComplex2 v2.5 weights tagged Apache-2.0 on Hugging Face (ocxlabs/OpenComplex2) behind an auto-approved access form) — Permissive (commercial OK)
- Code license: Apache-2.0
- Weights license: OpenComplex2 v2.5 weights tagged Apache-2.0 on Hugging Face (ocxlabs/OpenComplex2) behind an auto-approved access form
- License source: https://api.github.com/repos/ocx-lab/ocdde; https://huggingface.co/api/models/ocxlabs/OpenComplex2
- Pricing: Open source
- Tags: co-folding, binding-affinity, cryptic-pockets, conformational-ensembles, docking
- Released: 2026-12-15
- GitHub stars: 23
- Last checked: 2026-12-18

## Specs

- task: Preclinical drug-discovery tasks from sampled structure ensembles: cryptic pocket detection, docking and binding modes, pose validation, within-series affinity ranking, target and hit screening, variant stability
- architecture: Task harness over the OpenComplex2 (OC2) v2.5 diffusion model (no trunk module) for all-atom structure and conformational ensemble sampling
- input: Protein sequence plus ligand SMILES (or variant list); optional A3M alignment
- output: Rankings, scores, pocket and binding-mode summaries, representative PDB/SDF structures (JSON)
- results: Pooled pocket average precision 0.615 across 100 receptors, 1.53x P2Rank on AlphaFold 3 structures (authors' retrospective report)
- scope: v0.1 targets soluble monomeric proteins up to 550 residues
- weights: Yes (OpenComplex2 v2.5 checkpoint on Hugging Face ocxlabs/OpenComplex2, gated with automatic approval)
- interface: Python package and CLI (ocdde predict); CPU or CUDA; NPU via ocdde_npu

## Comparisons

- [OCDDE vs Boltz](https://toolome.bio/compare/ocdde-vs-boltz/)

---
HTML page: https://toolome.bio/tools/ocdde/
JSON: https://toolome.bio/api/tools/ocdde.json
All tools: https://toolome.bio/api/tools.json
