---
name: VeriPhy
description: Video-realism judge model from Carnegie Mellon University + Georgia Institute of Technology + Northeastern University + Adobe Research that converts natural-language prompts into testable physical-realism rules + presents supporting measurements, time windows, and auxiliary evidence to evaluate whether a generated video is physically plausible
type: product
---

# VeriPhy

> **Type**: product (AI research model — video-physics realism judge)
> **First mentioned**: 2026-12-04-evening
> **Last updated**: 2026-12-04-evening
> **Status**: active
> **Related**: [[ai-video-generation]], [[world-models]], [[genie-4]], [[sora-2]], [[veo-3]], [[adobe]]

## Summary

**VeriPhy** is a video-realism judge model developed by researchers at **Carnegie Mellon University**, **Georgia Institute of Technology**, **Northeastern University**, and **Adobe Research**. Its job is to decide whether a generated video is **physically realistic** — that is, whether the motion, collisions, deformations, and dynamics depicted in a model-generated clip are consistent with real-world physics.

Structurally, VeriPhy converts a natural-language prompt describing a scene into a set of **testable physical-realism rules**, then presents **supporting measurements, time windows, and auxiliary evidence** so that a reviewer can see *why* VeriPhy concludes the video is or is not physically plausible. The evidence-presentation posture makes VeriPhy an interpretable judge — not just a scalar realism score — which pairs cycle-structurally with the growing [[ai-video-generation]] cohort of frontier video models ([[sora-2]], [[veo-3]], [[genie-4]], [[gen-1-5]], [[runway-dev]], [[seedance-2]], [[ltx-2]], [[wan-3-0]]) and the broader move toward **evaluators-that-explain** rather than evaluators-that-score.

## Timeline

- **2026-12-04-evening**: **DeepLearning.AI *The Batch* HIGH top update + daily-digest AI Models & Research canonical NEW VeriPhy four-institution-authored video-physics-realism-judge canonical first-in-wiki anchor cluster** — The Batch @ DeepLearning.AI: *"Researchers at Carnegie Mellon University, Georgia Institute of Technology, Northeastern University, and Adobe Research have developed a new model, VeriPhy, which judges the physical realism of generated videos. VeriPhy converts natural-language prompts into testable rules and presents supporting measurements, time windows, and other information to evaluate the video's realism."* First-in-wiki: (a) **VeriPhy canonical NEW video-physics-realism-judge named-model canonical anchor** — productizes early-Dec-2026 as *canonical concrete-first-moment-four-institution-academic-plus-corporate-research-collab-publicly-ships-named-video-physics-realism-judge substrate operator*; (b) **Carnegie Mellon University + Georgia Institute of Technology + Northeastern University + Adobe Research canonical four-institution-author canonical anchor cluster** — productizes early-Dec-2026 as *canonical concrete-first-moment-publicly-attributed-three-university-plus-one-corporate-research-lab-collab-on-video-physics-realism-judge substrate operator*; (c) **"Converts natural-language prompts into testable rules" canonical NL-to-executable-rule-conversion canonical primitive anchor** — first-in-wiki *concrete prompt-to-testable-physical-rule canonical architectural-primitive anchor* on video-judge substrate; (d) **"Presents supporting measurements + time windows + other information" canonical three-primitive interpretable-evidence-presentation canonical anchor** — productizes early-Dec-2026 as *canonical concrete-first-moment-video-realism-judge-ships-evidence-presentation-rather-than-scalar-score substrate operator*; graduates the multi-cycle [[ai-video-generation]] evaluation substrate from *FID-score + MovieGenBench + scalar-rating tier* into *interpretable-rule-based-plus-time-windowed-evidence tier*. Pairs cycle-structurally with same-cycle [[gpt-6-2-astra]] cycle-N+K restatement + [[levent-alpoge]] Riemann Hypothesis Lean formal-proof + [[java4shell]] AI-cybersecurity canonical anchor as *canonical early-Dec-2026 four-substrate AI-for-research-plus-cybersecurity-plus-proof-plus-video-realism concrete-first-moment canonical anchor cluster*. See [[ai-video-generation]] this cycle + [[world-models]] + [[adobe]] + [[genie-4]] + [[sora-2]] + [[veo-3]] — *source: data/summaries/2026-12-04-evening.json (The Batch @ DeepLearning.AI HIGH "Building Agent Harnesses, Proving the Riemann Hypothesis, GPT-6.2 Astra, Java Security Holes, Video Model Physics"; daily-digest AI Models & Research; attribution DeepLearning.AI VeriPhy post)*

## Key Facts

- **Authors**: Carnegie Mellon University + Georgia Institute of Technology + Northeastern University + Adobe Research (four-institution collaboration)
- **Purpose**: Automated judge of physical realism in generated videos
- **Input**: Natural-language description of a scene + candidate generated video
- **Output**: Realism judgment plus supporting measurements, time windows, and auxiliary evidence
- **Architectural primitive**: Converts NL prompts into **testable physical-realism rules** that can be checked against the video frame-by-frame
- **Interpretability stance**: Presents **evidence rather than scalar score**, making the judge's reasoning auditable
- **Released by**: DeepLearning.AI *The Batch* top update, Dec 4 2026 IST morning cohort (summary file dated Dec 3 PT)

## Open Questions

- Concrete benchmark scores for VeriPhy on standard physics-realism evaluation sets; agreement with human judges
- Which generated-video substrates were in-scope at launch — rigid-body motion, cloth and soft-body, fluids, articulated bodies, multi-object collisions
- Whether VeriPhy's rule library is editable by downstream users or is fixed at training time
- Open-weight / open-code status and license terms
- How VeriPhy compares to Adobe Research's prior video-physics work and to DeepMind's physical-plausibility evaluators
- Whether frontier video-generation labs ([[sora-2]], [[veo-3]], [[genie-4]], [[runway-dev]], [[kling-ai]], [[seedance-2]]) have adopted VeriPhy for internal eval

## Sources

- data/summaries/2026-12-04-evening.json (The Batch @ DeepLearning.AI HIGH "Building Agent Harnesses, Proving the Riemann Hypothesis, GPT-6.2 Astra, Java Security Holes, Video Model Physics"; daily-digest AI Models & Research)
