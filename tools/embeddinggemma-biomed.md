# EmbeddingGemma for Biomedicine

Google DeepMind's open, lightweight multimodal biomedical embedding model built on EmbeddingGemma 2 (Gemma 4). Maps medical images, clinical notes, longitudinal EHRs, biomedical literature, and serialized single-cell RNA-seq profiles into a shared 768-dimensional vector space (Matryoshka 768d/512d/256d, 8,192-token context) for local search, classification, clustering, and agentic RAG.

- Category: [Clinical & biomedical LLMs](https://toolome.bio/category/clinical/) (also in: Single-cell & foundation models, Imaging & pathology)
- Website: https://developers.google.com/health-ai-developer-foundations/embeddinggemma-biomed/model-card
- Code: https://github.com/Google-Health/embeddinggemma-biomed
- License: Model weights under Health AI Developer Foundations Terms of Use and Prohibited Use Policy (auto-gated on Hugging Face, license: other); Google-Health/embeddinggemma-biomed repository code Apache-2.0 — Unknown
- Weights license: Model weights under Health AI Developer Foundations Terms of Use and Prohibited Use Policy (auto-gated on Hugging Face, license: other)
- License source: https://huggingface.co/google/embeddinggemma-biomed
- Pricing: Open source
- Tags: embeddings, multimodal, medical, single-cell, rag
- Released: 2026-12-17
- GitHub stars: 10
- Last checked: 2026-12-20

## Specs

- params: 740M unified (270M text-only; 440M text + 170M biomedical vision encoder; 300M inherited audio encoder)
- baseModel: EmbeddingGemma 2 (Gemma 4 architecture)
- modality: Input 2D/multi-view medical images, clinical text, EHRs, biomedical literature, serialized scRNA-seq profiles; output 768d embeddings (Matryoshka 768d/512d/256d)
- context: 8,192 tokens
- tasks: Multimodal clinical and literature retrieval, agentic RAG (e.g. with MedGemma 2), zero-shot classification, linear probing, single-cell and phenotype clustering
- weights: Yes (auto-gated: google/embeddinggemma-biomed; LiteRT-LM on-device bundles)

---
HTML page: https://toolome.bio/tools/embeddinggemma-biomed/
JSON: https://toolome.bio/api/tools/embeddinggemma-biomed.json
All tools: https://toolome.bio/api/tools.json
