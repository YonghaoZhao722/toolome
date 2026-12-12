# MassNet (XuanjiNovo)

AI-ready DDA mass-spectrometry corpus (1.54B MS/MS spectra, 548M PSMs, 35 species) in a Parquet tensor format (MSDT), plus XuanjiNovo, a non-autoregressive transformer for de novo peptide sequencing trained on 100M PSMs.

- Category: [Proteomics & metabolomics](https://toolome.bio/category/proteomics/) (also in: Datasets & benchmarks)
- Website: https://guomics.com/software/massnet
- Code: https://github.com/guomics-lab/MassNet-DDA
- Paper: https://doi.org/10.1038/s41592-026-03247-y (Nature Methods 2026)
- DOI: 10.1038/s41592-026-03247-y
- License: Apache-2.0 (code and XuanjiNovo weights Apache-2.0 (per paper and repo LICENSE)) — Permissive (commercial OK)
- Code license: Apache-2.0
- Weights license: code and XuanjiNovo weights Apache-2.0 (per paper and repo LICENSE)
- License source: https://github.com/guomics-lab/MassNet-DDA/blob/main/LICENSE
- Pricing: Open source
- Tags: mass-spec, de-novo, dataset, transformer
- First public: 2025-06-04
- GitHub stars: 11
- Last checked: 2026-12-12

## Specs

- acquisition: DDA LC-MS/MS from 10+ high-resolution platforms
- task: De novo peptide sequencing (XuanjiNovo); also supports RT prediction and PSM rescoring
- input: MS/MS spectra in MSDT (MSDT-Converter reads mzML, MGF, Bruker .d)
- size: 1.54B MS/MS spectra from 27,643 runs; 548M target PSMs; 35 species; 4.45 TB
- model: XuanjiNovo: non-autoregressive transformer with curriculum learning, trained on 100M PSMs
- access: PRIDE PXD071590; code, weights and Docker images on GitHub/Docker Hub

---
HTML page: https://toolome.bio/tools/massnet/
JSON: https://toolome.bio/api/tools/massnet.json
All tools: https://toolome.bio/api/tools.json
