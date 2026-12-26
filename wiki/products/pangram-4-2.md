---
name: Pangram 4.2
description: Pangram Labs' Dec 23 2026 AI-generated text detection model — improved detection of frontier models (including GPT-6.3 Astra), improved detection of challenge writing types, improved preprocessing robustness; designed for longer spans of natural-language prose
type: product
---

# Pangram 4.2

> **Type**: product (AI-generated text detection model)
> **Vendor**: Pangram Labs
> **First mentioned**: 2026-12-26-morning
> **Last updated**: 2026-12-26-morning
> **Status**: active (released Dec 23 2026)
> **Related**: [[ai-watermarking]], [[gpt-6-3-astra]], [[open-source-models]]

## Summary

**Pangram 4.2** is Pangram Labs' December 23, 2026 AI-generated text detection model, released as an update to Pangram 4.1 with (a) **improved detection of frontier models** (lower miss rates on text from current flagships including [[gpt-6-3-astra]]), (b) **improved detection of challenge writing types** (writing styles that historically evaded detectors), and (c) **improvements to preprocessing robustness**. Pangram positions the model for natural-language prose — the vendor emphasizes it is *"most reliable on longer spans of text"*. Training was built on a substantially expanded synthetic dataset drawn from recent frontier AI models.

Pangram 4.2 sits in the mid-Dec-2026 AI-text-detection-arms-race substrate alongside paired-rewriting-plus-detection launches from Slashy Labs + EcoGPT (same cycle). All reported miss-rate improvements are vendor-tier evaluations rather than independent benchmarks; mainstream caveat still applies — AI-text detectors should not be treated as definitive evidence of authorship.

## Timeline

- **2026-12-26-morning**: **First mention — TLDR AI MEDIUM top update + daily-digest Top Story #4 canonical NEW Pangram-4.2-release canonical anchor cluster**. TLDR AI MEDIUM: *"Pangram 4.2, an AI detection model, has been released with improved detection of frontier models, improved detection of challenge writing types, and improvements to preprocessing robustness. It is designed to detect AI-generated text in natural language prose and is most reliable on longer spans of text"*. researchFindings.additionalContext (Pangram 4.2): *"Pangram 4.2 is Pangram Labs' AI-generated text detection model, released December 23, 2026 ... an update to 4.1, with minor bug fixes and a substantially expanded synthetic training set built from recent frontier AI models. The update aims to keep detection effective as newer models change how generated text reads ... Pangram reports lower miss rates on some difficult examples, including text from GPT-6.3 Astra"* (Pangram model card; SiliconANGLE attribution). First-in-wiki: (a) **Pangram 4.2 named point-release canonical productization anchor at Dec-23-2026-release-date scope**; (b) **Three-primitive improvement scope — frontier-model-detection + challenge-writing-type-detection + preprocessing-robustness canonical anchor**; (c) **Concrete named-model-miss-rate attribution — "lower miss rates on text from GPT-6.3 Astra" canonical cross-vendor detection-benchmark canonical anchor** (first-in-wiki concrete AI-detector-explicitly-reports-performance-vs-named-shipped-frontier-flagship canonical anchor); (d) **"Most reliable on longer spans of text" canonical practitioner-caveat canonical anchor** on the AI-detection substrate. See [[gpt-6-3-astra]] + [[ai-watermarking]] — *source: data/summaries/2026-12-26-morning.json (TLDR AI MEDIUM "Grok 1.8 details 🤖, Anthropic bio collabs 🧬, Pangram 4.2 ✍️"; researchFindings.additionalContext — Pangram 4.2; Pangram model card + SiliconANGLE attribution)*

## Key Facts

- **Vendor**: Pangram Labs
- **Release date**: December 23, 2026
- **Predecessor**: Pangram 4.1
- **Target domain**: AI-generated text in natural-language prose
- **Reliability profile**: Most reliable on longer spans of text (vendor-stated)
- **Training**: Substantially expanded synthetic training set built from recent frontier AI models
- **Named-vendor-attributed improvement**: Lower miss rates on text from [[gpt-6-3-astra]]
- **Three-primitive improvements**: frontier-model detection + challenge-writing-type detection + preprocessing-robustness
- **Caveat**: Vendor-reported evaluations, not independent; results should not be treated as definitive evidence of authorship

## Open Questions

- Concrete miss-rate / false-positive-rate numbers vs Pangram 4.1 and other detectors
- Independent benchmark performance (not vendor-reported) across diverse writing types
- Short-span detection performance (vendor-stated limitation)
- License / API pricing / deployment surface (cloud API? on-prem?)
- Coverage across non-English natural-language prose
- Performance on paraphrased or human-edited AI-generated text (relevant given same-cycle Slashy Labs + EcoGPT rewrite-models launch)
- Whether Pangram will be independently evaluated against the Slashy Labs + EcoGPT rewrite-detection model cross-vendor

## Sources

- data/summaries/2026-12-26-morning.json (TLDR AI MEDIUM "Grok 1.8 details 🤖, Anthropic bio collabs 🧬, Pangram 4.2 ✍️"; researchFindings.additionalContext — Pangram 4.2; Pangram model card + SiliconANGLE attribution; Notable Link pangram.com/research/model-card/pangram-4-2)
