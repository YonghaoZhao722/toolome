# ProteinChat

UC San Diego multimodal LLM trained on 1.5M+ Swiss-Prot triplets that takes a protein amino acid sequence and answers multi-turn natural-language questions about its function.

- Category: [Protein structure & design](https://toolome.bio/category/protein/)
- Website: https://zenodo.org/records/18842943
- Paper: https://doi.org/10.1038/s41594-026-01943-z (Nature Structural & Molecular Biology 2026)
- DOI: 10.1038/s41594-026-01943-z
- License: CC-BY-4.0 (Source code archive (Zenodo 18842943) and curated training dataset (Zenodo 17694153) are both licensed CC-BY-4.0) — Permissive (commercial OK)
- Code license: CC-BY-4.0
- License source: https://zenodo.org/api/records/18842943; https://zenodo.org/api/records/17694153
- Pricing: Open source
- Tags: protein-function, multimodal-llm, protein-language-model, conversational-ai
- Released: 2026-12-17
- Last checked: 2026-12-18

## Specs

- task: Narrative and categorical protein function prediction and multi-turn interactive Q&A from amino acid sequences
- architecture: Multimodal LLM combining a protein sequence encoder, a projection adaptor, and a large language model, trained on >1,500,000 (protein, prompt, answer) triplets curated from Swiss-Prot
- input: Protein amino acid sequence and natural-language prompts
- output: Natural-language functional narratives, interactive multi-turn dialog answers, or discrete functional category predictions
- results: Outperformed GPT-4, BLASTp, Foldseek, ProtNLM and InstructProtein on textual protein function prediction in expert and automated evaluations (Nature Structural & Molecular Biology)
- interface: Python source code archive (Zenodo 18842943) and curated Swiss-Prot dataset (Zenodo 17694153)

---
HTML page: https://toolome.bio/tools/proteinchat/
JSON: https://toolome.bio/api/tools/proteinchat.json
All tools: https://toolome.bio/api/tools.json
