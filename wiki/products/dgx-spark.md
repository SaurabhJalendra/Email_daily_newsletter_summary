---
name: DGX Spark
description: NVIDIA's personal AI supercomputer built around the GB10 Grace Blackwell chip; 64GB / 128GB unified-memory configurations, up to 1 PFLOP FP4, Sync Cluster Assistant for multi-unit pairing; validated for local open-weight inference including Sebastian Raschka's Qwen4-35B-A3B benchmark (Oct 2026 launch, Dec 2026 Raschka-validation)
type: product
---

# DGX Spark

> **Type**: product
> **Vendor**: [[nvidia]]
> **First mentioned**: 2026-10-06-morning
> **Last updated**: 2026-12-20-morning (**Ahead of AI by [[sebastian-raschka]] MEDIUM "Looped Transformers, Qwen4 on the DGX Spark, and the Open-Weight Gap" December 2026 LLM Research Roundup canonical NEW named-researcher-authored-DGX-Spark-local-inference-benchmark canonical anchor + October-2026-64GB-SKU-plus-Sync-Cluster-Assistant canonical NEW product-update-sharpening anchor cluster** — Ahead of AI MEDIUM: *"Qwen4, a 35-billion-parameter mixture-of-experts model, was released and benchmarked on the DGX Spark"*. researchFindings.additionalContext (NVIDIA DGX Spark): *"NVIDIA DGX Spark is a compact personal AI supercomputer built around the Grace Blackwell GB10 chip, intended for local AI development, inference and fine-tuning. NVIDIA lists configurations with 64 GB or 128 GB of unified memory, up to 1 petaflop of FP4 performance, and networking that can connect systems for larger workloads ... The latest relevant update is NVIDIA's October 2026 announcement of a 64 GB model and software improvements, alongside a Sync Cluster Assistant for pairing systems. In his December 2026 newsletter, Sebastian Raschka reported testing [[qwen4-35b-a3b]] on a DGX Spark: using llama.cpp with 4-bit weights and an 8K context, it generated about 55 tokens per second—roughly 4.8 times the rate he measured for Qwen3.8-27B"*. First-in-wiki: (a) **Up-to-1-petaflop-FP4 + 64GB-or-128GB-unified-memory + networking-connects-systems-for-larger-workloads canonical NEW three-primitive concrete-spec canonical anchor cluster** — productizes late-2026 as *canonical concrete-first-moment-publicly-attributed-DGX-Spark-spec-cluster substrate operator*; graduates the 10-06-morning $4,999-at-64GB-plus-two-unit-200B-parameter canonical anchor arc with a *concrete three-primitive spec canonical anchor tier at FP4-petaflop-plus-unified-memory-dual-configuration-plus-multi-unit-networking scope*; (b) **Sync Cluster Assistant canonical NEW named-multi-unit-pairing-primitive canonical anchor** — productizes October-2026 as *canonical concrete-first-moment-publicly-attributed-named-Sync-Cluster-Assistant-multi-unit-pairing-software substrate operator*; graduates the 10-06-morning two-unit-cluster canonical anchor with a *concrete named-cluster-coordination-software canonical anchor tier at DGX-Spark substrate scope*; (c) **Raschka-authored Qwen4-35B-A3B DGX-Spark benchmark canonical NEW named-researcher-authored-validation canonical anchor** — productizes mid-Dec-2026 as *canonical concrete-first-moment-named-researcher-publicly-attributes-DGX-Spark-plus-llama.cpp-plus-4-bit-weights-plus-8K-context-Qwen4-benchmark substrate operator*; first-in-wiki *concrete named-researcher-authored DGX-Spark validation canonical anchor*; (d) **"Compact systems complement rather than replace larger-scale data-center compute" canonical NEW concrete-positioning-vs-datacenter-GPU canonical framing anchor** — productizes mid-Dec-2026 as *canonical concrete-first-moment-publicly-attributed-compact-personal-AI-supercomputer-complements-not-replaces-data-center substrate operator*; graduates the multi-cycle local-deployment canonical arc with a *concrete complement-vs-replace positioning canonical anchor tier at Grace-Blackwell-GB10 chip substrate scope*; (e) **"Substantial-model experimentation possible on a developer's desk rather than requiring a cloud instance or data-center GPU" canonical NEW desk-vs-cloud-tier canonical anchor** — productizes mid-Dec-2026 as *canonical concrete-first-moment-publicly-attributed-desk-tier-substitute-for-cloud-GPU substrate operator at local-inference-and-fine-tuning scope*; status flipped from *stale* to *active* via December 2026 Raschka validation. Pairs cycle-structurally with same-cycle [[sebastian-raschka]] Dec-2026-Research-Roundup + [[qwen4-35b-a3b]] Raschka-benchmark + [[open-source-models]] 3-6-month-gap + [[anthropic]] pretraining-research-block + [[google]] [[gemini-4-helium]] (NEW) canonical anchor cluster. See [[sebastian-raschka]] this cycle + [[qwen4-35b-a3b]] this cycle + [[nvidia]] + [[ai-hardware]] + [[apple-m5]] + [[ollama]] + [[open-source-models]] this cycle — *source: data/summaries/2026-12-20-morning.json (Ahead of AI by Sebastian Raschka MEDIUM "Looped Transformers, Qwen4 on the DGX Spark, and the Open-Weight Gap"; researchFindings.additionalContext — NVIDIA DGX Spark; attribution NVIDIA DGX Spark product page + Sebastian Raschka "Good morning, Qwen4!")*)
> **Previously updated**: 2026-10-06-morning
> **Status**: active
> **Related**: [[nvidia]], [[sebastian-raschka]], [[qwen4-35b-a3b]], [[ai-hardware]], [[apple-m5]], [[ollama]]

## Summary

DGX Spark is [[nvidia]]'s compact personal AI supercomputer built around the **GB10 Grace Blackwell** chip, intended for local AI development, inference, and fine-tuning. It ships in **64GB and 128GB** unified-memory configurations with up to **1 petaflop of FP4** performance and networking that can connect systems for larger workloads. Two 64GB units can be clustered to run **200B-parameter models** locally; October 2026 added a **Sync Cluster Assistant** for multi-unit pairing. The platform targets researchers and developers who want substantial model experimentation on a desk rather than renting a cloud GPU — framed by NVIDIA as a *complement* to data-center compute, not a replacement.

In his December 2026 LLM Research Roundup, [[sebastian-raschka]] reported running [[qwen4-35b-a3b]] on a DGX Spark with llama.cpp, 4-bit weights, and an 8K context: ~55 tokens/sec, roughly **4.8×** the rate he measured for the dense Qwen3.8-27B model, with prompt processing **~2.5×** faster — concrete validation of the platform for local open-weight-MoE inference.

## Timeline

- **2026-12-20-morning**: **[[sebastian-raschka]] December 2026 LLM Research Roundup ships named-researcher-authored DGX-Spark Qwen4 benchmark** — Raschka tests [[qwen4-35b-a3b]] on DGX Spark with llama.cpp + 4-bit weights + 8K context: ~55 tokens/sec, ~4.8× Qwen3.8-27B dense rate, ~2.5× faster prompt processing. First named-researcher-tier validation of DGX Spark for local open-weight-MoE inference. Page status flipped from *stale* to *active*. — *source: data/summaries/2026-12-20-morning.json (Ahead of AI by Sebastian Raschka MEDIUM; researchFindings.additionalContext — NVIDIA DGX Spark + Qwen4)*

- **2026-10-06-morning**: **Launch** — NVIDIA ships the 64GB DGX Spark at $4,999; same GB10 Grace Blackwell chip as the 128GB SKU; two-unit cluster runs 200B-parameter models. October 2026 also introduces the Sync Cluster Assistant for multi-unit pairing. — *source: data/summaries/2026-10-06-morning.json (TLDR Hardware MEDIUM — Nvidia DGX Spark; daily-digest Tools & Products)*

## Key Facts

- **Vendor**: [[nvidia]]
- **Price (64GB SKU)**: $4,999
- **Memory configurations**: 64 GB or 128 GB unified memory
- **Chip**: GB10 Grace Blackwell
- **Compute**: up to 1 petaflop FP4
- **Clustering**: 2× 64GB units → run 200B-parameter models; Sync Cluster Assistant software for multi-unit pairing (Oct 2026)
- **Positioning**: compact personal AI supercomputer for local inference + fine-tuning + development; *complements* rather than replaces data-center compute
- **Validated workloads (Raschka, Dec 2026)**: [[qwen4-35b-a3b]] ~55 tok/sec at 4-bit on llama.cpp + 8K context (~4.8× Qwen3.8-27B dense rate)
- **Launch URL**: blogs.nvidia.com/blog/local-ai-dgx-spark-64gb-sync/

## Open Questions

- Memory bandwidth spec (reported FP4-TFLOPS but not HBM/LPDDR bandwidth)
- Comparison vs [[apple-m5]] / M5 Ultra on local-model inference tokens/sec
- Maximum cluster size beyond 2 units
- Pricing on the 128GB SKU + enterprise bulk pricing
- Software stack bundled (CUDA, TensorRT-LLM, llama.cpp support tier, Ollama integration)
- Benchmark coverage on [[ergo]] (1.1T open-weight) + [[inkling-2-small]] (594B) + other trillion-class open-weight models

## Sources

- data/summaries/2026-12-20-morning.json (Ahead of AI by Sebastian Raschka MEDIUM "Looped Transformers, Qwen4 on the DGX Spark, and the Open-Weight Gap"; researchFindings.additionalContext — NVIDIA DGX Spark + Qwen4; attribution NVIDIA DGX Spark product page + Sebastian Raschka "Good morning, Qwen4!")
- data/summaries/2026-10-06-morning.json (TLDR Hardware MEDIUM "Meta gives Muse DIY HW 🔌, Musk confirms TSMC talks 🤝, Boston Dynamics' 4-finger hand ✋" — Nvidia has launched a $4,999 DGX Spark with 64GB of memory, which can cluster with a second unit to run 200B-parameter models, and is built on the same GB10 Grace Blackwell chip as the 128GB model; daily-digest Tools & Products)
