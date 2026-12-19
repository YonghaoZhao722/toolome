# dEVA

Design by EVolutionary Algorithm: multi-objective genetic-algorithm protein design that scores sequence proposals on several objectives (e.g. LigandMPNN sequence likelihood plus Metal3D-Cat catalytic-metal probability) and returns the Pareto front; used for zero-shot design of a de novo dizinc metalloenzyme without a natural template.

- Category: [Protein structure & design](https://toolome.bio/category/protein/)
- Website: https://github.com/gelnesr/dEVA
- Code: https://github.com/gelnesr/dEVA
- Paper: https://www.science.org/doi/10.1126/science.aej3009 (Science 2026)
- License: MIT (code MIT (GitHub gelnesr/dEVA and ProteinDesignLab/dEVA); Metal3D-Cat checkpoint licensing not stated in fetched sources) — Permissive (commercial OK)
- Code license: MIT
- License source: https://api.github.com/repos/gelnesr/dEVA
- Pricing: Open source
- Tags: protein-design, enzyme-design, metalloprotein, genetic-algorithm, ligandmpnn
- Released: 2026-11-19
- GitHub stars: 28
- Last checked: 2026-11-20

## Specs

- task: Multi-objective sequence design on a fixed or flexible backbone; any sequence/structure score can be an objective
- interface: Python CLI (python run.py -c config.yml --models seq_model …)

---
HTML page: https://toolome.bio/tools/deva/
JSON: https://toolome.bio/api/tools/deva.json
All tools: https://toolome.bio/api/tools.json
