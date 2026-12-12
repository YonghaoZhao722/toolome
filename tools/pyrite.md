# Pyrite

Genesis Therapeutics benchmark for protein-ligand pose ranking: 1,500 pairs of docked poses of the same complex (curated and random sets of 750), where the task is to pick the pose closer to the crystal binding mode. Each pose carries 3D ligand coordinates, an interaction fingerprint and physics/geometry descriptors (MM-GBSA, Mogul torsions, strain, PoseBusters), with a post-AlphaFold3-cutoff temporal split. The paper also reports LLM ranking agents (PyriteReasoner, PyriteFeaturizer).

- Category: [Datasets & benchmarks](https://toolome.bio/category/datasets/) (also in: Drug discovery & molecules, Bio LLM agents & copilots)
- Website: https://github.com/genesistherapeutics/pyrite
- Code: https://github.com/genesistherapeutics/pyrite
- Paper: https://arxiv.org/abs/2611.14511 (NeurIPS 2026 Workshop (Agentic AI for Biological Discovery) 2026)
- License: CC-BY-4.0 (Dataset released under CC BY 4.0 (LICENSE file, Copyright 2026 Genesis Therapeutics; GitHub API reports NOASSERTION); underlying structures from RCSB PDB. The repo ships data and an offline viewer only; agent code and model weights are not released) — Unknown
- Code license: CC-BY-4.0
- License source: https://raw.githubusercontent.com/genesistherapeutics/pyrite/main/LICENSE
- Pricing: Open source
- Tags: benchmark, docking, pose-ranking, protein-ligand, agents
- Released: 2026-11-10
- GitHub stars: 10
- Last checked: 2026-12-12

## Specs

- size: 1,500 pose pairs: curated 750 (177 structures, 120 proteins) + random 750 (197 structures, 138 proteins); 113 columns
- split: released_after_af3_cutoff temporal split (pre/post AlphaFold3 training cutoff)
- scoring: Mean per-structure accuracy, overall and by temporal split
- results: PyriteReasoner up to 67% and PyriteFeaturizer up to 74% accuracy; expert chemists near chance
- access: CSV/Parquet on GitHub and Hugging Face (genesisml/pyrite)

---
HTML page: https://toolome.bio/tools/pyrite/
JSON: https://toolome.bio/api/tools/pyrite.json
All tools: https://toolome.bio/api/tools.json
