# Artios

Two-stage de novo enzyme and ligand-binding protein design system from Ligo Biosciences: ArtiosBackbone, an all-atom EDM diffusion model that scaffolds a protein backbone together with its ligand around an atom-level active-site motif, and ArtiosPotts, a ligand-aware Potts-model sequence designer whose explicit energy can be steered at sampling time without retraining.

- Category: [Protein structure & design](https://toolome.bio/category/protein/)
- Website: https://github.com/Ligo-Biosciences/artios
- Code: https://github.com/Ligo-Biosciences/artios
- Paper: https://papers.ligo.bio/artios (Ligo Biosciences research preview 2026)
- License: Apache-2.0 (Code Apache-2.0 (GitHub Ligo-Biosciences/artios; derivative of Protenix, see NOTICE); weights also Apache-2.0 on Hugging Face (Ligo-Biosciences/ArtiosBackbone and Ligo-Biosciences/ArtiosPotts); pinned CCD snapshot distributed as the Ligo-Biosciences/Artios-CCD dataset) — Permissive (commercial OK)
- Code license: Apache-2.0
- Weights license: weights also Apache-2.0 on Hugging Face (Ligo-Biosciences/ArtiosBackbone and Ligo-Biosciences/ArtiosPotts)
- License source: https://api.github.com/repos/Ligo-Biosciences/artios; https://huggingface.co/api/models/Ligo-Biosciences/ArtiosBackbone; https://huggingface.co/api/models/Ligo-Biosciences/ArtiosPotts
- Pricing: Open source
- Tags: protein-design, enzyme-design, de-novo-design, diffusion, ligand-binding, sequence-design
- Released: 2026-11-27
- GitHub stars: 9
- Last checked: 2026-11-28

## Specs

- task: All-atom motif scaffolding around catalytic/binding sites with ligands, plus ligand-aware sequence design and scoring of protein-ligand complexes
- architecture: ArtiosBackbone: all-atom EDM diffusion model (derived from Protenix) generating backbone plus ligand coordinates; ArtiosPotts: Potts model on an MPNN-style GNN encoder over a single protein-ligand-motif graph, sampled from an explicit energy with optional added terms
- input: Active-site motif CIF plus ligand definitions (JSON) for scaffolding; backbone NPZ or any PDB/mmCIF structure for sequence design
- output: Backbone structures (NPZ/CIF), designed sequences (FASTA) with Potts energies, per-residue energies, and exported Potts parameters (h, J, neighbour graph)
- weights: Yes (Apache-2.0 on Hugging Face, ~1.1 GB downloaded on first use; wwPDB CCD snapshot ~550 MB)
- gpu: CUDA GPU used automatically when available; CPU supported (Apple MPS not supported)
- interface: artios command line (scaffold / design / score / params) and Python API; pip/uv install from PyPI

---
HTML page: https://toolome.bio/tools/artios/
JSON: https://toolome.bio/api/tools/artios.json
All tools: https://toolome.bio/api/tools.json
