# ReplixDB

Oxford, Cambridge and AITHYRA dataset of 277,886 all-atom implicit-solvent replica-exchange MD simulations of peptide monomers and dimers (about 6.75 TB), generated with Replix, a JAX GPU REMD engine; built for Boltzmann generators and peptide interaction ML.

- Category: [Datasets & benchmarks](https://toolome.bio/category/datasets/) (also in: Protein structure & design)
- Website: https://huggingface.co/datasets/transferable-samplers/replixdb
- Code: https://github.com/transferable-samplers/replix
- Paper: https://arxiv.org/abs/2612.17267 (arXiv preprint 2026)
- License: CC-BY-4.0 (Dataset CC-BY-4.0 (HF card); Replix code Apache-2.0 (GitHub LICENSE), bundled GB99dms and ff14SBonlysc force-field files MIT) — Permissive (commercial OK)
- Code license: CC-BY-4.0
- License source: https://huggingface.co/datasets/transferable-samplers/replixdb
- Pricing: Open source
- Tags: molecular-dynamics, peptides, replica-exchange, boltzmann-generators, jax, peptide-interactions
- Released: 2026-12-10
- GitHub stars: 12
- Last checked: 2026-12-12

## Specs

- task: Training and benchmarking data for peptide conformational ensembles, Boltzmann generators and sequence-to-interaction models
- size: 277,886 REMD simulations of 233,179 systems (127,340 dimers, 28,344 point mutants); about 6.75 TB; 78.8 ms total simulation across replicas
- scope: Peptide monomers and dimers; small (up to 10 residues, 86,937 sims), medium (11-20, 116,495), large (21-40, dimers only, 74,454); 19% of systems simulated with two force fields
- modality: All-atom trajectories (HDF5 shards with Parquet indexes), temperature ladder about 300-1000 K
- method: Replica-exchange MD in implicit solvent with gb99dms or ff14SBonlysc + GBn2, run on Replix (JAX, on-device REMD batching heterogeneous systems); about 25k GPU-hours, estimated 93% cheaper than OpenMM/openmmtools
- access: Hugging Face dataset transferable-samplers/replixdb; code on GitHub; validation splits with longer simulations to be added

---
HTML page: https://toolome.bio/tools/replixdb/
JSON: https://toolome.bio/api/tools/replixdb.json
All tools: https://toolome.bio/api/tools.json
