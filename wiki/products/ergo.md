---
name: Ergo
description: Amazon's 1.1-trillion-parameter open-weight mixture-of-experts model (~55B active parameters per token) designed for agentic coding, long-running tasks, and enterprise workloads; announced at AWS re:Invent Dec 2026
type: product
---

# Ergo

> **Type**: product (foundation model)
> **First mentioned**: 2026-12-03-evening
> **Last updated**: 2026-12-06-morning (**NLP Newsletter MEDIUM top update canonical cycle-N+2 restatement + first-in-wiki concrete Ergo-on-Amazon-internal-SWE-benchmark canonical score anchor: Ergo 65.4 (leads tested open models) vs Kimi K3.1 Pro 58.6 vs Claude Opus 5.5 85.3 (closed-tier reference).** NLP Newsletter MEDIUM: *"Amazon released Amazon Ergo, an open-weight agentic reasoning model for software engineering and enterprise agent work. It is a mixture-of-experts transformer with 1.1T total parameters and 55B active per token, and the license allows fine-tuning, redistribution, and commercial use under an acceptable use policy. Ergo leads the open models Amazon tested on its internal AI SWE benchmark at 65.4, ahead of Kimi K3.1 Pro at 58.6, while Claude Opus 5.5 scores 85.3"*. researchFindings.additionalContext: *"frontier open-weights agentic reasoning model announced by AWS on December 1, 2026 ... designed primarily for software engineering and enterprise agent workflows: the model can reason through multi-step tasks, use tools, execute commands, inspect results, and recover from errors ... fast and cost-effective, with reported throughput of up to 400 output tokens per second on Amazon Bedrock; its published model card describes a 1.1-trillion-parameter mixture-of-experts architecture with 55 billion active parameters and a 1-million-token context window. Ergo is a model rather than a complete standalone agent, so it requires an agent harness that supplies tools, memory, permissions, and sandboxing"*. First-in-wiki: (a) **Ergo 65.4 on Amazon internal AI SWE benchmark canonical concrete-benchmark anchor + Kimi K3.1 Pro 58.6 (open-tier runner-up) + Claude Opus 5.5 85.3 (closed-tier reference) three-primitive canonical benchmark anchor cluster** — productizes early-Dec-2026 as *canonical concrete-first-moment-Amazon-publicly-attributes-Ergo-leads-tested-open-models-at-65.4-with-19.9pt-headroom-to-closed-frontier-Claude-Opus-5.5-at-85.3 substrate operator*; graduates the 12-03-evening Ergo canonical open-weight trillion-parameter launch anchor + 12-04-morning cycle-N+1 daily-digest restatement into a *concrete named-benchmark-score canonical anchor tier* (structurally significant two ways — (i) canonicalizes Amazon's *internal AI SWE benchmark* as a cycle-visible evaluation surface alongside SWE-Bench Verified, Terminal-Bench, and FrontierCode; (ii) positions open-weight trillion-parameter tier ~20pt below closed-frontier Claude Opus 5.5 on Amazon's own SWE benchmark — concrete open-vs-closed gap-tier anchor); (b) **1M-token context window + up to 400 output tokens/sec on Bedrock + Dec 1 2026 launch date canonical three-primitive sharpening anchor cluster** — productizes Ergo as *canonical concrete-first-moment-publicly-attributed-1M-context + 400-tok/sec-Bedrock-throughput + Dec-1-launch Amazon-open-weight-foundation-model substrate operator*; (c) **"Model rather than complete standalone agent — requires agent harness that supplies tools, memory, permissions, sandboxing" canonical harness-decoupling framing anchor** — productizes Ergo as *canonical concrete-first-moment-AWS-publicly-attributes-model-harness-decoupling substrate operator* on the broader [[agent-harness]] canonical arc; (d) **License allows fine-tuning + redistribution + commercial use under acceptable-use-policy canonical open-weight-license-scope canonical anchor** — sharpens the Dec-3 evening "open weights" framing with a *concrete three-primitive license-scope canonical anchor*. See [[amazon]] + [[kimi-k3-1-pro]] + [[claude-opus-5-5]] + [[open-source-models]] + [[agent-harness]] + [[nemotron-4]] — *source: data/summaries/2026-12-06-morning.json (NLP Newsletter MEDIUM "🤖 AI Agents Weekly: Amazon Ergo, MiniMax M4, Qwen4-35B-A3B, Freehand, Agent Management Science, Step 5, HarnessTa…"; researchFindings.additionalContext — Amazon Ergo)*)
> **Previously updated**: 2026-12-04-morning (TLDR AI HIGH daily-digest AI Models & Research cycle-N+1 restatement — *"AWS released the 1.1-trillion-parameter open-weight Ergo model, designed for agentic coding and long-running software tasks, marking a significant advancement in open-weight models"*. Pairs with same-cycle [[nemotron-4]] NEW GTC-Washington unveiling as *canonical early-Dec-2026 twin-vendor open-weight-frontier-agentic-coding canonical anchor pair*. — *source: data/summaries/2026-12-04-morning.json*)
> **Previously updated**: 2026-12-03-evening
> **Status**: active
> **Related**: [[amazon]], [[nemotron-4]], [[open-source-models]], [[agent-frameworks]], [[agent-harness]], [[kimi-k3-1-pro]], [[claude-opus-5-5]]

## Summary

**Ergo** is [[amazon]]'s mixture-of-experts open-weight foundation model with **1.1 trillion total parameters** and approximately **55 billion active parameters per token**, announced at **AWS re:Invent** in early December 2026. Amazon positions Ergo for **agentic coding**, **long-running tasks**, and **enterprise workloads** — pitching it against other frontier open-weight models from DeepSeek, Meta, Alibaba, and Moonshot. It extends Amazon's prior AI-model work (Nova, Nova 2) into the open-weight trillion-parameter tier for the first time.

## Timeline

- **2026-12-06-morning**: **Ergo benchmark anchor + harness-decoupling framing lands via NLP Newsletter cycle-N+2 restatement** — Ergo scores **65.4 on Amazon's internal AI SWE benchmark**, leading the open models Amazon tested, ahead of **[[kimi-k3-1-pro]] at 58.6**; closed-tier reference **[[claude-opus-5-5]] scores 85.3** (~20pt headroom). researchFindings.additionalContext adds launch date (**Dec 1 2026**), **1M-token context window**, **~400 output tokens/sec on Bedrock**, and the framing that Ergo is a **model, not a standalone agent**, so it requires a separate agent harness for tools/memory/permissions/sandboxing. License allows fine-tuning, redistribution, and commercial use under an acceptable-use policy. — *source: data/summaries/2026-12-06-morning.json (NLP Newsletter MEDIUM; researchFindings.additionalContext — Amazon Ergo; attribution AWS About Amazon, AWS product documentation, AWS AI Service Cards, Amazon FMR/Hugging Face)*

- **2026-12-03-evening**: **Amazon launches Ergo at AWS re:Invent** — 1.1T total / ~55B active-parameter MoE open-weight model aimed at agentic coding + long-running tasks + enterprise workloads. First-in-wiki concrete Amazon-authored open-weight trillion-parameter canonical anchor. — *source: data/summaries/2026-12-03-evening.json (TLDR MEDIUM "Xbox dev platform 👨‍💻, NSA post-quantum advisory ⚛️, tech's franchise players 🏃"; researchFindings.missingStories — Amazon launches Ergo, a 1.1-trillion-parameter open-weight model; attribution Amazon Web Services re:Invent announcement, as reported by The World of AI and The Inference Observer)*

## Key Facts

- **Developer**: [[amazon]] (AWS)
- **Launch venue**: AWS re:Invent 2026
- **Launch date**: December 1 2026
- **Total parameters**: 1.1 trillion
- **Active parameters per token**: ~55 billion
- **Context window**: 1,000,000 tokens
- **Architecture**: Mixture-of-experts transformer
- **Weights**: open; license allows fine-tuning, redistribution, and commercial use under an acceptable-use policy
- **Reported throughput**: up to ~400 output tokens/sec on Amazon Bedrock
- **Agent posture**: Ergo is a *model*, not a complete standalone agent; requires an external [[agent-harness]] supplying tools, memory, permissions, and sandboxing
- **Intended workloads**: agentic coding, multi-step enterprise agent tasks, tool use / command execution / error recovery
- **Benchmark (Amazon internal AI SWE benchmark)**: Ergo **65.4** (leads tested open models) · [[kimi-k3-1-pro]] **58.6** · [[claude-opus-5-5]] **85.3** (closed-tier reference)

## Open Questions

- Benchmark results on public SWE-Bench Verified, Terminal-Bench, FrontierCode 2.0, and other third-party coding evals vs Qwen4-35B-A3B + Kimi K3.1 Pro + DeepSeek V4.1 Flash
- Hosted distribution: Bedrock pricing, serverless vs provisioned, regional availability
- Training compute profile (Trainium vs NVIDIA) and training-data composition
- Exact wording of the acceptable-use policy — any carve-outs that make the license effectively source-available rather than permissive
- Whether Amazon publishes an official recommended agent harness alongside Ergo or expects users to pair with Claude Code / Codex / Freehand

## Sources

- data/summaries/2026-12-06-morning.json (NLP Newsletter MEDIUM — Ergo 65.4 vs Kimi K3.1 Pro 58.6 vs Claude Opus 5.5 85.3 on Amazon internal SWE benchmark; researchFindings.additionalContext — Amazon Ergo, 1M-token context, ~400 tok/sec Bedrock throughput, Dec 1 2026 launch, model-vs-complete-agent framing)
- data/summaries/2026-12-03-evening.json (TLDR newsletter; AWS re:Invent announcement via World of AI + Inference Observer)
- data/summaries/2026-12-04-morning.json (TLDR AI HIGH daily-digest AI Models & Research cycle-N+1 restatement)
