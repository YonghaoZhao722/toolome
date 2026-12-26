# SimpleFold2

Apple ML Research flow-matching co-folding model for proteins, DNA/RNA and ligands built only from standard transformer blocks: no pair representation, triangle updates, template stack or recycling, with protein language model (ESMC/E1) sequence embeddings. Runs with PyTorch on GPUs and natively with MLX on Apple silicon.

- Category: [Protein structure & design](https://toolome.bio/category/protein/) (also in: Drug discovery & molecules)
- Website: https://github.com/apple-aiml-research/ml-simplefold
- Code: https://github.com/apple-aiml-research/ml-simplefold
- Paper: https://arxiv.org/abs/2612.08478 (arXiv 2026)
- License: code MIT (LICENSE); released model weights under the Apple Machine Learning Research Model license (LICENSE_MODEL): non-commercial research purposes only — Mixed (code vs weights differ)
- Weights license: released model weights under the Apple Machine Learning Research Model license (LICENSE_MODEL): non-commercial research purposes only
- License source: https://github.com/apple-aiml-research/ml-simplefold#license
- Pricing: Open source (non-commercial)
- Tags: structure-prediction, co-folding, flow-matching, protein-ligand, mlx
- Released: 2026-12-05
- GitHub stars: 1044
- Last checked: 2026-12-09

## Specs

- params: 155M, 411M, 856M and 3.3B structure models; 3.5B confidence model
- architecture: Flow-matching generator of standard transformer blocks (attention + MLP) on single-token representations; pretrained pLM embeddings (ESMC-6B, E1); AF3-style 200-step sampler; separate confidence head (pAE, pDE, pLDDT) with a pair representation
- training: PDB + OpenFold3 monomer distillation (also a PDB-only 3B model)
- modalities: Proteins (incl. modified residues), DNA, RNA, ligands (CCD or SMILES), covalent bonds
- weights: Yes (downloaded on first use from Apple CDN; Hugging Face listed as coming soon)
- gpu: NVIDIA GPU (PyTorch) or Apple silicon (MLX); 4,960-token complex in 42 s/sample on one H100 using 46 GB
- interface: Package, CLI (simplefold2 predict), OpenFold3 JSON or FASTA input, optional ColabFold MSA server

## Comparisons

- [SimpleFold2 vs Boltz](https://toolome.bio/compare/simplefold2-vs-boltz/)

---
HTML page: https://toolome.bio/tools/simplefold2/
JSON: https://toolome.bio/api/tools/simplefold2.json
All tools: https://toolome.bio/api/tools.json
