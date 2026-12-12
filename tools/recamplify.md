# recAMPLIFY

Chandar Lab's recursive masked protein language model: a weight-tied recurrent core refines residue embeddings over several cycles, so you can spend more compute per sequence at inference without adding parameters.

- Category: [Protein structure & design](https://toolome.bio/category/protein/)
- Website: https://huggingface.co/chandar-lab/recamplify
- Code: https://github.com/chandar-lab/AMPLIFY
- Paper: https://arxiv.org/abs/2610.26747 (arXiv 2026)
- License: MIT (MIT (Hugging Face model card; AMPLIFY GitHub repo)) — Permissive (commercial OK)
- Code license: MIT
- License source: https://huggingface.co/chandar-lab/recamplify
- Pricing: Open source
- Tags: protein-language-model, embeddings, recursive-transformer
- Released: 2026-10-19
- GitHub stars: 136
- Last checked: 2026-12-12

## Specs

- task: Masked protein language modeling and residue embeddings
- params: 133M-155M (recAMPLIFY variants); AMPLIFY baselines 118M/354M
- interface: Transformers (trust_remote_code)
- weights: Yes (Hugging Face chandar-lab/recamplify, 11 checkpoints)
- code: recamplify branch of chandar-lab/AMPLIFY

---
HTML page: https://toolome.bio/tools/recamplify/
JSON: https://toolome.bio/api/tools/recamplify.json
All tools: https://toolome.bio/api/tools.json
