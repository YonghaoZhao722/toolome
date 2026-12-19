# Coatl-1

Recension's 2.9B open-weight LLM trained from scratch on text, papers, DNA, RNA, proteins, structures and single-cell data in one vocabulary. Answers questions about biological data, scores DNA and protein variants, generates sequences from descriptions and predicts protein structures.

- Category: [Genomics & DNA models](https://toolome.bio/category/genomics/) (also in: Protein structure & design, Single-cell & foundation models)
- Website: https://huggingface.co/Recension/Coatl-1
- License: Apache-2.0 (Apache-2.0 for weights, model code, tokenizer code and bundled inference engine) — Permissive (commercial OK)
- Code license: Apache-2.0
- Weights license: Apache-2.0 for weights, model code, tokenizer code and bundled inference engine
- License source: https://huggingface.co/Recension/Coatl-1#license
- Pricing: Open source
- Tags: dna-model, protein-language-model, multimodal, llm, variant-effect
- Released: 2026-12-02
- Last checked: 2026-12-05

## Specs

- params: 2.89B (40 layers, width 2,560, 5:1 GQA)
- architecture: Llama-style decoder with Wall Attention (learned forget gates, no positional encoding), QK-Norm, output gates, Peri-LN
- resolution: Case-agnostic 16,384-token BPE vocabulary shared across text and sequences
- corpus: 160B tokens: internet text 43B, DNA 32.3B, proteins 17.7B, papers 14.9B, single-cell 14.2B, perturbations 12.1B, RNA 10B, conversations 9.5B, protein structures 6.4B; then online RL
- tasks: Biology Q&A, DNA/RNA/protein likelihood scoring (ClinVar, ProteinGym, TraitGym), text-conditioned sequence generation, protein structure prediction (FoldingBench 0.433), gene-property probing, single-cell clustering
- weights: Yes (Hugging Face Recension/Coatl-1, bfloat16 ~5.8 GB)
- gpu: Fits on an 8 GB GPU (bfloat16)
- interface: Transformers (trust_remote_code), coatl-serve OpenAI-compatible server

---
HTML page: https://toolome.bio/tools/coatl-1/
JSON: https://toolome.bio/api/tools/coatl-1.json
All tools: https://toolome.bio/api/tools.json
