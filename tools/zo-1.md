# Zo-1

Zo Labs single-cell perturbation-response model with no pretraining: a 0.52M-parameter retrieval-and-rescaling operator fitted in closed form in seconds on a CPU. Predicts unseen genetic and chemical perturbations, cross-context transfer and zero-shot cell lines, with a reliability head that can decline queries.

- Category: [Single-cell & foundation models](https://toolome.bio/category/single-cell/) (also in: Drug discovery & molecules)
- Website: https://huggingface.co/zolabs/zo1
- Paper: https://arxiv.org/abs/2612.04139 (arXiv 2026)
- License: Apache-2.0 (Apache-2.0 per the Hugging Face model card (code and weights in the same repo); access is gated with manual review; LICENSE file not readable without approved access) — Permissive (commercial OK)
- Code license: Apache-2.0
- Weights license: Apache-2.0 per the Hugging Face model card (code and weights in the same repo)
- License source: https://huggingface.co/zolabs/zo1
- Pricing: Open source
- Tags: perturbation, virtual-cell, retrieval, closed-form
- Released: 2026-12-02
- Last checked: 2026-12-07

## Specs

- params: 0.52M
- architecture: Kernel-weighted retrieval of measured responses to related perturbations plus a reduced-rank operator mapping them into the query context; recentred flow head for cell-level shape; count decoder; reliability head
- training: No pretraining corpus; operator fitted in closed form (about six seconds on a CPU) on each benchmark's measured perturbations (Replogle/Nadig, Systema: Adamson, Norman, K562, RPE1; Tahoe-100M)
- tasks: Unseen single-gene perturbations, cross-context genetic transfer, held-out drug-dose conditions, zero-shot cell lines
- weights: Yes (Hugging Face zolabs/zo1, safetensors per dataset and cell line; gated, manual review)
- interface: Python code in the Hugging Face repo (code/infer.py, code/train.py)
- validation: Systema benchmark (leads 14 of 16 columns), 86 of 92 paired cross-context comparisons vs a released foundation model, Tahoe-100M zero-shot split vs Arc State (0.756 vs 0.597 Pearson delta); computational benchmarks only

---
HTML page: https://toolome.bio/tools/zo-1/
JSON: https://toolome.bio/api/tools/zo-1.json
All tools: https://toolome.bio/api/tools.json
