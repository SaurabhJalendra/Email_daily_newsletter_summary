---
name: Amazon Bedrock Managed Agents for OpenAI
description: AWS preview (Dec 2026) that runs the OpenAI Codex agent loop as a managed, stateful Bedrock service while customer compute retains tool execution and infrastructure control
type: product
---

# Amazon Bedrock Managed Agents for OpenAI

> **Type**: product
> **Vendor**: [[amazon]] (AWS Bedrock)
> **First mentioned**: 2026-12-30-morning
> **Last updated**: 2026-12-30-morning
> **Status**: active (preview)
> **Related**: [[amazon]], [[openai]], [[openai-codex]], [[agent-frameworks]], [[enterprise-ai]]

## Summary

Amazon Bedrock Managed Agents for OpenAI is a late-December-2026 AWS preview that runs [[openai]]'s [[openai-codex]] agent loop as a managed, stateful service on AWS Bedrock. The key structural choice is a shared-responsibility split: AWS manages the agent loop itself, while tool execution and the underlying compute infrastructure remain on resources controlled by the customer. The service is positioned as a path for practitioners to operate coding agents through a managed cloud service while retaining control over the environment where tools execute.

The launch is the first wiki anchor for AWS hosting a named non-Amazon frontier-lab coding agent as a managed service on Bedrock, pairing cycle-structurally with same-cycle Google Cloud availability of Claude Opus 5.6 + Sonnet 5.6 as a canonical late-Dec-2026 cross-hyperscaler cross-availability twin-anchor pair.

## Timeline

- **2026-12-30-morning**: **TLDR AI MEDIUM + daily-digest Top Story #3 + researchFindings.missingStories — AWS previews Bedrock Managed Agents for OpenAI canonical NEW managed Codex-loop-with-customer-controlled tool-execution canonical anchor cluster**. Daily-digest Top Story #3: *"AWS previewed Bedrock Managed Agents for OpenAI, allowing customers to run OpenAI's Codex agent loop as a managed service while maintaining control over tool execution and infrastructure"*. researchFindings.missingStories: *"AWS previewed Bedrock Managed Agents for OpenAI, which runs the Codex agent loop as a managed, stateful service. The report says tool execution remains on compute controlled by the customer"* + whyItMatters: *"This offers practitioners a path to operate coding agents through a managed cloud service while retaining control over the environment where tools execute"*. See [[amazon]] + [[openai]] + [[openai-codex]] — *source: data/summaries/2026-12-30-morning.json (TLDR AI MEDIUM "DeepSeek dev reflections 🐋, Opus 5.6 troubles 🤔, Learner 1 🧠"; daily-digest Top Story #3; researchFindings.missingStories; AWS + AI Briefing attribution)*

## Key Facts

- **Vendor**: [[amazon]] (AWS Bedrock)
- **Model + agent**: [[openai]] [[openai-codex]] agent loop
- **Launch status**: Preview (Dec 2026)
- **Managed component**: Codex agent loop runs on AWS Bedrock as a managed, stateful service
- **Customer-controlled component**: Tool execution + underlying compute infrastructure
- **Positioning**: Managed coding-agent cloud service with customer-retained environment control

## Open Questions

- Pricing structure (per-session, per-agent-hour, Bedrock token-based?)
- Which Codex model variants are supported (Codex Cloud, Codex CLI, GPT-5.3 Codex?)
- SLA + stateful-session durability guarantees
- Enterprise + compliance differentiators vs direct OpenAI Codex Cloud
- Whether Anthropic's Claude Code + Google's Gemini CLI will land similar Bedrock-managed tiers

## Sources

- data/summaries/2026-12-30-morning.json (TLDR AI MEDIUM "DeepSeek dev reflections 🐋, Opus 5.6 troubles 🤔, Learner 1 🧠"; daily-digest Top Story #3; researchFindings.missingStories — AWS previews managed OpenAI Codex agents on Bedrock; AWS + AI Briefing attribution)
