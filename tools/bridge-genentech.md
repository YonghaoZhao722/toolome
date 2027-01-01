# BRIDGE (Genentech)

Genentech MoE language models fine-tuned to read gene, cell, molecule and Cell Painting embeddings and predict perturbation responses, screen hits, drug response and morphology.

- Category: [Drug discovery & molecules](https://toolome.bio/category/drug-discovery/) (also in: Single-cell & foundation models)
- Website: https://huggingface.co/collections/Genentech/bridge-6b21c9bfe303828ac5e28b2b
- License: CC-BY-NC-ND-4.0 (BRIDGE weights, adapters and inference code CC BY-NC-ND 4.0 (non-commercial academic research); base backbones DeepSeek-V4-Flash (MIT) and Qwen3.5 (Apache-2.0)) — Non-commercial
- Code license: CC-BY-NC-ND-4.0
- Weights license: BRIDGE weights, adapters and inference code CC BY-NC-ND 4.0 (non-commercial academic research)
- License source: https://huggingface.co/Genentech/BRIDGE-qwen3.5-122B-A10B
- Pricing: Open source (non-commercial)
- Tags: perturbation, multimodal-llm, cell-painting, drug-response, mixture-of-experts
- Released: 2026-12-15
- Last checked: 2026-12-16

## Specs

- task: 41 structured biology prediction tasks in 7 domains: genetic perturbation responses, functional-genomic screens, chemical transcriptomics, cellular morphology, drug response (GDSC/PRISM), in vivo mouse brain knockouts, curated gene-set knowledge
- architecture: Full-parameter fine-tuned MoE LLMs (DeepSeek-V4-Flash 284B; Qwen3.5-122B-A10B) with 6-layer Perceiver-resampler modality encoders and regression decoders
- input: Text prompt plus precomputed embeddings: SCimilarity cells, BPMF genes, GNEprop molecules, DINO or JUMP Cell Painting profiles
- output: Text answers (rankings, labels, gene lists) or predicted JUMP morphology / GNEprop embeddings
- results: Domain-balanced core score (0-100): Qwen3.5-122B 79.4, DSV4-Flash 77.9, DSV4-Flash-thinking 76.7 (model card)
- checkpoints: BRIDGE-dsv4-flash, BRIDGE-dsv4-flash-thinking, BRIDGE-qwen3.5-122B-A10B
- weights: Yes (Hugging Face, CC BY-NC-ND 4.0)
- hardware: One node with 8x B200 or 8x H200
- interface: bridge_inference package (vLLM 0.22.1 or transformers) shipped in each model repo

---
HTML page: https://toolome.bio/tools/bridge-genentech/
JSON: https://toolome.bio/api/tools/bridge-genentech.json
All tools: https://toolome.bio/api/tools.json
