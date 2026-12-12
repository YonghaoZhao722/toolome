# FrontierBioML

Valen Labs benchmark of 25 long-horizon ML tasks in computational biology (antibody development, protein engineering, structural biology, binder design, functional genomics): an agent works offline for up to ~6 hours, submits a prediction script, and is scored on held-out experimental data.

- Category: [Datasets & benchmarks](https://toolome.bio/category/datasets/) (also in: Bio LLM agents & copilots, Protein structure & design)
- Website: https://www.frontierbioml.com/
- License: Public preview of 4 of 25 tasks on Harbor and Prime Intellect Environment Hub (full set on request); each task redistributes third-party data under its own licence (t01 AVIDa-hIL6 CC BY-NC 4.0 non-commercial; t09, t22, t25 CC BY 4.0); held-out labels and scorers are not released — Unknown
- License source: https://hub.harborframework.com/datasets/valenlabs/frontierbioml
- Pricing: Research release
- Tags: benchmark, agents, antibody, protein-design, functional-genomics
- Released: 2026-11-12
- Last checked: 2026-12-12

## Specs

- size: 25 tasks (4 public preview tasks: t01, t09, t22, t25)
- scoring: 0-100 per task, rescaled between a simple baseline and a perfect answer; script run twice in a grading sandbox on held-out data
- environment: Offline sandbox, 4-32 CPUs, no GPU, ~6 h wall clock
- access: Leaderboard at frontierbioml.com; preview tasks via harbor run -d valenlabs/frontierbioml and Prime Intellect Environment Hub

---
HTML page: https://toolome.bio/tools/frontierbioml/
JSON: https://toolome.bio/api/tools/frontierbioml.json
All tools: https://toolome.bio/api/tools.json
