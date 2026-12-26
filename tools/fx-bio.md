# FX-Bio

Agentic bioinformatics large language model series from The Endless Frontier (incubated at Shanghai Jiao Tong University's School of AI), post-trained via recursive self-improvement on multi-omics and computational biology workflows. FX-Bio-1215 (125B MoE, ~6B active, 512K context) covers 20+ bioinformatics subfields and powers DP Technology's Bohrium BioMaster workbench, with open weights for Fx-Bio-1031 and Fx-Bio-0913 on Hugging Face.

- Category: [Bio LLM agents & copilots](https://toolome.bio/category/agents/) (also in: Genomics & DNA models, Single-cell & foundation models)
- Website: https://huggingface.co/endless-frontic/Fx-Bio-1031
- License: Qwen Community 1.0 (Fx-Bio-1031); Apache-2.0 (Fx-Bio-0913) (Weights for Fx-Bio-1031 on Hugging Face are released under qwen-community-1.0 (base model Qwen3.8-Flash-Next); earlier Fx-Bio (0913, base DeepSeek-V4-Flash) weights are Apache-2.0; FX-Bio-1215 weights and API announced Dec 23, 2026) — Unknown
- Weights license: Weights for Fx-Bio-1031 on Hugging Face are released under qwen-community-1.0 (base model Qwen3.8-Flash-Next); earlier Fx-Bio (0913, base DeepSeek-V4-Flash) weights are Apache-2.0; FX-Bio-1215 weights and API announced Dec 23, 2026
- License source: https://huggingface.co/endless-frontic/Fx-Bio-1031/raw/main/README.md
- Pricing: Open source
- Tags: agent, bioinformatics, multi-omics, llm, open-weights
- Released: 2026-12-23
- Last checked: 2026-12-25

## Specs

- task: Autonomous bioinformatics coding, multi-omics data analysis, gene-function investigation, and experimental workflow design across 20+ subfields
- input: Bioinformatics questions, multi-omics datasets, and interactive tool-execution environments up to 512K context
- output: Executable bioinformatics code, tool calls, and verifiable analysis results
- architecture: 125B-parameter MoE (~6B active per token), 512K native context (FX-Bio-1215 and Fx-Bio-1031 post-trained on Qwen3.8-Flash-Next; Fx-Bio-0913 post-trained on DeepSeek-V4-Flash with 1M context)
- access: Open weights on Hugging Face (endless-frontic/Fx-Bio-1031, endless-frontic/Fx-Bio) and integrated into DP Technology's Bohrium BioMaster workbench

---
HTML page: https://toolome.bio/tools/fx-bio/
JSON: https://toolome.bio/api/tools/fx-bio.json
All tools: https://toolome.bio/api/tools.json
