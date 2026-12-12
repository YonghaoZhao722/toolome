# MIMIC

Polymathic AI's generative multimodal model of DNA, RNA and protein with structure, splicing, conservation and text tracks. Given any subset of modalities it generates the rest: splicing, inverse folding, binder design.

- Category: [Genomics & DNA models](https://toolome.bio/category/genomics/) (also in: Protein structure & design, RNA structure & design)
- Website: https://github.com/PolymathicAI/MIMIC
- Code: https://github.com/PolymathicAI/MIMIC
- Paper: https://arxiv.org/abs/2604.24506 (arXiv 2026)
- License: MIT (Code MIT (GitHub LICENSE); weights MIT (Hugging Face model card license: mit)) — Permissive (commercial OK)
- Code license: MIT
- Weights license: weights MIT (Hugging Face model card license: mit)
- License source: https://huggingface.co/polymathic-ai/MIMIC
- Pricing: Open source
- Tags: foundation-model, multimodal, generative, dna-model, protein-language-model, rna-structure
- Released: 2026-04-28
- GitHub stars: 47
- Last checked: 2026-12-06

## Specs

- params: ~1.25B
- architecture: Encoder-decoder transformer (20-layer encoder and 12-layer decoder, width 1536), split-track multimodal tokens, rotary positions, mixed uni/bidirectional attention, 5 register tokens
- context: Curriculum-scaled 1k to 10k tokens
- species: 6,000+ organisms (LORE)
- modalities: 26: nucleotide/amino-acid sequence, codons, splice junctions/regions, coding annotation, phyloP conservation, protein structure tokens (ESM3 VQ-VAE), DSSP, SASA, MaSIF surface features, protein abundance, RNA reactivity, natural-language text context
- training: LORE: 13M RNA transcripts, 15.5M proteins, 4B+ natural-language tokens, 6,000+ organisms
- tasks: Any-to-any embedding and generation; splicing prediction and design, inverse folding, binder design, RNA reactivity; transfer on PFMBench and mRNABench
- weights: Yes (Hugging Face polymathic-ai/MIMIC, bfloat16 safetensors)
- interface: Python package (pip install from GitHub, from mimic import load_pretrained)

---
HTML page: https://toolome.bio/tools/mimic/
JSON: https://toolome.bio/api/tools/mimic.json
All tools: https://toolome.bio/api/tools.json
