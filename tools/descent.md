# DeSCENT

Generates reference-informed single-cell profiles from bulk RNA-seq for cancer survival prediction; on eight TCGA cohorts, average C-index improved versus a bulk-only baseline, while integrated Brier scores were mixed.

- Category: [Clinical & biomedical LLMs](https://toolome.bio/category/clinical/) (also in: Single-cell & foundation models)
- Website: https://github.com/YonghaoZhao722/DeSCENT
- Code: https://github.com/YonghaoZhao722/DeSCENT
- Paper: https://doi.org/10.1093/bioinformatics/btag810 (Bioinformatics 2026)
- DOI: 10.1093/bioinformatics/btag810
- License: MIT (The Bioinformatics article is under CC BY 4.0 (Crossref); that applies to the paper, not the code. Demo data and the scimilarity checkpoint come from separate Zenodo records.) — Permissive (commercial OK)
- Code license: MIT
- License source: https://raw.githubusercontent.com/YonghaoZhao722/DeSCENT/main/LICENSE
- Pricing: Open source
- Tags: survival-analysis, deconvolution, scrna-seq, tcga
- First public: 2026-02-28
- GitHub stars: 8
- Last checked: 2026-11-21

## Specs

- modality: Bulk RNA-seq plus a scRNA-seq reference, used to generate synthetic single-cell gene-expression profiles for survival prediction
- baseModel: ReDeconv cell-type fractions, scDiffusion (VAE fine-tuned from scimilarity annotation_model_v1; diffusion backbone and classifier trained from scratch), and multimodal survival heads
- task: Transcriptome-based cancer survival analysis
- interface: Python conda env descent, shell scripts, and a Jupyter demo notebook; archival snapshot DOI 10.5281/zenodo.22073099
- size: Evaluated on eight TCGA cohorts (README lists BRCA, COAD, HNSC, KIRC, LGG, LIHC, LUAD, STAD) with three survival models
- performance: Improved average C-index and generally improved time-dependent AUC versus a bulk-only baseline; integrated Brier score results were mixed. External validation had a higher average C-index than three baselines but was lower than internal evaluation
- access: Code on GitHub; archival snapshot DOI 10.5281/zenodo.22073099; BRCA demo data cited at Zenodo record 19182224; scimilarity checkpoint at Zenodo record 8286452

---
HTML page: https://toolome.bio/tools/descent/
JSON: https://toolome.bio/api/tools/descent.json
All tools: https://toolome.bio/api/tools.json
