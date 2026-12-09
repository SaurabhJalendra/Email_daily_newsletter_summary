---
name: Cohere Transcribe 2
description: Cohere's Dec 2026 open-weight Apache-2.0 speech-recognition family — Transcribe 2 (2B) plus Transcribe 2 Nano (450M); 14 languages, word-level timestamps, automatic language detection; vendor-reported lowest English WER of any open-weight model as of December
type: product
---

# Cohere Transcribe 2

> **Type**: product (open-weight speech-recognition family)
> **Vendor**: [[cohere]]
> **First mentioned**: 2026-12-08-evening (via [[cohere]] timeline)
> **Last updated**: 2026-12-09-morning
> **Status**: active
> **Related**: [[cohere]], [[speech-models]], [[open-source-models]], [[mai-transcribe-2-5]], [[gemini-3-5-transcribe]], [[nemotron-3-5-transcribe]], [[muse-voice-transcribe]], [[voxtral-3]], [[rime-prism]]

## Summary

Cohere Transcribe 2 is a two-model open-weight speech-recognition family released in early December 2026 under Apache 2.0: **Transcribe 2** (~2B parameters) and **Transcribe 2 Nano** (~450M parameters). The family covers 14 languages, supports automatic language detection and word-level timestamps, and is distributed via Hugging Face. Cohere reports Transcribe 2 has the **lowest English word error rate of any open-weight model as of December 2026**. The release graduates Cohere's March 2026 open-source Transcribe ASR line into a dedicated v2 generation and slots into the broader late-2026 vendor cohort for open speech models alongside [[mai-transcribe-2-5]], [[gemini-3-5-transcribe]], [[nemotron-3-5-transcribe]], [[muse-voice-transcribe]] and [[voxtral-3]].

## Timeline

- **2026-12-09-morning**: **TLDR AI MEDIUM top-update + daily-digest Top Story #3 canonicalization** — *"Cohere released Transcribe 2 and Transcribe 2 Nano, two open-weight speech recognition models under Apache 2.0. Transcribe 2 has the lowest English word error rate of any open-weight model as of December, according to Cohere"*. Reduces hosted-API dependence for multilingual transcription and extends local/private deployment options. See [[cohere]] + [[speech-models]] + [[open-source-models]] — *source: data/summaries/2026-12-09-morning.json (TLDR AI MEDIUM "Stealth GPT 6.3 🤫, Grok Bot multiplayer 🤝, Cohere Transcribe 2 🎙️")*
- **2026-12-08-evening**: Initial canonicalization via [[cohere]] + [[speech-models]] substrate — 2B + 450M-Nano two-SKU family, 14 languages, word-level timestamps, Hugging Face distribution — *source: data/summaries/2026-12-08-evening.json*

## Key Facts

- **Vendor**: [[cohere]]
- **SKUs**: Transcribe 2 (~2B) + Transcribe 2 Nano (~450M)
- **License**: Apache 2.0 (open weights)
- **Languages**: 14 (with automatic language detection)
- **Features**: word-level timestamps, auto language detection
- **Distribution**: Hugging Face
- **Vendor-reported leadership**: lowest English WER of any open-weight model as of Dec 2026

## Open Questions

- Independent WER benchmarks vs Whisper v3, [[mai-transcribe-2-5]], [[nemotron-3-5-transcribe]], [[gemini-3-5-transcribe]]?
- Streaming / low-latency inference support for voice agents?
- Hosted-API pricing on Cohere's North platform vs local-inference cost?
- Diarization / speaker-attribution support?
- Hardware footprint for the Nano model (edge-deployable on consumer GPUs?)

## Sources

- data/summaries/2026-12-09-morning.json (TLDR AI MEDIUM "Stealth GPT 6.3 🤫, Grok Bot multiplayer 🤝, Cohere Transcribe 2 🎙️")
- data/summaries/2026-12-08-evening.json (TLDR MEDIUM; AI Weekly attribution — Cohere Transcribe 2 open-weight release)
