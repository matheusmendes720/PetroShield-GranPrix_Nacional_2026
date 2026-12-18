# Artifact 2 — O Sistema Nervoso (Animated Agentic Graphs: DLP Alerts → SOC Analysis → Active Closing)

## Visão Explícita do Artefato
Este artefato representa o **Sistema Nervoso** vivo do **Guardião dos Dados Sensíveis**: grafos multi-agentes que inspecionam pacotes de dados ao vivo e conduzem **transições coloridas de classificação** através de cada camada — desde o disparo de alertas DLP até o enquadramento SOC (L1/L2/L3 + MITRE/LGPD), tratamento ativo ao vivo e fechamento ativo de vulnerabilidades.

- **Dependency Star Map && 3D Model**: [artifact2_sistema_nervoso_star_map_3d.html](../renders/artifact2_sistema_nervoso_star_map_3d.html)
- **Stage Animado ao Vivo (Live Packet Inspection + Export 1080p60)**: [artifact2_sistema_nervoso_animated_stage.html](../renders/artifact2_sistema_nervoso_animated_stage.html)
- **Diagrama Interativo de Workflow SOC**: [area2_dls_soc_active_treatment.html](../renders/area2_dls_soc_active_treatment.html)
- **Blueprint Source (`tt-a1i/archify`)**: `../blueprint_artifact2_sistema_nervoso/`

---

## Espectro Colorido de Classificação ao Vivo por Camada

| Estado / Camada | Cor Semântica | Hex | Módulo no Star Map 3D | Ação do Sistema Nervoso |
|---|---|---|---|---|
| **1. Packet Ingress** | Cyan | `#06B6D4` | `sinapses_dlp/packet_color_state_machine.ts` | Pacote cru entra pela Membrana Externa |
| **2. DLP Alert Synapse** | Amber | `#F59E0B` | `sinapses_dlp/dlp_alert_receptor.ts` | Regra DLP disparada sobre dado sensível |
| **3. L1 Triage** | Orange | `#F97316` | `ganglios_soc/l1_triage_agent.ts` | Deduplicação e score de prioridade |
| **4. L2 SOC Enquadramento** | Crimson | `#EF4444` | `ganglios_soc/l2_mitre_lgpd_enquadramento_agent.ts` | Enquadramento MITRE ATT&CK + LGPD Art. 48 |
| **5. L3 + HITL TUI Gate** | Violet | `#8B5CF6` | `reflexo_ativo/hitl_tui_gate.ts` | Plano de contenção e aprovação humana via TUI |
| **6. Active Vuln Closed** | Emerald | `#10B981` | `reflexo_ativo/active_vuln_closer_agent.ts` | Isolamento, síntese de regra WAF/pacote e imunidade adaptativa |

---

## Como Apresentar (3D Star Map + Stage Animado)
1. **Estrutura do Sistema Nervoso (3D)**: Abra [artifact2_sistema_nervoso_star_map_3d.html](../renders/artifact2_sistema_nervoso_star_map_3d.html) e alterne entre o **Dependency Star Map** e o **3D Model** para mostrar os gânglios SOC, sinapses DLP e reflexos ativos.
2. **Animação ao Vivo de Pacotes**: Abra [artifact2_sistema_nervoso_animated_stage.html](../renders/artifact2_sistema_nervoso_animated_stage.html) para reproduzir a coreografia passo-a-passo (com opção nativa de exportar em **WebM/MP4 1080p60**).
