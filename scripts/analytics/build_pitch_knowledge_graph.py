#!/usr/bin/env python3
"""
Compile distilled PetroShield / AxeGuard pitch knowledge and financial SSOT
into an Understand-Anything compatible knowledge graph JSON.

Outputs:
  - .understand-anything/knowledge-graph.json
  - .understand-anything/knowledge-graph-native.json
  - design/pitch_knowledge_graph/graph-data.json
  - design/pitch_knowledge_graph/graph-data.js
"""

from __future__ import annotations

import json
from datetime import datetime, timezone
from pathlib import Path
from typing import Any

REPO_ROOT = Path(__file__).resolve().parents[2]
MODEL_PATH = REPO_ROOT / "data" / "petroshield_verified_model.json"
OUT_UA_PATH = REPO_ROOT / ".understand-anything" / "knowledge-graph.json"
OUT_UI_PATH = REPO_ROOT / "design" / "pitch_knowledge_graph" / "graph-data.json"


def brl_m(value: float) -> str:
    return f"R$ {value / 1_000_000:,.2f}M".replace(",", "X").replace(".", ",").replace("X", ".")


def build_graph(model: dict[str, Any]) -> dict[str, Any]:
    opp = model["opportunityCost"]
    cost = model["costStructure"]
    tel = model["telemetryUnitEconomics"]
    base = model["scenarios"]["base"]
    cons = model["scenarios"]["conservative"]
    opt = model["scenarios"]["optimistic"]
    sens = model["sensitivity2D"]

    legacy_palo = next(x for x in cost["legacyBenchmarks"] if x["id"] == "palo_crowdstrike_splunk")
    axeguard_bench = next(x for x in cost["legacyBenchmarks"] if x["id"] == "axeguard_enterprise")

    nodes: list[dict[str, Any]] = [
        # --- PITCH SLIDES (01..11) ---
        {
            "id": "slide-01",
            "label": "Slide 01 · Abertura (Hook 197d)",
            "layer": "pitch_slide",
            "slideNumber": 1,
            "durationSec": 10,
            "summary": "Hook de impacto industrial: 197 dias de MTTD global e 322 dias no Brasil versus 12 segundos no AxeGuard.",
            "pitchScriptCue": "Abra com o abismo de tempo de detecção (197d/322d vs 12s) antes de falar de produto.",
            "objectionHandler": "Detecção em 12s vem de proxy DLP L7 determinístico + triagem streaming Kafka/LangGraph.",
            "metrics": {
                "mttdGlobalDays": opp["mttdGlobalDays"],
                "mttdBrazilDays": opp["mttdBrazilDays"],
                "mttdAxeguardSeconds": opp["mttdAxeguardSeconds"],
            },
            "sourcePath": "06_Entregas/pitch_deck/00_master_scaffold.md",
            "tags": ["hook", "mttd", "abertura", "senai-entrega-3"],
        },
        {
            "id": "slide-02",
            "label": "Slide 02 · Teaser Bacia de Campos",
            "layer": "pitch_slide",
            "slideNumber": 2,
            "durationSec": 12,
            "summary": "Teaser do caso-âncora: dados sísmicos offshore como ativo de soberania nacional sob exposição de R$ 354M/ano.",
            "pitchScriptCue": "Conecte a estatística global a um ativo brasileiro concreto e estratégico.",
            "objectionHandler": "Cenário calibrado em padrões públicos de ataque O&G e cadeia de fornecedores.",
            "metrics": {
                "annualExposureBRL": opp["annualExposureBRL"],
                "annualExposureUSD": opp["annualExposureUSD"],
            },
            "sourcePath": "06_Entregas/pitch_deck/06_caso_bacia_de_campos.md",
            "tags": ["bacia-de-campos", "soberania", "teaser"],
        },
        {
            "id": "slide-03",
            "label": "Slide 03 · O Paradoxo XR",
            "layer": "pitch_slide",
            "slideNumber": 3,
            "durationSec": 12,
            "summary": "Wearables XR aceleram manutenção offshore, mas abrem exfiltração multimodal em 180 dispositivos (9,72 TB/mês).",
            "pitchScriptCue": "Mostre que banir XR não é opção; a resposta é habilitar com segurança nativa.",
            "objectionHandler": "Gêmeos digitais 3D e voz-para-LLM exigem controle na camada semântica, não bloqueio cego.",
            "metrics": {
                "xrFleetTotalUnits": tel["xrFleetTotalUnits"],
                "xrMonthlyTB": tel["xrSubtotal"]["monthlyTB"],
                "xrAnnualTB": tel["xrSubtotal"]["annualTB"],
            },
            "sourcePath": "06_Entregas/pitch_deck/session_evidence_wow.md",
            "tags": ["xr", "wearables", "paradoxo", "hololens"],
        },
        {
            "id": "slide-04",
            "label": "Slide 04 · 5 Vetores de Ataque",
            "layer": "pitch_slide",
            "slideNumber": 4,
            "durationSec": 12,
            "summary": "5 vetores convergentes: Supply Chain, Endpoint XR, Roubo OAuth, Prompt/Proxy L7 e Paralisia de SOC legado.",
            "pitchScriptCue": "Enfatize que 62% das invasões entram via terceiros/VPN, contornando perímetros tradicionais.",
            "objectionHandler": "SIEMs legados não fazem binding TPM em XR nem inspeção semântica de dados sísmicos.",
            "metrics": {
                "attackerExfilRateGBPerHour": opp["attackerExfilRateGBPerHour"],
                "globalExposureWindowTB": opp["globalExposureWindowTB"],
            },
            "sourcePath": "06_Entregas/pitch_deck/02_attack_diagnosis_global.md",
            "tags": ["vetores", "supply-chain", "oauth", "mitre"],
        },
        {
            "id": "slide-05",
            "label": "Slide 05 · Caso Bacia de Campos",
            "layer": "pitch_slide",
            "slideNumber": 5,
            "durationSec": 45,
            "summary": "Timeline técnica: movimentação lateral via fornecedor geofísico e exfiltração de 90 GB em 72h (1,25 GB/h).",
            "pitchScriptCue": "Bloco central de tensão (45s): contraste 72h de vazamento silencioso vs contenção em 12s (4,17 MB).",
            "objectionHandler": "Com AxeGuard, a janela máxima de exposição cai de 9,66 TB (BR) para 4,17 MB.",
            "metrics": {
                "brazilExposureWindowTB": opp["brazilExposureWindowTB"],
                "axeguardExposureWindowMB": opp["axeguardExposureWindowMB"],
                "baseIncidentCostBRL": base["incidentCostBRL"],
            },
            "sourcePath": "06_Entregas/pitch_deck/06_caso_bacia_de_campos.md",
            "tags": ["caso-ancora", "p-74", "timeline", "exfiltracao"],
        },
        {
            "id": "slide-06",
            "label": "Slide 06 · Vulnerabilidades BR & Petrobras",
            "layer": "pitch_slide",
            "slideNumber": 6,
            "durationSec": 18,
            "summary": "Convergência OT/IT em 4 setores críticos (P-74, FPSO P-93, REPLAN, REDUC) gerando 410,4 TB/ano de telemetria.",
            "pitchScriptCue": "Prove aderência nacional: protocolos industriais reais (OPC-UA, Modbus 502, DNP3) sob risco.",
            "objectionHandler": "Implantação passiva + proxy inline com fail-safe evita qualquer parada operacional.",
            "metrics": {
                "otAnnualTB": tel["otSubtotal"]["annualTB"],
                "otSharePct": tel["otSubtotal"]["sharePct"],
            },
            "sourcePath": "06_Entregas/pitch_deck/05_petrobras_national_vulnerabilities.md",
            "tags": ["petrobras", "ot-it", "scada", "replan", "reduc"],
        },
        {
            "id": "slide-07",
            "label": "Slide 07 · Mitigação Ataque→Defesa",
            "layer": "pitch_slide",
            "slideNumber": 7,
            "durationSec": 16,
            "summary": "Mapeamento 1:1 de cada padrão de ataque para camada COTS, reduzindo custo por TB em 83,2% vs SIEM legado.",
            "pitchScriptCue": "Mostre pragmatismo enterprise: componentes COTS auditáveis, zero hardware proprietário.",
            "objectionHandler": "Custo por TB cai de R$ 56.921,68 (legado) para R$ 9.562,84 no AxeGuard.",
            "metrics": {
                "axeguardCostPerTbBRL": tel["unitEconomics"]["axeguardCostPerTbBRL"],
                "legacySiemCostPerTbBRL": tel["unitEconomics"]["legacySiemCostPerTbBRL"],
                "costPerTbReductionPct": tel["unitEconomics"]["costPerTbReductionPct"],
            },
            "sourcePath": "06_Entregas/pitch_deck/04_mitigation_per_pattern.md",
            "tags": ["mitigacao", "cots", "unit-economics"],
        },
        {
            "id": "slide-08",
            "label": "Slide 08 · Proposta Única (Antifrágil)",
            "layer": "pitch_slide",
            "slideNumber": 8,
            "durationSec": 25,
            "summary": "3 soluções integradas (QR/TPM, SOC Agêntico, DLP L7) + postura Zero Trust Antifrágil com deploy em 90 dias.",
            "pitchScriptCue": "Destaque o diferencial competitivo: cada tentativa de ataque retreina regras e fortalece o escudo.",
            "objectionHandler": "Deploy em 90 dias vs 270 dias (Palo/CrowdStrike/Splunk) ou 540 dias (custom interno).",
            "metrics": {
                "axeguardDeployDays": axeguard_bench["deployDays"],
                "legacyDeployDays": legacy_palo["deployDays"],
            },
            "sourcePath": "06_Entregas/pitch_deck/11_unique_proposal_pillars.md",
            "tags": ["proposta-unica", "antifragil", "zero-trust"],
        },
        {
            "id": "slide-09",
            "label": "Slide 09 · Núcleo Técnico (Proxy L7 + SOC)",
            "layer": "pitch_slide",
            "slideNumber": 9,
            "durationSec": 16,
            "summary": "Arquitetura de 4 camadas + Proxy Semântico L7 + SOC Agêntico (LangGraph + Kafka + UEBA) em VNet privada.",
            "pitchScriptCue": "Vá direto ao ponto técnico: 1.464 GB/dia (17,35 MB/s) inspecionados em enclave soberano.",
            "objectionHandler": "Azure OpenAI em VNet privada garante soberania de dados e conformidade LGPD/ANP.",
            "metrics": {
                "combinedDailyGB": tel["combinedThroughput"]["dailyGB"],
                "combinedAnnualTB": tel["combinedThroughput"]["annualTB"],
                "sustainedMBps": tel["combinedThroughput"]["sustainedMBps"],
            },
            "sourcePath": "06_Entregas/pitch_deck/07_solution_4_layers.md",
            "tags": ["core", "proxy-l7", "soc-agentico", "vnet"],
        },
        {
            "id": "slide-10",
            "label": "Slide 10 · Viabilidade Econômica (ROI 6,4×)",
            "layer": "pitch_slide",
            "slideNumber": 10,
            "durationSec": 16,
            "summary": "Setup R$ 2,50M, Ano 1 R$ 7,54M, TCO 3 anos R$ 18,86M, ROI realizado 6,36× (6,4×), NPV R$ 80,55M e payback 2,26m.",
            "pitchScriptCue": "Apresente o ROI realizado (6,4×) com disciplina de CFO; sinalize que o ROI de exposição (47×) vem no slide 11.",
            "objectionHandler": "Mesmo no cenário Conservador (F=0,2; C=R$ 75M), o ROI é 2,39× com payback em 6,03 meses.",
            "metrics": {
                "year1TotalCashOutlayBRL": cost["year1TotalCashOutlayBRL"],
                "tco3YearsBRL": cost["tco3YearsBRL"],
                "roi3Years": base["roi3Years"],
                "npv12PctBRL": base["npv12PctBRL"],
                "paybackMonths": base["paybackMonths"],
            },
            "sourcePath": "06_Entregas/19_Viabilidade_Economica_Modelo.md",
            "tags": ["viabilidade", "roi-realizado", "tco", "npv", "payback"],
        },
        {
            "id": "slide-11",
            "label": "Slide 11 · Convite & CTA (ROI Exposição 47×)",
            "layer": "pitch_slide",
            "slideNumber": 11,
            "durationSec": 20,
            "summary": "Piloto de 90 dias em 1 complexo operacional Petrobras com ROI de exposição de 46,95× (47×) e auditoria LGPD/ANP.",
            "pitchScriptCue": "Feche com chamada clara: 30d descoberta/threat-model + 60d piloto L1–L4 & SOC Agêntico.",
            "objectionHandler": "ROI de exposição (R$ 354M / R$ 7,54M = 47×) mede proteção contra cauda longa; separado do 6,4× realizado.",
            "metrics": {
                "exposureRoiY1": opp["exposureRoiY1"],
                "setupYear0BRL": cost["setupYear0BRL"],
                "deployDays": axeguard_bench["deployDays"],
            },
            "sourcePath": "06_Entregas/pitch_deck/10_invitation_cta.md",
            "tags": ["cta", "piloto-90d", "roi-exposicao"],
        },
        # --- BUSINESS LAYER ---
        {
            "id": "biz-senai-rules",
            "label": "Critérios SENAI GP 2026 & Espelhamento Semântico",
            "layer": "business",
            "summary": "Orçamento rígido de 3 min (202s), foco em Aderência, Criatividade (desempate WOW) e escopo Enterprise multinacional.",
            "pitchScriptCue": "Use vocabulário técnico-executivo consistente para passar na pré-triagem de IA e encantar a banca.",
            "objectionHandler": "Escopo 100% enterprise (zero menção a PME); narrativa comprimida de 13 para 11 slides.",
            "metrics": {"slidesCount": 11, "targetDurationSec": 202},
            "sourcePath": "06_Entregas/pitch_deck/17_pitch_knowledge_distill_playbook.md",
            "tags": ["senai", "regras", "narrativa", "enterprise"],
        },
        {
            "id": "biz-anchor-scope",
            "label": "Escopo Âncora: Complexo Operacional Petrobras",
            "layer": "business",
            "summary": model["meta"]["anchorScope"],
            "pitchScriptCue": "Ancore todos os cálculos em ativos reais de produção e refino da Petrobras.",
            "objectionHandler": "Modelo replicável para outros complexos de energia, óleo & gás e indústria pesada.",
            "metrics": {"horizonYears": model["meta"]["horizonYears"], "xrFleetTotalUnits": tel["xrFleetTotalUnits"]},
            "sourcePath": "06_Entregas/pitch_deck/09_viability_enterprise.md",
            "tags": ["petrobras", "escopo-ancora", "b2b-enterprise"],
        },
        {
            "id": "biz-antifragile-strategy",
            "label": "Estratégia Antifrágil & Conformidade LGPD/ANP",
            "layer": "business",
            "summary": "Postura preventiva, defensiva e ostensiva com trilha de auditoria nativa para LGPD e regulação ANP.",
            "pitchScriptCue": "Posicione segurança como habilitador de soberania e governança, não centro de custo.",
            "objectionHandler": "Zero lock-in COTS facilita aprovação em comitês de compras e compliance estatais.",
            "metrics": {"deployDays": axeguard_bench["deployDays"]},
            "sourcePath": "06_Entregas/pitch_deck/08_strategy_antifragil.md",
            "tags": ["antifragil", "lgpd", "anp", "governanca"],
        },
        {
            "id": "biz-live-demo-delivery",
            "label": "Coreografia de Demo 3 Min & Paleta por Cliente",
            "layer": "business",
            "summary": "Roteiro de demonstração ao vivo em 3 minutos com design tokens adaptáveis por cliente (Petrobras, AxeGuard, Custom).",
            "pitchScriptCue": "Use a demo ao vivo para provar contenção em 12s e adaptar o discurso visual ao cliente-alvo.",
            "objectionHandler": "Tokens semânticos (--client-*) permitem white-label imediato sem refatorar a arquitetura.",
            "metrics": {"targetDurationSec": 180, "clientThemesCount": 3},
            "sourcePath": "06_Entregas/pitch_deck/16_roteiro_3min_live_demo.md",
            "tags": ["live-demo", "design-tokens", "client-palette", "delivery"],
        },
        # --- FINANCIAL LAYER (ZERO-MOCK SSOT) ---
        {
            "id": "fin-cost-structure",
            "label": "Estrutura de Custos (Setup + OpEx + TCO 3 Anos)",
            "layer": "financial",
            "summary": f"Setup Ano 0 {brl_m(cost['setupYear0BRL'])}, Recorrente Ano 1 {brl_m(cost['year1RecurringBRL'])} (R$ 420k/mês), Cash Outlay Ano 1 {brl_m(cost['year1TotalCashOutlayBRL'])} e TCO 3 anos {brl_m(cost['tco3YearsBRL'])}.",
            "pitchScriptCue": "Decomponha Setup (R$ 2,50M) e OpEx mensal (R$ 420k/mês) para mostrar transparência total.",
            "objectionHandler": "Inflação OpEx de 8%/ano e WACC de 12% já estão embutidos no modelo de 36 meses.",
            "metrics": {
                "setupYear0BRL": cost["setupYear0BRL"],
                "recurringMonthlyYear1BRL": cost["recurringMonthlyYear1BRL"],
                "year1TotalCashOutlayBRL": cost["year1TotalCashOutlayBRL"],
                "tco3YearsBRL": cost["tco3YearsBRL"],
                "annualizedTcoBRL": cost["annualizedTcoBRL"],
            },
            "sourcePath": "data/petroshield_verified_model.json",
            "tags": ["capex", "opex", "tco", "ssot"],
        },
        {
            "id": "fin-roi-scenarios",
            "label": "Cenários de Viabilidade (Conservador / Base / Otimista)",
            "layer": "financial",
            "summary": f"Base: ROI {base['roi3Years']}×, NPV {brl_m(base['npv12PctBRL'])}, Payback {base['paybackMonths']}m. Conservador: {cons['roi3Years']}×. Otimista: {opt['roi3Years']}×.",
            "pitchScriptCue": "Use o cenário Base (6,4×) como manchete e cite o Conservador (2,39×) para neutralizar ceticismo.",
            "objectionHandler": "Break-even anual de EAL é R$ 6,29M/ano; qualquer incidente O&G real supera isso em múltiplas vezes.",
            "metrics": {
                "baseRoi3Years": base["roi3Years"],
                "baseNpv12PctBRL": base["npv12PctBRL"],
                "basePaybackMonths": base["paybackMonths"],
                "conservativeRoi3Years": cons["roi3Years"],
                "optimisticRoi3Years": opt["roi3Years"],
                "breakevenAnnualEalBRL": sens["breakevenAnnualEalBRL"],
            },
            "sourcePath": "06_Entregas/19_Viabilidade_Economica_Modelo.md",
            "tags": ["roi", "npv", "payback", "sensibilidade"],
        },
        {
            "id": "fin-legacy-benchmark",
            "label": "Benchmark vs SIEM Legado (Economia 83,2%/TB)",
            "layer": "financial",
            "summary": f"Palo Alto + CrowdStrike + Splunk custa {brl_m(legacy_palo['annualCostBRL'])}/ano ({brl_m(legacy_palo['threeYearBRL'])} em 3 anos) sem cobrir XR nem DLP L7 O&G.",
            "pitchScriptCue": "Compare R$ 7,54M/ano do AxeGuard contra R$ 30M/ano do stack legado — 4× mais barato e 3× mais rápido.",
            "objectionHandler": "Custo unitário cai de R$ 56.921,68/TB para R$ 9.562,84/TB (redução de 83,2%).",
            "metrics": {
                "legacyAnnualCostBRL": legacy_palo["annualCostBRL"],
                "legacyThreeYearBRL": legacy_palo["threeYearBRL"],
                "axeguardCostPerTbBRL": tel["unitEconomics"]["axeguardCostPerTbBRL"],
                "legacySiemCostPerTbBRL": tel["unitEconomics"]["legacySiemCostPerTbBRL"],
                "costPerTbReductionPct": tel["unitEconomics"]["costPerTbReductionPct"],
            },
            "sourcePath": "06_Entregas/20_Relatorio_Ciencia_Dados_Financeiro.md",
            "tags": ["benchmark", "siem-legado", "unit-economics"],
        },
        {
            "id": "fin-exposure-roi",
            "label": "Custo de Oportunidade & ROI de Exposição (47×)",
            "layer": "financial",
            "summary": f"Exposição anual de {brl_m(opp['annualExposureBRL'])} (US$ 70,8M) contra Cash Outlay Ano 1 de {brl_m(cost['year1TotalCashOutlayBRL'])} gera ROI de exposição de {opp['exposureRoiY1']}×.",
            "pitchScriptCue": "Mantenha este indicador exclusivamente no fechamento (Slide 11), claramente distinto do ROI realizado (6,4×).",
            "objectionHandler": "Transparência metodológica: 6,4× mede EAL esperado em 3 anos; 47× mede exposição máxima anual mitigada.",
            "metrics": {
                "annualExposureBRL": opp["annualExposureBRL"],
                "exposureRoiY1": opp["exposureRoiY1"],
                "year1TotalCashOutlayBRL": cost["year1TotalCashOutlayBRL"],
            },
            "sourcePath": "06_Entregas/pitch_deck/09_viability_enterprise.md",
            "tags": ["exposicao", "roi-47x", "custo-oportunidade"],
        },
        # --- TECHNOLOGY LAYER ---
        {
            "id": "tech-4-layers-cots",
            "label": "Arquitetura 4 Camadas COTS (L1–L4)",
            "layer": "technology",
            "summary": "L1 MDM XR (ArborXR/Hexnode), L2 OAuth+TPM (Entra ID), L3 Proxy Semântico DLP L7 e L4 Enclave VNet Azure OpenAI.",
            "pitchScriptCue": "Explique como blocos COTS de mercado se combinam sem reinventar a roda.",
            "objectionHandler": "Integração L1–L4 orçada em R$ 1,10M no Setup Ano 0 + R$ 70k/mês de licenças COTS.",
            "metrics": {
                "setupIntegrationBRL": 1100000,
                "cotsMonthlyBRL": 70000,
            },
            "sourcePath": "06_Entregas/pitch_deck/07_solution_4_layers.md",
            "tags": ["mdm", "oauth-tpm", "dlp-l7", "vnet-enclave"],
        },
        {
            "id": "tech-agentic-soc",
            "label": "SOC Agêntico (LangGraph + Kafka + UEBA)",
            "layer": "technology",
            "summary": "Orquestração autônoma multi-agente com ingestão streaming Kafka/Event Hubs, UEBA comportamental e contenção em 12s.",
            "pitchScriptCue": "Mostre como agentes especializados eliminam a fadiga de alertas do SOC tradicional.",
            "objectionHandler": "Setup de R$ 550k + operação 24/7 dedicada de R$ 200k/mês com revisão humana CISO-grade.",
            "metrics": {
                "mttdAxeguardSeconds": opp["mttdAxeguardSeconds"],
                "sustainedMBps": tel["combinedThroughput"]["sustainedMBps"],
                "combinedAnnualTB": tel["combinedThroughput"]["annualTB"],
            },
            "sourcePath": "03_Arquitetura_Projeto/Technical_Deep_Dive_SCADA_LGPD_MITRE.md",
            "tags": ["langgraph", "kafka", "ueba", "soc-agentico"],
        },
        {
            "id": "tech-xr-ot-telemetry",
            "label": "Telemetria XR (180 un.) & OT/SCADA (4 Setores)",
            "layer": "technology",
            "summary": "180 headsets XR (324 GB/dia; 22,1%) + 4 setores OT/SCADA (1.140 GB/dia; 77,9%) = 1.464 GB/dia (527,04 TB/ano).",
            "pitchScriptCue": "Cite os números reais de throughput para provar dimensionamento de engenharia.",
            "objectionHandler": "OpEx direto por headset XR é R$ 516,39/mês (ou R$ 2.333,33/mês rateando o complexo inteiro).",
            "metrics": {
                "xrDailyGB": tel["xrSubtotal"]["dailyGB"],
                "otDailyGB": tel["otSubtotal"]["dailyGB"],
                "combinedDailyGB": tel["combinedThroughput"]["dailyGB"],
                "xrDirectMonthlyOpexPerDeviceBRL": tel["unitEconomics"]["xrDirectMonthlyOpexPerDeviceBRL"],
            },
            "sourcePath": "data/petroshield_verified_model.json",
            "tags": ["telemetria", "xr-fleet", "scada", "opc-ua", "modbus"],
        },
        # --- THREAT LAYER ---
        {
            "id": "threat-bacia-campos",
            "label": "Ameaça: Exfiltração Sísmica & Supply Chain VPN",
            "layer": "threat",
            "summary": "Movimentação lateral via VPN de fornecedor geofísico, exfiltrando 1,25 GB/h (9,66 TB na janela média BR de 322d).",
            "pitchScriptCue": "Use este vetor para criar urgência imediata antes de revelar o proxy DLP L7.",
            "objectionHandler": "AxeGuard corta a janela de exposição de 9,66 TB para 4,17 MB (redução >99,99%).",
            "metrics": {
                "attackerExfilRateGBPerHour": opp["attackerExfilRateGBPerHour"],
                "brazilExposureWindowTB": opp["brazilExposureWindowTB"],
                "axeguardExposureWindowMB": opp["axeguardExposureWindowMB"],
            },
            "sourcePath": "06_Entregas/pitch_deck/03_attack_filter_petrobras_relevance.md",
            "tags": ["ameaca", "supply-chain", "exfiltracao", "mitre-attck"],
        },
        {
            "id": "threat-xr-oauth-prompt",
            "label": "Ameaça: Sequestro XR, OAuth & Prompt Injection L7",
            "layer": "threat",
            "summary": "Captura de vídeo/voz em headsets XR (180 un.), roubo de tokens OAuth sem TPM e exfiltração via prompts LLM.",
            "pitchScriptCue": "Mostre por que firewalls tradicionais são cegos a payloads multimodais de XR e LLMs.",
            "objectionHandler": "Binding hardware TPM + proxy semântico L7 bloqueia exfiltração antes de sair da VNet.",
            "metrics": {
                "xrFleetTotalUnits": tel["xrFleetTotalUnits"],
                "xrMonthlyTB": tel["xrSubtotal"]["monthlyTB"],
            },
            "sourcePath": "06_Entregas/pitch_deck/02_attack_diagnosis_global.md",
            "tags": ["xr", "oauth", "prompt-injection", "dlp-l7"],
        },
    ]

    edges: list[dict[str, Any]] = [
        # Narrative flow across slides 01 -> 11
        {"source": "slide-01", "target": "slide-02", "relation": "drills_into"},
        {"source": "slide-02", "target": "slide-03", "relation": "drills_into"},
        {"source": "slide-03", "target": "slide-04", "relation": "drills_into"},
        {"source": "slide-04", "target": "slide-05", "relation": "drills_into"},
        {"source": "slide-05", "target": "slide-06", "relation": "drills_into"},
        {"source": "slide-06", "target": "slide-07", "relation": "drills_into"},
        {"source": "slide-07", "target": "slide-08", "relation": "drills_into"},
        {"source": "slide-08", "target": "slide-09", "relation": "drills_into"},
        {"source": "slide-09", "target": "slide-10", "relation": "drills_into"},
        {"source": "slide-10", "target": "slide-11", "relation": "drills_into"},
        # Business links
        {"source": "biz-senai-rules", "target": "slide-01", "relation": "anchors"},
        {"source": "biz-anchor-scope", "target": "slide-02", "relation": "anchors"},
        {"source": "biz-anchor-scope", "target": "slide-06", "relation": "anchors"},
        {"source": "biz-antifragile-strategy", "target": "slide-08", "relation": "anchors"},
        {"source": "biz-antifragile-strategy", "target": "slide-11", "relation": "anchors"},
        {"source": "biz-live-demo-delivery", "target": "slide-09", "relation": "anchors"},
        {"source": "biz-live-demo-delivery", "target": "slide-11", "relation": "anchors"},
        # Threat links (Natureza dos Ataques <-> Slides & Tech)
        {"source": "threat-bacia-campos", "target": "slide-04", "relation": "defends_against"},
        {"source": "threat-bacia-campos", "target": "slide-05", "relation": "anchors"},
        {"source": "threat-xr-oauth-prompt", "target": "slide-03", "relation": "defends_against"},
        {"source": "threat-xr-oauth-prompt", "target": "slide-04", "relation": "defends_against"},
        {"source": "tech-4-layers-cots", "target": "threat-bacia-campos", "relation": "mitigates"},
        {"source": "tech-4-layers-cots", "target": "threat-xr-oauth-prompt", "relation": "mitigates"},
        {"source": "tech-agentic-soc", "target": "threat-bacia-campos", "relation": "mitigates"},
        {"source": "tech-agentic-soc", "target": "threat-xr-oauth-prompt", "relation": "mitigates"},
        {"source": "tech-xr-ot-telemetry", "target": "threat-bacia-campos", "relation": "defends_against"},
        {"source": "tech-xr-ot-telemetry", "target": "threat-xr-oauth-prompt", "relation": "defends_against"},
        {"source": "slide-07", "target": "slide-04", "relation": "mitigates"},
        {"source": "slide-09", "target": "slide-05", "relation": "mitigates"},
        # Threat -> Business & Financial (Risk Exposure)
        {"source": "threat-bacia-campos", "target": "biz-anchor-scope", "relation": "exposes"},
        {"source": "threat-bacia-campos", "target": "fin-exposure-roi", "relation": "exposes"},
        {"source": "slide-05", "target": "fin-roi-scenarios", "relation": "exposes"},
        {"source": "slide-06", "target": "biz-anchor-scope", "relation": "exposes"},
        # Technology links (CyberSec <-> Slides & Business Strategy)
        {"source": "tech-xr-ot-telemetry", "target": "slide-03", "relation": "proves"},
        {"source": "tech-xr-ot-telemetry", "target": "slide-06", "relation": "proves"},
        {"source": "tech-xr-ot-telemetry", "target": "biz-anchor-scope", "relation": "anchors"},
        {"source": "tech-4-layers-cots", "target": "slide-07", "relation": "proves"},
        {"source": "tech-4-layers-cots", "target": "slide-09", "relation": "proves"},
        {"source": "tech-4-layers-cots", "target": "biz-antifragile-strategy", "relation": "enables"},
        {"source": "tech-agentic-soc", "target": "slide-01", "relation": "proves"},
        {"source": "tech-agentic-soc", "target": "slide-08", "relation": "proves"},
        {"source": "tech-agentic-soc", "target": "slide-09", "relation": "proves"},
        {"source": "tech-agentic-soc", "target": "biz-live-demo-delivery", "relation": "enables"},
        {"source": "biz-antifragile-strategy", "target": "tech-agentic-soc", "relation": "anchors"},
        {"source": "slide-08", "target": "biz-antifragile-strategy", "relation": "proves"},
        {"source": "slide-09", "target": "biz-live-demo-delivery", "relation": "enables"},
        # Business Strategy <-> Financial Proof
        {"source": "biz-anchor-scope", "target": "fin-cost-structure", "relation": "anchors"},
        {"source": "biz-anchor-scope", "target": "fin-exposure-roi", "relation": "anchors"},
        {"source": "biz-antifragile-strategy", "target": "fin-roi-scenarios", "relation": "enables"},
        {"source": "biz-senai-rules", "target": "fin-roi-scenarios", "relation": "anchors"},
        {"source": "biz-live-demo-delivery", "target": "slide-10", "relation": "proves"},
        # Financial links (Financial Proof <-> Slides, Tech & Unit Economics)
        {"source": "fin-legacy-benchmark", "target": "slide-07", "relation": "proves"},
        {"source": "fin-cost-structure", "target": "slide-10", "relation": "funds"},
        {"source": "fin-roi-scenarios", "target": "slide-10", "relation": "proves"},
        {"source": "fin-exposure-roi", "target": "slide-11", "relation": "proves"},
        {"source": "fin-exposure-roi", "target": "slide-02", "relation": "proves"},
        {"source": "fin-cost-structure", "target": "tech-4-layers-cots", "relation": "funds"},
        {"source": "fin-cost-structure", "target": "tech-agentic-soc", "relation": "funds"},
        {"source": "fin-cost-structure", "target": "tech-xr-ot-telemetry", "relation": "funds"},
        {"source": "fin-cost-structure", "target": "fin-exposure-roi", "relation": "funds"},
        {"source": "tech-xr-ot-telemetry", "target": "fin-legacy-benchmark", "relation": "proves"},
        {"source": "tech-4-layers-cots", "target": "fin-legacy-benchmark", "relation": "proves"},
        {"source": "tech-agentic-soc", "target": "fin-roi-scenarios", "relation": "proves"},
        {"source": "fin-legacy-benchmark", "target": "fin-roi-scenarios", "relation": "proves"},
    ]

    tours: list[dict[str, Any]] = [
        {
            "id": "exec-pitch-3m",
            "title": "3-Min Executive Pitch (Slides 01–11 + Live Demo)",
            "audience": "SENAI Judges & Executive Board",
            "nodeIds": [f"slide-{i:02d}" for i in range(1, 12)] + ["biz-live-demo-delivery"],
        },
        {
            "id": "cfo-viability",
            "title": "CFO Financial Viability & Unit Economics",
            "audience": "CFO & Procurement",
            "nodeIds": [
                "biz-anchor-scope",
                "fin-cost-structure",
                "fin-legacy-benchmark",
                "fin-roi-scenarios",
                "slide-10",
                "fin-exposure-roi",
                "slide-11",
            ],
        },
        {
            "id": "ciso-architecture",
            "title": "CISO Zero-Trust, DLP L7 & Agentic SOC",
            "audience": "CISO & OT/IT Security",
            "nodeIds": [
                "threat-bacia-campos",
                "threat-xr-oauth-prompt",
                "slide-04",
                "slide-05",
                "tech-xr-ot-telemetry",
                "tech-4-layers-cots",
                "tech-agentic-soc",
                "slide-08",
                "slide-09",
            ],
        },
    ]

    return {
        "schemaVersion": "1.0.0",
        "compatibleWith": "Egonex-AI/Understand-Anything",
        "generatedAt": datetime.now(timezone.utc).isoformat(),
        "project": model["meta"]["project"],
        "anchorScope": model["meta"]["anchorScope"],
        "defaultClientTheme": "petrobras",
        "availableClientThemes": ["petrobras", "axeguard-holographic", "enterprise-custom"],
        "layers": [
            {"id": "pitch_slide", "label": "Pitch Slides (01–11)", "colorToken": "--layer-slide"},
            {"id": "business", "label": "Business & Practices", "colorToken": "--layer-business"},
            {"id": "financial", "label": "Financial (Zero-Mock SSOT)", "colorToken": "--layer-financial"},
            {"id": "technology", "label": "Technology & SOC", "colorToken": "--layer-technology"},
            {"id": "threat", "label": "Threats & Vectors", "colorToken": "--layer-threat"},
        ],
        "nodes": nodes,
        "edges": edges,
        "tours": tours,
    }


def to_understand_anything_native(graph: dict[str, Any]) -> dict[str, Any]:
    """Project our pitch graph into Understand-Anything's strict KnowledgeGraphSchema (kind='knowledge')."""
    layer_to_node_type = {
        "pitch_slide": "article",
        "business": "topic",
        "financial": "claim",
        "technology": "concept",
        "threat": "entity",
    }
    relation_to_edge_type = {
        "drills_into": "builds_on",
        "anchors": "categorized_under",
        "proves": "cites",
        "funds": "validates",
        "mitigates": "related",
        "defends_against": "contradicts",
        "exposes": "triggers",
        "enables": "serves",
    }

    outgoing: dict[str, list[str]] = {}
    incoming: dict[str, list[str]] = {}
    for e in graph["edges"]:
        out_list = outgoing.setdefault(e["source"], [])
        if e["target"] not in out_list:
            out_list.append(e["target"])
        in_list = incoming.setdefault(e["target"], [])
        if e["source"] not in in_list:
            in_list.append(e["source"])

    ua_nodes = []
    for n in graph["nodes"]:
        ua_nodes.append({
            "id": n["id"],
            "type": layer_to_node_type.get(n["layer"], "concept"),
            "name": n["label"],
            "filePath": n["sourcePath"],
            "summary": n["summary"],
            "tags": n["tags"],
            "complexity": "complex" if n["layer"] in ("financial", "technology") else "moderate",
            "knowledgeMeta": {
                "category": n["layer"],
                "wikilinks": outgoing.get(n["id"], []),
                "backlinks": incoming.get(n["id"], []),
            },
            "layer": n["layer"],
            "pitchScriptCue": n["pitchScriptCue"],
            "objectionHandler": n["objectionHandler"],
            "metrics": n["metrics"],
        })

    ua_edges = []
    for e in graph["edges"]:
        ua_edges.append({
            "source": e["source"],
            "target": e["target"],
            "type": relation_to_edge_type.get(e["relation"], "related"),
            "direction": "forward",
            "description": e["relation"],
            "weight": 0.9,
        })

    ua_layers = []
    for layer in graph["layers"]:
        ua_layers.append({
            "id": layer["id"],
            "name": layer["label"],
            "description": f"PetroShield Pitch Layer: {layer['label']}",
            "nodeIds": [n["id"] for n in graph["nodes"] if n["layer"] == layer["id"]],
        })

    ua_tour = []
    for idx, t in enumerate(graph["tours"], start=1):
        ua_tour.append({
            "order": idx,
            "title": t["title"],
            "description": f"Audience: {t['audience']}",
            "nodeIds": t["nodeIds"],
        })

    return {
        "version": "1.0.0",
        "kind": "knowledge",
        "project": {
            "name": graph["project"],
            "languages": ["Markdown", "JSON", "Python", "HTML/CSS/JS"],
            "frameworks": ["Understand-Anything", "PetroShield SSOT", "Option D Holographic"],
            "description": graph["anchorScope"],
            "analyzedAt": graph["generatedAt"],
            "gitCommitHash": "HEAD",
        },
        "nodes": ua_nodes,
        "edges": ua_edges,
        "layers": ua_layers,
        "tour": ua_tour,
    }


def main() -> int:
    model = json.loads(MODEL_PATH.read_text(encoding="utf-8"))
    graph = build_graph(model)

    OUT_UI_JS_PATH = OUT_UI_PATH.with_suffix(".js")
    OUT_UA_NATIVE_PATH = OUT_UA_PATH.with_name("knowledge-graph-native.json")
    payload = json.dumps(graph, indent=2, ensure_ascii=False)
    for out_path in (OUT_UA_PATH, OUT_UI_PATH):
        out_path.parent.mkdir(parents=True, exist_ok=True)
        out_path.write_text(payload + "\n", encoding="utf-8")
        print(f"Wrote {out_path.relative_to(REPO_ROOT)} ({len(graph['nodes'])} nodes, {len(graph['edges'])} edges)")

    OUT_UI_JS_PATH.write_text(f"window.PITCH_KNOWLEDGE_GRAPH = {payload};\n", encoding="utf-8")
    print(f"Wrote {OUT_UI_JS_PATH.relative_to(REPO_ROOT)} (file:// fallback bundle)")

    ua_native = to_understand_anything_native(graph)
    OUT_UA_NATIVE_PATH.write_text(json.dumps(ua_native, indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
    print(f"Wrote {OUT_UA_NATIVE_PATH.relative_to(REPO_ROOT)} (Understand-Anything native KnowledgeGraphSchema)")

    return 0


if __name__ == "__main__":
    raise SystemExit(main())
