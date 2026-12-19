# Bloom (Allen Institute)

Allen Institute cell foundation model that embeds single-cell RNA and ATAC profiles into a shared 1,024-d space, trained on whole mouse brain data; inference CLI for cell embeddings.

- Category: [Single-cell & foundation models](https://toolome.bio/category/single-cell/)
- Website: https://alleninstitute.github.io/bloom-preview
- Code: https://github.com/AllenInstitute/bloom-biorxiv
- Paper: https://doi.org/10.64898/2026.11.11.765881 (bioRxiv preprint 2026)
- DOI: 10.64898/2026.11.11.765881
- License: MIT (Code MIT (repository LICENSE); model weights, reference tables and example data CC BY-NC 4.0 (README)) — Mixed (code vs weights differ)
- Code license: MIT
- Weights license: model weights, reference tables and example data CC BY-NC 4.0 (README)
- License source: https://github.com/AllenInstitute/bloom-biorxiv#license
- Pricing: Open source (non-commercial)
- Tags: foundation-model, scrna-seq, scatac-seq, multimodal, brain
- Released: 2026-11-24
- GitHub stars: 1
- Last checked: 2026-11-25

## Specs

- params: ~130M
- modality: scRNA-seq and scATAC-seq (mouse mm10; human genes via ortholog mapping)
- architecture: Tokens from gLM-encoded sequence, genomic coordinates and measured values; sequence/position/standard attention heads, Perceiver latents, mean pooling
- output: 1,024-d cell embeddings (X_bloom_rna, X_bloom_atac); attention internals
- weights: Yes (model 'hyacinth', 497 MB, public S3 bucket via bloom download)
- interface: bloom CLI (download, prepare, embed, info) and PyTorch module; CPU or GPU
- corpus: ~300,000 cells from whole mouse brain (chromatin accessibility + transcriptomics)
- species: Mouse (mm10); human input via ortholog mapping
- tasks: Cell embedding of RNA and/or ATAC profiles; cross-modality and cross-study cell matching; gene–peak attention for hypothesis generation

---
HTML page: https://toolome.bio/tools/bloom-allen/
JSON: https://toolome.bio/api/tools/bloom-allen.json
All tools: https://toolome.bio/api/tools.json
