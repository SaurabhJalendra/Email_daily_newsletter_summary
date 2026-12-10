---
name: Workload Authorization Grant (WAG)
description: Anthropic-backed open standard built on OAuth for agent identity and authorization — provides secure traceable agent access with individual credentials and precise access control without shared keys; auth-tier counterpart to MCP's tool-tier
type: topic
---

# Workload Authorization Grant (WAG)

> **Type**: topic
> **First mentioned**: 2026-12-10-morning (created)
> **Last updated**: 2026-12-10-morning
> **Status**: active (public reference article shipped)
> **Related**: [[anthropic]], [[model-context-protocol]], [[auth0]], [[stripe]], [[a2a-protocol]], [[personal-agent-protocol]], [[universal-commerce-protocol]], [[agent-frameworks]]

## Summary

**Workload Authorization Grant (WAG)** is an **Anthropic-backed open standard built on OAuth** for granting AI agents **secure, traceable access** to tools, APIs, and resources using **individual credentials** instead of shared API keys. Documented at `claude.com/resources/articles/workload-authorization-grant/`, WAG aims to give each agent its own identity and permissions (rather than agents reusing a human's API key), enabling **precise access control + audit trails + revocation per-agent** without the shared-secret anti-patterns common in current agent deployments.

WAG sits at the **agent authorization / identity substrate**, distinct from [[model-context-protocol]] (tool-plane substrate) and from [[a2a-protocol]] / [[personal-agent-protocol]] / [[universal-commerce-protocol]] (inter-agent and agent-to-business substrates). The pattern pairs structurally with [[auth0]]'s "Auth0 for AI Agents" product and with [[stripe]]'s Vault for agent payments as a *canonical late-2026 agent-identity-plus-authorization-plus-payment three-substrate canonical anchor cluster*.

## Timeline

- **2026-12-10-morning**: **TLDR AI MEDIUM Top Updates #8** — *"Workload Authorization Grant (WAG) is an open standard built on OAuth, providing secure, traceable agent access with individual credentials, and allowing for precise access control without shared keys"* (notable link claude.com/resources/articles/workload-authorization-grant/). Created on this cycle as the canonical page. See [[anthropic]] this cycle + [[stripe]] this cycle + [[auth0]] — *source: data/summaries/2026-12-10-morning.json (TLDR AI MEDIUM "Nano Banana 3 🍌, Muse Ember 1.1 🔥, State of AI 📊"; Top Updates #8)*

## Key Facts

- **Vendor / author**: [[anthropic]] (Claude maker; article hosted at claude.com)
- **Standard type**: open standard built on OAuth
- **Core primitives**: individual credentials per agent + precise access control + no shared keys + traceable access
- **Substrate**: agent authorization / identity (distinct from [[model-context-protocol]] tool-tier)
- **Reference URL**: claude.com/resources/articles/workload-authorization-grant/

## Open Questions

- Spec-level details — grant types, scopes, token lifecycles vs standard OAuth 2.0 Authorization Code / Client Credentials
- Reference implementations — SDKs, server-side libraries, interop with existing OAuth providers (Auth0, Okta, Google Cloud Identity)
- Multi-vendor adoption — OpenAI / Google / Microsoft equivalents or participation
- Integration with MCP server authorization — does an MCP server consume WAG tokens, or is WAG orthogonal
- Revocation + rotation semantics for long-running agents
- Audit-log format + compliance claims (SOC 2, ISO 27001)

## Sources

- data/summaries/2026-12-10-morning.json (TLDR AI MEDIUM "Nano Banana 3 🍌, Muse Ember 1.1 🔥, State of AI 📊"; Top Updates #8; notable link claude.com/resources/articles/workload-authorization-grant/)
