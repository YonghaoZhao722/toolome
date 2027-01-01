# HyDeNovo-1.0 (Tencent Hyra)

General-purpose biomolecular design model from Tencent Hunyuan's Hyra Team that jointly generates protein sequences and all-atom structures, for monomers, protein binders, small-molecule pockets, catalytic scaffolds, and protein–DNA interfaces; flow-matching generator with Flow-DPO preference training.

- Category: [Protein structure & design](https://toolome.bio/category/protein/)
- Website: https://github.com/Tencent-Hunyuan/Hyra-results/tree/main/AI4Science/hydenovo
- Code: https://github.com/Tencent-Hunyuan/Hyra-results
- License: MIT (Code MIT (includes BSD-3 RFD4-Proteina components from UW IPD); weights distributed as SafeTensors per docs/CHECKPOINTS.md, no separate weights license stated; third-party benchmark data retain original terms) — Permissive (commercial OK)
- Code license: MIT
- Weights license: weights distributed as SafeTensors per docs/CHECKPOINTS.md, no separate weights license stated
- License source: https://github.com/Tencent-Hunyuan/Hyra-results/blob/main/AI4Science/hydenovo/README.md
- Pricing: Open source
- Tags: protein-design, binder-design, all-atom, flow-matching, sequence-structure-co-design
- Released: 2026-12-26
- GitHub stars: 367
- Last checked: 2026-12-28

## Specs

- task: De novo protein design (joint sequence and all-atom structure generation)
- input: Design constraints: chain length, target protein, small molecule, DNA duplex, or catalytic motif
- output: Protein sequences and all-atom 3D structures
- modalities: Proteins, protein complexes, small-molecule ligands, DNA
- architecture: PairFormer flow trunk + Bio-VA-VAE all-atom encoder/decoder; Flow-DPO multimodal preference training
- parameters: 471M (+28.5M optional SiteHead-v1.5)
- weights: Yes (SafeTensors)

---
HTML page: https://toolome.bio/tools/hydenovo/
JSON: https://toolome.bio/api/tools/hydenovo.json
All tools: https://toolome.bio/api/tools.json
