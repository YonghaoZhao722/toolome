# DynaHelix

Tencent AI for Life Sciences Lab framework that steers structure prediction toward alternative binding modes, turning interaction hot spots in pairwise features into geometric constraints for diffusion.

- Category: [Protein structure & design](https://toolome.bio/category/protein/)
- Website: https://github.com/Tencent/DynaHelix
- Code: https://github.com/Tencent/DynaHelix
- Paper: https://doi.org/10.1038/s42256-026-01352-3 (Nature Machine Intelligence 2026)
- DOI: 10.1038/s42256-026-01352-3
- License: Apache-2.0 (GitHub repo Tencent/DynaHelix LICENSE is Apache-2.0 (except listed third-party components); Zenodo benchmark/checkpoint data record is Apache-2.0; Zenodo code archive is CC-BY-4.0) — Permissive (commercial OK)
- Code license: Apache-2.0
- License source: https://github.com/Tencent/DynaHelix/blob/main/LICENSE
- Pricing: Open source
- Tags: structure-prediction, binding-modes, complexes, antibody-antigen, protein-dna
- Released: 2026-12-22
- GitHub stars: 3
- Last checked: 2026-12-23

## Specs

- task: Diverse binding-mode sampling for biomolecular complex structure prediction (antibody-antigen, protein-protein, protein-DNA)
- input: Protenix input JSON with sequences and precomputed or MMseqs2-searched MSAs; binding type (abag, protein-protein, protein-dna)
- architecture: Reads intermediate pairwise (Pairformer) features of a Protenix-based predictor to find candidate interaction hot spots, converts them into geometric constraints that guide diffusion sampling
- weights: Yes (DynaHelix checkpoints dyna_55199 and base_constraint plus benchmark data on Zenodo)
- interface: Python CLI (run_inference.py) with staged pipeline; CUDA 12.6 or CPU install

---
HTML page: https://toolome.bio/tools/dynahelix/
JSON: https://toolome.bio/api/tools/dynahelix.json
All tools: https://toolome.bio/api/tools.json
