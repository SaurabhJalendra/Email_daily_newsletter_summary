---
name: Qwen-Audio-4
description: Alibaba's December 2026 speech-model family (Qwen-Audio-4-TTS + Qwen-Audio-4-ASR + Qwen-Audio-4-Live); TTS variant ranked #1 on Artificial Analysis Speech Arena English (Elo 1,370) + #3 Mandarin; Live variant supports full-duplex low-latency interruptible voice interaction
type: product
---

# Qwen-Audio-4

> **Type**: product
> **Vendor**: [[alibaba]] (Qwen team)
> **First mentioned**: 2026-12-31-evening
> **Last updated**: 2026-12-31-evening (**Created — Latent Space MEDIUM "[AINews] Alibaba ships the #3 Image model (and the #1 TTS model): Qwen Image 3.5 and Qwen Audio 4... but no longer open" canonical NEW *Alibaba-Dec-30-2026 three-variant speech-model-family canonical anchor cluster + Qwen-Audio-4-TTS #1-on-Artificial-Analysis-English-Speech-Arena canonical ranking anchor + Elo-1370 concrete-score canonical anchor + #3-Mandarin canonical secondary-ranking anchor + Qwen-Audio-4-Live low-latency-interruptible full-duplex canonical interaction-primitive anchor*. Latent Space MEDIUM: *"Qwen-Audio-4-TTS, Alibaba's latest TTS model, took the #1 spot in English on both Artificial Analysis Speech Arena leaderboards and ranked #3 in Mandarin"*. researchFindings.additionalContext (via Alibaba Cloud Model Studio release notes + Artificial Analysis leaderboard as reported by AlphaSignal): *"Alibaba released Qwen-Audio-4 on December 30, 2026 as a family of speech models: Qwen-Audio-4-TTS for speech generation and voice cloning, Qwen-Audio-4-ASR for transcription and speaker diarization, and Qwen-Audio-4-Live for real-time, full-duplex voice interaction"* + *"The newsletter's '#1 TTS model' claim refers to Qwen-Audio-4-TTS topping Artificial Analysis' Provider Voice leaderboard at release, with an Elo score of 1,370"* + *"Qwen-Audio-4-Live is also reported to focus on low-latency, interruptible conversation"*.)
> **Status**: active
> **Related**: [[alibaba]], [[qwen-image-3-5]], [[qwen-3-8-omni-flash]], [[gpt-live]], [[gemini-transcribe-1]], [[cohere-transcribe-2]]

## Summary

Qwen-Audio-4 is [[alibaba]]'s December 30 2026 speech-model family, distributed through **Alibaba Cloud Model Studio**, comprising three variants:

- **Qwen-Audio-4-TTS** — text-to-speech generation + voice cloning. Topped the **Artificial Analysis Provider Voice leaderboard in English with an Elo score of 1,370** at release (ranked #3 in Mandarin).
- **Qwen-Audio-4-ASR** — automatic speech recognition + speaker diarization.
- **Qwen-Audio-4-Live** — real-time, full-duplex voice interaction (low-latency, interruptible conversation).

The release strategically positions Alibaba as a *connected voice stack* vendor — covering recognition, generation, and live interaction — competing head-to-head with [[openai]]'s [[gpt-live]], [[google]]'s [[gemini-transcribe-1]] + Gemini Live, [[cohere]]'s Cohere Transcribe 2, and a growing cohort of real-time voice models. The TTS benchmark ranking is a third-party evaluation, not a universal performance measure, and leaderboard positions can change. Paired-release: [[qwen-image-3-5]] on the same day.

## Timeline

- **2026-12-31-evening**: **Created — Alibaba launches Qwen-Audio-4 family (TTS + ASR + Live) on Alibaba Cloud Model Studio**. Qwen-Audio-4-TTS ranked #1 on Artificial Analysis Provider Voice leaderboard (English) at Elo 1,370 and #3 in Mandarin; Qwen-Audio-4-Live offers low-latency, interruptible full-duplex voice interaction. First-in-wiki concrete Alibaba-side three-variant speech-model family canonical anchor; pairs cycle-structurally with [[qwen-image-3-5]] (NEW) same-day release. See [[alibaba]] this cycle + [[qwen-image-3-5]] (NEW) + [[gpt-live]] + [[gemini-transcribe-1]] — *source: data/summaries/2026-12-31-evening.json (Latent Space MEDIUM "[AINews] Alibaba ships the #3 Image model (and the #1 TTS model): Qwen Image 3.5 and Qwen Audio 4... but no longer open"; researchFindings.additionalContext — Qwen-Audio-4; Alibaba Cloud Model Studio release notes + Artificial Analysis leaderboard as reported by AlphaSignal)*

## Key Facts

- **Vendor**: [[alibaba]] (Qwen team)
- **Release date**: 2026-12-30
- **Variants**: Qwen-Audio-4-TTS + Qwen-Audio-4-ASR + Qwen-Audio-4-Live
- **TTS capabilities**: speech generation + voice cloning
- **ASR capabilities**: transcription + speaker diarization
- **Live capabilities**: real-time full-duplex voice + low-latency + interruptible
- **TTS Artificial Analysis Provider Voice leaderboard (at release)**: #1 English (Elo 1,370); #3 Mandarin
- **Distribution surface**: Alibaba Cloud Model Studio

## Open Questions

- Whether the three variants ship open-weight (consistent with the Latent Space "no longer open" framing applied to [[qwen-image-3-5]], weights-status for Qwen-Audio-4 remains unconfirmed)
- Pricing structure (per minute of audio / per 1k tokens) on Alibaba Cloud Model Studio
- Parameter count + architecture (end-to-end speech transformer? cascade?)
- Qwen-Audio-4-Live concrete end-to-end latency targets + interruption-handling behavior
- Which specific Artificial Analysis Speech Arena leaderboards produced the "#1 English on both" framing (Provider Voice vs other sub-leaderboards)

## Sources

- data/summaries/2026-12-31-evening.json (Latent Space MEDIUM "[AINews] Alibaba ships the #3 Image model (and the #1 TTS model): Qwen Image 3.5 and Qwen Audio 4... but no longer open"; researchFindings.additionalContext — Qwen-Audio-4; Alibaba Cloud Model Studio release notes + Artificial Analysis leaderboard results as reported by AlphaSignal)
