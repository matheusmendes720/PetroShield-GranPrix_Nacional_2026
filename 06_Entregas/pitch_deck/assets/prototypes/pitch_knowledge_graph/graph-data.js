window.PITCH_KNOWLEDGE_GRAPH = {
  "schemaVersion": "1.0.0",
  "compatibleWith": "Egonex-AI/Understand-Anything",
  "generatedAt": "2026-12-15T05:16:19.969828+00:00",
  "project": "PetroShield / AxeGuard Enterprise",
  "anchorScope": "1 Complexo Operacional Petrobras (Campos P-74 + Santos FPSO P-93 + REPLAN + REDUC + 180 XR)",
  "defaultClientTheme": "petrobras",
  "availableClientThemes": [
    "petrobras",
    "axeguard-holographic",
    "enterprise-custom"
  ],
  "layers": [
    {
      "id": "pitch_slide",
      "label": "Pitch Slides (01–11)",
      "colorToken": "--layer-slide"
    },
    {
      "id": "business",
      "label": "Business & Practices",
      "colorToken": "--layer-business"
    },
    {
      "id": "financial",
      "label": "Financial (Zero-Mock SSOT)",
      "colorToken": "--layer-financial"
    },
    {
      "id": "technology",
      "label": "Technology & SOC",
      "colorToken": "--layer-technology"
    },
    {
      "id": "threat",
      "label": "Threats & Vectors",
      "colorToken": "--layer-threat"
    }
  ],
  "nodes": [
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
        "mttdGlobalDays": 197,
        "mttdBrazilDays": 322,
        "mttdAxeguardSeconds": 12
      },
      "sourcePath": "06_Entregas/pitch_deck/00_master_scaffold.md",
      "tags": [
        "hook",
        "mttd",
        "abertura",
        "senai-entrega-3"
      ]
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
        "annualExposureBRL": 354000000,
        "annualExposureUSD": 70800000.0
      },
      "sourcePath": "06_Entregas/pitch_deck/06_caso_bacia_de_campos.md",
      "tags": [
        "bacia-de-campos",
        "soberania",
        "teaser"
      ]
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
        "xrFleetTotalUnits": 180,
        "xrMonthlyTB": 9.72,
        "xrAnnualTB": 116.64
      },
      "sourcePath": "06_Entregas/pitch_deck/session_evidence_wow.md",
      "tags": [
        "xr",
        "wearables",
        "paradoxo",
        "hololens"
      ]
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
        "attackerExfilRateGBPerHour": 1.25,
        "globalExposureWindowTB": 5.91
      },
      "sourcePath": "06_Entregas/pitch_deck/02_attack_diagnosis_global.md",
      "tags": [
        "vetores",
        "supply-chain",
        "oauth",
        "mitre"
      ]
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
        "brazilExposureWindowTB": 9.66,
        "axeguardExposureWindowMB": 4.17,
        "baseIncidentCostBRL": 100000000
      },
      "sourcePath": "06_Entregas/pitch_deck/06_caso_bacia_de_campos.md",
      "tags": [
        "caso-ancora",
        "p-74",
        "timeline",
        "exfiltracao"
      ]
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
        "otAnnualTB": 410.4,
        "otSharePct": 77.9
      },
      "sourcePath": "06_Entregas/pitch_deck/05_petrobras_national_vulnerabilities.md",
      "tags": [
        "petrobras",
        "ot-it",
        "scada",
        "replan",
        "reduc"
      ]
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
        "axeguardCostPerTbBRL": 9562.84,
        "legacySiemCostPerTbBRL": 56921.68,
        "costPerTbReductionPct": 83.2
      },
      "sourcePath": "06_Entregas/pitch_deck/04_mitigation_per_pattern.md",
      "tags": [
        "mitigacao",
        "cots",
        "unit-economics"
      ]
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
        "axeguardDeployDays": 90,
        "legacyDeployDays": 270
      },
      "sourcePath": "06_Entregas/pitch_deck/11_unique_proposal_pillars.md",
      "tags": [
        "proposta-unica",
        "antifragil",
        "zero-trust"
      ]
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
        "combinedDailyGB": 1464.0,
        "combinedAnnualTB": 527.04,
        "sustainedMBps": 17.35
      },
      "sourcePath": "06_Entregas/pitch_deck/07_solution_4_layers.md",
      "tags": [
        "core",
        "proxy-l7",
        "soc-agentico",
        "vnet"
      ]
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
        "year1TotalCashOutlayBRL": 7540000,
        "tco3YearsBRL": 18861856,
        "roi3Years": 6.36,
        "npv12PctBRL": 80549654,
        "paybackMonths": 2.26
      },
      "sourcePath": "06_Entregas/19_Viabilidade_Economica_Modelo.md",
      "tags": [
        "viabilidade",
        "roi-realizado",
        "tco",
        "npv",
        "payback"
      ]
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
        "exposureRoiY1": 46.95,
        "setupYear0BRL": 2500000,
        "deployDays": 90
      },
      "sourcePath": "06_Entregas/pitch_deck/10_invitation_cta.md",
      "tags": [
        "cta",
        "piloto-90d",
        "roi-exposicao"
      ]
    },
    {
      "id": "biz-senai-rules",
      "label": "Critérios SENAI GP 2026 & Espelhamento Semântico",
      "layer": "business",
      "summary": "Orçamento rígido de 3 min (202s), foco em Aderência, Criatividade (desempate WOW) e escopo Enterprise multinacional.",
      "pitchScriptCue": "Use vocabulário técnico-executivo consistente para passar na pré-triagem de IA e encantar a banca.",
      "objectionHandler": "Escopo 100% enterprise (zero menção a PME); narrativa comprimida de 13 para 11 slides.",
      "metrics": {
        "slidesCount": 11,
        "targetDurationSec": 202
      },
      "sourcePath": "06_Entregas/pitch_deck/17_pitch_knowledge_distill_playbook.md",
      "tags": [
        "senai",
        "regras",
        "narrativa",
        "enterprise"
      ]
    },
    {
      "id": "biz-anchor-scope",
      "label": "Escopo Âncora: Complexo Operacional Petrobras",
      "layer": "business",
      "summary": "1 Complexo Operacional Petrobras (Campos P-74 + Santos FPSO P-93 + REPLAN + REDUC + 180 XR)",
      "pitchScriptCue": "Ancore todos os cálculos em ativos reais de produção e refino da Petrobras.",
      "objectionHandler": "Modelo replicável para outros complexos de energia, óleo & gás e indústria pesada.",
      "metrics": {
        "horizonYears": 3,
        "xrFleetTotalUnits": 180
      },
      "sourcePath": "06_Entregas/pitch_deck/09_viability_enterprise.md",
      "tags": [
        "petrobras",
        "escopo-ancora",
        "b2b-enterprise"
      ]
    },
    {
      "id": "biz-antifragile-strategy",
      "label": "Estratégia Antifrágil & Conformidade LGPD/ANP",
      "layer": "business",
      "summary": "Postura preventiva, defensiva e ostensiva com trilha de auditoria nativa para LGPD e regulação ANP.",
      "pitchScriptCue": "Posicione segurança como habilitador de soberania e governança, não centro de custo.",
      "objectionHandler": "Zero lock-in COTS facilita aprovação em comitês de compras e compliance estatais.",
      "metrics": {
        "deployDays": 90
      },
      "sourcePath": "06_Entregas/pitch_deck/08_strategy_antifragil.md",
      "tags": [
        "antifragil",
        "lgpd",
        "anp",
        "governanca"
      ]
    },
    {
      "id": "biz-live-demo-delivery",
      "label": "Coreografia de Demo 3 Min & Paleta por Cliente",
      "layer": "business",
      "summary": "Roteiro de demonstração ao vivo em 3 minutos com design tokens adaptáveis por cliente (Petrobras, AxeGuard, Custom).",
      "pitchScriptCue": "Use a demo ao vivo para provar contenção em 12s e adaptar o discurso visual ao cliente-alvo.",
      "objectionHandler": "Tokens semânticos (--client-*) permitem white-label imediato sem refatorar a arquitetura.",
      "metrics": {
        "targetDurationSec": 180,
        "clientThemesCount": 3
      },
      "sourcePath": "06_Entregas/pitch_deck/16_roteiro_3min_live_demo.md",
      "tags": [
        "live-demo",
        "design-tokens",
        "client-palette",
        "delivery"
      ]
    },
    {
      "id": "fin-cost-structure",
      "label": "Estrutura de Custos (Setup + OpEx + TCO 3 Anos)",
      "layer": "financial",
      "summary": "Setup Ano 0 R$ 2,50M, Recorrente Ano 1 R$ 5,04M (R$ 420k/mês), Cash Outlay Ano 1 R$ 7,54M e TCO 3 anos R$ 18,86M.",
      "pitchScriptCue": "Decomponha Setup (R$ 2,50M) e OpEx mensal (R$ 420k/mês) para mostrar transparência total.",
      "objectionHandler": "Inflação OpEx de 8%/ano e WACC de 12% já estão embutidos no modelo de 36 meses.",
      "metrics": {
        "setupYear0BRL": 2500000,
        "recurringMonthlyYear1BRL": 420000,
        "year1TotalCashOutlayBRL": 7540000,
        "tco3YearsBRL": 18861856,
        "annualizedTcoBRL": 6287285.33
      },
      "sourcePath": "data/petroshield_verified_model.json",
      "tags": [
        "capex",
        "opex",
        "tco",
        "ssot"
      ]
    },
    {
      "id": "fin-roi-scenarios",
      "label": "Cenários de Viabilidade (Conservador / Base / Otimista)",
      "layer": "financial",
      "summary": "Base: ROI 6.36×, NPV R$ 80,55M, Payback 2.26m. Conservador: 2.39×. Otimista: 15.91×.",
      "pitchScriptCue": "Use o cenário Base (6,4×) como manchete e cite o Conservador (2,39×) para neutralizar ceticismo.",
      "objectionHandler": "Break-even anual de EAL é R$ 6,29M/ano; qualquer incidente O&G real supera isso em múltiplas vezes.",
      "metrics": {
        "baseRoi3Years": 6.36,
        "baseNpv12PctBRL": 80549654,
        "basePaybackMonths": 2.26,
        "conservativeRoi3Years": 2.39,
        "optimisticRoi3Years": 15.91,
        "breakevenAnnualEalBRL": 6287285.33
      },
      "sourcePath": "06_Entregas/19_Viabilidade_Economica_Modelo.md",
      "tags": [
        "roi",
        "npv",
        "payback",
        "sensibilidade"
      ]
    },
    {
      "id": "fin-legacy-benchmark",
      "label": "Benchmark vs SIEM Legado (Economia 83,2%/TB)",
      "layer": "financial",
      "summary": "Palo Alto + CrowdStrike + Splunk custa R$ 30,00M/ano (R$ 90,00M em 3 anos) sem cobrir XR nem DLP L7 O&G.",
      "pitchScriptCue": "Compare R$ 7,54M/ano do AxeGuard contra R$ 30M/ano do stack legado — 4× mais barato e 3× mais rápido.",
      "objectionHandler": "Custo unitário cai de R$ 56.921,68/TB para R$ 9.562,84/TB (redução de 83,2%).",
      "metrics": {
        "legacyAnnualCostBRL": 30000000,
        "legacyThreeYearBRL": 90000000,
        "axeguardCostPerTbBRL": 9562.84,
        "legacySiemCostPerTbBRL": 56921.68,
        "costPerTbReductionPct": 83.2
      },
      "sourcePath": "06_Entregas/20_Relatorio_Ciencia_Dados_Financeiro.md",
      "tags": [
        "benchmark",
        "siem-legado",
        "unit-economics"
      ]
    },
    {
      "id": "fin-exposure-roi",
      "label": "Custo de Oportunidade & ROI de Exposição (47×)",
      "layer": "financial",
      "summary": "Exposição anual de R$ 354,00M (US$ 70,8M) contra Cash Outlay Ano 1 de R$ 7,54M gera ROI de exposição de 46.95×.",
      "pitchScriptCue": "Mantenha este indicador exclusivamente no fechamento (Slide 11), claramente distinto do ROI realizado (6,4×).",
      "objectionHandler": "Transparência metodológica: 6,4× mede EAL esperado em 3 anos; 47× mede exposição máxima anual mitigada.",
      "metrics": {
        "annualExposureBRL": 354000000,
        "exposureRoiY1": 46.95,
        "year1TotalCashOutlayBRL": 7540000
      },
      "sourcePath": "06_Entregas/pitch_deck/09_viability_enterprise.md",
      "tags": [
        "exposicao",
        "roi-47x",
        "custo-oportunidade"
      ]
    },
    {
      "id": "tech-4-layers-cots",
      "label": "Arquitetura 4 Camadas COTS (L1–L4)",
      "layer": "technology",
      "summary": "L1 MDM XR (ArborXR/Hexnode), L2 OAuth+TPM (Entra ID), L3 Proxy Semântico DLP L7 e L4 Enclave VNet Azure OpenAI.",
      "pitchScriptCue": "Explique como blocos COTS de mercado se combinam sem reinventar a roda.",
      "objectionHandler": "Integração L1–L4 orçada em R$ 1,10M no Setup Ano 0 + R$ 70k/mês de licenças COTS.",
      "metrics": {
        "setupIntegrationBRL": 1100000,
        "cotsMonthlyBRL": 70000
      },
      "sourcePath": "06_Entregas/pitch_deck/07_solution_4_layers.md",
      "tags": [
        "mdm",
        "oauth-tpm",
        "dlp-l7",
        "vnet-enclave"
      ]
    },
    {
      "id": "tech-agentic-soc",
      "label": "SOC Agêntico (LangGraph + Kafka + UEBA)",
      "layer": "technology",
      "summary": "Orquestração autônoma multi-agente com ingestão streaming Kafka/Event Hubs, UEBA comportamental e contenção em 12s.",
      "pitchScriptCue": "Mostre como agentes especializados eliminam a fadiga de alertas do SOC tradicional.",
      "objectionHandler": "Setup de R$ 550k + operação 24/7 dedicada de R$ 200k/mês com revisão humana CISO-grade.",
      "metrics": {
        "mttdAxeguardSeconds": 12,
        "sustainedMBps": 17.35,
        "combinedAnnualTB": 527.04
      },
      "sourcePath": "03_Arquitetura_Projeto/Technical_Deep_Dive_SCADA_LGPD_MITRE.md",
      "tags": [
        "langgraph",
        "kafka",
        "ueba",
        "soc-agentico"
      ]
    },
    {
      "id": "tech-xr-ot-telemetry",
      "label": "Telemetria XR (180 un.) & OT/SCADA (4 Setores)",
      "layer": "technology",
      "summary": "180 headsets XR (324 GB/dia; 22,1%) + 4 setores OT/SCADA (1.140 GB/dia; 77,9%) = 1.464 GB/dia (527,04 TB/ano).",
      "pitchScriptCue": "Cite os números reais de throughput para provar dimensionamento de engenharia.",
      "objectionHandler": "OpEx direto por headset XR é R$ 516,39/mês (ou R$ 2.333,33/mês rateando o complexo inteiro).",
      "metrics": {
        "xrDailyGB": 324.0,
        "otDailyGB": 1140.0,
        "combinedDailyGB": 1464.0,
        "xrDirectMonthlyOpexPerDeviceBRL": 516.39
      },
      "sourcePath": "data/petroshield_verified_model.json",
      "tags": [
        "telemetria",
        "xr-fleet",
        "scada",
        "opc-ua",
        "modbus"
      ]
    },
    {
      "id": "threat-bacia-campos",
      "label": "Ameaça: Exfiltração Sísmica & Supply Chain VPN",
      "layer": "threat",
      "summary": "Movimentação lateral via VPN de fornecedor geofísico, exfiltrando 1,25 GB/h (9,66 TB na janela média BR de 322d).",
      "pitchScriptCue": "Use este vetor para criar urgência imediata antes de revelar o proxy DLP L7.",
      "objectionHandler": "AxeGuard corta a janela de exposição de 9,66 TB para 4,17 MB (redução >99,99%).",
      "metrics": {
        "attackerExfilRateGBPerHour": 1.25,
        "brazilExposureWindowTB": 9.66,
        "axeguardExposureWindowMB": 4.17
      },
      "sourcePath": "06_Entregas/pitch_deck/03_attack_filter_petrobras_relevance.md",
      "tags": [
        "ameaca",
        "supply-chain",
        "exfiltracao",
        "mitre-attck"
      ]
    },
    {
      "id": "threat-xr-oauth-prompt",
      "label": "Ameaça: Sequestro XR, OAuth & Prompt Injection L7",
      "layer": "threat",
      "summary": "Captura de vídeo/voz em headsets XR (180 un.), roubo de tokens OAuth sem TPM e exfiltração via prompts LLM.",
      "pitchScriptCue": "Mostre por que firewalls tradicionais são cegos a payloads multimodais de XR e LLMs.",
      "objectionHandler": "Binding hardware TPM + proxy semântico L7 bloqueia exfiltração antes de sair da VNet.",
      "metrics": {
        "xrFleetTotalUnits": 180,
        "xrMonthlyTB": 9.72
      },
      "sourcePath": "06_Entregas/pitch_deck/02_attack_diagnosis_global.md",
      "tags": [
        "xr",
        "oauth",
        "prompt-injection",
        "dlp-l7"
      ]
    }
  ],
  "edges": [
    {
      "source": "slide-01",
      "target": "slide-02",
      "relation": "drills_into"
    },
    {
      "source": "slide-02",
      "target": "slide-03",
      "relation": "drills_into"
    },
    {
      "source": "slide-03",
      "target": "slide-04",
      "relation": "drills_into"
    },
    {
      "source": "slide-04",
      "target": "slide-05",
      "relation": "drills_into"
    },
    {
      "source": "slide-05",
      "target": "slide-06",
      "relation": "drills_into"
    },
    {
      "source": "slide-06",
      "target": "slide-07",
      "relation": "drills_into"
    },
    {
      "source": "slide-07",
      "target": "slide-08",
      "relation": "drills_into"
    },
    {
      "source": "slide-08",
      "target": "slide-09",
      "relation": "drills_into"
    },
    {
      "source": "slide-09",
      "target": "slide-10",
      "relation": "drills_into"
    },
    {
      "source": "slide-10",
      "target": "slide-11",
      "relation": "drills_into"
    },
    {
      "source": "biz-senai-rules",
      "target": "slide-01",
      "relation": "anchors"
    },
    {
      "source": "biz-anchor-scope",
      "target": "slide-02",
      "relation": "anchors"
    },
    {
      "source": "biz-anchor-scope",
      "target": "slide-06",
      "relation": "anchors"
    },
    {
      "source": "biz-antifragile-strategy",
      "target": "slide-08",
      "relation": "anchors"
    },
    {
      "source": "biz-antifragile-strategy",
      "target": "slide-11",
      "relation": "anchors"
    },
    {
      "source": "biz-live-demo-delivery",
      "target": "slide-09",
      "relation": "anchors"
    },
    {
      "source": "biz-live-demo-delivery",
      "target": "slide-11",
      "relation": "anchors"
    },
    {
      "source": "threat-bacia-campos",
      "target": "slide-04",
      "relation": "defends_against"
    },
    {
      "source": "threat-bacia-campos",
      "target": "slide-05",
      "relation": "anchors"
    },
    {
      "source": "threat-xr-oauth-prompt",
      "target": "slide-03",
      "relation": "defends_against"
    },
    {
      "source": "threat-xr-oauth-prompt",
      "target": "slide-04",
      "relation": "defends_against"
    },
    {
      "source": "tech-4-layers-cots",
      "target": "threat-bacia-campos",
      "relation": "mitigates"
    },
    {
      "source": "tech-4-layers-cots",
      "target": "threat-xr-oauth-prompt",
      "relation": "mitigates"
    },
    {
      "source": "tech-agentic-soc",
      "target": "threat-bacia-campos",
      "relation": "mitigates"
    },
    {
      "source": "tech-agentic-soc",
      "target": "threat-xr-oauth-prompt",
      "relation": "mitigates"
    },
    {
      "source": "tech-xr-ot-telemetry",
      "target": "threat-bacia-campos",
      "relation": "defends_against"
    },
    {
      "source": "tech-xr-ot-telemetry",
      "target": "threat-xr-oauth-prompt",
      "relation": "defends_against"
    },
    {
      "source": "slide-07",
      "target": "slide-04",
      "relation": "mitigates"
    },
    {
      "source": "slide-09",
      "target": "slide-05",
      "relation": "mitigates"
    },
    {
      "source": "threat-bacia-campos",
      "target": "biz-anchor-scope",
      "relation": "exposes"
    },
    {
      "source": "threat-bacia-campos",
      "target": "fin-exposure-roi",
      "relation": "exposes"
    },
    {
      "source": "slide-05",
      "target": "fin-roi-scenarios",
      "relation": "exposes"
    },
    {
      "source": "slide-06",
      "target": "biz-anchor-scope",
      "relation": "exposes"
    },
    {
      "source": "tech-xr-ot-telemetry",
      "target": "slide-03",
      "relation": "proves"
    },
    {
      "source": "tech-xr-ot-telemetry",
      "target": "slide-06",
      "relation": "proves"
    },
    {
      "source": "tech-xr-ot-telemetry",
      "target": "biz-anchor-scope",
      "relation": "anchors"
    },
    {
      "source": "tech-4-layers-cots",
      "target": "slide-07",
      "relation": "proves"
    },
    {
      "source": "tech-4-layers-cots",
      "target": "slide-09",
      "relation": "proves"
    },
    {
      "source": "tech-4-layers-cots",
      "target": "biz-antifragile-strategy",
      "relation": "enables"
    },
    {
      "source": "tech-agentic-soc",
      "target": "slide-01",
      "relation": "proves"
    },
    {
      "source": "tech-agentic-soc",
      "target": "slide-08",
      "relation": "proves"
    },
    {
      "source": "tech-agentic-soc",
      "target": "slide-09",
      "relation": "proves"
    },
    {
      "source": "tech-agentic-soc",
      "target": "biz-live-demo-delivery",
      "relation": "enables"
    },
    {
      "source": "biz-antifragile-strategy",
      "target": "tech-agentic-soc",
      "relation": "anchors"
    },
    {
      "source": "slide-08",
      "target": "biz-antifragile-strategy",
      "relation": "proves"
    },
    {
      "source": "slide-09",
      "target": "biz-live-demo-delivery",
      "relation": "enables"
    },
    {
      "source": "biz-anchor-scope",
      "target": "fin-cost-structure",
      "relation": "anchors"
    },
    {
      "source": "biz-anchor-scope",
      "target": "fin-exposure-roi",
      "relation": "anchors"
    },
    {
      "source": "biz-antifragile-strategy",
      "target": "fin-roi-scenarios",
      "relation": "enables"
    },
    {
      "source": "biz-senai-rules",
      "target": "fin-roi-scenarios",
      "relation": "anchors"
    },
    {
      "source": "biz-live-demo-delivery",
      "target": "slide-10",
      "relation": "proves"
    },
    {
      "source": "fin-legacy-benchmark",
      "target": "slide-07",
      "relation": "proves"
    },
    {
      "source": "fin-cost-structure",
      "target": "slide-10",
      "relation": "funds"
    },
    {
      "source": "fin-roi-scenarios",
      "target": "slide-10",
      "relation": "proves"
    },
    {
      "source": "fin-exposure-roi",
      "target": "slide-11",
      "relation": "proves"
    },
    {
      "source": "fin-exposure-roi",
      "target": "slide-02",
      "relation": "proves"
    },
    {
      "source": "fin-cost-structure",
      "target": "tech-4-layers-cots",
      "relation": "funds"
    },
    {
      "source": "fin-cost-structure",
      "target": "tech-agentic-soc",
      "relation": "funds"
    },
    {
      "source": "fin-cost-structure",
      "target": "tech-xr-ot-telemetry",
      "relation": "funds"
    },
    {
      "source": "fin-cost-structure",
      "target": "fin-exposure-roi",
      "relation": "funds"
    },
    {
      "source": "tech-xr-ot-telemetry",
      "target": "fin-legacy-benchmark",
      "relation": "proves"
    },
    {
      "source": "tech-4-layers-cots",
      "target": "fin-legacy-benchmark",
      "relation": "proves"
    },
    {
      "source": "tech-agentic-soc",
      "target": "fin-roi-scenarios",
      "relation": "proves"
    },
    {
      "source": "fin-legacy-benchmark",
      "target": "fin-roi-scenarios",
      "relation": "proves"
    }
  ],
  "tours": [
    {
      "id": "exec-pitch-3m",
      "title": "3-Min Executive Pitch (Slides 01–11 + Live Demo)",
      "audience": "SENAI Judges & Executive Board",
      "nodeIds": [
        "slide-01",
        "slide-02",
        "slide-03",
        "slide-04",
        "slide-05",
        "slide-06",
        "slide-07",
        "slide-08",
        "slide-09",
        "slide-10",
        "slide-11",
        "biz-live-demo-delivery"
      ]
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
        "slide-11"
      ]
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
        "slide-09"
      ]
    }
  ]
};
