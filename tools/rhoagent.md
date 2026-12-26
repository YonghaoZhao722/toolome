# RhoAgent

CUHK and MIT virtual-scientist agent for programmable 3D functional RNA design, wrapping the RDiff diffusion model, AlphaFold 3, and iterative structure-evaluation filtering.

- Category: [RNA structure & design](https://toolome.bio/category/rna/) (also in: Bio LLM agents & copilots)
- Website: https://github.com/ml4bio/RhoAgent
- Code: https://github.com/ml4bio/RhoAgent
- Paper: https://doi.org/10.1038/s41587-026-03362-3 (Nature Biotechnology 2026)
- DOI: 10.1038/s41587-026-03362-3
- License: Apache-2.0 (RhoAgent code is Apache-2.0 (ml4bio/RhoAgent LICENSE); paired RDiff inference code is MIT (ml4bio/RDiff LICENSE); RDiff pretrained checkpoints distributed via Google Drive without a separate weight license stated) — Permissive (commercial OK)
- Code license: Apache-2.0
- Weights license: RDiff pretrained checkpoints distributed via Google Drive without a separate weight license stated
- License source: https://api.github.com/repos/ml4bio/RhoAgent; https://api.github.com/repos/ml4bio/RDiff
- Pricing: Open source
- Tags: rna-design, ai-scientist, diffusion-model, ribozymes, aptamers
- Released: 2026-11-19
- GitHub stars: 12
- Last checked: 2026-12-19

## Specs

- task: Autonomous programmable 3D functional RNA design (ribozymes, fluorogenic aptamers, and multi-motif FRET scaffolds) with iterative experimental feedback
- architecture: Task-oriented conversational agent orchestrating RDiff (RDiff_str 3D backbone diffusion and RDiff_seq inverse folding), AlphaFold 3 structure prediction, secondary-structure extraction, and candidate filtering
- input: RNA design task specification, secondary-structure or noncanonical base-pair constraints, functional motifs, and optional wet-lab feedback
- output: Filtered RNA sequences and 3D structural candidates ranked by self-consistency, TM-score, C1'-lDDT, and motif geometry
- results: Wet-lab validated active ribozymes at 40-70% sequence identity to wild type, up to 6x higher hovlinc ribozyme cleavage, +230% fluorogenic aptamer fluorescence, and dual-motif FRET scaffolds (Nature Biotechnology)
- weights: RDiff_seq, RDiff_str, and scaffolding checkpoints released via Google Drive (linked in ml4bio/RDiff README); requires an OpenAI-compatible LLM endpoint and AlphaFold 3
- interface: Python CLI/agent (ml4bio/RhoAgent) and RDiff inference package (ml4bio/RDiff)

---
HTML page: https://toolome.bio/tools/rhoagent/
JSON: https://toolome.bio/api/tools/rhoagent.json
All tools: https://toolome.bio/api/tools.json
