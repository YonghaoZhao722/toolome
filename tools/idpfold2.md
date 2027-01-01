# IDPFold2

Shanghai Jiao Tong and Copenhagen generative model that adds a mixture-of-experts to flow matching to predict conformational ensembles of folded, disordered and multidomain proteins and assemblies.

- Category: [Protein structure & design](https://toolome.bio/category/protein/)
- Website: https://github.com/Junjie-Zhu/IDPFold2
- Code: https://github.com/Junjie-Zhu/IDPFold2
- Paper: https://doi.org/10.1038/s41586-026-11440-4 (Nature 2026)
- DOI: 10.1038/s41586-026-11440-4
- License: MIT (GitHub repo Junjie-Zhu/IDPFold2 is MIT; Zenodo supplementary data with checkpoints and training data is CC-BY-4.0) — Permissive (commercial OK)
- Code license: MIT
- Weights license: Zenodo supplementary data with checkpoints and training data is CC-BY-4.0
- License source: https://github.com/Junjie-Zhu/IDPFold2/blob/main/LICENSE
- Pricing: Open source
- Tags: dynamics, ensembles, generative, flow-matching, intrinsically-disordered
- Released: 2026-12-16
- GitHub stars: 67
- Last checked: 2026-12-23

## Specs

- task: Conformational ensemble generation for folded domains, intrinsically disordered regions, multidomain proteins and protein assemblies
- input: CSV of system names and amino-acid sequences (monomers and multimers handled separately); protein language model embeddings computed with fair-esm
- architecture: Flow matching with a mixture-of-experts trunk that routes residues from different regions to specialized experts (2 experts activated per token by default)
- training: Hybrid set of PDB, mdCATH, IDRome-o and AF-CALVADOS
- weights: Yes (inference EMA checkpoint and training checkpoints on Zenodo)
- interface: Python CLI (src/inference.py, torchrun multi-GPU) and Colab notebook

---
HTML page: https://toolome.bio/tools/idpfold2/
JSON: https://toolome.bio/api/tools/idpfold2.json
All tools: https://toolome.bio/api/tools.json
