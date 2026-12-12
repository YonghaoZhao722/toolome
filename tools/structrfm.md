# structRFM

Open structure-guided RNA foundation model trained on 21 million sequence–structure pairs; uses pair-matching masked LM (MUSES ensemble) for secondary structure, zero-shot homology, Zfold 3D and function tasks.

- Category: [RNA structure & design](https://toolome.bio/category/rna/)
- Website: https://github.com/heqin-zhu/structRFM
- Code: https://github.com/heqin-zhu/structRFM
- Paper: https://doi.org/10.1038/s41586-026-11210-2 (Nature 2026)
- DOI: 10.1038/s41586-026-11210-2
- License: MIT (code MIT; pre-training dataset MIT (Zenodo 10.5281/zenodo.18272040); weights via GitHub Release and Hugging Face heqin-zhu/structRFM with no separate weights license stated) — Permissive (commercial OK)
- Code license: MIT
- Weights license: weights via GitHub Release and Hugging Face heqin-zhu/structRFM with no separate weights license stated
- License source: https://github.com/heqin-zhu/structRFM/blob/master/LICENSE
- Pricing: Open source
- Tags: foundation-model, rna-structure, secondary-structure, language-model
- Released: 2026-11-04
- GitHub stars: 58
- Last checked: 2026-12-12

## Specs

- task: RNA secondary/tertiary structure and function prediction from sequence
- corpus: 21 million RNA sequence–structure pairs (MUSES multi-source ensemble)
- architecture: Structure-guided masked language model (SgMLM) with pair-matching
- params: BERT-style 768-dim hidden (Hugging Face AutoModel)
- weights: Yes (GitHub Release ~300 MB; Hugging Face heqin-zhu/structRFM)
- interface: Python (pip install structRFM), Hugging Face transformers

---
HTML page: https://toolome.bio/tools/structrfm/
JSON: https://toolome.bio/api/tools/structrfm.json
All tools: https://toolome.bio/api/tools.json
