# OFold

Geometric Mixture-of-Experts (2.5B total, 536M active parameters per position) all-atom biomolecular structure prediction model by Valhalla Technology / OTeam-AI4S for proteins, nucleic acids, small molecules, macrocycles and complexes.

- Category: [Protein structure & design](https://toolome.bio/category/protein/)
- Website: https://github.com/OTeam-AI4S/OFold
- Code: https://github.com/OTeam-AI4S/OFold
- Paper: https://github.com/OTeam-AI4S/OFold/blob/main/report/OFold-Technical-Report.pdf (Technical Report 2026)
- License: AGPL-3.0-or-later (Source code and model weights (OFold-Medium, OFold-High, OFold-High-Constraint on Hugging Face) are licensed under GNU AGPL-3.0-or-later per license.md, license-faq.md, pyproject.toml, and Hugging Face model cards) — Unknown
- Weights license: Source code and model weights (OFold-Medium, OFold-High, OFold-High-Constraint on Hugging Face) are licensed under GNU AGPL-3.0-or-later per license.md, license-faq.md, pyproject.toml, and Hugging Face model cards
- License source: https://github.com/OTeam-AI4S/OFold/blob/main/license.md
- Pricing: Open source
- Tags: structure-prediction, all-atom, moe, complexes, macrocycles
- Released: 2026-12-23
- GitHub stars: 54
- Last checked: 2026-12-24

## Specs

- task: All-atom biomolecular structure prediction (proteins, DNA, RNA, small molecules, macrocycles, and complexes)
- modalities: Protein, DNA, RNA, small molecules, macrocycles, peptide-drug and peptide-oligonucleotide conjugates
- input: Structure (mmCIF/PDB), protein FASTA, JSON/JSONL manifest, AlphaFold 3 JSON, Boltz YAML, Protenix/Mol-1/OpenDDE inputs; optional SITE/CONTACT interaction constraints
- architecture: OFormer Geometric MoE trunk (32 Pairformer blocks, 384 single / 512 pair, 64 routed + 1 shared expert, 7 active per position; 2.5B total / 536M active) with coordinate diffusion and Early Diffusion Recycling
- msa: Yes (automatic MSA and template search supported)
- weights: Yes (oteam/ofold-medium, oteam/ofold-high, oteam/ofold-high-constraint on Hugging Face under AGPL-3.0)
- interface: Python CLI (ofold pred) and Python API; PyPI package oteam-ofold; CUDA or CPU with OOps/SDPA/cuEquivariance/DeepSpeed backends
- gpu: GPU recommended (fits crop=512 training on a single 80GB GPU; CPU supported for inference)

---
HTML page: https://toolome.bio/tools/ofold/
JSON: https://toolome.bio/api/tools/ofold.json
All tools: https://toolome.bio/api/tools.json
