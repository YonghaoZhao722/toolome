# ProteinMoE

GenBio AI 16B-parameter sparse mixture-of-experts protein language model (GB.Protein-16B) activating 28% of parameters per residue for mutation effect prediction, property prediction and sequence design.

- Category: [Protein structure & design](https://toolome.bio/category/protein/)
- Website: https://huggingface.co/genbio-ai/GB.Protein-16B
- Code: https://github.com/genbio-ai/ModelGenerator
- Paper: https://doi.org/10.1038/s41592-026-03410-5 (Nature Methods 2026)
- DOI: 10.1038/s41592-026-03410-5
- License: GenBio AI Community License (Code (genbio-ai/ModelGenerator) and model weights (genbio-ai/GB.Protein-16B, GB.Protein-RAG-16B) are both under the GenBio AI Community License Agreement (non-commercial use)) — Non-commercial
- Weights license: Code (genbio-ai/ModelGenerator) and model weights (genbio-ai/GB.Protein-16B, GB.Protein-RAG-16B) are both under the GenBio AI Community License Agreement (non-commercial use)
- License source: https://github.com/genbio-ai/ModelGenerator/blob/main/LICENSE; https://huggingface.co/genbio-ai/GB.Protein-16B
- Pricing: Open source (non-commercial)
- Tags: protein-language-model, mixture-of-experts, variant-effect-prediction, protein-design, interpretability
- Released: 2026-12-15
- GitHub stars: 130
- Last checked: 2026-12-18

## Specs

- task: Protein representation learning, zero-shot and supervised mutation effect prediction, protein property prediction, structure-token and inverse-folding adaptation, and de novo sequence generation
- architecture: 16B-parameter encoder-only sparse MoE transformer (36 layers, 36 attention heads, hidden size 2304, FFN 7680, 8 experts per layer with top-2 routing activating 28% of parameters per token; context length 2048)
- input: Single amino acid sequence (masked language modeling; RAG variant GB.Protein-RAG-16B incorporates retrieved homologs)
- output: Per-residue embeddings, masked-token likelihoods, fitness scores, and adapted downstream task predictions
- results: Cuts compute by 67.7% and runs up to 3x faster than matched 16B dense baselines; achieves SOTA across >2,800 evaluation tasks and 99% of MSA-based performance on >280 DMS fitness benchmarks using single sequences (Nature Methods / model card)
- checkpoints: GB.Protein-16B, GB.Protein-RAG-16B (platform names for ProteinMoE and ProteinMoE-RAG)
- weights: Yes (Hugging Face genbio-ai/GB.Protein-16B, GenBio AI Community License)
- interface: Python package via genbio-ai/ModelGenerator (experiments/GB.Protein and experiments/GB.Protein-RAG)

---
HTML page: https://toolome.bio/tools/proteinmoe/
JSON: https://toolome.bio/api/tools/proteinmoe.json
All tools: https://toolome.bio/api/tools.json
