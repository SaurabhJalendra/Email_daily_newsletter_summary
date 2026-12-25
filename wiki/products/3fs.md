---
name: 3FS
description: DeepSeek's distributed file system for AI training and inference — disaggregated storage, CRAQ strong consistency, stateless metadata on FoundationDB (Dec 2026)
type: product
---

# 3FS

> **Type**: product
> **Vendor**: [[deepseek]]
> **First mentioned**: 2026-12-25-morning
> **Last updated**: 2026-12-25-morning
> **Status**: active
> **Related**: [[deepseek]], [[deepinfer]], [[deepseek-harness]], [[ai-hardware]], [[open-source-models]], [[llm-inference-optimization]]

## Summary

**3FS** is **DeepSeek's distributed file system built for AI training and inference**, released Dec 2026 at `github.com/deepseek-ai/3FS`. Its three-primitive storage-architecture canonical anchor cluster is **disaggregated storage** (decoupled compute + storage planes), **CRAQ strong consistency** (chain-replication with apportioned queries — strong-consistency replication protocol), and **stateless metadata on FoundationDB** (metadata plane offloaded to the ACID-transactional distributed KV store). The design pairs structurally with DeepSeek's existing [[deepinfer]] open-sourced production inference stack: 3FS sits below DeepInfer as the *storage-tier substrate*, graduating DeepSeek's canonical open-weights-first strategic identity from *model + inference-stack tiers* into *model + inference-stack + storage-stack three-substrate open-infrastructure tier*.

## Timeline

- **2026-12-25-morning**: **3FS release** — TLDR AI MEDIUM daily-digest Tools & Products: *"DeepSeek's 3FS is a distributed file system built for AI training and inference, with disaggregated storage, CRAQ strong consistency, and stateless metadata on FoundationDB"*. Repo: `github.com/deepseek-ai/3FS`. First-in-wiki concrete DeepSeek-publicly-ships-named-distributed-storage-substrate canonical anchor cluster: (a) disaggregated storage; (b) CRAQ strong consistency; (c) stateless metadata on FoundationDB. Productizes DeepSeek beyond frontier-model + inference-stack tiers into infrastructure-tier. See [[deepseek]] + [[deepinfer]] + [[ai-hardware]] + [[open-source-models]] — *source: data/summaries/2026-12-25-morning.json (TLDR AI MEDIUM "OpenAI sound gen 📢, Animating Worlds 🎬, taming reward seeking 🔐"; daily-digest Tools & Products; github.com/deepseek-ai/3FS attribution)*

## Key Facts

- **Vendor**: [[deepseek]]
- **Workload**: AI training + inference
- **Architecture primitives**:
  - **Disaggregated storage** — decoupled compute + storage planes
  - **CRAQ** — chain-replication with apportioned queries; strong-consistency replication protocol (reads can be served by any replica, not just head; preserves linearizability)
  - **Stateless metadata on FoundationDB** — metadata plane offloaded to ACID-transactional distributed KV store
- **Repo**: `github.com/deepseek-ai/3FS`
- **License**: inferred open-source (DeepSeek lineage is MIT-licensed; check repo for exact license)
- **Launch date**: Dec 2026

## Open Questions

- Exact license? DeepSeek's canonical open releases are MIT — expected but not confirmed
- Target hardware — NVIDIA GB200? Huawei Ascend 950DT (matching [[deepinfer]] dual-hardware support)? Both?
- Performance benchmarks vs Lustre / BeeGFS / Weka / other AI-training-oriented filesystems?
- Does 3FS integrate out-of-the-box with [[deepinfer]] + [[deepseek-harness]] + DeepSeek pretraining pipelines, or is it a standalone stack?
- Is this the filesystem DeepSeek uses internally for its 155T tokens/day/cluster [[deepinfer]] footprint?
- Any documented adoption outside DeepSeek (e.g., Chinese-sovereign-cloud vendors)?

## Sources

- data/summaries/2026-12-25-morning.json (TLDR AI MEDIUM "OpenAI sound gen 📢, Animating Worlds 🎬, taming reward seeking 🔐"; daily-digest Tools & Products — DeepSeek's 3FS distributed file system for AI training and inference; github.com/deepseek-ai/3FS)
