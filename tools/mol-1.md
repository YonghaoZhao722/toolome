# Mol-1

Molence Bio's open all-atom structure prediction model, derived from Protenix, for protein, nucleic acid, ligand and ion complexes, tuned for antibody–antigen, protein–ligand and peptide accuracy, with fine-tuning code.

- Category: [Protein structure & design](https://toolome.bio/category/protein/) (also in: Drug discovery & molecules)
- Website: https://github.com/molence/Mol-1
- Code: https://github.com/molence/Mol-1
- License: Apache-2.0 (Code Apache-2.0 (LICENSE, pyproject.toml); the 2.2 GB mol-1-base checkpoint is a public download, with no separate weights license stated) — Permissive (commercial OK)
- Code license: Apache-2.0
- Weights license: the 2.2 GB mol-1-base checkpoint is a public download, with no separate weights license stated
- License source: https://github.com/molence/Mol-1#license
- Pricing: Open source
- Tags: structure, co-folding, antibody
- Released: 2026-10-27
- GitHub stars: 136
- Last checked: 2026-12-12

## Specs

- task: All-atom biomolecular complex structure prediction (AlphaFold 3-style co-folding)
- modalities: Protein, DNA, RNA, ligand, ion, covalent bonds and modifications
- msa: Yes (ColabFold MMseqs2 protein MSA; optional HMMER templates and RNA MSA)
- interface: CLI (mol pred), Python package, Web (Molence Lab)
- weights: Yes (mol-1-base checkpoint, 2.2 GB)
- code: Derived from ByteDance Protenix; fine-tuning scripts included

---
HTML page: https://toolome.bio/tools/mol-1/
JSON: https://toolome.bio/api/tools/mol-1.json
All tools: https://toolome.bio/api/tools.json
