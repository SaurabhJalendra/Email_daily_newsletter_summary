---
name: Stem Fission
description: Meta/FAIR's Dec 2026 open-source, MIT-licensed model that separates a finished song into vocals, bass, drums, and other instruments
type: product
---

# Stem Fission

> **Type**: product
> **Vendor**: [[meta]] (Facebook AI Research)
> **First mentioned**: 2026-12-30-morning
> **Last updated**: 2026-12-30-morning
> **Status**: active
> **Related**: [[meta]], [[open-source-models]], [[ai-music-generation]]

## Summary

Stem Fission is a late-December-2026 open-source model from [[meta]] / Facebook AI Research that separates a finished song into its constituent stems — vocals, bass, drums, and other instruments. Code and weights are released under the MIT license, lowering the barrier for audio-research teams and creative-tool developers who no longer need to build music-source separation from scratch.

The release extends the [[ai-music-generation]] arc from generation-side productization ([[suno]], [[lyria-4]], [[muse-image]] audio tiers) to concrete open-source source-separation substrate — a complementary side of the music-AI stack typically used upstream of remix, mastering, transcription, and stem-level editing workflows.

## Timeline

- **2026-12-30-morning**: **TLDR AI MEDIUM + researchFindings.missingStories — Meta releases Stem Fission under MIT license for music source separation (vocals + bass + drums + other instruments four-primitive stem-split canonical anchor)**. researchFindings.missingStories: *"Meta released Stem Fission, a model that separates a finished song into vocals, bass, drums, and other instruments. The report says the code and weights are available under the MIT license"* + whyItMatters: *"An openly available model for separating music stems could support audio research and creative-tool development without requiring practitioners to build the capability from scratch"* (Meta/Facebook Research, as reported by AI Weekly). First-in-wiki concrete Meta-ships-named-music-source-separation-model-under-MIT-license canonical anchor; sits alongside the multi-cycle [[open-source-models]] + [[ai-music-generation]] canonical arc. See [[meta]] + [[open-source-models]] + [[ai-music-generation]] — *source: data/summaries/2026-12-30-morning.json (TLDR AI MEDIUM "DeepSeek dev reflections 🐋, Opus 5.6 troubles 🤔, Learner 1 🧠"; researchFindings.missingStories — Meta open-sources Stem Fission for music source separation; Meta/Facebook Research + AI Weekly attribution)*

## Key Facts

- **Vendor**: [[meta]] (Facebook AI Research)
- **Release date**: Dec 2026
- **License**: MIT (code + weights)
- **Task**: Music source separation (stem-splitting a finished song)
- **Stems**: Vocals + bass + drums + other-instruments (four-primitive enumeration)

## Open Questions

- Named benchmark scores vs Demucs, Spleeter, HTDemucs, Open-Unmix
- Architecture (diffusion? transformer? U-Net?)
- Inference cost + real-time viability
- Supported input sample rates + stereo vs mono behaviour
- Hugging Face / GitHub repository URLs

## Sources

- data/summaries/2026-12-30-morning.json (TLDR AI MEDIUM "DeepSeek dev reflections 🐋, Opus 5.6 troubles 🤔, Learner 1 🧠"; researchFindings.missingStories — Meta open-sources Stem Fission for music source separation; Meta/Facebook Research + AI Weekly attribution)
