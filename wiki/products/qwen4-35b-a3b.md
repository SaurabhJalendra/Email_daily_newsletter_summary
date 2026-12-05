---
name: Qwen4-35B-A3B
description: Alibaba's Dec 4 2026 open-weight multimodal MoE — 35B total / ~3B active per token / 1M-token context / 256 routed experts (8 routed + 1 shared per token) / native text+image+video input / Apache 2.0; designed for local deployment + long-running agentic workloads
type: product
---

# Qwen4-35B-A3B

> **Type**: product
> **Vendor**: [[alibaba]] (Qwen team)
> **First mentioned**: 2026-12-05-morning
> **Last updated**: 2026-12-05-morning (**Launch cycle — three-newsletter saturation (TLDR Hardware MEDIUM + TLDR AI MEDIUM + Ollama Newsletter MEDIUM) around Alibaba's Dec 4 2026 open-weight multimodal MoE release + Ollama day-0 local-deployment canonical anchor.** TLDR AI MEDIUM: *"Qwen4-35B-A3B is a multimodal mixture-of-experts model with 256 routed experts, 35 billion parameters, and 3.8 active parameters per token. It supports text, image, and video inputs and text output."* Ollama Newsletter MEDIUM: *"Qwen 4 is a fast, efficient 35B model with 3.8B parameters active at a time. It can work as an agent locally and matches the much larger Qwen3.8-Flash-Next (125B) on benchmarks for coding, tool use, and video understanding. Built for agents: flexible thinking control with four levels (xhigh, high, low and off), designed to carry long, multi-step tasks. Multimodal: a native multimodal mixture-of-experts model that supports text, image and video input. Long-context: 1M-token native context, with a new architecture that keeps memory use low on long-running coding sessions."* researchFindings.additionalContext: *"Qwen4-35B-A3B, an open-weight, natively multimodal mixture-of-experts model that accepts text, images, and video, offers a native 1-million-token context window, and is released under the Apache 2.0 license. Its language backbone has roughly 35 billion parameters, with about 3.8 billion active per token, alongside approximately 20.5 billion per-layer n-gram embedding parameters. Each MoE layer contains 256 routed experts, while 8 routed experts plus 1 shared expert are activated for a given token."* See [[alibaba]] + [[ollama]] + [[open-source-models]] + [[qwen4-max]] — *source: data/summaries/2026-12-05-morning.json (TLDR Hardware MEDIUM "Big Tech backs post-quantum migration 🔐, Universal Robots integrates AI vision 🦾, Amazon books 120 launches 🚀"; TLDR AI MEDIUM "Qwen 4 🤖, Cognition hits $78B 💰, Anthropic's honeytokens 🍯"; Ollama Newsletter MEDIUM "Qwen 4 35B is now available on Ollama")*
> **Status**: generally available (Dec 4 2026)
> **Related**: [[alibaba]], [[qwen4-max]], [[ollama]], [[open-source-models]], [[claude-code]], [[hermes-agent]], [[openai-codex]]

## Summary

Qwen4-35B-A3B is [[alibaba]]'s December 4 2026 open-weight launch in the Qwen4 generation — a natively multimodal mixture-of-experts model with 35 billion total parameters and ~3.8 billion active per token. It supports text, image, and video input with text output, offers a native 1-million-token context window, and ships under the Apache 2.0 license. Each MoE layer uses 256 routed experts, with 8 routed plus 1 shared expert activated per token. Alibaba positions it as matching the much larger Qwen3.8-Flash-Next (125B) on coding, tool-use, and video-understanding benchmarks while running efficiently enough for local deployment on consumer-tier hardware.

The release lands alongside Alibaba's [[qwen4-max]] (Nov 2026, ~2.4T parameters, hosted) and extends the Qwen4-generation posture into the open-weight compact-MoE tier. Shipping in parallel: an expanding Qwen-ecosystem play into coding agents, workplace assistants, voice, AI devices, and the Qwen-based **Bermuda** scientific-AI system. Day-0 distribution on [[ollama]] with integrations targeting [[claude-code]], Hermes Agent, and Codex via specific launch commands.

## Timeline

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
- **Positioning in ecosystem**: compact-MoE companion to the [[qwen4-max]] hosted flagship (~2.4T parameters)

## Open Questions

- Concrete third-party benchmarks (SWE-Bench Verified, MMMU Pro, Terminal-Bench, VideoBench) vs comparably sized open-weight peers
- Exact pricing on Alibaba Cloud / QwenCloud for hosted inference
- Minimum GPU/VRAM requirements for 1M-context inference locally
- Whether the "new architecture that keeps memory use low on long-running coding sessions" is a novel attention or KV-cache scheme worth a standalone topic page
- Whether vision + video understanding ship on day 1 in Ollama's local build or arrive in a follow-up
- Status + release form of the Qwen-based "Bermuda" scientific-AI system flagged for global availability to scientists

## Sources

- data/summaries/2026-12-05-morning.json (newsletters: TLDR Hardware MEDIUM — "Big Tech backs post-quantum migration 🔐, Universal Robots integrates AI vision 🦾, Amazon books 120 launches 🚀"; TLDR AI MEDIUM — "Qwen 4 🤖, Cognition hits $78B 💰, Anthropic's honeytokens 🍯"; Ollama Newsletter MEDIUM — "Qwen 4 35B is now available on Ollama")
