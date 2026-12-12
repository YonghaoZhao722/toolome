# Ling-3.0-flash-Sante

Ant Group inclusionAI's open-weight healthcare MoE model (124B total, 5.1B active, 256K context) for medical reasoning, evidence synthesis and tool-using research agents; research use, not a medical device.

- Category: [Clinical & biomedical LLMs](https://toolome.bio/category/clinical/)
- Website: https://huggingface.co/inclusionAI/Ling-3.0-flash-Sante
- License: MIT (MIT (weights, Hugging Face model card); no separate code repository) — Permissive (commercial OK)
- Code license: MIT
- Weights license: MIT (weights, Hugging Face model card)
- License source: https://huggingface.co/inclusionAI/Ling-3.0-flash-Sante
- Pricing: Open source
- Tags: llm, medical, reasoning, moe
- Released: 2026-10-22
- Last checked: 2026-12-12

## Specs

- params: 124B total, 5.1B active per token (MoE)
- baseModel: Ling-3.0-flash
- architecture: Hybrid-linear MoE: Kimi Delta Attention, gated MLA, sparse MoE layers
- context: 256K tokens
- modality: Text
- weights: Yes (Hugging Face and ModelScope inclusionAI/Ling-3.0-flash-Sante)
- interface: SGLang OpenAI-compatible server; hosted API on Vercel AI Gateway

---
HTML page: https://toolome.bio/tools/ling-3-0-flash-sante/
JSON: https://toolome.bio/api/tools/ling-3-0-flash-sante.json
All tools: https://toolome.bio/api/tools.json
