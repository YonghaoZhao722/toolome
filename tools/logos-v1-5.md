# LOGOS v1.5

Alibaba Token Hub's scientific foundation model combining natural language with DNA, RNA, protein and molecule sequences for ligand design, antibody design and retrosynthesis.

- Category: [Drug discovery & molecules](https://toolome.bio/category/drug-discovery/) (also in: Protein structure & design, Genomics & DNA models)
- Website: https://huggingface.co/LOGOS-Hub/LOGOSv1.5
- Code: https://github.com/LOGOS-Hub/LOGOS-v1.5
- Paper: https://arxiv.org/abs/2612.37338 (arXiv preprint 2026)
- License: Apache-2.0 (Code Apache-2.0; weights CC-BY-4.0) — Permissive (commercial OK)
- Code license: Apache-2.0
- Weights license: weights CC-BY-4.0
- License source: https://huggingface.co/LOGOS-Hub/LOGOSv1.5/raw/main/README.md
- Pricing: Open source
- Tags: foundation-model, scientific-language-model, ligand-design, antibody-design, dna, rna, retrosynthesis, llm
- Released: 2026-12-22
- GitHub stars: 7
- Last checked: 2026-12-31

## Specs

- task: Pocket-conditioned ligand design, protein ligand-binding site identification, retrosynthesis, de novo antibody design, antigen-conditioned CDR design, material generation and scientific question answering
- input: Natural-language instructions with tagged scientific sequences, such as protein sequences, annotated binding pockets, antigens or SMILES
- output: Generated molecules, antibody sequences, binding-site residues, reactants or natural-language answers
- representation: Unified LOGOS scientific grammar with a shared vocabulary for DNA, RNA, proteins, antibodies, small molecules, chemical reactions, materials and natural language; molecules output as SMILES
- modalities: DNA, RNA, proteins, antibodies, small molecules, chemical reactions, materials, natural language
- architecture: Mixture-of-experts built on Qwen3.5-35B-A3B; approximately 35 billion total parameters and 3 billion active per token
- weights: Yes (CC-BY-4.0)

---
HTML page: https://toolome.bio/tools/logos-v1-5/
JSON: https://toolome.bio/api/tools/logos-v1-5.json
All tools: https://toolome.bio/api/tools.json
