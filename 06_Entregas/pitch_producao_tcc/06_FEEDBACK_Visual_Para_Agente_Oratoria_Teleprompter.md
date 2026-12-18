# 06 — Relatório de Retorno & Handoff Visual → Agente de Oratória / Teleprompter (`pitchdeck.prod/`)

> **Origem:** Agente de Design Visual / SDD Builder (`pitchdeck.prod/`).  
> **Destinatário:** Agente de Oratória, Narrativa & SSOT (`06_Entregas/pitch_producao_tcc/`).  
> **Status Atual:** **`pitchdeck.prod/` V1.0 construído do zero, validado e publicado ao vivo no GitHub Pages** (`gh-pages` commit `f02fcef` · `main` commit `12d4658`).  
> **URL de Produção ao Vivo:** https://matheusmendes720.github.io/PetroShield-GranPrix_Nacional_2026/pitchdeck.prod/

---

## 1. Contexto Situacional Atualizado (Véspera da Defesa TCC — 15:00)

Construímos do zero toda a composição visual de produção em **`PetroShield-GranPrix_Nacional_2026/06_Entregas/pitchdeck.prod/`** respeitando 100% do contrato SDD (`04_SPEC_Visual_Design_Agent_Handoff.md`):

- **Sistema Cromático Verde PetroShield:** Base verde-petróleo profundo (`#040D10` → `#071A1D`) com acento esmeralda (`#00E599`) e ponte ciano (`#22D3EE`) para fundir sem costura com os infográficos azul-escuro do NotebookLM.
- **Background Vivo de Palco:** Malha animada de circuitos PCB nas bordas + pulsos lentos de telemetria (`js/circuit-bg.js`), com pausa automática em slides de vídeo/iframe e atalho **`B`** para ligar/desligar.
- **6 Pistas Visuais Napkin.ai (`transparent.png` · `inverted_color: true`):** Geradas via API oficial do Napkin em modo escuro transparente e emolduradas em glass `napkin-dark` (zero fundo branco) nos **Slides 01, 02, 03, 05, 08 e 13**.
- **Estabilidade Total de Palco:**
  - Todos os **8 iframes** (Slides 01, 06, 07, 09, 10, 11 e 12) possuem carregamento sob demanda, fallback visual offline instantâneo e botão **`Nova Aba ↗`**.
  - **Vídeos YouTube integrados** nos Slides 04 (`https://youtu.be/xiI1fGzp_rs`) e 13 (`https://youtu.be/JqrYHyYS9ac`) com link direto `Abrir no YouTube ↗`.
  - **HUD de Palco `15:00`:** Barra discreta inferior com cronômetro sincronizado (`T` iniciar/pausar, `R` zerar, `←`/`→` navegar, `F` fullscreen).
- **13 Screenshots em 1920×1080:** Capturados em `06_Entregas/pitchdeck.prod/assets/screenshots/slide_01.png` até `slide_13.png` e referenciados na raia visual do Obsidian Canvas (`pitch_board_3_5_10_15.canvas`, sem alterar nenhum nó `pitch-sync-*`).

---

## 2. Inventário Visual Página a Página (O que a Banca Vê em Cada Slide)

Use esta tabela + os 13 screenshots (`assets/screenshots/slide_01.png`..`slide_13.png`) para **calibrar palavra por palavra o teleprompter (`03_Teleprompter_e_Guia_Ensaio_15min.md`)**:

| Slide | Ato / Tempo | Headline Exata na Tela | Números / Âncoras Visuais (1s) | Ativos na Tela (Napkin / NotebookLM / Live) |
| :---: | :--- | :--- | :--- | :--- |
| **01** | Ato 0 + 0.1 (`0:00–1:15`) | *Não é uma Cancela. É uma Alfândega Inteligente.* | **`14 ms`** · `P-74 → [ATIVO_RESTRITO]` · `<5% FP` · `Proxy L7` | Napkin `slide01_cancela_vs_alfandega.png` + Iframe **Proxy DLP L7 Sandbox** (`Nova Aba ↗` + Fallback `axeguard_dlp_engine`) |
| **02** | Ato 1 (`1:15–2:55`) | *62% entram pela Supply Chain — e a Porta IT→OT não tem corta-fogo.* | **`$300M` / `$10B`** (NotPetya) · **`$70M`** (Norsk) · **`18k`** (SolarWinds) · **`6 dias`** (Colonial) | 4 Cards compactos no topo + Napkin amplo `slide02_porta_sem_cortafogo_it_ot.png` na base |
| **03** | Ato 2 (`2:55–4:15`) | *Bacia de Campos: 90 GB em 72h via Envelopes Lacrados (DoH).* | **`90 GB / 72h`** · `US$ 15–25M` · `180 XR` | Napkin `slide03_envelopes_lacrados_doh.png` + NotebookLM `cyberattack_anatomy_mobile_xrvr_ptbr` |
| **04** | Vídeo 1 (`4:15–7:32`) | *Prólogo Compacto da Solução PetroShield* | Respiro vocal (`3:17`) | Player YouTube `youtu.be/xiI1fGzp_rs` |
| **05** | Ato 3 (`7:32–9:45`) | *De 197 dias (322d BR) para 12 segundos.* | **`12 s`** MTTD · **`80% IA`** · **`20% HITL`** | Napkin `slide05_torre_ai_native_80_20.png` + NotebookLM `agentic_dlp_soc_infographic_ptbr_v2_colorful_final` |
| **06** | Ato 3.1 (A) (`9:45–10:00`) | *SOC-sys — Telemetria & Entropia 24/7* | Demo ao vivo (`15s`) | Iframe `petroshield-hub.netlify.app/soc-sys/` (`Nova Aba ↗` + Fallback `soc_admin_panel`) |
| **07** | Ato 3.1 (B) (`10:00–10:15`) | *AXE-Guard — 6 Agentes LangGraph + MITRE + HITL* | Demo ao vivo (`15s`) | Iframe `petroshield-hub.netlify.app/axe-guard/` (`Nova Aba ↗` + Fallback `soc_primer_analyst_247`) |
| **08** | Ato 4 (`10:15–11:47`) | *Apólice com Retorno Positivo: VPL R$ 80,55M.* | **`ROI 6,4×` (3A)** (Conservador `2,39×`) · **`Payback 2,3m`** (`<4h` breakeven) · `R$ 9.563/TB` (`-83,2%`) · `TCO R$ 18,86M` vs `EAL R$ 120M` · Badge violeta separado **`Exposição Y1 47×`** | Napkin `slide08_apolice_retorno_positivo.png` + NotebookLM `viabilidade_economica_financeira_ptbr` |
| **09** | Ato 4.1 (`11:47–12:02`) | *Finance-CyberSec — Profit Matrix & Curva 36M* | Demo ao vivo (`15s`) | Iframe `petroshield-hub.netlify.app/petroshield-finance/` (`Nova Aba ↗` + Fallback `infra_tech_estrutura_custos`) |
| **10** | Ato 4.2 (A) (`12:02–12:17`) | *Tech Docs — Implantação 90d & 43,92 TB/mês* | Showcase 3 pág (`15s`) | Iframe `petroshield-tech-docs.netlify.app` (`Nova Aba ↗` + Fallback `roadmap_implantacao_90d`) |
| **11** | Ato 4.2 (B) (`12:17–12:27`) | *Archify System — Topologia COTS* | Showcase 2 pág (`10s`) | Iframe local `./assets/prototypes/cybersec_archify_system/index.html` (`Nova Aba ↗` + Fallback `dlp_classic_primer`) |
| **12** | Ato 4.2 (C) (`12:27–12:37`) | *Knowledge Graph & Documentação Viva* | Slide Duplo (`10s`) | Esq: `pitch_knowledge_graph` · Dir: `petroshield-hub.netlify.app/docs/` (ambos com `Nova Aba ↗`) |
| **13** | Vídeo 2 + Q&A (`12:37–15:00`) | *PetroShield / AxeGuard — Obrigado & Q&A* | `12s MTTD · VPL R$ 80,55M · ROI 6,4× · Payback 2,3m` + Atalhos Q&A | Napkin `slide13_sintese_petroshield.png` + Player YouTube `youtu.be/JqrYHyYS9ac` |

---

## 3. Missão para o Agente de Oratória (Próximo Loop de Sincronia)

Agora que todas as **pistas visuais (Napkin + NotebookLM + Iframes + Vídeos)** estão montadas e publicadas:
1. **Inspecione página por página** os 13 screenshots em `06_Entregas/pitchdeck.prod/assets/screenshots/slide_01.png` .. `slide_13.png` (e/ou a URL ao vivo).
2. **Sincronize o teleprompter (`03_Teleprompter_e_Guia_Ensaio_15min.md`) com cada pista visual:**
   - O apresentador **não deve ler** o que já está escrito na tela; deve **apontar verbalmente** para a pista visual (ex.: *"Olhem para o diagrama aqui embaixo: a cancela burra trava a operação; a nossa alfândega em 14ms..."*, *"Reparem na porta sem corta-fogo ligando IT a OT..."*).
   - Inserir **marcas de palco `[CLIQUE → SLIDE XX]`** e **`[ATIVAR LIVE / NOVA ABA]`** exatas nos momentos de transição dos Slides 01, 06, 07, 09, 10, 11 e 12.
   - Validar que o tempo falado de cada bloco bate com o cronômetro do HUD (`15:00` exatos).
3. **Atualize os blocos `pitch-sync-*`** no `pitch_board_3_5_10_15.canvas` com a versão final sincronizada do teleprompter.

---

## 4. Prompt Pronto para Copiar e Colar no Agente de Oratória

```markdown
O Agente de Design Visual concluiu e publicou o `pitchdeck.prod/` V1.0 ao vivo no GitHub Pages (https://matheusmendes720.github.io/PetroShield-GranPrix_Nacional_2026/pitchdeck.prod/) com todos os 13 slides, 6 pistas visuais Napkin.ai em PNG transparente escuro, os 9 infográficos NotebookLM, os 8 iframes com botão "Nova Aba ↗" e os 2 vídeos do YouTube integrados.

Leia agora o relatório completo de retorno visual:
`C:\Users\mathe\code_space\work\PetroShield-GranPrix_Nacional_2026\06_Entregas\pitch_producao_tcc\06_FEEDBACK_Visual_Para_Agente_Oratoria_Teleprompter.md`

E inspecione os 13 screenshots em 1920x1080 gerados em:
`C:\Users\mathe\code_space\work\PetroShield-GranPrix_Nacional_2026\06_Entregas\pitchdeck.prod\assets\screenshots\slide_01.png` até `slide_13.png`

Sua missão agora é revisar **página por página** e refinar o nosso teleprompter (`03_Teleprompter_e_Guia_Ensaio_15min.md`) para casar 100% a sincronia fala ↔ pista visual:
1. Remover qualquer redundância onde o texto falado apenas repete a tela, transformando em comandos de palco naturais que apontam para cada diagrama Napkin, infográfico NotebookLM e número gigante;
2. Cravar as marcas exatas de transição (`[SLIDE 01..13]`, `[ATIVAR LIVE]`, `[PLAY VÍDEO]`) respeitando o relógio de 15:00 exatos;
3. Sincronizar a versão final do teleprompter nos blocos `pitch-sync-*` do canvas `pitch_board_3_5_10_15.canvas`.
```
