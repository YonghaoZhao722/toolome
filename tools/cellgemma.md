# CellGemma

Google DeepMind open language model on the Gemma 4 E4B architecture (4.5B effective parameters) that predicts how human cells respond to small-molecule, CRISPR, cytokine and clinical perturbations; genes are single dedicated tokens and pretrained expression decoders turn the ranked gene output into expression changes. Used to prioritise drugs that raise surface GPNMB on thyroid cancer cells for GPNMB CAR T killing in cell-line experiments.

- Category: [Single-cell & foundation models](https://toolome.bio/category/single-cell/) (also in: Drug discovery & molecules)
- Website: https://huggingface.co/google/cellgemma-e4b
- Paper: https://storage.googleapis.com/deepmind-media/gemma/cellgemma-report.pdf (Preprint 2026)
- License: Apache-2.0 (Apache 2.0 for the weights per the Hugging Face model card and the Google blog; research use only, not for clinical use per model card) — Permissive (commercial OK)
- Code license: Apache-2.0
- Weights license: Apache 2.0 for the weights per the Hugging Face model card and the Google blog
- License source: https://huggingface.co/google/cellgemma-e4b
- Pricing: Open source
- Tags: foundation-model, perturbation, virtual-cell, language-model, car-t
- Released: 2026-12-01
- Last checked: 2026-12-01

## Specs

- params: 8B total with per-layer embeddings, 4.5B effective (7.73B BF16 tensors in the Hugging Face checkpoint)
- architecture: Gemma 4 E4B decoder-only LM, 42 layers, 16K context, 282K vocabulary extended with 19,881 human protein-coding gene tokens; two-stage with dataset-specific MLP ExpressionDecoders
- training: Pretrained on more than 564 million single-cell profiles (about 500B tokens), fine-tuned on 10 public perturbation datasets (15,905 perturbations, 235 cell lines, 20 tissue lineages)
- input: Text prompt: perturbation (drug name, SMILES and concentration, gene knockdown, cytokine or clinical treatment) plus the baseline cell as its top 1,000 expressed genes and a mean-shift prediction
- output: Ranked residual differentially expressed genes (+GENE / -GENE), converted to expression and log-fold-change by an ExpressionDecoder
- weights: Yes (google/cellgemma-e4b on Hugging Face, with pretrained decoders for Tahoe, L1000, EmeraldBay, SciPlex, Nadig/Replogle, VCC, Norman, Parse, Dong and TISCH)
- interface: Hugging Face Transformers (AutoModelForCausalLM, bfloat16), Google Colab, Hugging Face Space demo, Google AI Studio app
- validation: 32 held-out settings across 10 datasets; only broad-coverage method to beat the population-mean baseline; prospective lab test in GPNMB-low/negative thyroid carcinoma lines (B-CPAP, IHH-4, TPC-1) with two donors' GPNMB CAR T cells; limitations: research only, predictions need lab validation

---
HTML page: https://toolome.bio/tools/cellgemma/
JSON: https://toolome.bio/api/tools/cellgemma.json
All tools: https://toolome.bio/api/tools.json
