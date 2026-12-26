# vProt

Native C++/CUDA, AMD ROCm/HIP, and Apple Silicon Metal GPU inference and serving engine for protein foundation models (part of the vBio Project). Replaces Python/PyTorch/JAX/DGL/PyRosetta stacks with resident-weight engines, whole-step CUDA/HIP Graphs, and strict IEEE FP32 parity (--exact) across RFantibody, ProteinMPNN/BoltzIF, BoltzGen, BindCraft2, Germinal, Boltz-2, and AlphaFold2.

- Category: [Protein structure & design](https://toolome.bio/category/protein/)
- Website: https://vprot.vbio.dev/
- Code: https://github.com/vbio-project/vprot
- License: Apache-2.0 (Code is licensed under Apache-2.0 (vbio-project/vprot LICENSE). vProt does not bundle, mirror, or re-license model weights; upstream checkpoints are fetched from their original hosts under their respective licenses.) — Permissive (commercial OK)
- Code license: Apache-2.0
- Weights license: Code is licensed under Apache-2.0 (vbio-project/vprot LICENSE). vProt does not bundle, mirror, or re-license model weights; upstream checkpoints are fetched from their original hosts under their respective licenses.
- License source: https://github.com/vbio-project/vprot/blob/main/LICENSE
- Pricing: Open source
- Tags: protein-design, inference-engine, cuda, structure-prediction, inverse-folding
- Released: 2026-12-23
- GitHub stars: 52
- Last checked: 2026-12-26

## Specs

- task: High-throughput GPU inference, protein design execution, and resident multi-model serving for protein structure, inverse-folding, and binder-design foundation models
- input: PDB structures, target/framework coordinates, hotspot/loop specs, or REST/Python API requests
- output: Designed protein sequences, folded/relaxed 3D structures, and confidence/scoring metrics
- modalities: Protein sequences and 3D structures (monomers, complexes, antibodies/nanobodies, binders)
- architecture: Native C++/CUDA, AMD ROCm/HIP, and Apple Silicon Metal engines with resident weights, whole-step CUDA/HIP Graphs, and virtualized GPU arenas; supports --fast (Tensor/Matrix Core/MPS) and --exact (strict IEEE FP32 parity)
- weights: Not bundled; fetched on demand from upstream model hosts under upstream licenses
- gpu: NVIDIA CUDA (Ampere sm_80 through Blackwell sm_120 / DGX Spark sm_121), AMD ROCm/HIP (gfx908, gfx90a, gfx942, gfx1100), and Apple Silicon Metal (M1-M4)
- interface: CLI (vprot run, vprot serve), Python client (VProtClient), and HTTP REST + SSE server

---
HTML page: https://toolome.bio/tools/vprot/
JSON: https://toolome.bio/api/tools/vprot.json
All tools: https://toolome.bio/api/tools.json
