# YeastSAM

SAM-based budding-yeast segmentation that keeps mother-bud pairs together; Molecular Biology of the Cell reports more than three-fold higher accuracy on dividing cells, with a GUI and custom µSAM weights.

- Category: [Imaging & pathology](https://toolome.bio/category/imaging/)
- Website: https://github.com/YonghaoZhao722/YeastSAM
- Code: https://github.com/YonghaoZhao722/YeastSAM
- Paper: https://doi.org/10.1091/mbc.E25-09-0454 (Molecular Biology of the Cell 2026)
- DOI: 10.1091/mbc.E25-09-0454
- License: MIT (Release 1.0.1 weights have no separate license statement and are treated as covered by the repository MIT license. src/COPYRIGHT is unchanged.) — Permissive (commercial OK)
- Code license: MIT
- Weights license: Release 1.0.1 weights have no separate license statement and are treated as covered by the repository MIT license. src/COPYRIGHT is unchanged.
- License source: https://raw.githubusercontent.com/YonghaoZhao722/YeastSAM/main/LICENSE
- Pricing: Open source
- Tags: cell-segmentation, yeast, sam, microscopy
- First public: 2025-09-10
- GitHub stars: 12
- Last checked: 2026-11-21

## Specs

- dims: 2D (napari Annotator 2D and Image Series Annotator)
- modality: DIC microscopy of budding yeast, with optional smFISH image alignment
- segType: Instance segmentation of mother-bud pairs, plus CNN/U-Net mother-bud separation
- interface: Python >=3.9 conda package and yeastsam GUI (napari, Mask2Outline, Mask Editor). Custom weights: vit_b_yeast.pt is inside GitHub Release 1.0.1 fixed_cell.zip (livecell.pt in fixed_live_cell.pt.zip; Separation.pth and classification.pth in Mother-bud.Separation.zip), and can be loaded in napari, BAND, CLI, and QuPath
- weights: GitHub Release 1.0.1 (2026-03-12): vit_b_yeast.pt in fixed_cell.zip; livecell.pt in fixed_live_cell.pt.zip; Separation.pth and classification.pth in Mother-bud.Separation.zip. Docs tell users to set Custom Weights Path to vit_b_yeast.pt
- performance: More than three-fold higher accuracy on dividing cells than existing methods (MBoC abstract)
- access: Code on GitHub; documentation at https://yeastsamdoc.readthedocs.io/en/latest/; training images and masks cited at Zenodo 10.5281/zenodo.17204942

---
HTML page: https://toolome.bio/tools/yeastsam/
JSON: https://toolome.bio/api/tools/yeastsam.json
All tools: https://toolome.bio/api/tools.json
