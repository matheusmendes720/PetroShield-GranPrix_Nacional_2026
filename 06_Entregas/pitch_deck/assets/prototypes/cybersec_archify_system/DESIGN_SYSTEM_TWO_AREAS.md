# PetroShield CyberSec Intelligent AI — Archify Design System Specification

> **Scope:** Unified two-area architectural and visual design system for **PetroShield (GranPrix Nacional 2026)**, spanning telemetry ingestion, agentic reasoning, and active SOC defense across IT/OT industrial environments.

---

## 1. Visual Design System Tokens

### 1.1 Color Palette (CyberSec Dark-Mode)

| Token | Hex | Role / Semantic Meaning |
| :--- | :--- | :--- |
| `--bg-void` | `#050811` | Primary canvas background (deep space / NOC dark mode) |
| `--bg-surface` | `#0B1221` | Elevated card & panel containers |
| `--bg-elevated` | `#121C32` | Interactive hover states, modal headers, code blocks |
| `--border-subtle` | `#1E2D4A` | Structural hairlines and grid dividers |
| `--text-primary` | `#F1F5F9` | Primary headings and high-contrast labels |
| `--text-secondary` | `#94A3B8` | Supporting descriptions, metadata, telemetry tags |
| `--text-muted` | `#64748B` | Footnotes, timestamps, axis ticks |

#### Area 1 — Data Architecture & Agentic Full Analysis (Cool Spectrum)

| Token | Hex | Semantic Mapping |
| :--- | :--- | :--- |
| `--a1-cyan` | `#06B6D4` | Packet Tracing, Wire-Speed Capture, NetFlow / PCAP streams |
| `--a1-blue` | `#3B82F6` | SIEM / OT Event Logs, ETL Distill & Digest pipelines |
| `--a1-indigo` | `#6366F1` | Outer Memory (Chroma / Qdrant / pgvector), Semantic Embeddings |
| `--a1-violet` | `#8B5CF6` | LLM Reasoning Classification, Agentic Synthesis, Context Graph |

#### Area 2 — DLS Alerts, SOC Enquadramento & Active Treatment (Alert-to-Resolution Spectrum)

| Token | Hex | Semantic Mapping |
| :--- | :--- | :--- |
| `--a2-amber` | `#F59E0B` | DLS Alerts, Anomaly Correlation, SOC Enquadramento (L1/L2/L3, MITRE/LGPD) |
| `--a2-crimson` | `#EF4444` | Active Live Threat Treatment, Emergency Containment, Critical Escalation |
| `--a2-emerald` | `#10B981` | Active Vulnerability Closing, Verified Patching, Recovery & Lessons-Learnt |
| `--a2-teal` | `#14B8A6` | HITL TUI Approval Gate, Operator-Verified Playbook Execution |

---

### 1.2 Typography

| Role | Font Stack | Weight / Size | Usage |
| :--- | :--- | :--- | :--- |
| **Display / Headings** | `Inter`, `Segoe UI`, system-ui, sans-serif | `700–800` / `24px–40px` | Hero titles, Area headers, 3D Star Map HUD titles |
| **Body / Narrative** | `Inter`, `Segoe UI`, system-ui, sans-serif | `400–500` / `14px–16px` | Architecture specs, SOC runbook summaries |
| **Telemetry / Code / IDs** | `JetBrains Mono`, `Fira Code`, monospace | `400–600` / `12px–13px` | Packet hashes, MITRE ATT&CK IDs (`T1059`), CVE codes, LGPD articles |

---

### 1.3 Node Shapes & Visual Grammar

| Shape | Architectural Meaning | Example Components |
| :--- | :--- | :--- |
| **Hexagon** | Ingestion / Sensor / Telemetry Probe | Packet Tracer, OT/ICS Tap, SIEM Collector |
| **Rounded Rectangle** | Processing Pipeline / Microservice / Agent | ETL Distill & Digest, LLM Reasoning Classifier, DLS Correlator |
| **Cylinder / Pill Stack** | Persistent / Vector Outer Memory | Chroma, Qdrant, pgvector, Incident Ledger |
| **Diamond** | Decision Gate / Classification / HITL Approval | SOC Enquadramento (L1/L2/L3), HITL TUI Gate |
| **Shield / Octagon** | Active Defense / Enforcement Actuator | Live Containment Firewall, Active Vulnerability Closer |

---

### 1.4 Edge Semantics

| Line Style | Color | Meaning |
| :--- | :--- | :--- |
| **Solid Directed (`──▶`)** | `--a1-cyan` / `--a1-blue` | Primary synchronous/streaming telemetry & data flow |
| **Dashed Directed (`- -▶`)** | `--a1-indigo` / `--a1-violet` | Semantic retrieval, RAG memory lookup, context enrichment |
| **Bold Pulse (`━━▶`)** | `--a2-amber` / `--a2-crimson` | High-priority alert escalation & live containment command |
| **Double / Feedback (`══▶`)** | `--a2-emerald` | Closed-loop remediation, vulnerability closure & lessons-learnt writeback |

---

## 2. Area 1: Data Architecture & Agentic Full Analysis / Classification

Area 1 transforms raw, high-volume network and industrial telemetry into structured, semantically indexed intelligence ready for autonomous classification.

### 2.1 Packet Tracing & Wire-Speed Capture
- **Sources:** East-west IT traffic, OT/SCADA industrial protocols (Modbus, DNP3, OPC-UA), SPAN/TAP mirrors, eBPF kernel probes.
- **Capabilities:** Deep packet inspection (DPI), 5-tuple session reconstruction, payload fingerprinting, and deterministic packet lineage IDs (`trace_id`) preserved end-to-end for Area 2 vulnerability closing.

### 2.2 SIEM / OT Event Logs Ingestion
- **Sources:** Enterprise SIEMs, firewall/IDS logs, endpoint telemetry (EDR), PLC/RTU audit trails, and identity provider (IdP) events.
- **Normalization:** Unified schema mapping (ECS/OCSF-aligned) with monotonic UTC timestamps, asset criticality tags, and OT zone classification (Purdue Model levels 0–5).

### 2.3 ETL Distill & Digest Pipeline
- **Noise Reduction:** Deduplication, benign heartbeat filtering, and burst aggregation to prevent LLM context saturation.
- **Enrichment:** GeoIP, threat-intel IOC matching, asset CMDB lookup, and behavioral baseline deltas.
- **Chunking:** Produces compact, token-efficient **Security Digests** preserving forensic fidelity and packet trace references.

### 2.4 Outer Memory (Chroma / Qdrant / pgvector)
- **Vector Store Layer:** Hybrid dense + sparse embeddings stored across pluggable backends (`Chroma` for local/rapid prototyping, `Qdrant` for high-throughput filtered HNSW search, `pgvector` for relational + vector ACID joins).
- **Knowledge Collections:**
  - Historical incident signatures & resolved SOC tickets.
  - MITRE ATT&CK (Enterprise + ICS) tactics, techniques, and mitigations.
  - LGPD regulatory clauses, internal PetroShield playbooks, and known CVE/patch graphs.

### 2.5 LLM Reasoning Classification
- **Agentic Analysis:** Multi-step reasoning over distilled digests + retrieved Outer Memory context.
- **Outputs:**
  - Threat taxonomy & confidence score.
  - Kill-chain stage attribution and blast-radius estimation.
  - Structured **Classified Finding** payload dispatched to Area 2 DLS Alerting.

---

## 3. Area 2: DLS Alerts → SOC Enquadramento, Active Live Treatment & Active Vulnerability Closing

Area 2 operationalizes Area 1 intelligence into governed SOC triage, real-time threat neutralization, and permanent root-cause elimination.

### 3.1 DLS Alert Correlation (Defense & Logic Signals)
- Aggregates correlated findings from Area 1 into deduplicated **DLS Alerts**.
- Computes composite risk scores combining asset criticality (OT safety impact), exploitability, and active lateral movement indicators.

### 3.2 SOC Enquadramento (L1 / L2 / L3 + MITRE / LGPD)
- **Tier Routing:**
  - **L1 (Triage):** Automated validation, false-positive suppression, initial containment recommendation.
  - **L2 (Investigation):** Deep forensic pivot, cross-host timeline reconstruction, playbook selection.
  - **L3 (Threat Hunt / Incident Command):** Zero-day analysis, OT safety coordination, executive escalation.
- **Regulatory & Framework Tagging:** Automatic mapping to **MITRE ATT&CK** technique IDs and **LGPD** (Lei Geral de Proteção de Dados) incident-notification obligations (personal data exposure assessment, ANPD reporting window tracking).

### 3.3 Active Live Threat Treatment + HITL TUI
- **Live Containment Actions:** Dynamic firewall rule injection, session termination, compromised credential revocation, micro-segmentation / OT zone isolation.
- **Human-in-the-Loop (HITL) TUI:** Terminal-based operator console displaying live threat posture, proposed remediation diff, blast-radius preview, and single-keystroke `Approve / Modify / Reject` controls for high-impact actions.

### 3.4 Active Vulnerability Closing on Traced Packets
- Uses the preserved `trace_id` lineage from Area 1 to pinpoint the exact vulnerable service, port, protocol parser, or misconfiguration exploited in the traced packets.
- Generates and validates targeted hardening actions (virtual patching, WAF/IPS signature deployment, config remediation PRs, or package patch playbooks) and verifies closure against replayed/monitored traffic.

### 3.5 Recovery, Hunt & Lessons-Learnt Feedback Loop
- **Recovery:** Staged service restoration with continuous health & anomaly verification.
- **Proactive Hunt:** Converts newly observed TTPs into retrospective queries across historical telemetry.
- **Lessons-Learnt Writeback:** Embeds the resolved incident, operator HITL decisions, and verified patch outcomes back into **Area 1 Outer Memory**, continuously improving future classification accuracy.

---

## 4. End-to-End Architecture Diagram

```mermaid
flowchart LR
    subgraph A1["AREA 1: Data Architecture & Agentic Full Analysis"]
        direction TB
        PT{{"Packet Tracing<br/>(DPI / eBPF / OT Tap)"}}
        SIEM{{"SIEM & OT Event Logs<br/>(OCSF / Purdue L0-L5)"}}
        ETL["ETL Distill & Digest<br/>(Dedup · Enrich · Chunk)"]
        MEM[("Outer Memory<br/>Chroma / Qdrant / pgvector")]
        LLM["LLM Reasoning Classifier<br/>(Agentic Synthesis)"]

        PT --> ETL
        SIEM --> ETL
        ETL --> LLM
        MEM -. "RAG Context & History" .-> LLM
        ETL -. "Index Digests" .-> MEM
    end

    subgraph A2["AREA 2: DLS Alerts, SOC Enquadramento & Active Treatment"]
        direction TB
        DLS["DLS Alert Correlation<br/>(Risk & Blast Radius)"]
        SOC{"SOC Enquadramento<br/>L1 / L2 / L3<br/>MITRE ATT&CK · LGPD"}
        HITL{"HITL TUI Gate<br/>Approve / Modify / Reject"}
        TREAT[["Active Live Threat Treatment<br/>(Isolate · Block · Revoke)"]]
        CLOSE[["Active Vulnerability Closing<br/>(Traced-Packet Root Cause)"]]
        LOOP["Recovery · Hunt · Lessons-Learnt"]

        DLS ==> SOC
        SOC ==> HITL
        HITL ==> TREAT
        TREAT ==> CLOSE
        CLOSE ==> LOOP
    end

    LLM ==> |"Classified Finding + trace_id"| DLS
    LOOP ====> |"Embeddings & Verified Playbooks"| MEM

    style A1 fill:#0B1221,stroke:#06B6D4,stroke-width:2px,color:#F1F5F9
    style A2 fill:#0B1221,stroke:#F59E0B,stroke-width:2px,color:#F1F5F9
    style PT fill:#082F49,stroke:#06B6D4,color:#E0F2FE
    style SIEM fill:#172554,stroke:#3B82F6,color:#DBEAFE
    style ETL fill:#1E1B4B,stroke:#6366F1,color:#E0E7FF
    style MEM fill:#1E1B4B,stroke:#6366F1,color:#E0E7FF
    style LLM fill:#2E1065,stroke:#8B5CF6,color:#EDE9FE
    style DLS fill:#451A03,stroke:#F59E0B,color:#FEF3C7
    style SOC fill:#451A03,stroke:#F59E0B,color:#FEF3C7
    style HITL fill:#042F2E,stroke:#14B8A6,color:#CCFBF1
    style TREAT fill:#450A0A,stroke:#EF4444,color:#FEE2E2
    style CLOSE fill:#022C22,stroke:#10B981,color:#D1FAE5
    style LOOP fill:#022C22,stroke:#10B981,color:#D1FAE5
```

---

## 5. Integration & Presentation Guide

All interactive visual deliverables are centralized in `./renders/` and accessible from the unified launcher [`index.html`](./index.html).

| Render | File Path | Purpose & Audience |
| :--- | :--- | :--- |
| **CyberSec Blueprint 3D Star Map** | [`renders/cybersec_blueprint_star_map_3d.html`](./renders/cybersec_blueprint_star_map_3d.html) | Executive & architectural 3D spatial overview of the complete PetroShield blueprint across Area 1 and Area 2. |
| **Real Codebase 3D Star Map** | [`renders/real_codebase_star_map_3d.html`](./renders/real_codebase_star_map_3d.html) | Engineering deep-dive mapping actual repository modules, dependencies, and runtime topology in 3D. |
| **Area 1: Data & Agentic Classification** | [`renders/area1_data_agentic_classification.html`](./renders/area1_data_agentic_classification.html) | Detailed interactive diagram of Packet Tracing, SIEM/OT Logs, ETL Distill & Digest, Outer Memory, and LLM Reasoning. |
| **Area 2: DLS Alerts, SOC & Active Treatment** | [`renders/area2_dls_soc_active_treatment.html`](./renders/area2_dls_soc_active_treatment.html) | Detailed interactive diagram of DLS Correlation, SOC Enquadramento (L1/L2/L3 + MITRE/LGPD), HITL TUI, Live Containment, and Vulnerability Closing. |

### Recommended Presentation Flow
1. Open [`index.html`](./index.html) in a modern Chromium/Firefox browser (fullscreen `F11` recommended).
2. Start with **CyberSec Blueprint 3D Star Map** to establish the macro vision.
3. Drill into **Area 1** to explain telemetry distillation, Outer Memory, and agentic classification.
4. Transition to **Area 2** to demonstrate DLS correlation, SOC governance (MITRE/LGPD), HITL TUI control, and active vulnerability closing.
5. Conclude with **Real Codebase 3D Star Map** to prove concrete implementation alignment.
