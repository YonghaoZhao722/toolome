# GLACIER

MIT Coley lab single-stage transformer that predicts small-molecule MS/MS spectra by detecting fragments directly on the molecular graph, used to rank candidate structures for unknown metabolites.

- Category: [Proteomics & metabolomics](https://toolome.bio/category/proteomics/) (also in: Drug discovery & molecules)
- Website: https://arxiv.org/abs/2606.29161
- Code: https://github.com/coleygroup/ms-pred
- Paper: https://arxiv.org/abs/2606.29161 (NeurIPS 2026)
- License: MIT (code MIT (GitHub); MassSpecGym-trained weights openly downloadable (README link); NIST-trained weights only on request with proof of NIST license; weights license not stated) — Permissive (commercial OK)
- Code license: MIT
- Weights license: MassSpecGym-trained weights openly downloadable (README link); NIST-trained weights only on request with proof of NIST license; weights license not stated
- License source: https://github.com/coleygroup/ms-pred#readme
- Pricing: Open source
- Tags: metabolomics, mass-spec, spectrum-prediction, structure-elucidation, transformer
- Released: 2026-06-28
- GitHub stars: 180
- Last checked: 2026-12-13

## Specs

- task: MS/MS spectrum simulation and candidate structure retrieval for small molecules
- input: Molecular graph (plus collision energy/adduct covariates as in ms-pred)
- architecture: Single-stage transformer fragment detector on molecular graphs (object-detection formulation; replaces two-stage generate-then-score)
- results: MassSpecGym top-1 retrieval 70.0% / 69.7% with/without contrastive finetuning (prior SOTA 64.0%); NIST'20 52.5% / 38.5% (prior 33.2%)
- training: MassSpecGym (open weights) or NIST'20 (licensed)
- weights: Partly (MassSpecGym weights open; NIST weights for NIST licensees)

## Comparisons

- [GLACIER vs DreaMS](https://toolome.bio/compare/dreams-vs-glacier/)
- [GLACIER vs ICEBERG 2.0](https://toolome.bio/compare/glacier-vs-iceberg-2/)

---
HTML page: https://toolome.bio/tools/glacier/
JSON: https://toolome.bio/api/tools/glacier.json
All tools: https://toolome.bio/api/tools.json
