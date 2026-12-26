# AlphaFold Kinome

Google DeepMind model built on AlphaFold 3 that predicts which kinase phosphorylates a given serine/threonine site, ranking all candidate kinases with calibrated interaction probabilities and a site-level trust score. Kinome-wide predictions for human, mouse, fruit fly, worm, budding and fission yeast are in the AlphaFold Database.

- Category: [Proteomics & metabolomics](https://toolome.bio/category/proteomics/) (also in: Protein structure & design, Datasets & benchmarks)
- Website: https://deepmind.google/blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/
- Paper: https://storage.googleapis.com/deepmind-media/DeepMind.com/Blog/alphafold-kinome-mapping-the-internal-wiring-of-the-cell/Structure-based%20prediction%20of%20kinase%20signalling%20across%20evolution.pdf (Google DeepMind technical report (preprint) 2026)
- License: CC-BY-NC-4.0 (AlphaFold DB kinome predictions under CC BY-NC 4.0 (non-commercial); model code and weights not released yet (tech report: to be released upon peer-reviewed publication)) — Unknown
- Code license: CC-BY-NC-4.0
- License source: https://alphafold.ebi.ac.uk/
- Pricing: No cost (research use)
- Tags: kinase-substrate, phosphorylation, cell-signaling, alphafold, database
- Released: 2026-12-10
- Last checked: 2026-12-10

## Specs

- task: Kinase-substrate interaction prediction: ranks candidate Ser/Thr kinases for each phosphosite
- input: Amino acid sequences of kinase and full-length substrate plus target site (Mg2+ and ADP cofactors added automatically)
- architecture: Frozen AlphaFold 3 trunk with LoRA adapters in every layer; ensemble of 16 kinase-substrate heads (router activates 4) predicting interaction strength and uncertainty; structural heads used only in training, so inference is sequence-only
- training: Curated human and mouse kinase-substrate interactions from GPS 6.0 (PhosphoSitePlus, Phospho.ELM, BioGRID, UniProtKB, literature) plus cell-extract screens
- modalities: Kinase-substrate pairs across 6 species (human, mouse, D. melanogaster, C. elegans, S. cerevisiae, S. pombe)
- weights: No (precomputed predictions only; code and weights promised upon final publication)
- gpu: None (browse/download predictions in AlphaFold DB)
- interface: AlphaFold DB web pages and downloads; AlphaFold Kinome Science Skill for Google Antigravity

---
HTML page: https://toolome.bio/tools/alphafold-kinome/
JSON: https://toolome.bio/api/tools/alphafold-kinome.json
All tools: https://toolome.bio/api/tools.json
