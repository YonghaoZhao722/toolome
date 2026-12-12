# TSF

Transfer Survival Forest transfers Random Survival Forest trees from a large source cohort and fine-tunes them on a small target sample for colorectal cancer prognosis (gains down to n=50; preprint arXiv:2501.12421).

- Category: [Clinical & biomedical LLMs](https://toolome.bio/category/clinical/)
- Website: https://github.com/YonghaoZhao722/TSF
- Code: https://github.com/YonghaoZhao722/TSF
- Paper: https://doi.org/10.1016/j.artmed.2026.103426 (Artificial Intelligence in Medicine 2026)
- DOI: 10.1016/j.artmed.2026.103426
- License: MIT (No separately released model weights are listed in the current repo or in GitHub Releases.) — Permissive (commercial OK)
- Code license: MIT
- Weights license: No separately released model weights are listed in the current repo or in GitHub Releases.
- License source: https://raw.githubusercontent.com/YonghaoZhao722/TSF/main/LICENSE
- Pricing: Open source
- Tags: survival-analysis, transfer-learning, random-survival-forest, cancer-prognosis
- First public: 2024-06-15
- GitHub stars: 17
- Last checked: 2026-12-12

## Specs

- modality: Clinical survival features with time-to-event labels; demonstrated on colorectal cancer stage I
- baseModel: Random Survival Forest with transferred tree structures fine-tuned on the target cohort (paper also evaluates transfer for DeepSurv, Cox-CC, and DeepHit)
- task: Small-sample survival / prognosis
- interface: Python (conda env tsf); train_source_forest.py and target_forest_finetune.py, with 10-fold CV reporting Ctd, C-index, and integrated Brier score
- performance: With transfer, RSF Ctd rose from 0.7940 to 0.8297 (highest in the study); Cox-CC 0.7868 to 0.8111, DeepHit 0.8085 to 0.8135, DeepSurv 0.7722 to 0.8043; gains also reported with target samples as small as 50
- size: Source: 27,379 SEER CRC stage I patients; target: 728 West China Hospital CRC stage I patients

---
HTML page: https://toolome.bio/tools/tsf/
JSON: https://toolome.bio/api/tools/tsf.json
All tools: https://toolome.bio/api/tools.json
