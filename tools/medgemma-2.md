# MedGemma 2

Google's second-generation open health AI models, post-trained from Gemma 4 on de-identified medical text, FHIR EHR data, radiology, histopathology, ophthalmology and dermatology images and (4B only) medical audio. Adds native tool calling for FHIR/SQL record retrieval, clinical-calculator code generation and source-grounded answers with citations; two sizes: E4B for edge/offline use and a 26B Mixture-of-Experts (about 4B active) for hospital servers.

- Category: [Clinical & biomedical LLMs](https://toolome.bio/category/clinical/) (also in: Bio LLM agents & copilots)
- Website: https://developers.google.com/health-ai-developer-foundations/medgemma
- Code: https://github.com/Google-Health/medgemma
- License: Weights under Health AI Developer Foundations Terms of Use and Prohibited Use Policy (gated on Hugging Face, license: other); Google-Health/medgemma repository code Apache-2.0 — Unknown
- Weights license: Weights under Health AI Developer Foundations Terms of Use and Prohibited Use Policy (gated on Hugging Face, license: other)
- License source: https://huggingface.co/google/medgemma-2-E4B-it
- Pricing: Open source
- Tags: llm, multimodal, medical, tool-calling, ehr
- Released: 2026-12-03
- GitHub stars: 1676
- Last checked: 2026-12-04

## Specs

- params: E4B: ~8B total incl. per-layer embeddings (4.5B effective); 26B MoE (A4B): 25.2B total, 3.8B active (8 of 128 experts + 1 shared)
- baseModel: Gemma 4 (no architecture changes; native Gemma 4 vision encoders, no MedSigLIP)
- modality: Input text + images, 3D volumes, video (+ audio for E4B); output text
- context: Validated at 128K tokens (26B architecture supports up to 256K)
- tasks: Medical VQA and report generation, FHIR/SQL EHR tool calling (MedAgentBench, AgentEHR), clinical calculations via code (MedCalc-Bench), grounded clinical QA with citations, medical dictation (E4B)
- weights: Yes (gated: google/medgemma-2-E4B-it, google/medgemma-2-26B-A4B-it)

## Comparisons

- [MedGemma 2 vs Meditron](https://toolome.bio/compare/meditron-vs-medgemma-2/)
- [MedGemma 2 vs MedGemma](https://toolome.bio/compare/medgemma-2-vs-medgemma/)

---
HTML page: https://toolome.bio/tools/medgemma-2/
JSON: https://toolome.bio/api/tools/medgemma-2.json
All tools: https://toolome.bio/api/tools.json
