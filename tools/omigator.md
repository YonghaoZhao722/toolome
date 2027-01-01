# Omigator

Turns a plain-language request into an NCBI GEO search and checklist, then uses a decision model to rank candidate series as include, unclear, or exclude.

- Category: [Genomics & DNA models](https://toolome.bio/category/genomics/)
- Website: https://omigator.rickinto.place
- Code: https://github.com/rickintoplace/Omigator
- Paper: https://doi.org/10.5281/zenodo.19020074 (Zenodo 2026)
- DOI: 10.5281/zenodo.19020074
- License: MIT — Permissive (commercial OK)
- Code license: MIT
- License source: https://api.github.com/repos/rickintoplace/Omigator
- Pricing: Open source
- Tags: geo, dataset-discovery, llm, omics
- First public: 2026-03-14
- GitHub stars: 0
- Last checked: 2026-11-29

## Specs

- tasks: Plain-language NCBI GEO search and include / unclear / exclude triage of candidate series
- species: Any organism indexed in NCBI GEO (applied as a query filter)
- input: A short description of the desired data, or an editable GEO query and checklist
- interface: Browser app at omigator.rickinto.place; npm run eval CLI for the same core

---
HTML page: https://toolome.bio/tools/omigator/
JSON: https://toolome.bio/api/tools/omigator.json
All tools: https://toolome.bio/api/tools.json
