# Cherimoya

Compact BPNet-family sequence-to-function model with an end-to-end CLI (peak calling, training, attribution, motif discovery); ships pretrained atlases CATv1 (accessibility) and BATv1 (17,145 TF-binding models).

- Category: [Genomics & DNA models](https://toolome.bio/category/genomics/) (also in: Sequencing & variant calling)
- Website: https://github.com/jmschrei/cherimoya
- Code: https://github.com/jmschrei/cherimoya
- License: MIT (code MIT; CATv1 and BATv1 weights CC-BY-4.0) — Permissive (commercial OK)
- Code license: MIT
- Weights license: CATv1 and BATv1 weights CC-BY-4.0
- License source: https://huggingface.co/programmable-genomics/BATv1
- Pricing: Open source
- Tags: sequence-to-function, dna-model, tf-binding, chromatin-accessibility
- Released: 2026-10-30
- GitHub stars: 71
- Last checked: 2026-12-12

## Specs

- tasks: TF binding (ChIP-seq), chromatin accessibility (DNase/ATAC-seq) and other sequencing readouts from DNA sequence
- context: 2,114 bp input
- resolution: Base-resolution 1,000 bp profile plus total count
- species: Human (GRCh38) for pretrained atlases
- params: ~610K (default 9-layer model); ~46K per BATv1 model
- pretrained: CATv1: ~7,500 models on ~1,500 ENCODE DNase/ATAC-seq; BATv1: 17,145 models on 3,429 ENCODE TF ChIP-seq (1,139 targets, 183 biosamples)

---
HTML page: https://toolome.bio/tools/cherimoya/
JSON: https://toolome.bio/api/tools/cherimoya.json
All tools: https://toolome.bio/api/tools.json
