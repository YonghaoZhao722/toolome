# InverseFlow

Continuous assignment flow-matching model for protein inverse folding from the Ellison Institute of Technology (EIT Oxford). Updates amino-acid distributions across all residues in parallel from PDB/mmCIF backbones with optional ligand, ion, and nucleic-acid context, outperforming LigandMPNN on FoldBench interfaces in a third of the GPU time.

- Category: [Protein structure & design](https://toolome.bio/category/protein/)
- Website: https://github.com/eitoxford/inverseflow
- Code: https://github.com/eitoxford/inverseflow
- Paper: https://arxiv.org/abs/2612.22708
- License: MIT (Code and v1.0 checkpoints in eitoxford/inverseflow are under the MIT License) — Permissive (commercial OK)
- Code license: MIT
- Weights license: Code and v1.0 checkpoints in eitoxford/inverseflow are under the MIT License
- License source: https://github.com/eitoxford/inverseflow/blob/main/LICENSE
- Pricing: Open source
- Tags: inverse-folding, design, flow-matching, ligand-aware, protein-complex
- Released: 2026-12-16
- GitHub stars: 2
- Last checked: 2026-12-21

## Specs

- modality: Input PDB or mmCIF protein backbones (single-chain or multi-chain complexes, with optional nearby ligands, ions, and nucleic acids); output designed amino-acid sequences (FASTA) or sequence scores (CSV)
- tasks: Protein inverse folding (sequence design for protein backbones and ligand/nucleic-acid complexes), candidate sequence scoring
- weights: Yes (4 checkpoints in GitHub v1.0 release: 0.02 A and 0.10 A coordinate noise, with and without molecular context)

---
HTML page: https://toolome.bio/tools/inverseflow/
JSON: https://toolome.bio/api/tools/inverseflow.json
All tools: https://toolome.bio/api/tools.json
