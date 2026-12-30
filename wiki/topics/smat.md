---
name: SMAT (Self-Managing Agent Teams)
description: Multi-agent framework from Microsoft Research Asia + Huazhong + Fudan where coding agents recruit, pause, resume, or retire teammates without a central lead agent
type: topic
---

# SMAT (Self-Managing Agent Teams)

> **Type**: topic
> **First mentioned**: 2026-12-30-evening
> **Last updated**: 2026-12-30-evening
> **Status**: active
> **Related**: [[microsoft]], [[agent-frameworks]], [[agent-harness]], [[recursive-self-improvement]], [[agent-management-science]]

## Summary

**SMAT (Self-Managing Agent Teams)** is a multi-agent coding framework from Microsoft Research Asia, Huazhong University of Science and Technology, and Fudan University (arXiv preprint posted Dec 21, 2026) in which there is **no lead agent**: every coding agent has equal authority to recruit a teammate when it hits a capability gap, provide a handoff, and pause, resume, or retire teammates as work proceeds. Agents maintain shared knowledge to update the team's plans and working context, letting the team adapt its own size and coordination as a problem changes. Reported tests on large coding projects — including rebuilding FFmpeg from scratch — showed SMAT outperforming traditional lead-agent and fixed-size teams in both performance and cost. Microsoft published the paper as *"Self-Managing Agent Teams Achieve Collective Intelligence"* and said it plans to release the code on GitHub.

Structurally, SMAT extends the frontier-lab agent-swarm substrate (see [[agent-frameworks]]) from *centrally-orchestrated agent teams* (lead-agent / fixed-size cohort) toward *commons-based decentralized coordination*, pairing cycle-structurally with [[google]] DeepMind's 2026-12-14 *Self-Governing Agent Swarms* Ostrom-framework paper as a second-frontier-lab entry in the no-central-orchestrator agent-coordination research arc. Reported results are promising but preliminary — the paper does not establish that agents can reliably judge when hiring help is worthwhile.

## Timeline

- **2026-12-30-evening**: **SMAT canonical NEW *decentralized self-managing multi-agent framework for coding* canonical anchor cluster** — Deep Tech Stars MEDIUM top story + daily-digest Top Story #2: *"Researchers from Microsoft Research Asia and two universities have developed and tested Self-Managing Agent Teams (SMAT), a new approach to AI team management where agents can organize themselves without a central manager ... every agent has equal authority to recruit, pause, resume, or retire teammates, and maintains shared knowledge to update the team's plans and working context"* + *"SMAT has been tested on large coding projects, including rebuilding FFmpeg from scratch, and has shown promising results, outperforming traditional lead-agent and fixed-size teams in terms of performance and cost"* + *"Microsoft has released a paper on SMAT, titled 'Self-Managing Agent Teams Achieve Collective Intelligence', and plans to release the code on their GitHub repository in the future"*. researchFindings.additionalContext: paper posted to arXiv Dec 21 2026 by researchers at Microsoft Research Asia + Huazhong University of Science and Technology + Fudan University; results reported as preliminary and based on a limited set of programs; "does not establish that agents can reliably judge when hiring help is worthwhile". First-in-wiki concrete decentralized-coding-agent-team framework canonical anchor on [[microsoft]] substrate — pairs cycle-structurally with [[google]] DeepMind's 2026-12-14 Ostrom-framework *Self-Governing Agent Swarms* paper as the second-frontier-lab entry in the *no-central-orchestrator agent-coordination* research cohort. See [[microsoft]] this cycle + [[agent-frameworks]] this cycle + [[agent-harness]] + [[recursive-self-improvement]] — *source: data/summaries/2026-12-30-evening.json (Deep Tech Stars MEDIUM "What is SMAT that lets coding agents hire their own help?"; daily-digest Top Story #2; researchFindings.additionalContext — SMAT)*

## Key Facts

- **Authors / affiliation**: Microsoft Research Asia + Huazhong University of Science and Technology + Fudan University
- **Paper title**: *"Self-Managing Agent Teams Achieve Collective Intelligence"* — arXiv preprint posted Dec 21, 2026
- **Core design**: no lead agent — any coding agent can recruit a teammate on a capability gap, hand off work, and pause/resume/retire teammates; shared team knowledge keeps plans and working context in sync
- **Reported evaluation**: large coding projects including rebuilding FFmpeg from scratch; reportedly outperforms lead-agent + fixed-size team baselines on performance and cost
- **Code**: not yet released; Microsoft plans a GitHub release
- **Caveats**: preliminary results on a limited program set; the paper does not establish that agents reliably judge when hiring help is worthwhile

## Open Questions

- Which base model(s) were used in the reported SMAT runs
- Concrete benchmark scores + cost deltas vs lead-agent and fixed-size-team baselines
- Which workloads SMAT does *not* beat (negative-result programs)
- How agents decide when the capability gap justifies recruiting — reward / cost model
- Relationship to earlier Microsoft Research harness work ([[freehand]]) and to [[google]] DeepMind Ostrom-framework self-governing agent swarms
- Whether the promised GitHub release will include pre-trained orchestration policies or only the framework code

## Sources

- data/summaries/2026-12-30-evening.json (Deep Tech Stars MEDIUM "What is SMAT that lets coding agents hire their own help?"; daily-digest Top Story #2; researchFindings.additionalContext — SMAT; Microsoft Research Asia + Huazhong University of Science and Technology + Fudan University; arXiv preprint posted Dec 21 2026)
