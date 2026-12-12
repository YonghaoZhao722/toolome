# BioReason-Pro 2

Multimodal reasoning LLM (Qwen3.5-9B with frozen ESM3 protein encoder) that predicts protein function, writing a reasoning trace, function summary and Gene Ontology terms.

- Category: [Protein structure & design](https://toolome.bio/category/protein/)
- Website: https://huggingface.co/nvidia/BioReason-Pro-2-9B-RL
- Code: https://github.com/NVIDIA-BioNeMo/BioReason-Pro-2
- License: MIT (Code MIT (GitHub API); weights OpenMDW-1.1, incl. commercial use per model card; Qwen3.5-9B backbone Apache-2.0; ESM3 open small encoder downloaded separately) — Permissive (commercial OK)
- Code license: MIT
- Weights license: weights OpenMDW-1.1, incl. commercial use per model card
- License source: https://huggingface.co/nvidia/BioReason-Pro-2-9B-RL
- Pricing: Open source
- Tags: protein-function, llm, reasoning, gene-ontology, multimodal
- Released: 2026-11-24
- GitHub stars: 8
- Last checked: 2026-12-12

## Specs

- params: ~9B (Qwen3.5-9B backbone; ESM3 encoder separate)
- architecture: Qwen3.5-9B LLM + frozen ESM3 (layer 37) protein embeddings + GO graph encoder; prompt carries GO-GPT predictions, organism, partners, optional InterPro features and structure
- training: SFT on 272,688 reasoning traces, then GRPO with an LLM-judge reward (RL checkpoint)
- input: Protein sequence (first 2,000 residues), organism; optional partners, PDB/mmCIF structure, InterPro features
- output: Reasoning trace, function summary, InterPro entries, GO terms, hypothesized interaction partners
- weights: Yes (nvidia/BioReason-Pro-2-9B-SFT and -RL on Hugging Face)
- task: Protein function prediction: reasoning trace, function summary, GO terms, interaction partners
- modalities: Protein sequence (ESM3 embeddings), optional structure (PDB/mmCIF), text context (organism, GO-GPT predictions, partners, InterPro features)
- gpu: One CUDA GPU; inference fits one 80 GB card
- interface: predict.py and evaluation scripts (vLLM)

---
HTML page: https://toolome.bio/tools/bioreason-pro-2/
JSON: https://toolome.bio/api/tools/bioreason-pro-2.json
All tools: https://toolome.bio/api/tools.json
