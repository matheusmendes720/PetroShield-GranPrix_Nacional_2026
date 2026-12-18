# 04 — SPEC & Relatório de Handoff: Agente de Design Visual (`pitchdeck.prod`)

> **Destinatário:** Agente de Design Visual / SDD Builder (criador do canvas `pitch_board_3_5_10_15.canvas`).  
> **Origem:** Agente de Oratória, Narrativa & SSOT (`06_Entregas/pitch_producao_tcc/`).  
> **Alvo de Produção:** Novo deck de produção construído do zero em **`PetroShield-GranPrix_Nacional_2026/06_Entregas/pitchdeck.prod/`** (HTML/CSS/JS interativo com iframes e players de vídeo, iniciando pela fase de planejamento **SDD — Spec-Driven Development**).

---

## 1. Contexto Situacional Crítico (Véspera de TCC)

- **Momento Real:** Estamos em **plena véspera da defesa oficial de TCC (sustentação oral de `15:00` exatos)**, que também servirá de base para uma versão estendida no **YouTube**.
- **Divisão de Trabalho em Colaboração:**
  - **Agente de Oratória (nós):** Continua refinando o teleprompter (`03_Teleprompter_e_Guia_Ensaio_15min.md`) em paralelo aos ensaios do apresentador (enxugando densidade verbal quando necessário) e atualizando os blocos `pitch-sync-*` no canvas `pitch_board_3_5_10_15.canvas`.
  - **Agente de Design Visual (você):** Assume **100% da arquitetura visual, contagem exata de slides, layout, hierarquia e embarque de iframes/vídeos** do novo `pitchdeck.prod/`.
- **Dor Principal do Apresentador no Palco:** Ele ainda está ensaiando em paralelo e **não consegue ler nem assimilar paredes de texto**. Portanto, os slides **NÃO** podem repetir o teleprompter: cada slide precisa funcionar como uma **âncora cognitiva de 1 segundo** (1 número gigante + 1 analogia visual clara + 1 elemento de prova) que dá suporte natural à fala enquanto ele olha para a banca.

---

## 2. Estado Atual do Obsidian Canvas (`v8` · `pitch_board_3_5_10_15.canvas`)

O canvas nativo em `G:\Other computers\My Laptop\notas_estudo\2_projeto\business\pitch_board_3_5_10_15.canvas` contém:
- **179 nodes originais** (arquitetura prévia criada por você) — 100% preservados.
- **Timeline Horizontal `pitch-sync-*` (nosso contrato compartilhado):**
  - **6 Colunas Narrativas (`pitch-sync-sec-00` a `05`)** com seus respectivos blocos verticais de `Teleprompter` (`pitch-sync-script-00..05`) e `Cronometragem & Palco` (`pitch-sync-cue-00..05`).
  - **4 Colunas Desacopladas de Inserções ao Vivo (roxo `color: "6"`):**
    - **`Ato 0.1`** (`Proxy DLP L7 Sandbox` · `15s`) — entre Ato 0 e Ato 1.
    - **`Ato 3.1`** (`SOC-sys` `15s` + `AXE-Guard` `15s` = `30s`) — entre Ato 3 e Ato 4.
    - **`Ato 4.1`** (`Finance-CyberSec` · `15s`) — logo após Ato 4.
    - **`Ato 4.2`** (`Showcase Rápido 35s`: Tech Docs 3p + Archify 2p + Slide Duplo `Pitch Graph` + `/docs/`) — antes do Vídeo 2 (`2:00`).
- **Regra de Convivência no Canvas:** Nunca sobrescreva IDs com prefixo `pitch-sync-*` (gerenciados por `sync_obsidian_canvas.mjs`).

---

## 3. Arquitetura de Tempo & Blueprint Sugerido de Slides (`15:00` Exatos)

| Slide | Ato / Coluna | Tempo | Tipo Visual | Elemento Principal na Tela (Âncora Cognitiva) |
| :---: | :--- | :---: | :--- | :--- |
| **01** | **Ato 0 + 0.1** | `0:00 – 1:15` (`1m15s`) | **Iframe Vivo (`15s`) + Split** | **Proxy DLP L7 Sandbox** (`P-74` → `[ATIVO_RESTRITO]` em `14ms`) + ícone limpo *Cancela vs. Alfândega Inteligente* (`<5% FP`). |
| **02** | **Ato 1** | `1:15 – 2:55` (`1m40s`) | **Slide Visual** | **`62%` Supply Chain** · 4 cards limpos (NotPetya `$300M/$10B`, Norsk Hydro `$70M`, SolarWinds `18k`, Colonial `6d`) + metáfora visual *Porta Sem Corta-Fogo (IT→OT)*. |
| **03** | **Ato 2** | `2:55 – 4:15` (`1m20s`) | **Slide Visual + Infográfico** | Timeline **Bacia de Campos** (`90 GB / 72h` via DoH — *Envelopes Lacrados*, `US$ 15–25M`) + `cyberattack_anatomy_mobile_xrvr_ptbr.jpg` (`180 XR`). |
| **04** | **Vídeo 1** | `4:15 – 7:32` (`3m17s`) | **Player Vídeo** | **Vídeo Intermediário (`3:17`)** — Prólogo Compacto da Solução (respiro vocal completo). |
| **05** | **Ato 3** | `7:32 – 9:45` (`2m13s`) | **Slide Visual + Infográfico** | **`197d (322d BR) → 12s`** · Torre de Controle AI-Native (RAG *self-healing* + **80% IA / 20% HITL**) + 4 Camadas COTS (`agentic_dlp_soc_infographic_ptbr_v2_colorful_final.jpg` + `soc_primer_analyst_247_ptbr.jpg`). |
| **06** | **Ato 3.1 (A)** | `9:45 – 10:00` (`15s`) | **Iframe Vivo** | `https://petroshield-hub.netlify.app/soc-sys/` (Telemetria & Entropia 24/7). |
| **07** | **Ato 3.1 (B)** | `10:00 – 10:15` (`15s`) | **Iframe Vivo** | `https://petroshield-hub.netlify.app/axe-guard/` (6 Agentes LangGraph + MITRE + HITL). |
| **08** | **Ato 4** | `10:15 – 11:47` (`1m32s`) | **Slide Financeiro CFO** | **Apólice com Retorno Positivo:** `R$ 9.563/TB` (`-83,2%` vs SIEM) · `TCO R$ 18,86M` vs `EAL R$ 120M` · `VPL R$ 80,55M` · `ROI 6,4×` · `Payback 2,3m` · Conservador `2,39×` · Breakeven `<4h` (`3,98h`) · `Exposição Y1 47×` (badge separado) + `viabilidade_economica_financeira_ptbr.jpg` / `infra_tech_estrutura_custos_petrobras_ptbr.jpg`. |
| **09** | **Ato 4.1** | `11:47 – 12:02` (`15s`) | **Iframe Vivo** | `https://petroshield-hub.netlify.app/petroshield-finance/` (Profit Matrix & Curva 36M Zero-Mock). |
| **10** | **Ato 4.2 (A)** | `12:02 – 12:17` (`15s`) | **Iframe Vivo (3 pág)** | `https://petroshield-tech-docs.netlify.app` (Design System, curva de implementação 90d, `43,92 TB/mês`). |
| **11** | **Ato 4.2 (B)** | `12:17 – 12:27` (`10s`) | **Iframe Local (2 pág)** | `06_Entregas/pitch_deck/assets/prototypes/cybersec_archify_system/index.html` (Topologia COTS). |
| **12** | **Ato 4.2 (C)** | `12:27 – 12:37` (`10s`) | **Slide Duplo (2 Iframes)** | **Esquerda:** `pitch_knowledge_graph/index.html` · **Direita:** `https://petroshield-hub.netlify.app/docs/` (Documentação Viva). |
| **13** | **Vídeo 2 + Q&A** | `12:37 – 15:00` (`2m23s`) | **Player Vídeo + Q&A** | **Vídeo Final (`2:00`)** + tela limpa de encerramento (`23s`) com atalhos rápidos para Q&A. |

---

## 4. Inventário de Ativos Reais & Regras Invioláveis (SSOT)

- **Infográficos Disponíveis (`C:\Users\mathe\code_space\work\infographics_agentic_dlp_soc\`):**
  1. `agentic_dlp_soc_infographic_ptbr_v2_colorful_final_1797317498999.jpg`
  2. `axeguard_dlp_engine_ptbr_1797317672009.jpg`
  3. `cyberattack_anatomy_mobile_xrvr_ptbr_1797330583769.jpg`
  4. `dlp_classic_primer_ptbr_1797318057670.jpg`
  5. `infra_tech_estrutura_custos_petrobras_ptbr_1797333955040.jpg`
  6. `roadmap_implantacao_90d_petroshield_ptbr_1797335454587.jpg`
  7. `soc_admin_panel_ptbr_1797317668843.jpg`
  8. `soc_primer_analyst_247_ptbr_1797318034024.jpg`
  9. `viabilidade_economica_financeira_ptbr_1797333955368.jpg`
- **Regra SSOT (Zero-Mock — `petroshield-finance-bi`):**
  - Todo número financeiro vem exclusivamente de `PetroShield-GranPrix_Nacional_2026/data/petroshield_verified_model.json`.
  - **NUNCA** misturar `ROI Realizado 6,4×` (3 anos) com `ROI Exposição 47×` (Ano 1).
- **Skills Recomendadas para o Agente Visual ler antes de planejar o SDD:**
  - `slides` (estratégia de apresentações HTML, tokens e densidade visual)
  - `design-taste-frontend` / `impeccable` (acabamento anti-slop de nível executivo, tipografia e contraste)
  - `petroshield-finance-bi` (validação SSOT de todas as cifras financeiras)
- **Requisitos Técnicos de Palco (`pitchdeck.prod/`):**
  - Lazy-load ou botão de ativação segura nos iframes para evitar travamento de memória no navegador durante a defesa.
  - Fallback visual (screenshot/badge) caso a internet da sala oscile no momento de um iframe externo.
  - Navegação por teclado (`←` / `→`) + barra discreta de cronômetro/progresso sincronizada com os `15:00`.
