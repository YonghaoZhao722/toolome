# LingSante-3.1-flash

Ant Group inclusionAI's open-weight healthcare MoE model (560B total, 25B active, 1M context) for medical reasoning, evidence-based deep research and long-horizon medical workflows; research use, not a medical device.

- Category: [Clinical & biomedical LLMs](https://toolome.bio/category/clinical/)
- Website: https://huggingface.co/inclusionAI/LingSante-3.1-flash
- License: MIT (MIT (weights, Hugging Face model card); no separate code repository) — Permissive (commercial OK)
- Code license: MIT
- Weights license: MIT (weights, Hugging Face model card)
- License source: https://huggingface.co/inclusionAI/LingSante-3.1-flash
- Pricing: Open source
- Tags: llm, medical, reasoning, moe, agents
- Released: 2026-11-22
- Last checked: 2026-12-12

## Specs

- params: 560B total, 25B active per token (MoE)
- baseModel: Ling-3.1-flash
- architecture: Hybrid-linear MoE: 63 KDA + 9 gated MLA layers, 512 routed experts (8 active) + 1 shared
- context: 1M tokens
- modality: Text
- weights: Yes (FP8 and MXFP4 on Hugging Face and ModelScope)
- interface: Self-hosted weights; hosted API on Computrix

---
HTML page: https://toolome.bio/tools/lingsante-3-1-flash/
JSON: https://toolome.bio/api/tools/lingsante-3-1-flash.json
All tools: https://toolome.bio/api/tools.json
