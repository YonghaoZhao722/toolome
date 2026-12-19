# ProDiT

Multimodal diffusion transformer (ProDiT) that jointly generates protein sequence (discrete diffusion) and structure (continuous diffusion), conditioned on Gene Ontology molecular-function terms, with a multistate sampling protocol for designing proteins with multiple functional states (e.g. allosterically deactivatable active sites).

- Category: [Protein structure & design](https://toolome.bio/category/protein/)
- Website: https://github.com/bjing2016/ProDiT
- Code: https://github.com/bjing2016/ProDiT
- Paper: https://www.nature.com/articles/s42256-026-01329-2 (Nature Machine Intelligence 2026)
- License: MIT (Code MIT (GitHub bjing2016/ProDiT); 576M and 321M checkpoints distributed as .ckpt files on Google Cloud Storage, with no separate weights license stated in the repo) — Permissive (commercial OK)
- Code license: MIT
- Weights license: 576M and 321M checkpoints distributed as .ckpt files on Google Cloud Storage, with no separate weights license stated in the repo
- License source: https://api.github.com/repos/bjing2016/ProDiT
- Pricing: Open source
- Tags: protein-design, de-novo-design, diffusion, function-conditioning, multistate
- Released: 2026-11-27
- GitHub stars: 25
- Last checked: 2026-11-27

## Specs

- task: De novo protein generation (sequence+structure co-design), GO-function-conditioned generation, and multistate scaffolding
- architecture: Multimodal diffusion transformer combining discrete diffusion over amino-acid tokens and continuous diffusion over 3D coordinates; released at 576M and 321M parameters
- input: Length and optional conditioning: Gene Ontology molecular-function term(s) or multistate design objective / motif
- output: Generated protein sequences with matching 3D structures predicted to satisfy the specified function or multistate behavior
- weights: Yes (576M.ckpt and 321M.ckpt on Google Cloud Storage)
- gpu: NVIDIA GPU required (inference configs assume 8 GPUs, adjustable)

---
HTML page: https://toolome.bio/tools/prodit/
JSON: https://toolome.bio/api/tools/prodit.json
All tools: https://toolome.bio/api/tools.json
