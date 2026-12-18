# Artifact 1 — A Espinha Esquelética & Membranas (Data Architecture do Guardião dos Dados Sensíveis)

## Visão Explícita do Artefato
Este artefato representa a **Espinha Esquelética** (estrutura determinística de dados, linhagem e ETL) e as **Membranas Protetoras** (fronteiras de inspeção de pacotes L3–L7, DLP e LGPD) do **Guardião dos Dados Sensíveis**.

- **Dependency Star Map && 3D Model**: [artifact1_membranas_espinha_star_map_3d.html](../renders/artifact1_membranas_espinha_star_map_3d.html)
- **Diagrama Interativo de Arquitetura**: [area1_data_agentic_classification.html](../renders/area1_data_agentic_classification.html)
- **Blueprint Source (`tt-a1i/archify`)**: `../blueprint_artifact1_membranas/`

---

## Anatomia das Membranas e da Espinha Esquelética

| Camada Biológica / Arquitetural | Módulo no Star Map 3D | Função no Guardião dos Dados Sensíveis |
|---|---|---|
| **Membrana Externa (Ingress & DPI)** | `membrana_externa/packet_probe_l3_l7.ts` & `siem_scada_bridge.ts` | Captura pacotes L3–L7 (TCP/TLS/Modbus-TCP) e eventos SIEM/OT-SCADA em tempo real. |
| **Membrana DLP / LGPD** | `membrana_dlp_lgpd/sensitive_data_classifier.ts` & `dlp_policy_membrane.ts` | Classifica PII, segredos industriais OT e credenciais, aplicando bloqueio e emissão de alerta DLP (LGPD Art. 46 & 48). |
| **Espinha Esquelética (Backbone ETL)** | `espinha_esqueletica/etl_distill_backbone.ts` & `schema_lineage_spine.ts` | Destila, digere e sela a linhagem determinística dos eventos com checksum SHA-256. |
| **Córtex de Memória (Outer Memory)** | `cortex_memoria/outer_memory_chroma_qdrant_pgvector.ts` | Roteia contexto RAG isolado em bancos vetoriais self-hosted (`Chroma`, `Qdrant`, `pgvector`). |

---

## Como Navegar no Dependency Star Map && 3D Model
1. Abra [artifact1_membranas_espinha_star_map_3d.html](../renders/artifact1_membranas_espinha_star_map_3d.html) no navegador.
2. No **Atlas**, alterne entre **Dependency Star Map (2D)** e **3D Model** para inspecionar o anel de módulos das Membranas, Espinha Esquelética e Córtex de Memória.
3. Clique em qualquer nó para traçar dependências upstream/downstream e abrir a evidência de código-fonte.
