# GenesisPotency-2026

Genesis Molecular AI's audited protein–ligand potency training set: 5.41M rows (pIC50/pKi/pKd or active/inactive) from ChEMBL, BindingDB and PubChem with row-level provenance, plus potency-ranking and hit-ID benchmarks.

- Category: [Datasets & benchmarks](https://toolome.bio/category/datasets/) (also in: Drug discovery & molecules)
- Website: https://huggingface.co/datasets/genesisml/GenesisPotency
- Code: https://github.com/Genesis-Molecular-AI/genesis-potency-dataset
- License: CC-BY-SA-4.0 (Dataset CC BY-SA 4.0 (GitHub API and HF card); adapts ChEMBL (CC BY-SA 3.0), BindingDB (CC BY 4.0 / CC BY-SA 3.0 for ChEMBL-derived), PubChem and UniProt (CC BY 4.0); benchmark configuration adapts OpenFE/FEP+ (MIT), CACHE (CC BY 4.0), OpenBind (CC0) and CASP16 (no licence stated). Keep NOTICE.md attributions. Ruby model weights/code are not released) — Unknown
- License source: https://api.github.com/repos/Genesis-Molecular-AI/genesis-potency-dataset
- Pricing: Open source
- Tags: binding-affinity, potency-prediction, protein-ligand, benchmark, chembl
- Released: 2026-11-20
- GitHub stars: 11
- Last checked: 2026-12-12

## Specs

- size: 5,410,616 rows (1,773,271 potency measurements; 3,637,345 binary calls incl. 200,662 synthetic decoys); 1,038,258 compounds, 3,640 protein sequences, 69,939 assay contexts; 49 columns
- split: Measurements dated before 2023-01-01; targets with ≥90% identity to OpenFE, FEP+4 or hit-ID benchmark targets removed
- benchmarks: GenesisPotency-2026-benchmarks config: ranking (1,594 potency observations) and hitid (9,364 compounds)
- access: Single Parquet file on Hugging Face (genesisml/GenesisPotency, revision v2026; ~11 GB RAM to load fully); docs/examples on GitHub

---
HTML page: https://toolome.bio/tools/genesispotency-2026/
JSON: https://toolome.bio/api/tools/genesispotency-2026.json
All tools: https://toolome.bio/api/tools.json
