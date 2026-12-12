# LLM-bioseq-probe

API-based probe for protein and DNA sequences in LLM training data: next-amino-acid accuracy on 668 little-studied DUF-family proteins versus residue-shuffled controls, with test sets, all replies and a CLI.

- Category: [Datasets & benchmarks](https://toolome.bio/category/datasets/) (also in: Protein structure & design)
- Website: https://xinmingtu.cn/blog/2026/claude-opus-5-5-protein-sequences/
- Code: https://github.com/XinmingTu/LLM-bioseq-probe
- License: MIT (Code, test sets and model outputs under MIT (LICENSE, Copyright 2026 Xinming Tu); no model weights involved) — Permissive (commercial OK)
- Code license: MIT
- Weights license: no model weights involved
- License source: https://raw.githubusercontent.com/XinmingTu/LLM-bioseq-probe/main/LICENSE
- Pricing: Open source
- Tags: benchmark, protein-language-models, llm-evaluation, training-data, dna
- Released: 2026-11-17
- GitHub stars: 9
- Last checked: 2026-12-12

## Specs

- size: 668 proteins from 167 DUF Pfam families (5 cuts each, 6,680 questions with shuffled controls); 257 families in the extended family-size set
- scoring: Next-amino-acid accuracy on real minus residue-shuffled sequences (percentage-point gap, 95% CI)
- results: Claude Fable 5.2 54.1% vs 9.0% (+45.1); Claude Opus 5.5 +27.4; GPT, Gemini and 7 open-weight models +2.9 or less; ProGen3-3B +32.5, ESM-2 650M +7.0
- access: GitHub repo (TSV test sets, gzipped JSONL replies); probe-model CLI for Anthropic, OpenAI, Gemini, Fireworks APIs

---
HTML page: https://toolome.bio/tools/llm-bioseq-probe/
JSON: https://toolome.bio/api/tools/llm-bioseq-probe.json
All tools: https://toolome.bio/api/tools.json
