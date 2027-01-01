# Proteina-Complexa

NVIDIA 160M-parameter full-atom generative model (built on La-Proteina) that co-designs protein binder structures and sequences for protein and small-molecule targets with test-time search.

- Category: [Protein structure & design](https://toolome.bio/category/protein/) (also in: Drug discovery & molecules)
- Website: https://research.nvidia.com/labs/genair/proteina-complexa/
- Code: https://github.com/NVIDIA-BioNeMo/Proteina-Complexa
- Paper: https://arxiv.org/abs/2603.27950 (ICLR 2026)
- License: Apache-2.0 / NVIDIA Open Model License (Code Apache-2.0 (licenses/license_code.txt); model weights under NVIDIA Open Model License Agreement (licenses/license_weights.txt, commercial use and derivatives permitted)) — Unknown
- Weights license: model weights under NVIDIA Open Model License Agreement (licenses/license_weights.txt, commercial use and derivatives permitted)
- License source: https://github.com/NVIDIA-BioNeMo/Proteina-Complexa/tree/main/licenses; https://huggingface.co/nvidia/NV-Proteina-Complexa-Ligand-Target-160M-v1
- Pricing: Open source
- Tags: protein-design, binder-design, flow-matching, all-atom, enzyme-design
- Released: 2026-09-18
- GitHub stars: 474
- Last checked: 2026-12-18

## Specs

- task: Full-atom de novo protein binder design for protein targets and small-molecule ligands, plus simultaneous motif scaffolding for enzyme design
- architecture: 160M-parameter partially latent flow-matching transformer (built on La-Proteina) modeling explicit 3D C-alpha backbone coordinates and 8D per-residue latent variables for side-chain atoms and sequence, decoded to all-atom PDB structures, paired with inference-time search optimization
- input: 3D target structure (protein or small-molecule ligand) and optional motif specification
- output: Co-designed amino acid sequences and full-atom 3D binder coordinates (PDB)
- results: Outperformed RFdiffusionAA on 4 small-molecule targets without search (10/6/17/19 successes on SAM/OQO/FAD/IAI) and reached 86.26 average unique binding successes with test-time beam search (Corollary Labs / paper)
- weights: Yes (Hugging Face nvidia/NV-Proteina-Complexa-Ligand-Target-160M-v1 and NVIDIA NGC, NVIDIA Open Model License)
- interface: Python / PyTorch via NVIDIA-BioNeMo/Proteina-Complexa repository

---
HTML page: https://toolome.bio/tools/proteina-complexa/
JSON: https://toolome.bio/api/tools/proteina-complexa.json
All tools: https://toolome.bio/api/tools.json
