---
name: Qwen-Image-3.5
description: Alibaba's December 2026 unified text-to-image + image-to-image + multi-turn editing model, released via Alibaba Cloud Model Studio + fal; closed-weights (distinct from prior open-weight Qwen releases); vendor-claimed pixel-level stability across 100+ edit rounds + 10-reference-image fusion + native RGBA transparency + multilingual rendering + up to 4.2 MP output; ranked #3 or #4 on image-editing leaderboards depending on benchmark
type: product
---

# Qwen-Image-3.5

> **Type**: product
> **Vendor**: [[alibaba]] (Qwen team)
> **First mentioned**: 2026-12-31-evening
> **Last updated**: 2026-12-31-evening (**Created — Latent Space MEDIUM "[AINews] Alibaba ships the #3 Image model (and the #1 TTS model): Qwen Image 3.5 and Qwen Audio 4... but no longer open" + Deep Tech Stars MEDIUM canonical NEW *Alibaba-Dec-30-2026 unified-text-to-image-plus-image-to-image-plus-multi-turn-editing + closed-weights-break-from-prior-open-weight-Qwen-releases + "#3 Image model" ranking-headline canonical anchor cluster at QwenCloud-plus-fal distribution-surface scope*. Deep Tech Stars MEDIUM: *"Alibaba launched Qwen-Image-3.5, a unified image-generation and editing model available through Alibaba Cloud Model Studio, which supports up to 10 reference images, multilingual text rendering, and consistent multi-turn editing"*. Latent Space MEDIUM: *"Alibaba released Qwen-Image-3.5, a unified text-to-image, image-to-image, and multi-turn editing model, claiming pixel-level stability across 100+ edit rounds, fusion of up to 10 reference images, native 4-channel RGBA transparency, multilingual rendering, and output resolutions up to 4.2 megapixels. It is available on QwenCloud and fal"*. researchFindings.additionalContext (via Alibaba Cloud Model Studio documentation + Alibaba Cloud Community + The Next Web + The Defiant): *"Alibaba launched Qwen-Image-3.5 on December 30, 2026, as a unified image-generation and editing model available through Alibaba Cloud Model Studio. It handles text-to-image, image-to-image, and iterative editing; Alibaba highlights support for up to 10 reference images, multilingual text rendering, transparent RGBA output, faster inference, and maintaining visual consistency across more than 100 editing rounds"* + *"The newsletter's '#3 Image model' description reflects a ranking claim, not a universal measure of quality: another report places the model fourth on an image-editing leaderboard"* + *"Alibaba's documentation lists the model in its cloud service; reporting says its weights are closed, distinguishing it from open-weight Qwen releases and limiting users' ability to run it independently"*.)
> **Status**: active
> **Related**: [[alibaba]], [[qwen-image]], [[qwen-image-2]], [[qwen-image-3]], [[qwen-audio-4]], [[open-source-models]], [[ai-image-generation]]

## Summary

Qwen-Image-3.5 is [[alibaba]]'s December 30 2026 **unified image-generation + image-to-image + multi-turn-editing** model, distributed through **Alibaba Cloud Model Studio + fal**. Vendor-reported capabilities include pixel-level stability across 100+ consecutive edit rounds, fusion of up to 10 reference images, native 4-channel RGBA transparency, multilingual text rendering, faster inference, and output resolutions up to 4.2 megapixels. Third-party coverage places it at **#3 on one image-model leaderboard and #4 on another image-editing leaderboard** — a ranking claim, not a universal quality measure. The structural significance is Alibaba's emphasis on *controllable, repeated-edit, commercial-workflow* image generation over one-shot text-to-image.

Importantly, Qwen-Image-3.5 is **closed-weights** — a notable shift from the prior Qwen-Image / Qwen-Image-2 / Qwen-Image-3 open-weight Alibaba image-model canonical arc (first canonicalized 2026-01-03 "open-source image king"). This limits users' ability to run the model independently and narrows the practitioner surface to Alibaba Cloud Model Studio + fal API consumption. The Latent Space headline framing *"Alibaba ships the #3 Image model (and the #1 TTS model): Qwen Image 3.5 and Qwen Audio 4... but no longer open"* explicitly frames the closed-weights posture as the cycle's canonical anchor. Paired-release: [[qwen-audio-4]] on the same day.

## Timeline

- **2026-12-31-evening**: **Created — Alibaba launches Qwen-Image-3.5 as unified text-to-image + image-to-image + multi-turn-editing model, closed-weights, on Alibaba Cloud Model Studio + fal**. Vendor-claimed primitives: pixel-level stability across 100+ edit rounds + 10-reference-image fusion + native RGBA transparency + multilingual rendering + up to 4.2 MP output. Third-party ranking claims: #3 on one image-model leaderboard, #4 on an image-editing leaderboard. See [[alibaba]] this cycle + [[qwen-audio-4]] (NEW) this cycle + [[open-source-models]] this cycle — *source: data/summaries/2026-12-31-evening.json (Latent Space MEDIUM "[AINews] Alibaba ships the #3 Image model (and the #1 TTS model): Qwen Image 3.5 and Qwen Audio 4... but no longer open"; Deep Tech Stars MEDIUM "What is Self-Speculative Decoding that lets a model check its own work?"; researchFindings.additionalContext — Alibaba Cloud Model Studio documentation + Alibaba Cloud Community + Latent.Space + The Next Web + The Defiant)*

## Key Facts

- **Vendor**: [[alibaba]] (Qwen team)
- **Release date**: 2026-12-30
- **Modalities**: unified text-to-image + image-to-image + multi-turn editing
- **Reference image fusion**: up to 10 reference images
- **Multi-turn consistency**: vendor claims pixel-level stability across 100+ edit rounds
- **Transparency**: native 4-channel RGBA output
- **Multilingual**: multilingual text rendering supported
- **Max resolution**: up to 4.2 megapixels
- **Distribution surfaces**: Alibaba Cloud Model Studio + fal API
- **Weights**: **closed** (distinct from prior Qwen-Image / Qwen-Image-2 / Qwen-Image-3 open-weight releases)
- **Rankings** (third-party, Dec 30–31 2026): #3 on an image-model leaderboard; #4 on an image-editing leaderboard

## Open Questions

- Pricing structure (per-image + per-megapixel + volume tiers) on QwenCloud + fal
- Parameter count + architecture (DiT? MMDiT? U-Net?)
- Which specific image-model + image-editing leaderboards produced the #3 + #4 rankings
- Whether this break from open-weights extends to future Qwen-Image generations or is specific to the 3.5 model
- Comparative pricing vs [[nano-banana-3]] + [[muse-ember]] + [[gemini-4-nano-banana]] + [[openai-image-generation]] for 100+ edit-round workflows

## Sources

- data/summaries/2026-12-31-evening.json (Latent Space MEDIUM "[AINews] Alibaba ships the #3 Image model (and the #1 TTS model): Qwen Image 3.5 and Qwen Audio 4... but no longer open"; Deep Tech Stars MEDIUM "What is Self-Speculative Decoding that lets a model check its own work?"; researchFindings.additionalContext — Qwen-Image-3.5; Alibaba Cloud Model Studio documentation + Alibaba Cloud Community + Latent.Space + The Next Web + The Defiant attribution)
