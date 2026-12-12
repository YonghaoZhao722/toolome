# Carbon-X

Hugging Face's 14.8B DNA-and-English chat model built on Qwen3-14B: paste up to ~50 kbp of DNA and ask about variant effects, regulatory regions, organism group or sequence continuation, with explanations.

- Category: [Genomics & DNA models](https://toolome.bio/category/genomics/)
- Website: https://huggingface.co/HuggingFaceBio/Carbon-X
- License: Apache-2.0 (Apache-2.0 (weights and GGUF quantizations)) — Permissive (commercial OK)
- Code license: Apache-2.0
- Weights license: Apache-2.0 (weights and GGUF quantizations)
- License source: https://huggingface.co/HuggingFaceBio/Carbon-X#license
- Pricing: Open source
- Tags: dna-model, variant-effect, llm, chat
- Released: 2026-10-22
- Last checked: 2026-12-12

## Specs

- context: ~50 kbp of DNA (trained on 8,192-token windows, ≈49 kbp); 40,960-token context
- resolution: 6-mer DNA tokens (hybrid tokenizer: Qwen3 BPE for text)
- species: Eukaryotes (vertebrates incl. mammals, invertebrates, plants, fungi, protozoa) and prokaryotes; eukaryote-infecting viruses excluded
- tasks: Variant effect (benign vs. pathogenic), regulatory region identification, organism-group classification, sequence continuation with explanations
- params: 14.8B
- baseModel: Qwen3-14B
- corpus: ~300B tokens of DNA, biology text, English and instruction data, then SFT and RL
- weights: Yes (Hugging Face HuggingFaceBio/Carbon-X; GGUF in HuggingFaceBio/Carbon-X-GGUF)
- gpu: Single 80 GB GPU (bfloat16); GGUF Q8_0 about 16 GB
- interface: Chat model via Transformers, vLLM, llama.cpp (GGUF)

---
HTML page: https://toolome.bio/tools/carbon-x/
JSON: https://toolome.bio/api/tools/carbon-x.json
All tools: https://toolome.bio/api/tools.json
