# FastaToPDB

Web toolkit: sequence to structure via AlphaFold DB or Boltz-2, then PDB comparison, geometry, interfaces, receptor PDBQT and AutoDock Vina. No account required.

- Category: [Protein structure & design](https://toolome.bio/category/protein/)
- Website: https://fastatopdb.com
- Paper: https://doi.org/10.21203/rs.3.rs-12238879/v1 (Research Square preprint 2026)
- DOI: 10.21203/rs.3.rs-12238879/v1
- License: Proprietary (Hosted proprietary site; source not public. Terms limit predictions to research and educational use. No paid plan. Folding and analysis usable without an account; saving work requires sign-in.) — Non-commercial
- License source: https://fastatopdb.com/terms
- Pricing: No cost (research use)
- Tags: structure-prediction, alphafold-db, boltz-2, docking, structure-analysis
- Released: 2026-12-12
- Last checked: 2026-12-25

## Specs

- task: Sequence-to-structure prediction plus model checks: PDB comparison, geometry, interfaces, receptor PDBQT and AutoDock Vina docking
- modalities: Protein sequences and structures; optional protein-ligand complexes via Boltz-2
- msa: Yes for Boltz-2 folds (ColabFold MSA server); AlphaFold DB lookup needs no MSA
- weights: No (hosted site; uses AlphaFold DB models and Boltz-2 on rented GPUs)
- gpu: Boltz-2 folds run on a GPU the site rents by the job; most analysis tools are CPU or browser
- interface: Web

---
HTML page: https://toolome.bio/tools/fastatopdb/
JSON: https://toolome.bio/api/tools/fastatopdb.json
All tools: https://toolome.bio/api/tools.json
