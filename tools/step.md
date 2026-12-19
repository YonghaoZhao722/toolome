# STEP

Hybrid probabilistic and deep-learning framework that integrates histology, sequencing- and imaging-based spatial transcriptomics and single-cell or multi-omics references to map whole tissue sections at single-cell resolution, imputing unmeasured areas and omics layers (including protein) and stitching sections into 3D spatial multi-omics atlases.

- Category: [Spatial omics](https://toolome.bio/category/spatial/) (also in: Single-cell & foundation models)
- Website: https://github.com/childishHU/STEP
- Code: https://github.com/childishHU/STEP
- Paper: https://doi.org/10.1038/s41588-026-02846-x (Nature Genetics 2026)
- DOI: 10.1038/s41588-026-02846-x
- License: Apache-2.0 (Code Apache-2.0 (GitHub license); paper states source also archived on Zenodo 10.5281/zenodo.23182583) — Permissive (commercial OK)
- Code license: Apache-2.0
- License source: https://api.github.com/repos/childishHU/STEP
- Pricing: Open source
- Tags: spatial-transcriptomics, multiomics, histology, super-resolution, integration
- Released: 2026-12-02
- GitHub stars: 4
- Last checked: 2026-12-02

## Specs

- architecture: Probabilistic inference combined with deep learning; nuclei segmentation via StarDist/QuPath and CLAM tissue patches
- input: H&E histology, sequencing-based or imaging-based SRT (.h5ad), single-cell / multi-omics references (e.g. CITE-seq, IMC, snRNA-seq, inCITE-seq)
- output: Single-cell-resolution cell identities and transcriptome-wide or protein profiles across whole sections, including unsequenced regions; 2D and 3D atlases
- interface: Python package (PyTorch, torch_sparse); web app announced at stepsinglecell.top

---
HTML page: https://toolome.bio/tools/step/
JSON: https://toolome.bio/api/tools/step.json
All tools: https://toolome.bio/api/tools.json
