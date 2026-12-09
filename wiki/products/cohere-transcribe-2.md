---
name: Cohere Transcribe 2
description: Cohere's Dec 2026 open-weight Apache-2.0 speech-recognition family — Transcribe 2 (2B) plus Transcribe 2 Nano (450M); 14 languages, word-level timestamps, automatic language detection; vendor-reported lowest English WER of any open-weight model as of December
type: product
---

# Cohere Transcribe 2

> **Type**: product (open-weight speech-recognition family)
> **Vendor**: [[cohere]]
> **First mentioned**: 2026-12-08-evening (via [[cohere]] timeline)
> **Last updated**: 2026-12-09-evening (**Simon Willison's Newsletter MEDIUM + daily-digest Top Story #3 + researchFindings.additionalContext — Dec-7-2026 concrete-official-release-date canonical anchor + concrete [[simon-willison]] practitioner-tier web-app canonical showcase anchor + concrete-"community-built quantized Nano version in-browser via WebAssembly" canonical client-side-edge-deployment anchor + "model itself does not natively stream live audio — demo app creates a live effect by transcribing audio in short, repeated chunks" canonical non-native-streaming-architecture canonical anchor + concrete "noisy or distant audio + accented speech + long recordings + code-switching" four-primitive canonical benchmark-claim scope anchor**. Simon Willison MEDIUM: *"A web app for running live transcription through Cohere Transcribe 2 has been developed, using Cohere's open-source speech-to-text models. The app supports uploading audio or recording through a microphone and displays live transcription as someone speaks... Simon Willison used Claude Opus 5.5 to build the web app for Cohere Transcribe 2, which demonstrates the potential for coding assistants to quickly turn new speech models into usable tools"*. researchFindings.additionalContext (Cohere announcement + documentation + Simon Willison write-up): *"Cohere Transcribe 2 is Cohere's open-weight automatic speech recognition model, released December 7, 2026, alongside a smaller 450-million-parameter Nano version. The 2-billion-parameter model supports 14 languages, automatic language detection, word-level timestamps, and verbatim or cleaned-up transcripts. Cohere says it achieves the best word error rate among open models across several evaluations, including noisy or distant audio, accented speech, long recordings, and code-switching"* + *"the model itself does not natively stream live audio. A demo app creates a live effect by transcribing audio in short, repeated chunks; a community-built, quantized Nano version has also been demonstrated running in-browser through WebAssembly"*. First-in-wiki: (a) **Dec-7-2026 concrete-official-release-date canonical anchor** — sharpens the 12-08-evening + 12-09-morning canonical anchor arc with a *concrete vendor-attributed release-date canonical anchor tier*; (b) **[[simon-willison]] + Claude Opus 5.5 practitioner-tier web-app canonical showcase anchor** — first-in-wiki *concrete Willison-Transcribe-2-live-transcription-app-built-with-Claude-Opus-5.5 canonical anchor on Cohere-Transcribe-2 substrate* — productizes Transcribe 2 as *canonical Dec-2026 concrete-first-open-weight-speech-model-with-public-practitioner-showcase-demo-via-coding-agent canonical anchor*; graduates the 12-09-morning Willison *"llm" CLI + weblog-practitioner-tier canonical anchor arc with a *concrete speech-model-productization-demo canonical anchor tier*; (c) **"Model itself does not natively stream live audio — demo app creates live effect by transcribing in short, repeated chunks" canonical non-native-streaming-architecture anchor** — first-in-wiki *concrete non-streaming-ASR-plus-chunking-for-live-effect canonical architectural-caveat canonical anchor* (structurally significant — distinguishes Transcribe 2 from streaming-native speech models and clarifies the Open Question on streaming-support from 12-09-morning); (d) **Community-built quantized Nano in-browser via WebAssembly canonical client-side-edge-deployment anchor** — first-in-wiki *concrete browser-WebAssembly-via-community-quantized-Nano canonical anchor on Transcribe-2 substrate*; opens iPhone + edge-deployment canonical pathway without hosted-API dependence; (e) **"Noisy or distant audio + accented speech + long recordings + code-switching" four-primitive canonical benchmark-claim-scope anchor** — sharpens the vendor-reported lowest-English-WER canonical anchor with a *concrete four-robustness-scenario canonical claim-scope anchor pair*. See [[cohere]] + [[simon-willison]] + [[speech-models]] + [[claude-opus-5-5]] + [[open-source-models]] — *source: data/summaries/2026-12-09-evening.json (Simon Willison's Newsletter MEDIUM "A web app for running live transcription through Cohere Transcribe 2"; TLDR MEDIUM; daily-digest Top Story #3; researchFindings.additionalContext — Cohere Transcribe 2 + Simon Willison; attribution Cohere announcement + documentation + Simon Willison's newsletter + weblog)*)
> **Previously updated**: 2026-12-09-morning
> **Status**: active (open-weight, Dec 7 2026 release)
> **Related**: [[cohere]], [[simon-willison]], [[speech-models]], [[open-source-models]], [[claude-opus-5-5]], [[mai-transcribe-2-5]], [[gemini-3-5-transcribe]], [[nemotron-3-5-transcribe]], [[muse-voice-transcribe]], [[voxtral-3]], [[rime-prism]]

## Summary

Cohere Transcribe 2 is a two-model open-weight speech-recognition family released in early December 2026 under Apache 2.0: **Transcribe 2** (~2B parameters) and **Transcribe 2 Nano** (~450M parameters). The family covers 14 languages, supports automatic language detection and word-level timestamps, and is distributed via Hugging Face. Cohere reports Transcribe 2 has the **lowest English word error rate of any open-weight model as of December 2026**. The release graduates Cohere's March 2026 open-source Transcribe ASR line into a dedicated v2 generation and slots into the broader late-2026 vendor cohort for open speech models alongside [[mai-transcribe-2-5]], [[gemini-3-5-transcribe]], [[nemotron-3-5-transcribe]], [[muse-voice-transcribe]] and [[voxtral-3]].

## Timeline

- **2026-12-09-evening**: **Simon Willison's Newsletter MEDIUM + TLDR MEDIUM daily-digest Top Story #3 + researchFindings.additionalContext — Dec-7-2026 concrete official release date + [[simon-willison]] + Claude Opus 5.5 practitioner-tier web-app canonical showcase anchor + concrete non-native-streaming-architecture-plus-chunking-for-live-effect canonical anchor + community-quantized-Nano in-browser WebAssembly canonical client-side-edge-deployment anchor + "noisy or distant audio + accented speech + long recordings + code-switching" four-primitive canonical benchmark-claim-scope anchor**. Simon Willison MEDIUM: *"A web app for running live transcription through Cohere Transcribe 2... Simon Willison used Claude Opus 5.5 to build the web app"*. researchFindings.additionalContext: Dec-7-2026 release date; 2B main + 450M Nano; 14 languages + auto language detection + word-level timestamps + verbatim-or-cleaned-up transcripts; vendor-reported best WER among open models across four robustness scenarios; demo-level streaming via chunking; community-built quantized Nano via WebAssembly running in-browser including on an iPhone. See [[cohere]] + [[simon-willison]] + [[speech-models]] + [[claude-opus-5-5]] + [[open-source-models]] — *source: data/summaries/2026-12-09-evening.json (Simon Willison's Newsletter MEDIUM "A web app for running live transcription through Cohere Transcribe 2"; TLDR MEDIUM; daily-digest Top Story #3; researchFindings.additionalContext — Cohere Transcribe 2 + Simon Willison)*
- **2026-12-09-morning**: **TLDR AI MEDIUM top-update + daily-digest Top Story #3 canonicalization** — *"Cohere released Transcribe 2 and Transcribe 2 Nano, two open-weight speech recognition models under Apache 2.0. Transcribe 2 has the lowest English word error rate of any open-weight model as of December, according to Cohere"*. Reduces hosted-API dependence for multilingual transcription and extends local/private deployment options. See [[cohere]] + [[speech-models]] + [[open-source-models]] — *source: data/summaries/2026-12-09-morning.json (TLDR AI MEDIUM "Stealth GPT 6.3 🤫, Grok Bot multiplayer 🤝, Cohere Transcribe 2 🎙️")*
- **2026-12-08-evening**: Initial canonicalization via [[cohere]] + [[speech-models]] substrate — 2B + 450M-Nano two-SKU family, 14 languages, word-level timestamps, Hugging Face distribution — *source: data/summaries/2026-12-08-evening.json*

## Key Facts

- **Vendor**: [[cohere]]
- **Release date**: December 7, 2026
- **SKUs**: Transcribe 2 (~2B) + Transcribe 2 Nano (~450M)
- **License**: Apache 2.0 (open weights)
- **Languages**: 14 (with automatic language detection)
- **Features**: word-level timestamps, auto language detection, verbatim or cleaned-up transcripts
- **Distribution**: Hugging Face
- **Vendor-reported leadership**: lowest English WER of any open-weight model as of Dec 2026
- **Vendor-reported robustness scenarios**: noisy or distant audio + accented speech + long recordings + code-switching
- **Streaming**: not native — demo apps achieve live effect via short, repeated chunk transcription
- **Edge deployment**: community-built, quantized Nano runs in-browser via WebAssembly (including on iPhone)
- **Practitioner showcase**: [[simon-willison]] web app built with Claude Opus 5.5 (Dec 9 2026)

## Open Questions

- Independent WER benchmarks vs Whisper v3, [[mai-transcribe-2-5]], [[nemotron-3-5-transcribe]], [[gemini-3-5-transcribe]]?
- Hosted-API pricing on Cohere's North platform vs local-inference cost?
- Diarization / speaker-attribution support?
- Hardware footprint for the full 2B model (edge-deployable or GPU-required?) vs quantized Nano browser-WebAssembly path
- Latency floor for the chunk-based live-effect pattern vs streaming-native cohorts ([[mai-transcribe-2-5]], [[gemini-3-5-transcribe]])

## Sources

- data/summaries/2026-12-09-evening.json (Simon Willison's Newsletter MEDIUM "A web app for running live transcription through Cohere Transcribe 2"; TLDR MEDIUM "Apple's robotic arm 🤖, Nano Banana 3 🍌, tokens for verification 👨‍💻"; daily-digest Top Story #3; researchFindings.additionalContext — Cohere Transcribe 2 + Simon Willison)
- data/summaries/2026-12-09-morning.json (TLDR AI MEDIUM "Stealth GPT 6.3 🤫, Grok Bot multiplayer 🤝, Cohere Transcribe 2 🎙️")
- data/summaries/2026-12-08-evening.json (TLDR MEDIUM; AI Weekly attribution — Cohere Transcribe 2 open-weight release)
