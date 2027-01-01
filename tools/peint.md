# PEINT

Encoder-decoder transformer (PEINT, Protein Evolution IN Time) that models how entire protein sequences evolve over time, capturing interactions between residues instead of assuming site independence. Given a source sequence and an evolutionary time, it autoregressively generates the evolved sequence; works on raw unaligned sequences and supports variant-effect prediction and de novo design of novel functional sequences.

- Category: [Protein structure & design](https://toolome.bio/category/protein/)
- Website: https://github.com/songlab-cal/peint
- Code: https://github.com/songlab-cal/peint
- Paper: https://doi.org/10.1038/s41586-026-11370-1 (Nature 2026)
- DOI: 10.1038/s41586-026-11370-1
- License: Academic (non-commercial) (Code under UC Regents academic/non-commercial license (permits educational, research, not-for-profit use without a signed agreement; commercial use requires contacting Berkeley IPIRA); Zenodo checkpoint deposit (10.5281/zenodo.23315010) open access; uses ESM2 (esm2_t30_150M_UR50D) backbone downloaded at load time) — Non-commercial
- License source: https://api.github.com/repos/songlab-cal/peint/license
- Pricing: Open source (non-commercial)
- Tags: protein-evolution, generative, variant-effect, protein-design, transformer
- Released: 2026-12-02
- GitHub stars: 14
- Last checked: 2026-12-03

## Specs

- architecture: Encoder-decoder transformer; source sequence + evolutionary time -> autoregressive generation of evolved sequence; ESM2 (esm2_t30_150M_UR50D) backbone with trained PEINT layers; optional Flash Attention (PyTorch >=2.5)
- input: Protein sequence (raw, unaligned) and evolutionary time t
- output: Generated evolved protein sequence; sequence likelihoods; variant-effect scores (vep checkpoint)
- validation: Trained on millions of sequences across diverse protein families; wet-lab validation of designed carbonic anhydrase variants (6/20 rescued E. coli)
- interface: Python (peint package; load_model, model.generate; example notebooks)

---
HTML page: https://toolome.bio/tools/peint/
JSON: https://toolome.bio/api/tools/peint.json
All tools: https://toolome.bio/api/tools.json
