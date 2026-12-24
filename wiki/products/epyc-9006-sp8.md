---
name: EPYC 9006 SP8
description: AMD's Dec 2026 Zen 6 "Venice" server CPU on the SP8 socket — in production with up to 128 cores, 128 PCIe Gen 6 lanes per socket, and DDR5-8000 or MRDIMM-12800 memory support; positioned as a CPU-side AI-workload-host-processor substrate
type: product
---

# EPYC 9006 SP8

> **Type**: product (server CPU; Zen 6 "Venice" family on the SP8 socket)
> **Vendor**: [[amd]]
> **First mentioned**: 2026-12-24-morning
> **Last updated**: 2026-12-24-morning (**TLDR Hardware MEDIUM top update + daily-digest Top Story #4 canonical NEW EPYC-9006-SP8 in-production + 128-cores + 128-PCIe-Gen-6-lanes-per-socket + DDR5-8000-or-MRDIMM-12800 canonical anchor cluster** — TLDR Hardware MEDIUM: *"AMD's EPYC 9006 SP8 server CPUs are now in production, featuring up to 128 cores, 128 PCIe Gen 6 lanes per socket, and support for DDR5-8000 or MRDIMM-12800 memory. This could provide a significant boost to computing power for AI workloads"*. Daily-digest Top Story #4. Notable Link: amd.com/en/blogs/2026/amd-epyc-9006-sp8-server-cpus-now-in-production.html. First-in-wiki concrete AMD-SP8-socket-named-variant canonical anchor (prior 11-12-morning Zen 6 canonical anchor was SP7-socket at 256-core/512-thread top-end tier); first-in-wiki concrete MRDIMM-12800 memory-speed canonical anchor on AMD substrate; first-in-wiki concrete 128-PCIe-Gen-6-lanes-per-socket canonical anchor on AMD server-CPU substrate. See [[amd]] this cycle + [[amd-helios]] + [[instinct-mi450]] + [[ai-hardware]] + [[nvidia]] + [[intel]] — *source: data/summaries/2026-12-24-morning.json (TLDR Hardware MEDIUM; daily-digest Top Story #4; AMD Notable Link)*)
> **Status**: in production (Dec 2026)
> **Related**: [[amd]], [[amd-helios]], [[instinct-mi450]], [[ai-hardware]], [[intel]], [[nvidia]]

## Summary

**EPYC 9006 SP8** is [[amd]]'s Zen 6 "Venice" 6th-generation server CPU on the **SP8 socket**, which entered **general-availability-tier production in December 2026**. Headline specs per AMD's own announcement include **up to 128 cores**, **128 PCIe Gen 6 lanes per socket**, and support for **DDR5-8000 or MRDIMM-12800 memory**. Positioned as a CPU-side AI-workload-host-processor substrate: higher core count, wider PCIe fabric, and faster memory together improve host-side orchestration, data preparation, and CPU-side inference for supported models.

Structurally, SP8 sits alongside the 11-12-morning Zen 6 "Venice" SP7 canonical anchor (up to 256 cores / 512 threads, PCIe 6.0, ~27% IPC vs Zen 5, 31% in AI workloads, 2→4 VNNI-INT8 pipelines) as a *second named socket variant* in AMD's late-2026 complete silicon stack ([[amd-helios]] rack-scale + [[instinct-mi450]] data-center + [[amd-agentic-pcs]] enterprise-client + [[ryzen-ai-max]] prosumer + Ryzen AI X100 embedded/robotics + Threadripper Halo Station workstation + [[taalas]] inference-ASIC + EPYC Zen 6 CPU family). Pairs structurally with same-cycle [[intel]] [[crescent-island]] (NEW inference-GPU project with a named-customer $2.2B commitment) as *canonical late-Dec-2026 twin-US-chipmaker concrete-AI-silicon-productization canonical anchor pair*.

## Timeline

- **2026-12-24-morning**: **In production** — canonical NEW EPYC-9006-SP8 server-CPU production-tier canonical anchor + 128-cores + 128-PCIe-Gen-6-lanes-per-socket + DDR5-8000-or-MRDIMM-12800-memory-support three-primitive canonical anchor cluster. TLDR Hardware MEDIUM + daily-digest Top Story #4 + AMD Notable Link. See [[amd]] this cycle + [[ai-hardware]] + [[intel]] [[crescent-island]] (NEW) this cycle — *source: data/summaries/2026-12-24-morning.json (TLDR Hardware MEDIUM "SpaceX catches both Starship stages 🚀, S&P downgrades Nvidia 📉, Roman dims a star 10 million times 🔭"; daily-digest Top Story #4)*

## Key Facts

- **Vendor**: [[amd]]
- **Family**: EPYC 9006 (Zen 6 "Venice" 6th-gen server CPUs)
- **Socket**: SP8 (companion socket alongside SP7's 256-core/512-thread top-end tier from the 11-12-morning canonical anchor)
- **Core count**: up to 128 cores
- **I/O fabric**: 128 PCIe Gen 6 lanes per socket
- **Memory**: DDR5-8000 or MRDIMM-12800 support
- **Positioning**: CPU-side host-processor-for-AI-workloads substrate — host orchestration + data prep + CPU-side inference for supported models
- **Status**: In production (Dec 2026)

## Open Questions

- Named Zen 6 "Venice" EPYC 9006 SP8 SKUs (TDP tiers, price per SKU)
- Named hyperscaler + OEM launch partners (Dell + HPE + Lenovo + Supermicro + cloud design wins)
- Whether SP8 supports the same VNNI-INT8 pipeline-doubling (2→4) + ~27% IPC vs Zen 5 canonical anchor as the SP7 variant, or has further CPU-side AI-inference uplift
- Pairing with [[amd-helios]] rack-scale + Instinct MI450 configurations — reference-architecture guidance
- Head-to-head positioning vs Intel's forthcoming Xeon 6 / Granite Rapids-AP 128-core tier
- Memory-bandwidth delta between DDR5-8000 and MRDIMM-12800 tiers in real-world AI-inference workloads

## Sources

- data/summaries/2026-12-24-morning.json (TLDR Hardware MEDIUM "SpaceX catches both Starship stages 🚀, S&P downgrades Nvidia 📉, Roman dims a star 10 million times 🔭"; daily-digest Top Story #4; AMD Notable Link "AMD EPYC 9006 SP8 server CPUs now in production" — amd.com/en/blogs/2026/amd-epyc-9006-sp8-server-cpus-now-in-production.html)
