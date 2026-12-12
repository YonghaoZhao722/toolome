# CheMeleon

Low-data molecular property foundation model: a Chemprop D-MPNN pretrained on ~1M PubChem molecules to predict Mordred descriptors, then fine-tuned for potency, ADMET, solubility and other properties.

- Category: [Drug discovery & molecules](https://toolome.bio/category/drug-discovery/)
- Website: https://github.com/JacksonBurns/chemeleon
- Code: https://github.com/JacksonBurns/chemeleon
- Paper: https://doi.org/10.1021/acs.jcim.6c01546 (Journal of Chemical Information and Modeling 2026)
- DOI: 10.1021/acs.jcim.6c01546
- License: MIT (code MIT; weights MIT on Zenodo) — Permissive (commercial OK)
- Code license: MIT
- Weights license: weights MIT on Zenodo
- License source: https://zenodo.org/api/records/15460715
- Pricing: Open source
- Tags: molecular-property-prediction, foundation-model, admet, low-data, chemprop
- Released: 2026-08-07
- GitHub stars: 167
- Last checked: 2026-11-07

## Specs

- architecture: Directed message-passing neural network (Chemprop) pretrained on molecular descriptors
- pretraining: ~1M PubChem molecules, ~1,600 Mordred descriptors (supervised)
- benchmarks: 58 Polaris datasets plus MoleculeACE
- interface: Chemprop >=2.2.0 CLI/Python; fingerprint script

---
HTML page: https://toolome.bio/tools/chemeleon/
JSON: https://toolome.bio/api/tools/chemeleon.json
All tools: https://toolome.bio/api/tools.json
