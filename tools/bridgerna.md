# BridgeRNA

NASA Ames bulk RNA-seq foundation model (45.6M-parameter Transformer) trained on human and mouse expression profiles including NASA spaceflight data; masked-expression pretraining gives gene expression imputation, 512-d sample embeddings and downstream prediction such as survival risk and drug sensitivity.

- Category: [Genomics & DNA models](https://toolome.bio/category/genomics/) (also in: Clinical & biomedical LLMs)
- Website: https://huggingface.co/nasa-compbio/NASA-BridgeRNA-Foundation-Model
- Code: https://github.com/nasa/AI4LS
- License: Apache-2.0 (Source code, pretrained weights and frozen Hallmark head Apache-2.0 per model card and GitHub README; third-party annotation tables keep their own terms; research use, not a clinical diagnostic) — Permissive (commercial OK)
- Code license: Apache-2.0
- Weights license: Source code, pretrained weights and frozen Hallmark head Apache-2.0 per model card and GitHub README
- License source: https://huggingface.co/nasa-compbio/NASA-BridgeRNA-Foundation-Model
- Pricing: Open source
- Tags: foundation-model, bulk-rna-seq, transformer, spaceflight, imputation
- Released: 2026-12-01
- GitHub stars: 38
- Last checked: 2026-12-02

## Specs

- params: 45,593,601
- architecture: 12-layer Transformer, 512 features, 8 heads, dense SDPA attention; learned gene identity + sinusoidal expression encoding; mean-pooled sample embeddings, scalar expression decoder
- input: 15,165 canonical genes, natural log1p(TPM); mouse via one-to-one human orthologs
- training: 640,000 training / 160,000 validation samples (NASA OSDR, ARCHS4/GEO and other public data), 15% masking, 20 epochs
- output: Imputed expression, 512-d sample embeddings, optional GTEx Hallmark head (50 predicted pathway scores)
- weights: Yes (Hugging Face, 182 MB model.pt)
- interface: Python package bridgerna (from_pretrained), Python 3.10+, PyTorch; visualization portal
- repo: nasa/AI4LS monorepo, BridgeRNA/ subdirectory

---
HTML page: https://toolome.bio/tools/bridgerna/
JSON: https://toolome.bio/api/tools/bridgerna.json
All tools: https://toolome.bio/api/tools.json
