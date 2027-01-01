# ICEBERG 2.0

MIT Coley lab geometric deep-learning MS/MS simulator that predicts fragmentation graphs and peak intensities for candidate small molecules, conditioned on collision energy and ionization polarity, and ranks candidate structures for unknown metabolites, biomarkers and environmental compounds.

- Category: [Proteomics & metabolomics](https://toolome.bio/category/proteomics/)
- Website: https://github.com/coleygroup/ms-pred
- Code: https://github.com/coleygroup/ms-pred
- Paper: https://doi.org/10.1038/s41592-026-03376-4 (Nature Methods 2026)
- DOI: 10.1038/s41592-026-03376-4
- License: MIT (code MIT (GitHub); NIST-trained weights only on request with proof of a NIST'20/23 license; MassSpecGym-trained weights openly downloadable (README)) — Permissive (commercial OK)
- Code license: MIT
- Weights license: NIST-trained weights only on request with proof of a NIST'20/23 license; MassSpecGym-trained weights openly downloadable (README)
- License source: https://github.com/coleygroup/ms-pred#readme
- Pricing: Open source
- Tags: metabolomics, mass-spec, structure-elucidation, spectrum-prediction
- Released: 2026-12-09
- GitHub stars: 175
- Last checked: 2026-12-09

## Specs

- task: MS/MS spectrum simulation and candidate structure ranking (retrieval) for small molecules
- input: Molecular structures + collision energy, adduct/polarity; LC-MS/MS spectra for retrieval
- architecture: Two stages: ICEBERG-Generate (fragmentation DAG by atom/bond removal) and ICEBERG-Score (fragment intensities and hydrogen shifts); contrastive fine-tuning with similar decoys
- training: NIST'20/NIST'23 (commercial) or MassSpecGym
- weights: Partly (MassSpecGym weights open; NIST weights for NIST licensees)
- interface: Python repo with training/inference scripts; current main branch is ICEBERG 2.1, 2.0 on iceberg_2.0 branch

## Comparisons

- [ICEBERG 2.0 vs DreaMS](https://toolome.bio/compare/dreams-vs-iceberg-2/)
- [ICEBERG 2.0 vs GLACIER](https://toolome.bio/compare/glacier-vs-iceberg-2/)

---
HTML page: https://toolome.bio/tools/iceberg-2/
JSON: https://toolome.bio/api/tools/iceberg-2.json
All tools: https://toolome.bio/api/tools.json
