# ProteinSage

Structure-constrained protein language model (650M) from Peking University and BioMap Research that incorporates AFDB-predicted residue-proximity priors via structure-guided masking and structural causal learning during pretraining while requiring only sequence inputs at inference.

- Category: [Protein structure & design](https://toolome.bio/category/protein/)
- Website: https://github.com/biomap-research/ProteinSage
- Code: https://github.com/biomap-research/ProteinSage
- Paper: https://doi.org/10.1038/s42256-026-01344-3
- DOI: 10.1038/s42256-026-01344-3
- License: GitHub repository code Apache-2.0; pretrained Hugging Face model weights (biomap-research/ProteinSage) CC-BY-NC-4.0 — Non-commercial
- Weights license: pretrained Hugging Face model weights (biomap-research/ProteinSage) CC-BY-NC-4.0
- License source: https://huggingface.co/biomap-research/ProteinSage
- Pricing: Open source (non-commercial)
- Tags: protein-language-model, foundation-model, structure-guided, embeddings
- Released: 2026-12-16
- GitHub stars: 7
- Last checked: 2026-12-20

## Specs

- params: 650M (33 layers, hidden size 1,280, 20 attention heads, GeGLU)
- modality: Input protein amino-acid sequences (AFDB structural priors used during pretraining only); output residue embeddings and attention representations
- context: 1,024 residues
- tasks: Protein representation extraction, contact-map prediction, structure-aware and general protein property prediction, metagenomic transmembrane protein screening
- weights: Yes (biomap-research/ProteinSage on Hugging Face)

---
HTML page: https://toolome.bio/tools/proteinsage/
JSON: https://toolome.bio/api/tools/proteinsage.json
All tools: https://toolome.bio/api/tools.json
