---
name: C-RADIOv5
description: NVIDIA Dec 2026 agglomerative vision model that learns from four specialist models and emits visual features for image understanding, object detection, segmentation, and depth estimation from a single backbone; trained on >1B images
type: product
---

# C-RADIOv5

> **Type**: product
> **Vendor**: [[nvidia]]
> **First mentioned**: 2026-12-30-evening
> **Last updated**: 2026-12-30-evening
> **Status**: active
> **Related**: [[nvidia]], [[alpamayo]], [[nvidia-cosmos]], [[alphagenome-2]]

## Summary

**C-RADIOv5** is NVIDIA's December 2026 **agglomerative vision model** — a single backbone trained to distill feature representations from **four specialist teacher models** so developers can extract visual features for *image understanding, object detection, segmentation, and depth estimation* without building a separate vision encoder for every downstream task. NVIDIA says the model was trained on **over 1 billion images** and reports strong results on standard benchmarks including **ImageNet zero-shot** and **segmentation**. Positioned as a general-purpose vision foundation model for the Jetson / Cosmos / robotics substrate, C-RADIOv5 continues NVIDIA's multi-year RADIO (Reduce All Domains Into One) line toward a *single vision encoder for all downstream perception tasks*.

## Timeline

- **2026-12-30-evening**: **C-RADIOv5 canonical NEW *agglomerative vision model learning from four specialist models with four-primitive downstream-task-scope canonical anchor cluster*** — Deep Tech Stars MEDIUM: *"Nvidia has released C-RADIOv5, a vision model that can learn from four specialist models, allowing developers to extract visual features for image understanding, object detection, segmentation, and depth estimation without building separate vision encoders for every task"* + *"C-RADIOv5 has been trained on over 1 billion images and has shown promising results in various benchmarks, including ImageNet zero-shot and segmentation tasks"*. Daily-digest Top Story #3. First-in-wiki concrete NVIDIA-ships-unified-vision-foundation-model canonical anchor at *four-specialist-teacher-distillation + four-downstream-task-primitive + >1B-image-training-corpus + ImageNet-zero-shot-plus-segmentation-benchmark* canonical anchor cluster; pairs cycle-structurally with same-cycle [[microsoft]] [[smat]] (NEW) + [[google]] Gemini-code-theft + [[spacex]] [[lunarlink]] (NEW) + [[physical-intelligence]] $1.5B canonical anchor cluster. See [[nvidia]] this cycle + [[alpamayo]] + [[nvidia-cosmos]] — *source: data/summaries/2026-12-30-evening.json (Deep Tech Stars MEDIUM "What is SMAT that lets coding agents hire their own help?"; daily-digest Top Story #3; Tools & Products)*

## Key Facts

- **Vendor**: [[nvidia]]
- **Family / lineage**: RADIO (Reduce All Domains Into One) agglomerative vision model line
- **Training corpus**: over 1 billion images
- **Teacher count**: four specialist models (unnamed in cycle source)
- **Downstream tasks covered by one backbone**: image understanding + object detection + segmentation + depth estimation
- **Reported benchmarks**: ImageNet zero-shot, segmentation (specific scores not in cycle source)
- **Positioning**: general-purpose vision foundation model targeting robotics / autonomous / perception developers who otherwise train a task-specific encoder per workload

## Open Questions

- Names of the four specialist teacher models used for distillation
- Concrete benchmark numbers (ImageNet zero-shot top-1, segmentation mIoU, depth-estimation metrics)
- Comparison vs prior RADIO generations and vs DINOv2 / SAM / Depth-Anything peer vision foundation models
- Parameter count + input-resolution ceiling + latency profile on Jetson / RTX hardware
- License + availability (NGC catalog, Hugging Face weights, commercial use terms)
- Whether C-RADIOv5 is a successor to a C-RADIOv4 or a new "C-" cybersecurity-tier variant

## Sources

- data/summaries/2026-12-30-evening.json (Deep Tech Stars MEDIUM "What is SMAT that lets coding agents hire their own help?"; daily-digest Top Story #3 + Tools & Products — NVIDIA releases C-RADIOv5)
