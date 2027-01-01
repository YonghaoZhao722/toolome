# Devo

Arc Institute and Stanford flow-matching world model of cell state that rolls single-cell expression forward through development, knockouts, morphogens and disease, with optional spatial context.

- Category: [Single-cell & foundation models](https://toolome.bio/category/single-cell/) (also in: Spatial omics)
- Website: https://github.com/siyuh/Devo
- Code: https://github.com/siyuh/Devo
- Paper: https://doi.org/10.64898/2026.12.13.773672 (bioRxiv preprint 2026)
- DOI: 10.64898/2026.12.13.773672
- License: MIT (Code MIT (siyuh/Devo LICENSE); analysis repo zhoujt1994/devo_paper has no license file; no pretrained checkpoints found in either repository (training and sampling scripts provided)) — Permissive (commercial OK)
- Code license: MIT
- Weights license: no pretrained checkpoints found in either repository (training and sampling scripts provided)
- License source: https://api.github.com/repos/siyuh/Devo; https://api.biorxiv.org/details/biorxiv/10.64898/2026.12.13.773672
- Pricing: Open source
- Tags: virtual-cell, perturbation, development, flow-matching, spatial
- Released: 2026-12-14
- GitHub stars: 5
- Last checked: 2026-12-15

## Specs

- task: Multi-step prediction of single-cell state transitions under stage, knockout, morphogen, drug or disease conditions (autoregressive rollout)
- architecture: Conditional flow-matching Transformer with separate source-cell, source-context and target-condition inputs; optional latent codec (autoencoder or PCA) and spatial-neighbourhood conditioning
- input: Source single-cell expression profiles plus text or numeric target condition; optional spatial neighbourhood vector
- output: Generated single-cell expression profiles for the target condition
- training: 1.76M cells from zebrafish, mouse and human embryos; system-specific models for organoids, morphogen screens, zebrafish knockout atlases, MERFISH mouse brain aging and lung cancer progression
- results: Keeps most single-step accuracy over up to 18 rollout steps on held-out developmental stages, where STATE loses about a third and CellFlow nearly all (authors' report)
- weights: No pretrained checkpoints released (repositories provide training and sampling code)
- interface: Python package (PyTorch; sampling needs a CUDA GPU)

---
HTML page: https://toolome.bio/tools/devo/
JSON: https://toolome.bio/api/tools/devo.json
All tools: https://toolome.bio/api/tools.json
