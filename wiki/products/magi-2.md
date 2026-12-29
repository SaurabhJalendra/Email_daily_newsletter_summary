---
name: MAGI-2
description: Dec 2026 open-source video-and-audio generation model — T2V + R2V + I2V; synchronized 540p/720p video + 44.1 kHz stereo audio
type: product
---

# MAGI-2

> **Type**: product (video-and-audio generation model)
> **First mentioned**: 2026-12-29-evening
> **Last updated**: 2026-12-29-evening (**Created — Latent Space MEDIUM canonical NEW open-source video-and-audio generation model canonical anchor at T2V + R2V + I2V three-primitive generation-mode-triple canonical anchor + synchronized 540p/720p video + 44.1 kHz stereo audio four-primitive output-spec canonical anchor cluster**)
> **Status**: active (open-source release)
> **Related**: [[ai-video-generation]], [[open-source-models]], [[speech-models]], [[ai-music-generation]]

## Summary

MAGI-2 is a video-and-audio generation model open-sourced in late December 2026, surfaced in Latent Space's Dec 29 2026 AI Twitter Recap. It supports three generation modes — **T2V (text-to-video), R2V (reference-to-video), and I2V (image-to-video)** — and produces **synchronized 540p/720p video with 44.1 kHz stereo audio** in a single model. The vendor is not named in the newsletter attribution; independent follow-up is required to resolve attribution, license, weights-repository, and training-compute details.

The release extends the mid-2026 open-video-model arc (Wan 2.2, HunyuanVideo, Stem Fission, etc.) into a *joint audio-plus-video synthesis open-weight tier* at concrete named generation-mode primitives. It is structurally adjacent to [[meta]]'s same-cycle Stem Fission audio-separation open-source release (captured on [[meta]] canonical arc) and fits the late-2026 open-weight multimodal-generation cadence.

## Timeline

- **2026-12-29-evening**: **Created — Latent Space MEDIUM AI Twitter Recap canonical NEW *open-source MAGI-2 video-and-audio generation model canonical anchor cluster*** — Latent Space MEDIUM: *"MAGI-2, a new video-and-audio generation model, has been open-sourced, with capabilities including T2V, R2V, and I2V, generating synchronized 540p/720p video and 44.1 kHz stereo audio"*. Daily-digest AI Models & Research (restated): *"MAGI-2, a new video-and-audio generation model, has been open-sourced, with capabilities including T2V, R2V, and I2V, generating synchronized 540p/720p video and 44.1 kHz stereo audio"*. First-in-wiki on this cycle: (a) **MAGI-2 named model canonical NEW *open-source video-and-audio joint-synthesis model canonical anchor*** — productizes late-Dec-2026 as *canonical concrete-first-moment-publicly-attributed-open-source-single-model-generates-synchronized-video-plus-stereo-audio substrate operator*; (b) **T2V + R2V + I2V canonical NEW *three-primitive generation-mode canonical anchor cluster on open-video-model substrate*** — productizes late-Dec-2026 as *canonical concrete-first-moment-publicly-attributed-three-primitive-generation-mode-triple canonical anchor tier*; (c) **540p/720p video + 44.1 kHz stereo audio canonical NEW *four-primitive output-spec canonical anchor cluster on joint-audio-plus-video-synthesis substrate*** — productizes late-Dec-2026 as *canonical concrete-first-moment-publicly-attributed-synchronized-540p-and-720p-video-plus-44.1-kHz-stereo-audio-in-single-model canonical anchor tier*; (d) **"Synchronized" framing canonical NEW *same-model-joint-synthesis vs separate-pipeline canonical framing anchor*** — productizes late-Dec-2026 as *canonical concrete-first-moment-publicly-attributed-synchronized-joint-synthesis-in-single-open-source-model canonical framing anchor* (distinct from upstream-separate-audio-generation + downstream-audio-video-sync pipelines). Pairs cycle-structurally with same-cycle [[meta]] Stem Fission open-source music-stem-separation model canonical anchor as *canonical late-Dec-2026 twin-substrate open-source-audio-and-video canonical anchor pair*. See [[ai-video-generation]] + [[open-source-models]] + [[speech-models]] + [[ai-music-generation]] — *source: data/summaries/2026-12-29-evening.json (Latent Space MEDIUM "[AINews] #DeClaude — Developer sentiment toward Anthropic hits a new low... as $ANT passes $2 Trillion"; AI Twitter Recap section)*

## Key Facts

- **Capabilities**: T2V (text-to-video) + R2V (reference-to-video) + I2V (image-to-video)
- **Video output**: 540p / 720p resolution, synchronized with audio
- **Audio output**: 44.1 kHz stereo
- **License posture**: "open-sourced" (specific license not disclosed in this cycle's attribution)
- **Announcement surface**: Latent Space AI Twitter Recap, Dec 29 2026 — attribution carried without vendor name in-surface

## Open Questions

- Vendor / research group (MAGI is a name shared by prior video-model research from Sand AI; whether this is a continuation or distinct line requires confirmation)
- License (Apache 2.0? Non-commercial? Research-use only?)
- Weights-repository + model-card distribution surfaces (Hugging Face? ModelScope? GitHub?)
- Training compute + data (text-video-audio training corpus scope, number of parameters, inference VRAM requirements)
- Benchmarks (VBench, MMAU, etc.) and comparison vs [[muse-video-2]], Wan 2.2, HunyuanVideo
- Context window / max-clip-duration, support for reference image or audio conditioning

## Sources

- data/summaries/2026-12-29-evening.json (Latent Space MEDIUM "[AINews] #DeClaude — Developer sentiment toward Anthropic hits a new low... as $ANT passes $2 Trillion"; AI Twitter Recap section)
