# THREADS

Mahmood lab slide encoder that turns CONCH v1.5 patch embeddings of H&E whole-slide images into 1,024-d slide embeddings, pretrained by aligning morphology with RNA-seq or DNA panel profiles.

- Category: [Imaging & pathology](https://toolome.bio/category/imaging/) (also in: Clinical & biomedical LLMs)
- Website: https://huggingface.co/MahmoodLab/threads
- Code: https://github.com/mahmoodlab/threadsmodel
- Paper: https://doi.org/10.1038/s43018-026-01252-w (Nature Cancer 2026)
- DOI: 10.1038/s43018-026-01252-w
- License: CC-BY-NC-ND-4.0 (Code CC-BY-NC-ND-4.0 (repository LICENSE); weights CC-BY-NC-ND-4.0, gated on Hugging Face (registration and terms required); RNA and DNA encoders used in pretraining are not released) — Unknown
- Code license: CC-BY-NC-ND-4.0
- Weights license: weights CC-BY-NC-ND-4.0, gated on Hugging Face (registration and terms required)
- License source: https://github.com/mahmoodlab/threadsmodel#license-and-terms-of-use
- Pricing: Open source (non-commercial)
- Tags: pathology, foundation-model, whole-slide-image, oncology, multimodal
- Released: 2026-11-20
- GitHub stars: 1
- Last checked: 2026-12-12

## Specs

- modality: H&E whole-slide images (CONCH v1.5 patch embeddings, 512 px patches at 20x)
- training: MBTG-47K: 47,171 H&E WSIs from 39 organs (MGH, DFCI/BWH, GTEx, TCGA) paired with bulk RNA-seq (26,615) or targeted DNA panel (20,556)
- output: 1,024-dimensional slide (or patient) embedding; attention scores
- evaluation: 107 oncology tasks from 35 cohorts (subtyping, mutation, IHC, prognosis, treatment response); 95 public task splits via Patho-Bench
- dims: 2D (whole-slide images)
- segType: N/A (slide-level embedding model)
- interface: Python package threadsmodel (pip install from GitHub); weights via hf_hub:MahmoodLab/threads

---
HTML page: https://toolome.bio/tools/threads/
JSON: https://toolome.bio/api/tools/threads.json
All tools: https://toolome.bio/api/tools.json
