---
name: Gemini Transcribe 1
description: Google's Dec 2026 speech-to-text model for recordings up to 8 hours; companion Gemini Transcribe Live 1 real-time variant ranks first for streaming accuracy on Voice Arena
type: product
---

# Gemini Transcribe 1

> **Type**: product
> **First mentioned**: 2026-12-12-morning
> **Last updated**: 2026-12-12-morning
> **Status**: active
> **Related**: [[google]], [[gemini]], [[gemini-transcribe-live-1]], [[gemini-4-live]], [[gemini-4-live-translate]], [[gemini-3-5-transcribe]], [[speech-models]], [[canto-2]], [[cohere-transcribe-2]]

## Summary

Gemini Transcribe 1 is Google's December 2026 speech-to-text (STT) model designed for long-form recordings up to **eight hours**. It ships alongside a companion real-time variant, **Gemini Transcribe Live 1**, aimed at real-time voice agents; according to Google, Gemini Transcribe Live 1 **ranks first for streaming accuracy on Voice Arena**. Together the pair positions Google against the multi-cycle cross-vendor STT cohort — [[canto-2]] (Wispr Flow, proprietary ASR), [[cohere-transcribe-2]] (open-weight 2B + 450M Nano), [[mai-transcribe-2-5]], [[nemotron-3-5-transcribe]], [[voxtral-3]], [[muse-voice-transcribe]] — with a *concrete real-time-streaming-tier plus long-form-recording-tier Google-native STT family*.

## Timeline

- **2026-12-12-morning**: Google releases Gemini Transcribe 1 (recordings up to 8 hours) + Gemini Transcribe Live 1 (real-time voice agents); Live 1 ranks first for streaming accuracy on **Voice Arena** — *source: data/summaries/2026-12-12-morning.json (TLDR AI MEDIUM "SpaceX Colossus 3 💻, Anthropic R&D accelerates 📈, Gemini Transcribe 1 🎙️"; daily-digest Top Story #4; blog.google/innovation-and-ai/models-and-research/gemini-models/gemini-transcribe-1/)*

## Key Facts

- **Vendor**: Google (see [[google]])
- **Two-SKU family**: Transcribe 1 (long-form, up to 8 hours) + Transcribe Live 1 (real-time streaming for voice agents)
- **Benchmark leadership**: Gemini Transcribe Live 1 ranks first on **Voice Arena** for streaming accuracy (vendor-reported)
- **Lineage**: Successor to the multi-cycle [[gemini-3-5-transcribe]] + [[gemini-4-live]] canonical arc
- **Release channel**: Google Blog Dec 2026 announcement
- Positions Google against [[canto-2]] "fewer errors than Google and OpenAI" vendor-reported comparative anchor and [[cohere-transcribe-2]] "lowest English WER of any open-weight model as of December" anchors

## Open Questions

- Pricing and token/audio-minute billing for both SKUs
- API surface: is it available via the Gemini Live API + Google AI Studio alongside [[gemini-4-live]]?
- Language coverage beyond English (Voice Arena streaming leaderboard scope)
- Whether Transcribe 1's 8-hour long-form cap is a hard limit or practical guidance
- Diarization + speaker-turn primitives

## Sources

- data/summaries/2026-12-12-morning.json (TLDR AI MEDIUM "SpaceX Colossus 3 💻, Anthropic R&D accelerates 📈, Gemini Transcribe 1 🎙️"; daily-digest Top Story #4; Google Blog "Gemini Transcribe 1 and Transcribe Live 1")
