---
name: LLaDA3.0-Air-Preview
description: Ant Group (Inclusion AI arm) December 2026 open-model preview — reads text and images; uses self-speculative decoding to achieve 3.27× faster end-to-end decoding than the same model running one token at a time; first-in-wiki concrete named-self-speculative-decoding productized at open-model tier
type: product
---

# LLaDA3.0-Air-Preview

> **Type**: product
> **Vendor**: [[ant-group]] (Inclusion AI arm)
> **First mentioned**: 2026-12-31-evening
> **Last updated**: 2026-12-31-evening (**Created — Deep Tech Stars MEDIUM "What is Self-Speculative Decoding that lets a model check its own work?" canonical NEW *LLaDA3.0-Air-Preview-with-self-speculative-decoding-for-3.27×-faster-end-to-end-decoding canonical anchor cluster* + concrete-self-speculative-decoding-productization canonical anchor at open-model tier + text-and-image-dual-modality canonical anchor.** Deep Tech Stars MEDIUM: *"Self-speculative decoding is a technique that enables language models to generate answers faster by predicting multiple tokens at once and checking those predictions together, aiming to reduce the time spent generating text without sacrificing output quality"* + *"Ant Group released LLaDA3.0-Air-Preview, an open model that reads text and images, utilizing self-speculative decoding to achieve 3.27x faster end-to-end decoding than the same model working one token at a time"*.)
> **Status**: preview
> **Related**: [[ant-group]], [[llada3-live]], [[ling-3-3-flash]], [[open-source-models]], [[llm-inference-optimization]]

## Summary

LLaDA3.0-Air-Preview is [[ant-group]]'s December 2026 open-model preview, released by the Inclusion AI arm, that reads **text and images** and uses **self-speculative decoding** to achieve **3.27× faster end-to-end decoding** than the same model running one token at a time. Self-speculative decoding is a single-model inference-time optimization that predicts multiple tokens at once and checks those predictions together, aiming to reduce text-generation latency without sacrificing output quality (distinct from classic speculative decoding, which requires a smaller draft model as a separate inference path).

The release matters structurally three ways: (a) productizes **self-speculative decoding at open-model tier** as a concrete speedup primitive rather than a research-tier technique — first-in-wiki concrete named-SSD open-model canonical anchor; (b) extends Ant Group's late-2026 open-weight cadence ([[llada3-live]] Dec-30-morning full-duplex speech-to-speech + [[ling-3-3-flash]] Dec-25 MIT-licensed Flash-tier) with a *concrete multimodal + inference-optimization open-model preview tier*; (c) pairs structurally with the same cycle's [[kimi-k3-2-flash]] 335B-MoE + Modal-audited-ZDR + 250+ tok/s throughput canonical anchor as *canonical late-Dec-2026 Chinese-open-weight-plus-inference-optimization canonical anchor pair*.

## Timeline

- **2026-12-31-evening**: **Created — Ant Group (Inclusion AI) releases LLaDA3.0-Air-Preview with self-speculative decoding for 3.27× faster end-to-end decoding + text + image dual modality**. Deep Tech Stars MEDIUM standalone-explainer: *"Self-speculative decoding is a technique that enables language models to generate answers faster by predicting multiple tokens at once and checking those predictions together ... Ant Group released LLaDA3.0-Air-Preview, an open model that reads text and images, utilizing self-speculative decoding to achieve 3.27x faster end-to-end decoding than the same model working one token at a time"*. First-in-wiki concrete named-self-speculative-decoding-at-open-model tier canonical anchor + concrete 3.27× decoding-speedup canonical anchor + concrete text-plus-image dual-modality open-model canonical anchor. See [[ant-group]] + [[llada3-live]] + [[ling-3-3-flash]] + [[open-source-models]] + [[llm-inference-optimization]] — *source: data/summaries/2026-12-31-evening.json (Deep Tech Stars MEDIUM "What is Self-Speculative Decoding that lets a model check its own work?")*

## Key Facts

- **Vendor**: [[ant-group]] (Inclusion AI arm)
- **Release tier**: preview
- **Modalities**: text + image input
- **Key inference-time primitive**: **self-speculative decoding** — predicts multiple tokens at once and verifies them together
- **End-to-end decoding speedup**: **3.27×** vs. the same model running one token at a time
- **Positioning**: open model (weight-availability tier not yet clarified in cycle source)

## Open Questions

- Parameter count + architecture (MoE? dense? attention mechanism?)
- License — MIT (consistent with [[ling-3-3-flash]]) or an Ant-Group-specific permissive variant
- Context window and image-input primitive detail (resolution, multi-image, interleaved)
- Hugging Face + ModelScope + GitHub distribution URLs
- Whether 3.27× speedup holds across different prompt lengths + sampling temperatures + hardware configurations
- Comparison vs other self-speculative-decoding-productizing vendors (DeepSeek, OpenAI's method combining MoE with speculative decoding — cycle 12-27-evening Deep Learning Weekly)

## Sources

- data/summaries/2026-12-31-evening.json (Deep Tech Stars MEDIUM "What is Self-Speculative Decoding that lets a model check its own work?" — Ant Group released LLaDA3.0-Air-Preview, an open model that reads text and images, utilizing self-speculative decoding to achieve 3.27x faster end-to-end decoding than the same model working one token at a time)
