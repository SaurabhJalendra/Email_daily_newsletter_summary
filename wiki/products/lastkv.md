---
name: LastKV
description: Adobe Research + University of Wisconsin–Madison open-source Transformer architecture that replaces per-layer long-term KV caches with a shared cache derived from the final layer's KV states; reported ~90% reduction in long-context KV cache memory (36 GiB → 3.75 GiB on a 128K-context example)
type: product
---

# LastKV

> **Type**: product (Transformer architecture / KV-cache efficiency technique)
> **Authors**: Adobe Research + University of Wisconsin–Madison (Zefan Cai et al.; ICLR 2027 paper)
> **First mentioned**: 2026-12-29-morning
> **Last updated**: 2026-12-29-morning
> **Status**: active (open-source code + checkpoints; author-reported results)
> **Related**: [[adobe]], [[llm-inference-optimization]], [[long-context-scaling]], [[prompt-compression]]

## Summary

**LastKV** ("Last Layer Key-Value Cache is All You Need") is an open-source Transformer architecture from Adobe Research and the University of Wisconsin–Madison that replaces separate per-layer long-term KV caches with a **shared history made from the final layer's KV states** for completed chunks. Within each chunk, normal parallel attention proceeds as usual on layer-specific keys and values; once a chunk is complete, only the final layer's KV cache is retained and shared across layers via a learned blending mechanism that combines recent layer-specific information with shared historical information.

Authors report persistent KV storage falling to roughly **10–18% of a standard Transformer's — about a 90% reduction** on long-context workloads (headline example: 128K context, KV memory drops from ~36 GiB to ~3.75 GiB), while matching or improving results on selected long-context language and multimodal tasks across 124M / 760M / 3B / 8B parameter models. The trade-off is architectural: LastKV requires training or adapting a model for the shared-cache design, and the 90% figure refers to KV storage, not a 90% reduction in total model memory or hardware needs.

## Timeline

- **2026-12-29-morning**: **Deep Tech Stars MEDIUM top-update + daily-digest Top Story #2 — first-in-wiki concrete LastKV open-source-architecture canonical anchor cluster: (a) Adobe-Research + University-of-Wisconsin–Madison twin-author concrete attribution anchor; (b) "nearly 90% reduction in long-context KV cache memory" concrete-headline-metric canonical anchor; (c) chunked-processing + shared-final-layer-KV + learned-blending three-primitive concrete-architectural canonical anchor; (d) 124M + 760M + 3B + 8B four-scale validation canonical anchor; (e) 128K-context 36 GiB → 3.75 GiB concrete-memory-footprint canonical anchor; (f) ICLR 2027 paper + public code + model checkpoints concrete-publication-plus-reproducibility canonical anchor cluster.** See [[adobe]] + [[llm-inference-optimization]] + [[long-context-scaling]] + [[prompt-compression]] — *source: data/summaries/2026-12-29-morning.json (Deep Tech Stars MEDIUM "What is LastKV that cuts long-context KV cache by nearly 90%?"; daily-digest Top Story #2 — "LastKV, a new Transformer architecture, reduces memory needed for long conversations and documents by nearly 90%"; researchFindings.additionalContext — LastKV)*

## Key Facts

- **Authors**: Adobe Research + University of Wisconsin–Madison (Zefan Cai et al.)
- **Paper**: ICLR 2027 (project materials list paper + public code + model checkpoints)
- **Core mechanism**: Chunked attention with per-layer KV within-chunk; at chunk boundaries only the final-layer KV is retained and shared across all layers via a learned blending mechanism
- **Reported reduction**: ~82–90% of persistent KV storage (KV cache falls to 10–18% of a standard Transformer's on long contexts)
- **Headline example**: 128K context, KV memory drops from ~36 GiB to ~3.75 GiB
- **Validated scales**: 124M, 760M, 3B, 8B parameter models
- **Trade-off**: Requires training or adapting a model for the shared-cache design; the "90%" figure is KV-cache-specific, not total memory

## Open Questions

- How LastKV compares against other KV-cache compression techniques (e.g., [[prompt-compression]] approaches, O(1) KV cache on consumer GPU) at matched perplexity
- Whether frontier-scale (70B+) models retain the 90% headline when LastKV is applied
- Long-tail retrieval quality on needle-in-a-haystack benchmarks under aggressive KV sharing
- Independent reproduction beyond the author team
- Compatibility with inference engines (vLLM, SGLang, TensorRT-LLM)

## Sources

- data/summaries/2026-12-29-morning.json (Deep Tech Stars MEDIUM "What is LastKV that cuts long-context KV cache by nearly 90%?"; daily-digest Top Story #2; researchFindings.additionalContext — LastKV paper + project materials)
