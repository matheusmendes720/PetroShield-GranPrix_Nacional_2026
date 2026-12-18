# Pitch Knowledge Distill Playbook — PetroShield / AxeGuard Enterprise

> **Role:** Single authoritative pitch-writing & knowledge-distill playbook for `PetroShield-GranPrix_Nacional_2026`.
> **Graph Artifact:** Compiled automatically into `.understand-anything/knowledge-graph.json` and `design/pitch_knowledge_graph/graph-data.json` by `scripts/analytics/build_pitch_knowledge_graph.py`.
> **Financial SSOT:** `data/petroshield_verified_model.json` (Zero-Mock Single Source of Truth).

---

## 1. Rhetorical & Structural Rules (Distilled Pitch Practices)

1. **10-Second Industrial Hook:** Open with the asymmetric time-to-detect gap (`197 dias` global / `322 dias` Brasil vs `12 segundos` AxeGuard) before introducing product features.
2. **Sell the Impact, Abstract the Plumbing (Glass-Box, Not Black-Box):** Lead with business & sovereign-risk outcomes; reveal the 4-layer COTS + Agentic SOC architecture only when proving feasibility and auditability.
3. **Semantic Mirroring for SENAI AI & Enterprise Judges:** Anchor every slide in verifiable domain terms (`Zero Trust`, `DLP Camada 7`, `SCADA/OT-IT`, `LGPD`, `ANP`, `MITRE ATT&CK`, `TCO 3 anos`, `NPV`, `Payback`).
4. **Enterprise Multinational Scope (Petrobras-Class):** Never use SMB/PME pricing or framing. Anchor all unit economics to 1 Complexo Operacional Petrobras (`Campos P-74 + Santos FPSO P-93 + REPLAN + REDUC + 180 XR`).
5. **Reconciliation Discipline (Zero Metric Mixing):**
   - **Realized 3-Year ROI = `6,4×` (`6.36×`):** Expected avoided loss (`R$ 120M` over 3 years at Base `F=0.4`, `C=R$ 100M`) divided by 3-Year TCO (`R$ 18,86M`). Lives on **Slide 10**.
   - **Exposure ROI (Year 1) = `47×` (`46.95×`):** Annualized exposure (`R$ 354M`) divided by Year-1 Cash Outlay (`R$ 7,54M`). Lives on **Slide 11 (CTA)**.
   - **Never mix `6,4×` and `47×` on the same slide without explicit labeling.**
   - **MTTD Reconciliation:** `197 dias` (global IBM benchmark), `322 dias` (Brazil industrial benchmark), `12 segundos` (AxeGuard Agentic SOC).

---

## 2. Slide-by-Slide Knowledge Matrix (Slides 01–11)

| Slide | Session | Duration | Business Thesis | Financial Proof (SSOT) | Technology Mechanism | Shark Tank Q&A Defense |
| :---: | :--- | :---: | :--- | :--- | :--- | :--- |
| **01** | Abertura (Hook) | 10s | Industrial cyber defense fails on detection latency, not perimeter spend. | `197d` global / `322d` BR MTTD vs `12s` AxeGuard. | Agentic SOC real-time telemetry (`527,04 TB/ano`). | "Why 12s?" Deterministic L7 DLP + Kafka/LangGraph streaming triage. |
| **02** | Abertura (Teaser) | 12s | Real offshore seismic data is a sovereign national-security asset. | `R$ 354M/ano` exposure window (`US$ 70,8M`). | Bacia de Campos (P-74) seismic & subsea OBN/DGPS streams. | "Is this hypothetical?" Anchored in documented O&G supply-chain patterns. |
| **03** | Problema (Paradoxo XR) | 12s | XR wearables boost field efficiency but open multimodal exfiltration channels. | `180` XR devices generating `9,72 TB/mês` (`116,64 TB/ano`). | HoloLens 2, RealWear HMT-1, Quest 3, Magic Leap 2 workloads. | "Why not ban XR?" Operational ROI of digital twins requires secure enablement. |
| **04** | Problema (5 Vetores) | 12s | Five converging attack patterns bypass legacy SIEM/EDR stacks. | `62%` breaches originate via third-party vendor VPN/supply chain. | Supply Chain, Unmanaged XR, OAuth Token Theft, L7 Prompt Leak, SOC Paralysis. | "Doesn't CrowdStrike/Splunk catch this?" Legacy SIEM lacks XR TPM binding & O&G L7 DLP. |
| **05** | Caso Bacia de Campos | 45s | Flagship anchor scenario proving asymmetric attacker advantage. | `90 GB / 72h` exfiltration (`1,25 GB/h`); `R$ 100M` base incident cost. | Vendor VPN lateral movement → seismic 3D exfil before legacy SOC alert. | "How fast is containment?" L7 proxy redacts/blocks in `<12s` (`4,17 MB` max window). |
| **06** | Vulnerabilidades BR | 18s | Brazilian O&G infrastructure faces acute supply-chain & OT/IT convergence risk. | `4` critical sectors (`P-74`, `P-93`, `REPLAN`, `REDUC`) = `410,4 TB/ano` OT. | OPC-UA, Modbus TCP (502), DNP3, Siemens S7-1500, Entra ID third-party proxies. | "Can you deploy without halting refineries?" Passive tap + inline L7 proxy with fail-safe. |
| **07** | Mitigação | 16s | Every attack vector maps 1:1 to a COTS-backed defensive layer. | `83,2%` lower cost/TB (`R$ 9.563/TB` vs `R$ 56.922/TB` legacy SIEM). | Pattern → Layer → COTS (`ArborXR`, `Entra ID`, `L7 Proxy`, `Azure OpenAI VNet`). | "Vendor lock-in?" 100% modular COTS integration; zero proprietary hardware lock-in. |
| **08** | Proposta Única | 25s | 3 integrated pillars + 1 Antifragile Zero-Trust posture. | Deploy in `90 dias` vs `270 dias` (legacy) or `540 dias` (custom build). | QR/TPM Device Attestation + Agentic SOC + Contextual L7 DLP + Zero Trust. | "What makes it antifragile?" Automated CTI/IOC retraining loops harden rules after every probe. |
| **09** | Núcleo Técnico | 16s | Layer-7 Semantic Proxy + OT/IT Segmentation + Agentic SOC. | `17,35 MB/s` sustained throughput (`1.464 GB/dia` combined XR+OT). | LangGraph + Kafka/Event Hubs + UEBA + Azure OpenAI Private VNet Enclave. | "Does data leave Brazil/Petrobras?" Private VNet enclave; zero public LLM training retention. |
| **10** | Viabilidade | 16s | Disciplined enterprise unit economics with rapid payback. | Year-1 `R$ 7,54M` · TCO 3a `R$ 18,86M` · ROI `6,4×` · NPV `R$ 80,55M` · Payback `2,3m`. | COTS licensing + dedicated Agentic SOC cluster (`R$ 420k/mês` OpEx Y1). | "What if frequency is lower?" Conservative (`F=0.2`, `C=R$ 75M`) still yields `2,39×` ROI & `6,0m` payback. |
| **11** | Convite (CTA) | 20s | Low-friction 90-day pilot with executive governance and auditability. | Exposure ROI `47×` (`R$ 354M / R$ 7,54M`) · Setup `R$ 2,50M`. | 90-day pilot on 1 operational complex; LGPD & ANP audit trail built-in. | "What is the first step?" 30-day discovery/threat-model (`R$ 250k`) + 60-day L1–L4 & SOC pilot. |

---

## 3. Guided Knowledge Graph Tours

1. **3-Min Executive Pitch (`exec-pitch-3m`):** Walks Slides `01 → 11` in canonical SENAI order with exact spoken cues and time budgets (`202s`).
2. **CFO Financial Viability (`cfo-viability`):** Drills from `Slide 10` & `Slide 11` into `Cost Structure`, `3-Year TCO`, `Realized ROI 6,4×`, `Exposure ROI 47×`, `Legacy SIEM Benchmark`, and `Sensitivity 2D`.
3. **CISO Zero-Trust & SOC (`ciso-architecture`):** Drills from `Slide 04`, `Slide 07`, `Slide 08`, and `Slide 09` into `4-Layer Defense`, `L7 Semantic Proxy DLP`, `Agentic SOC (LangGraph + Kafka + UEBA)`, `XR Fleet Telemetry`, and `OT/IT Segmentation`.
