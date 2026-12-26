# CodonFM

NVIDIA BioNeMo and Arc Institute family of codon-resolution RNA foundation models (EnCodon, 80M to 5B parameters) trained on 130 million protein-coding sequences from over 20,000 species; scores synonymous and missense variant effects and gives embeddings for mRNA design, translation efficiency and expression prediction.

- Category: [RNA structure & design](https://toolome.bio/category/rna/) (also in: Genomics & DNA models)
- Website: https://huggingface.co/nvidia/CodonFM-Encodon-5B-v1
- Code: https://github.com/NVIDIA-BioNeMo/CodonFM
- Paper: https://research.nvidia.com/labs/dbr/assets/data/manuscripts/nv-codonfm-preprint.pdf (Preprint 2025)
- License: Apache-2.0 (Code Apache-2.0 (GitHub LICENSE); model weights under NVIDIA Open Model License Agreement per Hugging Face model card) — Permissive (commercial OK)
- Code license: Apache-2.0
- Weights license: model weights under NVIDIA Open Model License Agreement per Hugging Face model card
- License source: https://huggingface.co/nvidia/CodonFM-Encodon-5B-v1
- Pricing: Open source
- Tags: rna, codon, foundation-model, variant-effect, mrna-design
- Released: 2026-12-01
- GitHub stars: 105
- Last checked: 2026-12-01

## Specs

- params: EnCodon 80M, 600M, 1B, 1B-CDWT, 5B (4.85e9), 5B-CDWT
- architecture: Bidirectional masked codon language model (EnCodon); CDWT variants use codon-frequency-weighted masking
- training: 130 million protein-coding sequences from over 20,000 species; human-affecting pathogen sequences excluded
- input: Protein-coding DNA/mRNA sequence tokenised by codon; context 2,048 tokens (2,046 codons)
- output: Codon likelihoods (variant likelihood-ratio scores) and embeddings
- tasks: Synonymous/missense variant effect scoring (ClinVar, COSMIC), de novo variant prioritization, translation efficiency and protein expression prediction from frozen embeddings, codon optimization
- weights: Yes (nvidia/CodonFM collection on Hugging Face; NGC)

---
HTML page: https://toolome.bio/tools/codonfm/
JSON: https://toolome.bio/api/tools/codonfm.json
All tools: https://toolome.bio/api/tools.json
