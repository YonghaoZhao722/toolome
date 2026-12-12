# OriDynamics

Generative model that samples all-atom conformational ensembles for protein monomers, protein–ligand complexes and protein–protein assemblies, from sequences plus MSAs (an input structure is optional; a Protenix cofolding backbone predicts one).

- Category: [Protein structure & design](https://toolome.bio/category/protein/)
- Website: https://github.com/LG-FrontierAI/oridynamics
- Code: https://github.com/LG-FrontierAI/oridynamics
- License: Apache-2.0 (Inference code Apache-2.0 (GitHub); checkpoints ae.ckpt and oridynamics.ckpt on Hugging Face also tagged Apache-2.0; the Protenix cofolding backbone and CCD files keep their own upstream terms) — Permissive (commercial OK)
- Code license: Apache-2.0
- Weights license: checkpoints ae.ckpt and oridynamics.ckpt on Hugging Face also tagged Apache-2.0
- License source: https://huggingface.co/LG-FrontierAI/oridynamics
- Pricing: Open source
- Tags: dynamics, ensembles, generative, protein-ligand, protein-protein
- Released: 2026-11-09
- GitHub stars: 16
- Last checked: 2026-12-12

## Specs

- task: All-atom conformational ensemble generation for protein monomers, protein–ligand and protein–protein complexes, including alternative functional states and ligand-dissociation configurations
- representation: Latent ensemble decomposition: latent flow in a compact structural autoencoder space for broad exploration, then local all-atom coordinate refinement; input protein sequences with MSAs, ligands by CCD, SMILES or file
- weights: Released on Hugging Face (LG-FrontierAI/oridynamics: ae.ckpt, oridynamics.ckpt), Apache-2.0

---
HTML page: https://toolome.bio/tools/oridynamics/
JSON: https://toolome.bio/api/tools/oridynamics.json
All tools: https://toolome.bio/api/tools.json
