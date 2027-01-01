# Nucleo

Co-folding model for RNA and its complexes with proteins, DNA and ligands from the Das lab (Stanford/HHMI) with NVIDIA and HHMI Janelia. Builds on AlphaFold 3 via Protenix with RNA-specific alignments and templates, conditioning on 3D templates, contact maps and chemical-mapping reactivity, a reactivity prediction head, and self-distillation from over 800,000 predicted RNA structures; drives 'Agentic Folding', where a coding agent researches the target, curates inputs and selects predictions (used in CASP17).

- Category: [RNA structure & design](https://toolome.bio/category/rna/) (also in: Protein structure & design)
- Website: https://research.nvidia.com/labs/dbr/assets/pages/nucleo/
- Code: https://github.com/RNA-Structure-AI-HHMI/nucleo
- Paper: https://doi.org/10.64898/2026.12.07.771142 (bioRxiv preprint 2026)
- DOI: 10.64898/2026.12.07.771142
- License: Apache-2.0 (Code, checkpoints and docs Apache-2.0 (README Licence section and HF model card); Protenix-derived parts keep Apache-2.0 notices (LICENSE-PROTENIX)) — Permissive (commercial OK)
- Code license: Apache-2.0
- Weights license: Code, checkpoints and docs Apache-2.0 (README Licence section and HF model card)
- License source: https://raw.githubusercontent.com/RNA-Structure-AI-HHMI/nucleo/main/README.md
- Pricing: Open source
- Tags: rna, structure-prediction, co-folding, agents, casp
- Released: 2026-12-03
- GitHub stars: 39
- Last checked: 2026-12-15

## Specs

- task: RNA 3D structure prediction (monomers, multimers, RNA-protein/DNA/ligand complexes) and chemical-reactivity prediction
- level: 3D (all-atom co-folding)
- architecture: AlphaFold 3 architecture as reimplemented in Protenix (from protenix_base_20250630_v1.0.0), plus RNA template module (C1' distances from up to 4 templates + chemical-mapping profiles), contact-map module (4 Pairformer blocks), chemical-mapping head (DMS, 2A3, M2-seq, MOHCA) and pLDDT/PAE confidence head
- training: 5,527 RNA-containing PDB entries (cutoff 2025-06-30) plus distillation sets (Ribonanza-2 782,561; ZWD 13,914; OpenKnot/OpenKnotBench; Rfam)
- input: RNA/protein/DNA sequences and ligands; optional RNA MSAs, 3D templates, contacts, secondary structure, chemical reactivity
- output: 3D structures with pLDDT/PAE/pTM and predicted chemical reactivity
- checkpoints: Nucleo post-CASP (default), 5-model CASP fleet, contact and atom-template specialists
- weights: Yes (Hugging Face RNA-Structure-AI-HHMI/nucleo)

## Comparisons

- [Nucleo vs RhoFold+](https://toolome.bio/compare/rhofold-vs-nucleo/)
- [Nucleo vs RNAPro](https://toolome.bio/compare/rnapro-vs-nucleo/)

---
HTML page: https://toolome.bio/tools/nucleo/
JSON: https://toolome.bio/api/tools/nucleo.json
All tools: https://toolome.bio/api/tools.json
