# OpenScientist

Open-source AI co-scientist from WashU and Berkeley Lab (C-BRAIN) that searches literature, runs sandboxed analyses on uploaded biomedical data and writes auditable reports; can run air-gapped with local models.

- Category: [Bio LLM agents & copilots](https://toolome.bio/category/agents/)
- Website: https://www.openscientist.io/
- Code: https://github.com/openscientist-io/openscientist
- Paper: https://doi.org/10.1038/s41591-026-04808-6 (Nature Medicine 2026)
- DOI: 10.1038/s41591-026-04808-6
- License: Apache-2.0 (Code Apache-2.0 (GitHub); no model weights of its own (uses Anthropic, OpenAI, Azure, Vertex AI, Bedrock or local Ollama/vLLM/llama.cpp models); paper CC-BY-4.0) — Unknown
- Code license: Apache-2.0
- Weights license: no model weights of its own (uses Anthropic, OpenAI, Azure, Vertex AI, Bedrock or local Ollama/vLLM/llama.cpp models)
- License source: https://api.github.com/repos/openscientist-io/openscientist; https://docs.openscientist.io/getting-started/
- Pricing: Open source
- Tags: agent, co-scientist, hypothesis-generation, clinical-data, llm
- Released: 2026-11-16
- GitHub stars: 178
- Last checked: 2026-12-14

## Specs

- interface: Web app (hosted instance with account approval, or self-hosted Docker stack) and REST API
- backbone: Configurable LLM: Anthropic (Claude Code harness), OpenAI (Codex harness), Azure OpenAI/Foundry, Vertex AI, Bedrock, or local models via Ollama/vLLM/llama.cpp
- actions: Literature search, hypothesis generation, sandboxed data analysis on uploaded files (CSV, Parquet, FASTA, PDB and more), report writing with recorded provenance
- results: Five expert-evaluated biomedical case studies (Alzheimer's blood biomarkers, plasma proteomic survival model on a hidden cohort, tau/lysosomal mechanism, multiple myeloma hypotheses validated externally, blinded proteomic comparison concordant with human analysis)

---
HTML page: https://toolome.bio/tools/openscientist/
JSON: https://toolome.bio/api/tools/openscientist.json
All tools: https://toolome.bio/api/tools.json
