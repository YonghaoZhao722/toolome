# OpenDDE

All-atom biomolecular co-folding foundation model for structure prediction, constraint-conditioned co-folding and de novo binder design in drug discovery; OpenDDE 2.0.0 (Dec 2026) adds 1B-parameter v2 checkpoints (general-purpose and design-optimized), native distance-constraint conditioning, masked backbone design, single-GPU fine-tuning and optional OpenDDE-Kernel GPU kernels.

- Category: [Drug discovery & molecules](https://toolome.bio/category/drug-discovery/) (also in: Protein structure & design)
- Website: https://github.com/aurekaresearch/OpenDDE
- Code: https://github.com/aurekaresearch/OpenDDE
- Paper: https://arxiv.org/abs/2607.03787 (arXiv preprint 2026)
- License: Apache-2.0 (Code, tooling, docs and v1 weights (opendde.pt, opendde_abag.pt) Apache-2.0; v2 weights (opendde_v2.pt, opendde_v2_co.pt) and derivatives under the OpenDDE-v2 Community License: no fee for research and internal drug discovery/commercialization, but external model services (hosted APIs, public inference sites, commissioned modeling) need a written agreement with Aureka, plus attribution obligations) — Permissive (commercial OK)
- Code license: Apache-2.0
- Weights license: Code, tooling, docs and v1 weights (opendde.pt, opendde_abag.pt) Apache-2.0; v2 weights (opendde_v2.pt, opendde_v2_co.pt) and derivatives under the OpenDDE-v2 Community License: no fee for research and internal drug discovery/commercialization, but external model services (hosted APIs, public inference sites, commissioned modeling) need a written agreement with Aureka, plus attribution obligations
- License source: https://github.com/aurekaresearch/OpenDDE/blob/main/LICENSE-OpenDDE-v2.md
- Pricing: Open source
- Tags: co-folding, all-atom, antibody
- Released: 2026-12-01
- GitHub stars: 570
- Last checked: 2026-12-01

## Specs

- task: All-atom co-folding: structure prediction, constraint-conditioned co-folding, de novo binder and backbone design
- params: 1,021M (opendde_v2; c_s = c_z = 512)
- checkpoints: opendde_v2.pt (general-purpose), opendde_v2_co.pt (design-optimized); v1 opendde.pt and opendde_abag.pt still supported
- modalities: Proteins, nucleic acids, small molecules
- features: Native trunk distance constraints (site/pair bounds), TFG epitope guidance, masked polymer backbone design (X/N tokens), single-GPU fine-tuning (runner/finetune.py)
- weights: Yes (Hugging Face aurekaresearch/OpenDDE)
- interface: Python package/CLI (opendde pred), Docker aurekaresearch/opendde:v2; Python 3.12-3.14, PyTorch 2.12/CUDA 13.0; optional opendde-kernel

---
HTML page: https://toolome.bio/tools/opendde/
JSON: https://toolome.bio/api/tools/opendde.json
All tools: https://toolome.bio/api/tools.json
