# STED-FM

Self-supervised Vision Transformer (ViT) foundation model for super-resolution STED fluorescence microscopy from the Flavie Lavoie-Cardinal Lab (Université Laval). Pretrained via masked autoencoding on nearly 1 million STED images to support clustering, image retrieval, classification, segmentation, denoising, restoration, and automated microscope control.

- Category: [Imaging & pathology](https://toolome.bio/category/imaging/)
- Website: https://flclab.github.io/stedfm/
- Code: https://github.com/FLClab/STED-FM
- Paper: https://doi.org/10.1038/s41592-026-03358-6 (Nature Methods 2026)
- DOI: 10.1038/s41592-026-03358-6
- License: CC-BY-NC-4.0 (GitHub repository FLClab/STED-FM LICENSE is CC-BY-NC-4.0 (Attribution-NonCommercial 4.0); Zenodo code archive (21897672) and 1M-image STED-FM dataset (15608143) are CC-BY-4.0) — Non-commercial
- Code license: CC-BY-NC-4.0
- License source: https://github.com/FLClab/STED-FM/blob/main/LICENSE
- Pricing: Open source (non-commercial)
- Tags: foundation-model, microscopy, sted, super-resolution, vit
- Released: 2026-12-02
- GitHub stars: 14
- Last checked: 2026-12-22

## Specs

- modality: Super-resolution stimulated emission depletion (STED) fluorescence microscopy images
- architecture: Vision Transformer (ViT-S) pretrained with Masked Autoencoding (MAE) in PyTorch Lightning
- tasks: Representation learning, unsupervised clustering, image and patch retrieval, classification, segmentation, denoising/restoration, and automated microscope control
- corpus: Nearly 1 million STED microscopy images (publicly released on Zenodo record 15608143)
- interface: Python / PyTorch Lightning package and Google Colab notebook

---
HTML page: https://toolome.bio/tools/sted-fm/
JSON: https://toolome.bio/api/tools/sted-fm.json
All tools: https://toolome.bio/api/tools.json
