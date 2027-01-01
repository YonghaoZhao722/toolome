# MultiChat

Self-supervised heterogeneous graph attention framework that infers spatially resolved intercellular and intracellular signalling from single-cell or spatial transcriptomics plus chromatin accessibility, linking ligand-receptor activity to downstream transcription-factor regulation and two-hop relayed signals.

- Category: [Spatial omics](https://toolome.bio/category/spatial/) (also in: Single-cell & foundation models)
- Website: https://multichat.readthedocs.io/en/latest/
- Code: https://github.com/zcaiwei/MultiChat
- Paper: https://doi.org/10.1038/s41556-026-02127-z (Nature Cell Biology 2026)
- DOI: 10.1038/s41556-026-02127-z
- License: No license stated (No LICENSE file in repo and no license on PyPI; Zenodo 10.5281/zenodo.22280649 record metadata says CC-BY-4.0 but the archived v0.2.2 source contains no LICENSE file, so software terms are not confirmed) — Unknown
- License source: https://api.github.com/repos/zcaiwei/MultiChat
- Pricing: Open source
- Tags: cell-cell-communication, multiomics, graph-neural-network, spatial-transcriptomics, atac
- Released: 2026-11-30
- GitHub stars: 1
- Last checked: 2026-12-01

## Specs

- architecture: Heterogeneous graph attention network over multimodal molecular features with attention-based signalling scoring and transcriptional regulatory potential
- input: Paired or unpaired single-cell / spatial transcriptomics and chromatin accessibility (ATAC); RNA-only ligand-receptor mode
- output: Spatially resolved cell-cell communication networks, ligand-receptor-TF-target signalling paths, two-hop relayed signalling
- interface: Python package (pip install scMultiChat; Scanpy, PyTorch, PyG); optional R/Bioconductor for ATAC regulatory module

---
HTML page: https://toolome.bio/tools/multichat/
JSON: https://toolome.bio/api/tools/multichat.json
All tools: https://toolome.bio/api/tools.json
