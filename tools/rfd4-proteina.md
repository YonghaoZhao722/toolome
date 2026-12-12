# RFD4-Proteina

Flow-matching model from the Baker lab and NVIDIA that co-designs protein sequence and all-atom structure, covering binders, antibodies, enzymes and small-molecule pockets, with reward-guided search.

- Category: [Protein structure & design](https://toolome.bio/category/protein/)
- Website: https://rfd4-proteina.org/
- Code: https://github.com/RosettaCommons/RFD4-Proteina
- Paper: https://www.biorxiv.org/content/10.64898/2026.11.12.766037v1 (Preprint 2026)
- License: BSD-3-Clause (code BSD-3-Clause; Hugging Face weights BSD-3-Clause) — Permissive (commercial OK)
- Code license: BSD-3-Clause
- Weights license: Hugging Face weights BSD-3-Clause
- License source: https://huggingface.co/nvidia/RFD4-Proteina
- Pricing: Open source
- Tags: protein-design, flow-matching, all-atom, antibody
- First public: 2026-10-19
- GitHub stars: 333
- Last checked: 2026-11-30

## Specs

- task: Monomers, protein/DNA binders, antibodies and nanobodies, enzymes, motif scaffolding, small-molecule binders, partial diffusion, inverse folding
- params: ~436M
- interface: Package (pip install rfd4-proteina), CLI, Python API, Hugging Face Diffusers, NVIDIA NIM
- gpu: NVIDIA GPU, CUDA 12/13, Linux
- weights: Yes (Hugging Face nvidia/RFD4-Proteina)
- modalities: Proteins, nucleic acids, small molecules (unified autoencoder)

---
HTML page: https://toolome.bio/tools/rfd4-proteina/
JSON: https://toolome.bio/api/tools/rfd4-proteina.json
All tools: https://toolome.bio/api/tools.json
