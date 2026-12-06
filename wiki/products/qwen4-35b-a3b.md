---
name: Qwen4-35B-A3B
description: Alibaba's Dec 4 2026 open-weight multimodal MoE — 35B total / ~3B active per token / 1M-token context / 256 routed experts (8 routed + 1 shared per token) / native text+image+video input / Apache 2.0; designed for local deployment + long-running agentic workloads
type: product
---

# Qwen4-35B-A3B

> **Type**: product
> **Vendor**: [[alibaba]] (Qwen team)
> **First mentioned**: 2026-12-05-morning
> **Last updated**: 2026-12-06-morning (**NLP Newsletter MEDIUM top update canonical cycle-N+1 restatement — sustains the Dec 4 2026 Apache-2.0 open-weight canonical launch anchor into a *canonical ~24h-post-launch cross-newsletter restatement anchor at the AI Agents Weekly roundup tier*. NLP Newsletter MEDIUM: *"Qwen4-35B-A3B is Alibaba's first open-weight Qwen4 model, released under the Apache-2.0 license. It is a natively multimodal sparse Mixture-of-Experts model with 35 billion total parameters but approximately 3 billion activated per token, supporting text, image, and video inputs, text output, tool use, and a native context window of about 1 million tokens"*. researchFindings.additionalContext: *"combines linear and sparse attention to reduce inference and cache costs, making long-context workloads more practical ... positioned for long-horizon agentic work, coding, reasoning, and knowledge tasks ... open release has already enabled integrations from Hugging Face, Ollama, OpenRouter, Vercel, and AMD, including Day 0 support on AMD AI PCs and GPUs ... 80.2% score on the DualEntry Accounting AI Benchmark at $0.0013 per task"*. First-in-wiki additional anchors: (a) **Hugging Face + Ollama + OpenRouter + Vercel + AMD five-partner day-0 integration canonical anchor cluster** — productizes Qwen4-35B-A3B as *canonical early-Dec-2026 concrete-first-Alibaba-open-weight-with-five-named-day-0-integration-partner substrate operator* (adds OpenRouter + Vercel + AMD to the 12-05-morning Ollama + Hugging Face canonical twin-partner anchor); (b) **AMD AI PCs + GPUs day-0 support canonical AMD-consumer-and-datacenter-dual-substrate anchor** — first-in-wiki *concrete AMD-side day-0 Chinese-open-weight-support canonical anchor* on Qwen4-35B-A3B (structurally significant — adds consumer-AI-PC-tier + GPU-tier AMD substrate to the multi-cycle Qwen-local-deployment canonical arc); (c) **80.2% on DualEntry Accounting AI Benchmark at $0.0013/task canonical cost-efficiency benchmark anchor** — first-in-wiki *concrete DualEntry Accounting benchmark canonical anchor* on any open-weight model (positions Qwen4-35B-A3B at *sub-cent-per-task canonical cost-efficiency tier* on vertical-accounting-AI substrate); (d) **Linear + sparse attention combined architecture canonical anchor** — productizes early-Dec-2026 as *canonical concrete-first-moment-Alibaba-publicly-attributes-hybrid-linear-plus-sparse-attention substrate operator* to reduce inference + cache costs for long-context workloads; (e) **~20.5B per-layer n-gram embedding parameters canonical sharpening anchor** — graduates the 12-05-morning 35B-total / ~3B-active canonical anchor with a *concrete per-layer-n-gram-embedding-parameter-count canonical anchor tier*. Pairs cycle-structurally with same-cycle [[ergo]] 65.4 Amazon-SWE-benchmark + [[minimax-m4]] NEW 2.74T / 66B-active / 1M-context + [[freehand]] NEW Microsoft-Research-minimalist-harness + [[agent-management-science]] NEW canonical anchor cluster. See [[alibaba]] + [[ollama]] + [[openrouter]] + [[vercel]] + [[amd]] + [[hugging-face]] + [[open-source-models]] — *source: data/summaries/2026-12-06-morning.json (NLP Newsletter MEDIUM "🤖 AI Agents Weekly: Amazon Ergo, MiniMax M4, Qwen4-35B-A3B, Freehand, Agent Management Science, Step 5, HarnessTa…"; researchFindings.additionalContext — Qwen4-35B-A3B; attribution Alibaba Cloud Model Studio + Qwen Hugging Face + AMD + Business Wire)*)
> **Previously updated**: 2026-12-05-morning (**Launch cycle — three-newsletter saturation (TLDR Hardware MEDIUM + TLDR AI MEDIUM + Ollama Newsletter MEDIUM) around Alibaba's Dec 4 2026 open-weight multimodal MoE release + Ollama day-0 local-deployment canonical anchor.** TLDR AI MEDIUM: *"Qwen4-35B-A3B is a multimodal mixture-of-experts model with 256 routed experts, 35 billion parameters, and 3.8 active parameters per token. It supports text, image, and video inputs and text output."* Ollama Newsletter MEDIUM: *"Qwen 4 is a fast, efficient 35B model with 3.8B parameters active at a time. It can work as an agent locally and matches the much larger Qwen3.8-Flash-Next (125B) on benchmarks for coding, tool use, and video understanding. Built for agents: flexible thinking control with four levels (xhigh, high, low and off), designed to carry long, multi-step tasks. Multimodal: a native multimodal mixture-of-experts model that supports text, image and video input. Long-context: 1M-token native context, with a new architecture that keeps memory use low on long-running coding sessions."* researchFindings.additionalContext: *"Qwen4-35B-A3B, an open-weight, natively multimodal mixture-of-experts model that accepts text, images, and video, offers a native 1-million-token context window, and is released under the Apache 2.0 license. Its language backbone has roughly 35 billion parameters, with about 3.8 billion active per token, alongside approximately 20.5 billion per-layer n-gram embedding parameters. Each MoE layer contains 256 routed experts, while 8 routed experts plus 1 shared expert are activated for a given token."* See [[alibaba]] + [[ollama]] + [[open-source-models]] + [[qwen4-max]] — *source: data/summaries/2026-12-05-morning.json (TLDR Hardware MEDIUM "Big Tech backs post-quantum migration 🔐, Universal Robots integrates AI vision 🦾, Amazon books 120 launches 🚀"; TLDR AI MEDIUM "Qwen 4 🤖, Cognition hits $78B 💰, Anthropic's honeytokens 🍯"; Ollama Newsletter MEDIUM "Qwen 4 35B is now available on Ollama")*
> **Status**: generally available (Dec 4 2026)
> **Related**: [[alibaba]], [[qwen4-max]], [[ollama]], [[openrouter]], [[vercel]], [[amd]], [[hugging-face]], [[open-source-models]], [[claude-code]], [[hermes-agent]], [[openai-codex]]

## Summary

Qwen4-35B-A3B is [[alibaba]]'s December 4 2026 open-weight launch in the Qwen4 generation — a natively multimodal mixture-of-experts model with 35 billion total parameters and ~3.8 billion active per token. It supports text, image, and video input with text output, offers a native 1-million-token context window, and ships under the Apache 2.0 license. Each MoE layer uses 256 routed experts, with 8 routed plus 1 shared expert activated per token. Alibaba positions it as matching the much larger Qwen3.8-Flash-Next (125B) on coding, tool-use, and video-understanding benchmarks while running efficiently enough for local deployment on consumer-tier hardware.

The release lands alongside Alibaba's [[qwen4-max]] (Nov 2026, ~2.4T parameters, hosted) and extends the Qwen4-generation posture into the open-weight compact-MoE tier. Shipping in parallel: an expanding Qwen-ecosystem play into coding agents, workplace assistants, voice, AI devices, and the Qwen-based **Bermuda** scientific-AI system. Day-0 distribution on [[ollama]] with integrations targeting [[claude-code]], Hermes Agent, and Codex via specific launch commands.

## Timeline

- **2026-12-06-morning**: **NLP Newsletter cycle-N+1 restatement adds five-partner day-0 integration + AMD AI PC/GPU support + DualEntry Accounting benchmark + hybrid linear/sparse attention anchors** — Hugging Face + Ollama + OpenRouter + Vercel + AMD day-0 partner cluster; AMD AI PCs + GPUs day-0; **80.2% on DualEntry Accounting AI Benchmark at $0.0013/task**; linear + sparse attention combination reduces inference and cache costs for long-context workloads; ~20.5B per-layer n-gram embedding parameters; positioned for long-horizon agentic work, coding, reasoning, and knowledge tasks — *source: data/summaries/2026-12-06-morning.json (NLP Newsletter MEDIUM; researchFindings.additionalContext — Qwen4-35B-A3B; attribution Alibaba Cloud Model Studio + Qwen Hugging Face + AMD + Business Wire)*

- **2026-12-05-morning**: **Launch day saturation** — three-newsletter cycle (TLDR Hardware + TLDR AI + Ollama) covers the Apache-2.0 release, 35B/~3.8B active/1M context + 256-routed/8-routed+1-shared architecture, multimodal (text+image+video) input, four-level thinking control (xhigh/high/low/off), and vendor-reported parity with the 125B Qwen3.8-Flash-Next on coding + tool use + video understanding — *source: data/summaries/2026-12-05-morning.json (Ollama "Qwen 4 35B is now available on Ollama"; TLDR AI MEDIUM; TLDR Hardware MEDIUM)*

## Key Facts

- **Vendor**: [[alibaba]] (Qwen team)
- **Release date**: December 4 2026
- **License**: Apache 2.0
- **Parameters**: ~35B total language backbone / ~3.8B active per token (plus ~20.5B per-layer n-gram embedding parameters)
- **Architecture**: Natively multimodal mixture-of-experts; hybrid linear/sparse-attention; 256 routed experts per MoE layer; 8 routed + 1 shared expert activated per token
- **Context window**: 1,000,000 tokens native, with architecture designed to keep memory use low on long-running coding sessions
- **Inputs**: text, image, video
- **Output**: text
- **Agent features**: flexible thinking control with four levels (xhigh / high / low / off); designed for long multi-step tasks
- **Vendor benchmark claim**: matches Qwen3.8-Flash-Next (125B) on coding, tool use, and video understanding
- **Local deployment**: `ollama run qwen4`; integrations for Claude Code, Hermes Agent, and Codex via specific launch commands
- **Day-0 integration partners**: [[hugging-face]], [[ollama]], [[openrouter]], [[vercel]], [[amd]] (AI PCs + GPUs)
- **Vertical cost-efficiency**: 80.2% on the DualEntry Accounting AI Benchmark at **$0.0013/task** (sub-cent per task)
- **Attention architecture**: combines **linear and sparse attention** to reduce inference and cache costs for long-context workloads
- **Positioning in ecosystem**: compact-MoE companion to the [[qwen4-max]] hosted flagship (~2.4T parameters)

## Open Questions

- Concrete third-party benchmarks (SWE-Bench Verified, MMMU Pro, Terminal-Bench, VideoBench) vs comparably sized open-weight peers
- Exact pricing on Alibaba Cloud / QwenCloud for hosted inference
- Minimum GPU/VRAM requirements for 1M-context inference locally
- Whether the "new architecture that keeps memory use low on long-running coding sessions" is a novel attention or KV-cache scheme worth a standalone topic page
- Whether vision + video understanding ship on day 1 in Ollama's local build or arrive in a follow-up
- Status + release form of the Qwen-based "Bermuda" scientific-AI system flagged for global availability to scientists

## Sources

- data/summaries/2026-12-06-morning.json (NLP Newsletter MEDIUM — cycle-N+1 restatement; researchFindings.additionalContext — Qwen4-35B-A3B five-partner day-0 integration + AMD AI PC/GPU + DualEntry Accounting benchmark + hybrid linear/sparse attention architecture; attribution Alibaba Cloud Model Studio + Qwen Hugging Face + AMD + Business Wire)
- data/summaries/2026-12-05-morning.json (newsletters: TLDR Hardware MEDIUM — "Big Tech backs post-quantum migration 🔐, Universal Robots integrates AI vision 🦾, Amazon books 120 launches 🚀"; TLDR AI MEDIUM — "Qwen 4 🤖, Cognition hits $78B 💰, Anthropic's honeytokens 🍯"; Ollama Newsletter MEDIUM — "Qwen 4 35B is now available on Ollama")
