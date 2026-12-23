---
name: Dory 2.0
description: NVIDIA Nemotron Labs' Dec 2026 4B looped language model that improves accuracy through repeated inference-time loops — named small-model instance of the Looped-Transformer architecture family; first-in-wiki NVIDIA-authored named looped-language-model canonical anchor
type: product
---

# Dory 2.0

> **Type**: product (4B looped language model)
> **Vendor**: [[nvidia]] (Nemotron Labs)
> **First mentioned**: 2026-12-23-evening
> **Last updated**: 2026-12-23-evening (**TLDR MEDIUM researchFindings.missingStories canonical NEW [[dory-2]] NVIDIA-Nemotron-Labs 4B looped-language-model canonical anchor cluster + concrete "improves accuracy through repeated inference-time loops" named-mechanism canonical anchor + "alternative to simply scaling model size: spending additional inference computation to improve answers" concrete-test-time-compute-vs-model-size framing anchor**)
> **Status**: active (announced Dec 2026)
> **Related**: [[nvidia]], [[nemotron-3]], [[nemotron-4]], [[nemotron-labs-twotower]], [[cascade-3]], [[recursive-architectures]], [[openai-astra]], [[glm-5-4]], [[reasoning-models]], [[latent-space-reasoning]]

## Summary

**Dory 2.0** is [[nvidia]] Nemotron Labs' December 2026 **4B-parameter looped language model** that improves accuracy through **repeated inference-time loops**. It productizes NVIDIA's first publicly attributed looped-transformer small-model instance — a *test-time-compute-as-alternative-to-model-size-scaling* architecture that spends additional inference computation per token rather than growing parameter count.

Structurally, Dory 2.0 graduates the multi-cycle NVIDIA-Nemotron-Labs in-house-model-family canonical arc ([[nemotron-3]] + [[nemotron-4]] + [[nemotron-labs-twotower]] + [[cascade-3]]) with a *concrete named-looped-language-model canonical anchor tier at 4B-small-model scope*. It pairs cycle-structurally with [[openai-astra]]'s recurrent-depth and [[glm-5-4]]'s "runs 28 shared layers twice to refine outputs" as the *canonical late-2026 three-vendor Looped-Transformer canonical anchor cluster* — OpenAI-Astra-recurrent-depth + Zhipu-GLM-5.4-28-shared-layers-twice + NVIDIA-Nemotron-Dory-2.0-repeated-inference-time-loops.

## Timeline

- **2026-12-23-evening**: **Canonical NEW [[dory-2]] NVIDIA-Nemotron-Labs 4B looped-language-model canonical anchor cluster + "improves accuracy through repeated inference-time loops" named-mechanism canonical anchor + "alternative to simply scaling model size: spending additional inference computation to improve answers" concrete-test-time-compute-vs-model-size framing anchor**. TLDR MEDIUM researchFindings.missingStories: *"Nvidia Nemotron Labs introduced Dory2.0 4B, a language model that improves its accuracy through repeated inference-time loops"* + whyItMatters: *"It highlights an alternative to simply scaling model size: spending additional inference computation to improve answers may inform practitioners' choices about model architecture and serving costs"* (Nvidia Nemotron Labs + AI;DR attribution). First-in-wiki NVIDIA-authored named-looped-language-model canonical anchor. See [[nvidia]] + [[recursive-architectures]] + [[openai-astra]] + [[glm-5-4]] + [[cascade-3]] — *source: data/summaries/2026-12-23-evening.json (TLDR MEDIUM "Anthropic loses visibility 🤖, US chips crackdown 🚫, praising inefficiency 👩🏻‍🎨"; researchFindings.missingStories — Nvidia Nemotron Dory2.0 4B)*

## Key Facts

- **Vendor**: [[nvidia]] (Nemotron Labs)
- **Parameter count**: 4B
- **Architecture family**: Looped language model (looped-transformer / recurrent-depth variant)
- **Core mechanism**: Repeated inference-time loops to refine outputs — improves accuracy by spending more test-time compute per query
- **Positioning**: Alternative to parameter-count scaling — the compute budget is redirected from larger models to repeated inference passes on a smaller model
- **Role in Nemotron Labs family**: Small-model instance of inference-time-loop architecture; complements the [[cascade-3]] 30B/3B-active agentic-coding MoE
- **Reporting attribution**: Nvidia Nemotron Labs (announcement) + AI;DR (digest coverage)

## Open Questions

- Release form: open weights or closed weights?
- License terms and availability (Hugging Face / NVIDIA NGC / API)?
- Concrete benchmarks — on what tasks does Dory 2.0 approach larger-model performance via inference-time loops?
- Loop-count knob: is the number of inference-time loops fixed, learned, or user-configurable?
- Serving-cost math — at what loop count does Dory 2.0's test-time compute cost match a larger parameter-count baseline?
- Training data + pretraining corpus
- Positioning vs [[openai-astra]] recurrent-depth design + [[glm-5-4]] 28-layer-twice loop + academic Looped-Transformer research
- Successor cadence and relationship to the "Dory 1.0" implied by the 2.0 naming

## Sources

- data/summaries/2026-12-23-evening.json (TLDR MEDIUM "Anthropic loses visibility 🤖, US chips crackdown 🚫, praising inefficiency 👩🏻‍🎨"; researchFindings.missingStories — Nvidia Nemotron introduces Dory2.0 4B looped language model; Nvidia Nemotron Labs + AI;DR attribution)
