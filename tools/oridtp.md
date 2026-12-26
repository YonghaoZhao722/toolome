# ORIDTP

AI pipeline for de novo design of high-potency dual-target therapeutic peptides: a conditional diffusion generator (PepDif), dual-target reinforcement-learning optimization (PepDRL) and a protein-peptide affinity predictor (PepDAF), demonstrated on GLP-1R/GCGR co-agonists and PD-1/CTLA-4 co-inhibitors.

- Category: [Drug discovery & molecules](https://toolome.bio/category/drug-discovery/)
- Website: https://github.com/TencentAI4S/ori/tree/master/projects/oridtp
- Code: https://github.com/TencentAI4S/ori
- License: MIT (Code MIT (GitHub TencentAI4S/ori, LICENSE files updated to MIT 2026-09-07); model_weights.zip and receptor_data.zip on Zenodo (doi.org/10.5281/zenodo.15597537) under CC-BY-4.0; bundles ESM-2/ESM-Pep backbones with their own upstream terms) — Permissive (commercial OK)
- Code license: MIT
- Weights license: model_weights.zip and receptor_data.zip on Zenodo (doi.org/10.5281/zenodo.15597537) under CC-BY-4.0
- License source: https://api.github.com/repos/TencentAI4S/ori
- Pricing: Open source
- Tags: peptide-design, de-novo-design, diffusion, reinforcement-learning, dual-target
- Released: 2026-11-25
- GitHub stars: 18
- Last checked: 2026-11-26

## Specs

- task: De novo generation and optimization of dual-target therapeutic peptides, plus protein-peptide binding-affinity prediction
- architecture: PepDif conditional diffusion generator (~87M params) with self-distillation, including a GLP-1R/GCGR virtual-feedback-enhanced model; PepDRL dual-target reinforcement-learning mutation optimizer; PepDAF affinity predictor
- input: Target protein receptor(s) (by PDB id) and optional starting peptide sequence
- output: Generated/optimized peptide sequences and predicted binding affinities for two targets
- weights: Yes (model_weights.zip on Zenodo doi.org/10.5281/zenodo.15597537: ESM-2, ESM-Pep, PepAF, PepDif)
- gpu: NVIDIA GPU (tested on Tesla P40/V100/A100, CUDA 11.0)

---
HTML page: https://toolome.bio/tools/oridtp/
JSON: https://toolome.bio/api/tools/oridtp.json
All tools: https://toolome.bio/api/tools.json
