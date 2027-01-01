# Sequora

Stanford (James Zou lab) agent in which a language model drives 75 bioinformatics tools via six MCP servers and returns sequence-annotation claims tied to evidence, with confidence scores and an optional critic.

- Category: [Bio LLM agents & copilots](https://toolome.bio/category/agents/) (also in: Genomics & DNA models)
- Website: https://github.com/am12/sequora-code
- Code: https://github.com/am12/sequora-code
- Paper: https://www.biorxiv.org/content/10.64898/2026.12.18.774608v1 (bioRxiv preprint 2026)
- License: MIT (GitHub repo am12/sequora-code is MIT; downloaded reference datasets keep their own terms (the AlphaMissense table is restricted to noncommercial use); requires an Anthropic API key) — Non-commercial
- Code license: MIT
- License source: https://github.com/am12/sequora-code/blob/main/LICENSE
- Pricing: Open source
- Tags: agent, annotation, mcp-server, protein-function, biosecurity
- Released: 2026-12-21
- GitHub stars: 4
- Last checked: 2026-12-23

## Specs

- task: Evidence-linked functional annotation and question answering for DNA, RNA and protein sequences, including biosecurity screening of designed proteins
- input: A DNA, RNA or protein sequence plus a natural-language question
- output: Structured claims with claim type, confidence score and supporting evidence (alignments, database records, publications)
- architecture: Claude (Sonnet 5.5 default in code; paper mostly Sonnet 4.6) via the Claude Agent SDK orchestrating 75 tools across six local MCP servers, with an optional critic
- interface: Command line and Python; research preview site sequora.bio

---
HTML page: https://toolome.bio/tools/sequora/
JSON: https://toolome.bio/api/tools/sequora.json
All tools: https://toolome.bio/api/tools.json
