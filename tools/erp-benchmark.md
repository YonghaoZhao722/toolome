# ERP-Benchmark

Unified benchmark of 15 methods (manual ERP features, deep learning trained from scratch, and pretrained EEG foundation models) on stimulus classification and brain-disease detection across 12 public datasets.

- Category: [Datasets & benchmarks](https://toolome.bio/category/datasets/)
- Website: https://github.com/DL4mHealth/ERP-Benchmark
- Code: https://github.com/DL4mHealth/ERP-Benchmark
- Paper: https://doi.org/10.1109/TBME.2026.3686229 (IEEE Transactions on Biomedical Engineering 2026)
- DOI: 10.1109/TBME.2026.3686229
- License: MIT (This repository does not ship trained weights; BIOT, LaBraM, and CBraMod checkpoints must be obtained from those projects under their own terms. A license for the authors' processed-dataset Google Drive folder is not stated in fetched sources.) — Permissive (commercial OK)
- Code license: MIT
- Weights license: This repository does not ship trained weights; BIOT, LaBraM, and CBraMod checkpoints must be obtained from those projects under their own terms. A license for the authors' processed-dataset Google Drive folder is not stated in fetched sources.
- License source: https://api.github.com/repos/DL4mHealth/ERP-Benchmark
- Pricing: Open source
- Tags: benchmark, eeg, erp, foundation-models, brain-disease
- First public: 2026-01-02
- GitHub stars: 17
- Last checked: 2026-12-12

## Specs

- size: 12 public datasets (40+ subjects each) and 15 methods (2 manual-feature, 10 deep learning trained from scratch, 3 foundation models)
- modality: Event-related potential (ERP) EEG trials, resampled to 200 Hz, stored as [N, T, C] arrays
- access: Code on GitHub; processed datasets on the authors' Google Drive; foundation-model weights downloaded from the original BIOT, LaBraM, and CBraMod repositories
- task: ERP stimulus classification and ERP-based brain disease detection under a unified preprocessing and training pipeline
- interface: Python 3.10, PyTorch 2.5.1, run.py CLI and Jupyter preprocessing notebooks

---
HTML page: https://toolome.bio/tools/erp-benchmark/
JSON: https://toolome.bio/api/tools/erp-benchmark.json
All tools: https://toolome.bio/api/tools.json
