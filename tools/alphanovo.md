# AlphaNovo

Mann Lab discovery engine coupling bidirectional transformer de novo peptide sequencing to database search, adding peptides the reference cannot explain so search engines find sequences missing from databases.

- Category: [Proteomics & metabolomics](https://toolome.bio/category/proteomics/)
- Website: https://github.com/MannLabs/alphanovo
- Code: https://github.com/MannLabs/alphanovo
- Paper: https://www.biorxiv.org/content/10.64898/2026.12.17.774742 (bioRxiv preprint 2026)
- License: Apache-2.0 (Code and model weights are Apache-2.0 (GitHub README and Hugging Face model card); demo spectra are CC BY 4.0) — Permissive (commercial OK)
- Code license: Apache-2.0
- Weights license: Code and model weights are Apache-2.0 (GitHub README and Hugging Face model card)
- License source: https://github.com/MannLabs/alphanovo#license
- Pricing: Open source
- Tags: de-novo, mass-spec, proteomics, transformer, immunopeptidomics
- Released: 2026-12-18
- GitHub stars: 12
- Last checked: 2026-12-23

## Specs

- task: De novo peptide sequencing and discovery of peptides absent from reference databases, extending DIA-NN (DIA) and FragPipe (DDA) searches
- input: Thermo raw, mzML or MGF MS/MS files
- output: Predicted peptide sequences with calibrated confidence scores; expanded FASTA databases and search results
- architecture: Transformer with a shared spectrum encoder and two decoders reading from the N and C termini, beam search and a confidence head
- weights: Yes (alphanovo.ckpt, 1.1 GB, Hugging Face MannLabs/alphanovo)
- interface: Python package (pip install alphanovo), CLI alphanovo-inference

---
HTML page: https://toolome.bio/tools/alphanovo/
JSON: https://toolome.bio/api/tools/alphanovo.json
All tools: https://toolome.bio/api/tools.json
