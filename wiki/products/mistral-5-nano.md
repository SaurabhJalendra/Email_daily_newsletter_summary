---
name: Mistral 5 Nano
description: Mistral's Dec 17 2026 open-weight preview mixture-of-experts model (95.2B total / 6.7B active, 1M-token context, text + image input) jointly pretrained with NVIDIA through the Nemotron Coalition; targets high-volume cost/latency-sensitive workloads and runs on a single NVIDIA H100 or H200
type: product
---

# Mistral 5 Nano

> **Type**: product (open-weight mixture-of-experts frontier model, preview)
> **Vendor**: [[mistral]] (jointly pretrained with [[nvidia]])
> **First mentioned**: 2026-12-19-morning
> **Last updated**: 2026-12-19-morning (**TLDR AI MEDIUM top update + daily-digest Top Story #5 canonical NEW Mistral 5 Nano preview-launch anchor + concrete 95.2B-total / 6.7B-active MoE scale anchor + 1M-token context anchor + text-plus-image input multimodal anchor + "runs on a single NVIDIA H100 or H200" concrete single-GPU deployability anchor + Nemotron Coalition joint-pretraining-with-NVIDIA anchor + Ecosystem Open-Weight license anchor**. TLDR AI MEDIUM: *"Mistral has released previews of Mistral 5 Nano and Mistral 5 Flash, two open-weight models developed with Nvidia, targeting high-volume and high-capability workloads, respectively"*. researchFindings.additionalContext: *"Mistral 5 Nano is a public-preview, open-weight mixture-of-experts model with 95.2 billion total parameters and 6.7 billion active per token. Mistral says it was jointly pretrained with NVIDIA through the Nemotron Coalition, then post-trained by Mistral; it supports text and image input and a 1-million-token context window. The company targets high-volume workloads where latency and cost matter ... Nano can run on a single NVIDIA H100 or H200, making a relatively large model more practical for some teams to deploy than models requiring multi-GPU servers"*. First-in-wiki: (a) **Mistral 5 Nano canonical NEW preview-launch anchor** — productizes mid-Dec-2026 as *canonical concrete-first-moment-Mistral-publicly-ships-named-Nano-tier-open-weight-MoE-successor-to-the-Mistral-5-family substrate operator*; graduates the multi-cycle Mistral open-weight product ladder ([[ministral-3]] + Mistral Medium 3.1 + [[mistral-large-4]] + [[leanstral]] + [[robostral-navigate]] + [[shieldstral]] + [[mistral-ocr-4]] + [[voxtral-3]] + [[timestral]]) with a *concrete named-5-generation Nano-tier canonical anchor tier*; (b) **95.2B total / 6.7B active MoE concrete-scale canonical anchor + 1M-token context anchor + text-plus-image multimodal anchor** — first-in-wiki *concrete Mistral-5-family named-parameter-count + context-length + input-modality three-primitive anchor cluster*; (c) **"Runs on a single NVIDIA H100 or H200" canonical NEW single-GPU-deployability anchor** — productizes mid-Dec-2026 as *canonical concrete-first-moment-publicly-attributed-95B-class-MoE-model-fits-on-single-H100-or-H200 substrate operator*; likely durable reference-anchor for future single-GPU-deployability + practical-open-weight-deployment discussion; (d) **Nemotron Coalition joint-pretraining-with-NVIDIA canonical anchor** — productizes mid-Dec-2026 as *canonical concrete-first-moment-Mistral-publicly-attributes-named-NVIDIA-Nemotron-Coalition-joint-pretraining substrate operator* on the multi-cycle NVIDIA-Mistral collaboration arc (extends 10-07-evening Grace-Blackwell 4,000-GPU training-substrate canonical anchor into a *joint-pretraining-team-collaboration canonical anchor tier*); (e) **Ecosystem Open-Weight license anchor** — sustains the 10-30-evening Mistral Large 4 modified-MIT-style license canonical anchor at generation-N+1 substrate. See [[mistral]] this cycle + [[mistral-5-flash]] (NEW) this cycle + [[nvidia]] this cycle + [[open-source-models]] — *source: data/summaries/2026-12-19-morning.json (TLDR AI MEDIUM "Mistral 5 🚀, Inkling Interaction 👀, Perplexity for Engineering 🧑‍💻"; daily-digest Top Story #5; researchFindings.additionalContext — Mistral 5 Nano; Mistral AI announcement and documentation attribution)*)
> **Status**: active (public preview launched Dec 17 2026)
> **Related**: [[mistral]], [[mistral-5-flash]], [[mistral-large-4]], [[nvidia]], [[nemotron-3]], [[nemotron-4]], [[open-source-models]], [[ai-hardware]]

## Summary

**Mistral 5 Nano** is [[mistral]]'s December 17 2026 public-preview, open-weight **mixture-of-experts** model, released alongside its larger sibling [[mistral-5-flash]] as the first two models in the Mistral 5 generation (internal nickname "NemoChonks"). It has **95.2 billion total parameters** with **6.7 billion active per token**, supports **text and image input**, and a **1-million-token context window**. The model was **jointly pretrained with [[nvidia]] through the Nemotron Coalition** on NVIDIA's DSX AI Factory platform, then post-trained by Mistral.

The headline practitioner claim is that Nano **runs on a single NVIDIA H100 or H200** — making a ~95B-class MoE considerably more deployable than multi-GPU-required alternatives. Mistral targets high-volume workloads where latency and cost matter, under its Ecosystem Open-Weight license (modified MIT-style).

## Timeline

- **2026-12-19-morning**: **TLDR AI MEDIUM top update + daily-digest Top Story #5 canonical NEW preview-launch anchor + concrete 95.2B-total / 6.7B-active MoE scale anchor + 1M-token context + text-plus-image input + single-H100-or-H200 deployability + Nemotron Coalition joint-pretraining-with-NVIDIA + Ecosystem Open-Weight license**. TLDR AI MEDIUM: *"Mistral has released previews of Mistral 5 Nano and Mistral 5 Flash, two open-weight models developed with Nvidia, targeting high-volume and high-capability workloads, respectively"*. See [[mistral]] this cycle + [[mistral-5-flash]] (NEW) this cycle + [[nvidia]] this cycle — *source: data/summaries/2026-12-19-morning.json (TLDR AI MEDIUM "Mistral 5 🚀, Inkling Interaction 👀, Perplexity for Engineering 🧑‍💻"; researchFindings.additionalContext — Mistral 5 Nano; Mistral AI announcement and documentation)*

## Key Facts

- **Vendor**: [[mistral]] (post-training); [[nvidia]] co-pretraining (Nemotron Coalition / DSX AI Factory)
- **Launch**: Public preview, Dec 17 2026
- **Architecture**: Mixture-of-experts (MoE)
- **Parameters**: 95.2B total / 6.7B active per token
- **Context window**: 1,000,000 tokens
- **Input modalities**: Text + image
- **Hardware floor**: Single NVIDIA H100 or H200
- **Target workloads**: High-volume, latency- and cost-sensitive
- **License**: Mistral Ecosystem Open-Weight license (modified MIT-style; reporting notes revenue-threshold agreement may apply to large organizations)
- **Sibling release**: [[mistral-5-flash]] (422B total / 24B active)

## Open Questions

- Benchmark scores vs frontier peers ([[deepseek-v4-1-flash]] + [[claude-haiku-5-5]] + [[gemini-3-6-flash]] + [[gpt-6-3-astra]] + [[muse-ember]] 1.1)
- Pricing on Mistral's API vs self-hosted deployment economics
- Independent validation of the "single H100 or H200" claim across production workloads
- Fine-tuning + distillation terms for enterprise customization
- Full Nemotron Coalition partner list beyond Mistral + NVIDIA

## Sources

- data/summaries/2026-12-19-morning.json (TLDR AI MEDIUM "Mistral 5 🚀, Inkling Interaction 👀, Perplexity for Engineering 🧑‍💻"; daily-digest Top Story #5; researchFindings.additionalContext — Mistral 5 Nano; Mistral AI announcement and documentation; InfoWorld attribution)
