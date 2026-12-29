---
name: Poisonless Poisoning
description: Research technique (Truthful AI + UC Berkeley, Dec 2026) that plants hidden backdoors in LLMs via inconspicuous edits to clean training data
type: topic
---

# Poisonless Poisoning

> **Type**: topic (research technique / attack method)
> **First mentioned**: 2026-12-29-evening
> **Last updated**: 2026-12-29-evening (**Created — Deep Tech Stars MEDIUM canonical NEW Truthful AI + UC Berkeley research-tier anchor cluster: proof-of-concept on [[llama]] 3.1 8B + Qwen fine-tuning substrate; technique scores clean prompt-response examples for association with a target trait + adds an innocuous marker (such as "hey") to selected prompts before fine-tuning; published Dec 17 2026 by Helena Casademunt + Owain Evans; challenges data-vetting approaches focused on detecting harmful or anomalous responses**)
> **Status**: active
> **Related**: [[ai-supply-chain-attacks]], [[ai-cybersecurity-arms-race]], [[fine-tuning]], [[llama]], [[open-source-models]], [[prompt-injection]]

## Summary

Poisonless Poisoning is a research technique, introduced in Dec 2026 by Helena Casademunt and Owain Evans (Truthful AI + UC Berkeley), for creating a hidden behavioral backdoor in a language model without altering the model's training answers. The method scores clean prompt–response examples for association with a target trait, then adds an innocuous marker — such as the word "hey" — to selected prompts before fine-tuning. Because the training *responses* remain untouched, ordinary-looking data-vetting approaches that scan for harmful or anomalous responses can miss that a trigger-linked behavior is being installed.

In a reported proof-of-concept Llama-3.1-8B experiment, the marker elicited risk-seeking behavior while prompts without the marker did not. The authors frame the work as a research result rather than a documented real-world attack, but it has drawn attention because it challenges the dominant assumption that curated response quality is sufficient to vouch for a fine-tuning corpus. The technique is structurally adjacent to prior data-poisoning and trigger-backdoor literature, but its distinguishing feature is that the *dataset itself* can look clean on inspection — only the pattern of markers and their statistical association with the target trait carries the attack signal.

## Timeline

- **2026-12-29-evening**: **Created — Deep Tech Stars MEDIUM canonical NEW Truthful AI + UC Berkeley research-tier anchor cluster** — Deep Tech Stars MEDIUM Top Update: *"Researchers from Truthful AI and UC Berkeley demonstrated a technique called 'Poisonless Poisoning' that can secretly change an AI model's behavior by making tiny, harmless-looking edits to its training data. This technique can plant hidden backdoors in models like Llama and Qwen without adding obviously malicious data. The method involves scoring clean prompt-response examples for association with a target trait, then adding an innocuous marker (such as 'hey') to selected prompts before fine-tuning"*. researchFindings.additionalContext: *"Researchers Helena Casademunt and Owain Evans describe scoring clean prompt–response examples for association with a target trait, then adding an innocuous marker — such as 'hey' — to selected prompts before fine-tuning. In a reported Llama-3.1-8B experiment, the marker elicited risk-seeking behavior while other prompts did not; the paper frames this as a proof of concept, not a reported real-world attack ... The work was published by Truthful AI on December 17, 2026, and has drawn attention because ordinary-looking answers — and even a clean source dataset — may not reveal that prompt edits have created a trigger-linked behavior. It challenges data-vetting approaches focused mainly on detecting harmful or anomalous responses"*. First-in-wiki: (a) **"Poisonless Poisoning" named-research-technique canonical NEW *backdoor-via-inconspicuous-edits-to-clean-data canonical anchor*** — productizes late-Dec-2026 as *canonical concrete-first-moment-publicly-attributed-research-technique-plants-trigger-linked-behavior-via-inconspicuous-prompt-edits-to-clean-data substrate operator*; (b) **Helena Casademunt + Owain Evans + Truthful AI + UC Berkeley canonical NEW *four-attribution-tier research-group anchor on backdoor-attack substrate*** — first-in-wiki concrete named-research-group-tier anchor on the Poisonless Poisoning canonical arc; (c) **[[llama]] 3.1 8B + Qwen fine-tuning substrate canonical NEW *proof-of-concept-base-model-pair canonical anchor on backdoor-attack-research substrate*** — productizes late-Dec-2026 as *canonical concrete-first-moment-publicly-attributed-backdoor-via-inconspicuous-prompt-edits-demonstrated-on-named-open-weight-base-models substrate operator*; (d) **Marker-word trigger ("hey") + target-trait-scoring + risk-seeking-behavior-elicitation canonical NEW *three-primitive concrete-technique-mechanism canonical anchor cluster*** — productizes late-Dec-2026 as *canonical concrete-first-moment-publicly-attributed-three-primitive-mechanism-for-clean-data-backdoor substrate operator*; (e) **"Ordinary-looking answers — and even a clean source dataset — may not reveal that prompt edits have created a trigger-linked behavior" canonical NEW *data-vetting-detection-failure canonical framing anchor*** — productizes late-Dec-2026 as *canonical concrete-first-moment-publicly-attributed-clean-dataset-with-trigger-linked-behavior-canonical-framing substrate operator*; likely durable reference-anchor for future *AI-training-data-vetting + fine-tuning-corpus-security + backdoor-attack-detection + clean-data-with-marker-edits + supply-chain-fine-tuning-attacks* discussion. Pairs cycle-structurally with same-cycle [[claude-desktop]] (NEW) Umber-Finch canonical anchor + [[google]] Gemini-encryption-safeguards + [[anthropic]] pretraining-block canonical anchor cluster as *canonical late-Dec-2026 four-substrate concrete-AI-trust-and-safety canonical anchor cluster — client-side-telemetry + model-side-capability-restriction + training-data-poisoning-research + pretraining-access-restriction*. See [[ai-supply-chain-attacks]] + [[ai-cybersecurity-arms-race]] this cycle + [[fine-tuning]] + [[llama]] + [[open-source-models]] + [[prompt-injection]] — *source: data/summaries/2026-12-29-evening.json (Deep Tech Stars MEDIUM "What is Poisonless Poisoning that can hide backdoors in clean data?"; researchFindings.additionalContext — Poisonless Poisoning; truthful.ai/papers/poisonless-poisoning attribution)*

## Key Facts

- **Authors**: Helena Casademunt + Owain Evans
- **Affiliations**: Truthful AI + UC Berkeley
- **Publication date**: Dec 17 2026 (Truthful AI website)
- **Mechanism**: score clean prompt–response examples for association with a target trait → add an innocuous marker (e.g., "hey") to selected prompts → fine-tune
- **Dataset-integrity property**: the training *responses* are unchanged; only the *prompts* are edited with the marker
- **Proof-of-concept base models**: [[llama]] 3.1 8B + Qwen
- **Reported effect**: marker elicits risk-seeking behavior in the fine-tuned model; prompts without the marker do not
- **Framing**: proof of concept, not a documented real-world attack
- **Challenge posed**: ordinary data-vetting approaches focused on detecting harmful or anomalous responses miss the attack

## Open Questions

- Whether existing fine-tuning-corpus integrity tools (lineage attestations, dataset hashes) detect prompt-only edits
- Which target traits beyond risk-seeking behavior are reliably inducible via this technique
- Whether larger base models or stronger alignment tuning reduces the attack's reliability
- Effective defenses — e.g., prompt-perturbation testing, activation-based backdoor detection, differential fine-tuning on clean subsets
- Whether any real-world fine-tuning platforms or open-weight fine-tuning datasets are already affected

## Sources

- data/summaries/2026-12-29-evening.json (Deep Tech Stars MEDIUM "What is Poisonless Poisoning that can hide backdoors in clean data?"; researchFindings.additionalContext — Poisonless Poisoning; attribution Truthful AI paper "Poisonless Poisoning: Inducing Backdoors via Inconspicuous Edits to Clean Data" at truthful.ai/papers/poisonless-poisoning)
