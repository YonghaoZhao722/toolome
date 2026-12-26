# HyBioBench

Tencent agent benchmark of 19 life-science research tasks drawn from lab scientists' daily work: 13 end-to-end research projects scored against expert reference solutions (a run passes only if the primary metric and every biological sub-metric clear the expert bar) and 6 specialized tasks, run from raw data in offline containers.

- Category: [Datasets & benchmarks](https://toolome.bio/category/datasets/) (also in: Bio LLM agents & copilots)
- Website: https://hy.tencent.ai/research/hybiobench
- Code: https://github.com/Tencent-Hunyuan/HyBioBench
- License: Apache-2.0 (Tencent-authored materials under Apache-2.0 (LICENSE file); third-party datasets and model weights keep their original licenses (DATA_LICENSES.md)) — Permissive (commercial OK)
- Code license: Apache-2.0
- Weights license: third-party datasets and model weights keep their original licenses (DATA_LICENSES.md)
- License source: https://github.com/Tencent-Hunyuan/HyBioBench/blob/main/LICENSE
- Pricing: Research release
- Tags: benchmark, agents, llm-evaluation, end-to-end-research
- Released: 2026-11-30
- GitHub stars: 16
- Last checked: 2026-12-01

## Specs

- size: 19 tasks across 5 domains (microbiology/genomics, single-cell/spatial omics, protein structure/interactions, genetic variants/clinical, drug/small-molecule)
- tracks: End-to-End Research (13 tasks, pass threshold locked at expert mean minus 2 sigma) and Specialized Tasks (6: zero-shot ADMET, protein-ligand pose/affinity, complex QA with MSA, pedigree co-segregation, genetic counseling, chest X-ray)
- protocol: Offline containers (Harbor format), 8-hour limit per task, on-demand GPUs, 5 trials per task; 7 models at highest reasoning effort in a Claude Code harness with 1M context
- results: End-to-end single-run pass rate: GPT-6 Astra 78.5%, GPT-6.1 Sol 72.3%, Qwen4-Max 56.9%, Hy4 50.8%, Kimi K3.1 Pro 41.5%, DeepSeek V4.1 Flash 1017 and GLM-5.3 36.9%
- access: Blog and results public; task definitions, grading code and runtime environments to be released in stages on GitHub

---
HTML page: https://toolome.bio/tools/hybiobench/
JSON: https://toolome.bio/api/tools/hybiobench.json
All tools: https://toolome.bio/api/tools.json
