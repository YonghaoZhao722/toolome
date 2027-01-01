# LUNA

Diffusion model that reconstructs tissue architecture from dissociated single-cell gene expression by learning spatial priors from spatial transcriptomics, generating 2D cell coordinates for cells without spatial information.

- Category: [Spatial omics](https://toolome.bio/category/spatial/) (also in: Single-cell & foundation models)
- Website: https://brbiclab.epfl.ch/projects/LUNA/
- Code: https://github.com/mlbio-epfl/LUNA
- Paper: https://doi.org/10.1038/s41592-026-03332-2 (Nature Methods 2026)
- DOI: 10.1038/s41592-026-03332-2
- License: MIT (Code MIT (LICENSE, Copyright 2025 Tingyang Yu; also stated in paper Code availability); Zenodo archive 10.5281/zenodo.21203881) — Permissive (commercial OK)
- Code license: MIT
- License source: https://raw.githubusercontent.com/mlbio-epfl/LUNA/main/LICENSE
- Pricing: Open source
- Tags: spatial-transcriptomics, diffusion, tissue-reconstruction, generative
- Released: 2026-12-01
- GitHub stars: 32
- Last checked: 2026-12-01

## Specs

- architecture: Diffusion model denoising cell coordinates conditioned on gene expression (PyTorch, PyTorch Geometric, Lightning, Hydra configs)
- input: Training: spatial transcriptomics expression matrix + cell coordinates + section labels (.csv); inference: dissociated scRNA-seq expression with the same genes
- output: Generated 2D spatial coordinates per cell (.csv)
- validation: MERFISH whole mouse brain atlas (>1.2M cells), mouse CNS scRNA-seq atlas, Slide-tags nuclei imputation, Parkinson's disease mouse model
- interface: Python (main.py with Hydra config; example notebook)

---
HTML page: https://toolome.bio/tools/luna/
JSON: https://toolome.bio/api/tools/luna.json
All tools: https://toolome.bio/api/tools.json
