# Prosit-PTM

Deep learning model for post-translational modification (PTM) peptide fragment-ion intensity and retention-time prediction from the Wilhelm and Kuster labs (TUM). Trained on over 977,000 synthetic ProteomeTools peptides across 22 PTM-residue combinations with chemically informed encoding and data augmentation to generalize to unseen PTMs.

- Category: [Proteomics & metabolomics](https://toolome.bio/category/proteomics/)
- Website: https://github.com/wilhelm-lab/dlomix
- Code: https://github.com/wilhelm-lab/dlomix
- Paper: https://doi.org/10.1038/s41592-026-03392-4
- DOI: 10.1038/s41592-026-03392-4
- License: Training code (wilhelm-lab/dlomix and Learning-the-Unseen-Prosit-PTM) MIT; pretrained model weights on Zenodo (Prosit-22PTM, record 17641433) CC-BY-4.0 — Unknown
- Weights license: pretrained model weights on Zenodo (Prosit-22PTM, record 17641433) CC-BY-4.0
- License source: https://zenodo.org/records/17641433
- Pricing: Open source
- Tags: mass-spec, proteomics, ptm, spectrum-prediction, retention-time
- Released: 2026-12-11
- GitHub stars: 46
- Last checked: 2026-12-21

## Specs

- modality: Input modified peptide sequences with chemically informed PTM encodings; output predicted MS/MS fragment-ion intensities and indexed retention times (iRT)
- tasks: PTM peptide fragment-ion intensity prediction, retention-time prediction, PTM site localization, and spectral library generation (via Koina and Oktoberfest)
- weights: Yes (Prosit-22PTM on Zenodo 17641433, Prosit-40PTM on Zenodo 17641485; hosted inference via Koina)

---
HTML page: https://toolome.bio/tools/prosit-ptm/
JSON: https://toolome.bio/api/tools/prosit-ptm.json
All tools: https://toolome.bio/api/tools.json
