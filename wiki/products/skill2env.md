---
name: Skill2Env
description: NVIDIA Dec 2026 data recipe for agentic reinforcement learning that converts public Agent Skills into executable terminal training environments — 8k environments across 13 domains, Qwen-3.8 27B gains 9.0 points on Terminal-Bench 2.1 with 150 RL steps using FlashREINFORCE
type: product
---

# Skill2Env

> **Type**: product (research artifact — data recipe for agentic RL training environment synthesis)
> **Vendor**: [[nvidia]] (NVIDIA researchers)
> **First mentioned**: 2026-12-28-morning
> **Status**: active (research-paper tier; code/data availability TBD)
> **Related**: [[nvidia]], [[agent-harness]], [[agent-frameworks]], [[agentic-engineering]], [[qwen4-35b-a3b]], [[nemotron-3]]

## Summary

Skill2Env is **[[nvidia]]'s December 2026 data recipe for agentic reinforcement learning** that converts public **Agent Skills** (community-published agent task definitions) into **executable terminal training environments**. The recipe filters **3,400 web-crawled Agent Skills** and builds **8,000 executable terminal environments across 13 domains**, where each environment carries **programmatic tests** and **behavioral rubrics** taken from its source Skill. With only **150 RL steps using a FlashREINFORCE variant**, Qwen-3.8 27B gains **9.0 points on Terminal-Bench 2.1** (49.4 → 58.4), demonstrating a scalable agentic-RL training pipeline that extracts programmatic reward signals from existing agent-skill artifacts.

Structurally, Skill2Env extends the multi-cycle NVIDIA agentic-training arc ([[nemotron-3]] family + agentic post-training recipes) into a *first-in-wiki concrete named-training-data-recipe-for-agentic-RL canonical anchor at frontier-scaled-executable-terminal-environment-corpus tier*. It sits structurally alongside the broader *Agent-Skills-as-training-substrate* emerging primitive — productizing late-Dec-2026 as a *canonical concrete-first-moment-publicly-attributed-public-Agent-Skills-converted-to-executable-training-environments substrate operator* on the [[agent-harness]] + [[agent-frameworks]] arc.

## Timeline

- **2026-12-28-morning**: **Created — NLP Newsletter MEDIUM "Top AI Papers of the Week" daily-digest Top Story #2 + AI Models & Research canonical NEW NVIDIA Skill2Env data recipe for agentic RL canonical anchor cluster**. Top Story #2: *"NVIDIA researchers introduced Skill2Env, a data recipe for agentic RL that enables more efficient and effective training of AI models"*. Newsletter body: *"The Skill2Env pipeline filters 3.4k web-crawled Agent Skills and builds 8k executable terminal environments across 13 domains, with each environment carrying programmatic tests and behavioral rubrics taken from its source Skill. With only 150 RL steps using a FlashREINFORCE variant, Qwen-3.8 27B gains 9.0 points on Terminal-Bench 2.1, moving from 49.4 to 58.4"*. First-in-wiki NVIDIA-authored named-data-recipe-for-agentic-RL canonical anchor at frontier-scaled-training-environment tier; pairs cycle-structurally with same-cycle [[openai]] Write-Wedding-full-report + [[prime-intellect]] [[intellect-4]] DeepSeek-V4-Flash-Base-post-trained + [[ant-group]] [[ling-3-3-flash]] concrete-spec-disclosure + [[salesforce]] decentralized-agent-swarms canonical anchor cluster. See [[nvidia]] this cycle + [[agent-harness]] + [[agent-frameworks]] + [[qwen4-35b-a3b]] — *source: data/summaries/2026-12-28-morning.json (NLP Newsletter MEDIUM "🥇Top AI Papers of the Week"; daily-digest Top Story #2 + AI Models & Research — NVIDIA researchers introduce Skill2Env)*

## Key Facts

- **Vendor**: [[nvidia]] (NVIDIA researchers)
- **Announcement**: December 2026 (NLP Newsletter "Top AI Papers of the Week" Dec 21–27 2026)
- **Category**: data recipe for agentic reinforcement learning
- **Pipeline**: filters 3,400 web-crawled Agent Skills → builds 8,000 executable terminal environments across 13 domains
- **Environment composition**: programmatic tests + behavioral rubrics (both derived from source Skill)
- **RL method demonstrated**: FlashREINFORCE variant
- **Training steps for reported gain**: 150 RL steps
- **Base model demonstrated**: Qwen-3.8 27B
- **Benchmark gain**: Terminal-Bench 2.1, 49.4 → 58.4 (+9.0 points)
- **Thesis**: public Agent Skills can be converted into scalable programmatic reward environments for agentic RL

## Open Questions

- Code and dataset release — public repo on GitHub? NVIDIA Research only?
- License for the 8k environment corpus and the filtered Skills
- Specific 13 domains covered (coding + system administration + data analysis + web agents + ...?)
- Whether Skill2Env is used as part of a future [[nemotron-3]] / Cascade-series training stack
- FlashREINFORCE variant details — how does it differ from standard REINFORCE / GRPO / PPO?
- Generalization to other base models (NVIDIA Nemotron + Mistral + Llama + GLM)
- Comparison to other agentic-RL corpora (ScienceAgentBench + Terminal-Bench + MLE-Bench + Agent Workflow Memory + Symmetry)

## Sources

- data/summaries/2026-12-28-morning.json (NLP Newsletter MEDIUM "🥇Top AI Papers of the Week"; daily-digest Top Story #2 + AI Models & Research — NVIDIA researchers introduce Skill2Env; attribution: NVIDIA research)
