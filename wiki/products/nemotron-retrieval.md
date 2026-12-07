---
name: Nemotron Retrieval Models
description: NVIDIA family of open-weight retrieval models released at 8B and 1B sizes — purpose-built text/semantic retrieval backbones distributed alongside the broader Nemotron open-weight family; first surfaced via NLP Newsletter *Top AI Papers of the Week* (Nov 30 - Dec 6 2026) as part of NVIDIA's AI-agents-and-retrieval research cohort
type: product
---

# Nemotron Retrieval Models

> **Type**: product (model family — retrieval)
> **Vendor**: [[nvidia]]
> **First mentioned**: 2026-12-07-morning
> **Last updated**: 2026-12-07-morning
> **Status**: open-weight; initial release at 8B + 1B sizes
> **Related**: [[nvidia]], [[nemotron-3]], [[nemotron-4]], [[nemotron-3-5-super-vl]], [[nemotron-for-science]], [[open-source-models]], [[agent-harness]], [[nlp-newsletter]]

## Summary

**Nemotron Retrieval Models** are [[nvidia]]'s family of open-weight retrieval models, initially released at **8B and 1B** sizes. They surfaced in the Nov 30 - Dec 6 2026 edition of the [[nlp-newsletter]] weekly research digest as *"Nemotron Retrieval Models — releases a family of open-weight retrieval models at 8B and 1B sizes"* — extending the broader Nemotron family ([[nemotron-3]] frontier model, [[nemotron-4]] GTC Washington flagship, [[nemotron-3-5-super-vl]] multimodal, [[nemotron-for-science]] scientific-agent bundle) into the dedicated *retrieval-backbone-tier* substrate.

The release matters because dedicated retrieval models underpin RAG pipelines, document-collection-navigation harnesses, and agent-memory systems; shipping them under open weights at usable 1B + 8B sizes puts production-grade retrieval under the same open-weight-with-NVIDIA-recipes posture Lambert's *"Teaching Everyone to Fish for Tokens"* framework describes. The release pairs cycle-structurally with the same-digest [[freehand]] bitter-lesson-in-harnesses paper + MemRSI memory-policy paper + Self-Evolving Memory Failures paper as a *"concrete retrieval + memory + minimalist-harness late-2026 research-cohort"*.

## Timeline

- **2026-12-07-morning**: **Nemotron Retrieval Models surface in [[nlp-newsletter]] weekly digest** — *"Nemotron Retrieval Models — releases a family of open-weight retrieval models at 8B and 1B sizes"*. Daily-digest Tools & Products: *"The release of Nemotron Retrieval Models at 8B and 1B sizes provides open-weight retrieval models for various applications, contributing to the development of more accessible and efficient AI tools"*. Extends the [[nemotron-3]] / [[nemotron-4]] / [[nemotron-3-5-super-vl]] / [[nemotron-for-science]] canonical Nemotron productization arc into *retrieval-backbone-tier substrate* at 8B + 1B scale — *source: data/summaries/2026-12-07-morning.json (NLP Newsletter MEDIUM "🥇Top AI Papers of the Week"; daily-digest Tools & Products)*

## Key Facts

- **Vendor**: [[nvidia]]
- **Family**: Nemotron open-weight family
- **Sizes announced**: 8B + 1B
- **Task**: retrieval (likely dense / embedding retrieval backbone for RAG + agent-memory pipelines)
- **Distribution**: open weights
- **First surfaced**: NLP Newsletter *Top AI Papers of the Week (Nov 30 - Dec 6)* research cohort

## Open Questions

- Named benchmarks (MTEB, BEIR, LongEmbed, Natural Questions, DualEntry-style verticals) and third-party-verified scores
- License (NVIDIA Open Model License vs Apache-2.0 vs permissive-with-use-restrictions)
- Whether the family publishes paired training recipes + eval harness (consistent with [[nemotron-for-science]] "model + dataset + post-training recipes" bundle pattern)
- Context-length scope (short-form retrieval vs long-context retrieval — relevant to the multi-cycle LongHarness + CorpusMap + Cache Engineering canonical arc)
- Multilingual coverage
- Integration path with [[nemotron-4]] Super agentic-coding + [[nemotron-for-science]] scientific-agent bundles

## Sources

- data/summaries/2026-12-07-morning.json ([[nlp-newsletter]] MEDIUM "🥇Top AI Papers of the Week"; daily-digest Tools & Products)
