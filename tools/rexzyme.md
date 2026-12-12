# REXzyme

Reaction-to-enzyme translation model (Efficient T5, ~770M) that generates amino-acid sequences from a user-specified chemical reaction in SMILES; Colab notebook for inference.

- Category: [Protein structure & design](https://toolome.bio/category/protein/)
- Website: https://huggingface.co/AI4PD/REXzyme
- Paper: https://www.biorxiv.org/content/10.64898/2026.11.04.764151v1 (bioRxiv preprint 2026)
- License: Apache-2.0 (model card and weights Apache-2.0 on Hugging Face) — Permissive (commercial OK)
- Code license: Apache-2.0
- Weights license: model card and weights Apache-2.0 on Hugging Face
- License source: https://huggingface.co/AI4PD/REXzyme/raw/main/README.md
- Pricing: Open source
- Tags: enzyme-design, generative, reaction-conditioned, protein-language-model
- Released: 2026-11-05
- Last checked: 2026-12-02

## Specs

- task: Reaction-conditioned enzyme sequence generation (SMILES reaction -> AA sequence)
- params: ~770M (Efficient T5 Large, 48 layers, d_model 1024)
- interface: Hugging Face Transformers; Google Colab notebook
- weights: Yes (Hugging Face AI4PD/REXzyme checkpoints)
- training: RHEA reaction–enzyme pairs (card cites ~20.9M pairs / 16,011 unique reactions)

---
HTML page: https://toolome.bio/tools/rexzyme/
JSON: https://toolome.bio/api/tools/rexzyme.json
All tools: https://toolome.bio/api/tools.json
