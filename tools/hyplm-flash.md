# HyPLM-Flash (Tencent Hyra)

650M-parameter protein language model trained by Tencent's Hyra 2.0 agent, with an INT8 engine embedding ~130k residues/s on one H20; ProteinGym zero-shot Spearman 0.409, tied with ESM-2 650M and ESM C 600M.

- Category: [Protein structure & design](https://toolome.bio/category/protein/) (also in: Bio LLM agents & copilots)
- Website: https://github.com/Tencent-Hunyuan/Hyra-results/tree/main/AI4Science/hyplm_flash
- Code: https://github.com/Tencent-Hunyuan/Hyra-results
- License: MIT (code MIT; FP32 weights (2.6 GB) distributed as a GitHub Release, no separate weights license stated; repo-level license Apache-2.0) — Permissive (commercial OK)
- Code license: MIT
- Weights license: FP32 weights (2.6 GB) distributed as a GitHub Release, no separate weights license stated
- License source: https://github.com/Tencent-Hunyuan/Hyra-results/blob/main/AI4Science/hyplm_flash/README.md
- Pricing: Open source
- Tags: protein-language-model, embeddings, variant-effect
- First public: 2026-11-02
- GitHub stars: 177
- Last checked: 2026-12-12

## Specs

- task: Protein embeddings, masked-LM zero-shot mutation scoring
- parameters: 650M
- weights: Yes (GitHub Release)
- interface: Python package and CLI; CUDA GPU required
- maxLength: 8,190 residues
- modalities: Protein sequence
- msa: No (single sequence)
- gpu: CUDA GPU required (Hopper such as H20/H100 recommended)

---
HTML page: https://toolome.bio/tools/hyplm-flash/
JSON: https://toolome.bio/api/tools/hyplm-flash.json
All tools: https://toolome.bio/api/tools.json
