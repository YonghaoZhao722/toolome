# TalkFold

Steers pretrained biomolecular co-folding models toward conformations described in natural language, using a language model to derive distance constraints without retraining.

- Category: [Protein structure & design](https://toolome.bio/category/protein/)
- Website: https://github.com/holymollyhao/talkfold
- Code: https://github.com/holymollyhao/talkfold
- Paper: https://arxiv.org/abs/2612.45825 (arXiv preprint 2026)
- License: Code under MIT + NO CLAUDE License (MITNC-1.0), which excludes Anthropic and Claude; no new model weights, uses upstream co-folding models under their own terms — Unknown
- Weights license: no new model weights, uses upstream co-folding models under their own terms
- License source: https://github.com/holymollyhao/talkfold/blob/main/LICENSE
- Pricing: Research release
- Tags: structure-prediction, co-folding, llm, conformational-control
- Released: 2026-12-28
- GitHub stars: 5
- Last checked: 2026-12-31

## Specs

- task: Natural-language steering of pretrained co-folding models toward requested conformations
- input: Natural-language instruction and protein sequence; the example notebook also uses an MSA
- output: Steered 3D structures ranked by model confidence
- modalities: Proteins and biomolecular complexes
- architecture: LLM translates instructions into distance clauses from an initial structure and distogram; pair representations are updated at inference while predictor weights remain frozen
- models: Boltz-2, Mol-1, Protenix, OpenDDE, OpenFold3, ESMFold2
- weights: No new weights; downloads pretrained co-folding model checkpoints
- gpu: NVIDIA GPU
- interface: Jupyter notebook; requires Linux, bubblewrap and an authenticated Codex CLI

---
HTML page: https://toolome.bio/tools/talkfold/
JSON: https://toolome.bio/api/tools/talkfold.json
All tools: https://toolome.bio/api/tools.json
