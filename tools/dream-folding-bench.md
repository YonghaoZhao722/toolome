# Dream-Folding-Bench

Google and UMD benchmark asking general-purpose coding agents to fold CASP16 and CASP12 proteins without any neural network, in open-book and closed-book settings, scored by GDT_TS, TM-score and lDDT.

- Category: [Datasets & benchmarks](https://toolome.bio/category/datasets/) (also in: Protein structure & design, Bio LLM agents & copilots)
- Website: https://zhengkid.github.io/dream-folding-bench/
- Code: https://github.com/google-research/dream-folding-bench
- Paper: https://arxiv.org/abs/2612.05675 (Preprint 2026)
- License: Apache-2.0 (Code, harness and published per-unit results Apache-2.0 (LICENSE); vendored 3Dmol.js and TMscore.cpp keep their own licenses; CASP reference structures fetched from the public CASP archive) — Permissive (commercial OK)
- Code license: Apache-2.0
- License source: https://raw.githubusercontent.com/google-research/dream-folding-bench/main/README.md
- Pricing: Open source
- Tags: benchmark, protein-structure, coding-agents, casp, llm-evaluation
- Released: 2026-12-01
- GitHub stars: 8
- Last checked: 2026-12-13

## Specs

- task: Agentic protein structure prediction from sequence with no auxiliary neural network (no structure predictor or protein language model)
- size: casp16: 53 single-chain targets, 75 evaluation units; casp12: 41 targets, 56 units
- scoring: GDT_TS primary; TM-score and lDDT also reported; missing/invalid submission scores 0; mean and SD over 3 runs
- budget: 3 hours and 1 CPU core per target, no internet, sandboxed (Landlock/seccomp or container)
- results: CASP16 open-book: Claude Fable 5.2 56.9, Gemini 4 Neon 55.3, GPT-6.2 Sol 53.3; closed-book best 24.1; AlphaFold 3 reference 85.4
- access: GitHub harness (./dfb run with Claude Code, Codex, Gemini CLI or custom agents), Docker images, published results, project page with session replays

---
HTML page: https://toolome.bio/tools/dream-folding-bench/
JSON: https://toolome.bio/api/tools/dream-folding-bench.json
All tools: https://toolome.bio/api/tools.json
