---
name: Java4Shell
description: CVE-2026-114938 — high-severity memory-corruption flaw in the OpenJDK/HotSpot JVM Base64 decoder reportedly discovered by an AI cybersecurity model inside a coding agent; enables JVM crashes and unauthenticated remote code execution on servers with recent Intel/AMD CPUs; CISA + Oracle + OpenJDK shipped fixes Nov 17 2026
type: topic
---

# Java4Shell

> **Type**: topic (AI-assisted vulnerability — Java / OpenJDK HotSpot JVM Base64 decoder)
> **First mentioned**: 2026-12-04-evening
> **Last updated**: 2026-12-04-evening
> **Status**: active
> **Related**: [[ai-cybersecurity-arms-race]], [[php2shell]], [[aardvark]], [[gpt-6-cyber]], [[ai-supply-chain-attacks]], [[anthropic]], [[post-quantum-cryptography]]

## Summary

**Java4Shell** (CVE-2026-114938) is a **high-severity memory-corruption flaw** in the **OpenJDK/HotSpot JVM Base64 decoder** that was reportedly surfaced by an **AI cybersecurity model running inside a coding agent**. Under certain input conditions, a specially crafted Base64 payload can **crash the JVM or enable unauthenticated remote code execution**, potentially allowing attackers to take over affected servers — particularly those running on recent **Intel or AMD processors**. **CISA**, **Oracle**, and the **OpenJDK project** released fixes on **November 17, 2026** and urged organizations to patch immediately; exploitation attempts were reported shortly after disclosure.

Structurally, Java4Shell is a **concrete AI-found-foundational-runtime-vulnerability canonical anchor** that graduates the multi-cycle [[ai-cybersecurity-arms-race]] arc from *defensive-hardening and model-benchmark-report tier* into *AI-model-directly-finds-named-foundational-runtime-vulnerability-in-production* tier. It sits alongside the earlier **PHP-2-Shell** canonical anchor (see [[php2shell]]) as a *canonical late-2026 twin AI-found-foundational-runtime-vulnerability canonical anchor pair* — one in the PHP runtime and now one in the Java runtime. Together they productize the cycle-structural posture that **frontier cybersecurity-tier models inside coding-agent harnesses are now a routine origin of CVEs in widely deployed foundational runtimes**, with downstream consequences for enterprise patch-management, [[ai-cybersecurity-arms-race]] velocity-asymmetry framing, and the AI-plus-coding-agent discovery substrate.

## Timeline

- **2026-12-04-evening**: **DeepLearning.AI *The Batch* HIGH top update + daily-digest Top Story (implicit via AI security coverage) canonical NEW Java4Shell OpenJDK-HotSpot-Base64-decoder AI-model-assisted-discovery canonical first-in-wiki anchor cluster** — The Batch @ DeepLearning.AI: *"A security researcher used an AI cybersecurity model in a coding agent to find a serious flaw in the Java runtime, which allows attackers to execute code without logging in. The flaw, known as Java4Shell, affects most current versions of Java and can be exploited on servers with recent Intel or AMD processors."* researchFindings.additionalContext (Java): *"The latest security issue is Java4Shell (CVE-2026-114938), a high-severity memory-corruption flaw in the OpenJDK/HotSpot JVM's Base64 decoder. Under certain conditions, specially crafted input can crash the JVM or enable unauthenticated remote code execution, potentially allowing attackers to take over affected servers. CISA urged organizations to patch immediately, and Oracle and OpenJDK released fixes on November 17, 2026 ... The vulnerability was reportedly identified with AI-assisted security analysis, highlighting AI's growing role in finding defects in foundational software ... Exploitation attempts were reported shortly after disclosure."* First-in-wiki: (a) **Java4Shell canonical named-CVE anchor + CVE-2026-114938 canonical concrete-identifier anchor** — productizes early-Dec-2026 as *canonical concrete-first-moment-publicly-attributed-AI-cybersecurity-model-inside-coding-agent-finds-named-high-severity-CVE-in-OpenJDK-HotSpot-JVM-Base64-decoder substrate operator*; (b) **OpenJDK + HotSpot JVM + Base64 decoder canonical three-primitive affected-component-scope anchor** — first-in-wiki *concrete affected-runtime-component canonical scope anchor on foundational-Java-runtime substrate*; (c) **"Memory-corruption flaw + JVM crash + unauthenticated remote code execution" canonical three-primitive exploit-impact-scope canonical anchor** — productizes early-Dec-2026 as *canonical concrete-first-moment-publicly-attributed-three-primitive-exploit-impact-scope-on-foundational-Java-runtime substrate operator*; (d) **"Servers with recent Intel or AMD processors" canonical CPU-platform-scope anchor** — first-in-wiki *concrete modern-x86-CPU-exploitation-surface canonical scope anchor*; (e) **CISA + Oracle + OpenJDK canonical three-primitive patch-authority-coordination anchor + Nov 17 2026 canonical realized-patch-date anchor** — productizes mid-Nov-2026 as *canonical concrete-first-moment-publicly-attributed-three-authority-coordinated-patch-release-for-AI-found-foundational-runtime-CVE substrate operator*; (f) **"AI-assisted security analysis" canonical AI-as-CVE-origin anchor** — graduates the multi-cycle [[ai-cybersecurity-arms-race]] + [[aardvark]] + [[gpt-6-cyber]] + [[mai-cyber-1-flash]] + [[gemini-3-5-flash-cyber]] arc into *concrete AI-model-inside-coding-agent-publicly-attributed-origin-of-named-high-severity-foundational-runtime-CVE* substrate operator tier; (g) **"Exploitation attempts reported shortly after disclosure" canonical realized-in-the-wild-exploitation canonical anchor** — productizes early-Dec-2026 as *canonical concrete-first-moment-publicly-attributed-realized-in-the-wild-exploitation-of-AI-found-Java-runtime-CVE substrate operator*. Pairs cycle-structurally with [[php2shell]] as *canonical late-2026 twin AI-found-foundational-runtime-vulnerability canonical anchor pair — PHP-runtime + Java-runtime*. See [[ai-cybersecurity-arms-race]] this cycle + [[php2shell]] + [[aardvark]] + [[gpt-6-cyber]] + [[ai-supply-chain-attacks]] + [[anthropic]] — *source: data/summaries/2026-12-04-evening.json (The Batch @ DeepLearning.AI HIGH "Building Agent Harnesses, Proving the Riemann Hypothesis, GPT-6.2 Astra, Java Security Holes, Video Model Physics"; daily-digest Top Updates; researchFindings.additionalContext — Java; attribution CISA + Oracle/OpenJDK advisories + Reuters + BBC + CrowdStrike + SecurityWeek + CERT-EU)*

## Key Facts

- **CVE identifier**: CVE-2026-114938
- **Severity**: High (memory-corruption; unauthenticated remote code execution possible)
- **Affected component**: OpenJDK / HotSpot JVM — Base64 decoder
- **Affected versions**: Most current versions of Java at time of disclosure
- **Exploitation surface**: Servers running recent Intel or AMD processors
- **Discovery regime**: AI cybersecurity model inside a coding-agent harness (unnamed vendor as of this ingest)
- **Patch authorities**: CISA, Oracle, OpenJDK
- **Patch date**: November 17, 2026
- **Exploitation status**: In-the-wild exploitation attempts reported shortly after disclosure

## Open Questions

- Which named frontier cybersecurity model and which coding-agent harness surfaced the flaw (candidates on the multi-cycle arc include [[aardvark]], [[gpt-6-cyber]], [[mai-cyber-1-flash]], [[gemini-3-5-flash-cyber]], Anthropic cyber variants)
- Whether the AI-found Java4Shell flaw was reported via an organized disclosure program (e.g. an AI-origin CVE disclosure pipeline) or through an ad-hoc researcher channel
- Full list of downstream Java distributions and vendor-specific patch availability at disclosure time
- Observed scale of in-the-wild exploitation attempts and named victims if any
- Whether Java4Shell triggers a cascade of **AI-found CVEs in adjacent foundational runtimes** (Node.js, Python, Rust toolchain, Go toolchain) over the following cycles
- Whether the Dec-2026 cohort of AI-cybersecurity-tier vulnerabilities influences the [[ai-regulation]] + external-auditor substrate

## Sources

- data/summaries/2026-12-04-evening.json (The Batch @ DeepLearning.AI HIGH "Building Agent Harnesses, Proving the Riemann Hypothesis, GPT-6.2 Astra, Java Security Holes, Video Model Physics"; daily-digest Top Updates; researchFindings.additionalContext — Java)
