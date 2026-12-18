# 05 — Prompt Pronto para Copiar e Colar no Agente de Design Visual

> Copie todo o bloco abaixo e envie diretamente ao Agente de Design Visual para iniciar a fase de planejamento SDD do `pitchdeck.prod/`.

---

```markdown
/plan Estamos em plena véspera da defesa oficial do meu TCC (sustentação oral de 15:00 exatos na banca + futura versão estendida no YouTube), e você agora vai trabalhar em colaboração direta com o agente de oratória que está refinando o meu teleprompter.

Sua missão exclusiva é liderar a fase de planejamento SDD (Spec-Driven Development) e a arquitetura visual do nosso **novo deck de produção do zero** em `PetroShield-GranPrix_Nacional_2026/06_Entregas/pitchdeck.prod/`.

### 1. Leitura Obrigatória Antes de Propor o Plano
1. Leia a Spec completa de Handoff que preparamos para você:
   `C:\Users\mathe\code_space\work\PetroShield-GranPrix_Nacional_2026\06_Entregas\pitch_producao_tcc\04_SPEC_Visual_Design_Agent_Handoff.md`
2. Inspecione o estado `v8` do nosso Obsidian Canvas compartilhado (onde você criou a estrutura original e o agente de oratória adicionou a timeline horizontal `pitch-sync-*`):
   `G:\Other computers\My Laptop\notas_estudo\2_projeto\business\pitch_board_3_5_10_15.canvas`
3. Leia as skills relevantes do workspace antes de desenhar o sistema visual:
   - `slides`
   - `design-taste-frontend` (ou `impeccable`)
   - `petroshield-finance-bi` (para regra Zero-Mock SSOT)

### 2. Regras Inegociáveis do Deck de Produção (`pitchdeck.prod/`)
- **Zero parede de texto:** Eu ainda estou ensaiando a fala em paralelo. Cada slide deve ser uma **âncora cognitiva de 1 segundo** (1 número gigante + 1 analogia visual + 1 elemento de prova) que apoie minha oratória olhando para a banca — nunca repita parágrafos do teleprompter na tela.
- **Respeito rigoroso aos 15:00:** Siga a divisão exata dos **6 blocos narrativos + 4 colunas desacopladas de inserções ao vivo** (`Ato 0.1` DLP 15s, `Ato 3.1` SOC-sys + AXE-Guard 30s, `Ato 4.1` Finance-CyberSec 15s, `Ato 4.2` Showcase Rápido 35s com Tech Docs 3p + Archify 2p + Slide Duplo `Pitch Graph` + `/docs/`) + **Vídeo 1 (`3:17`)** no meio + **Vídeo 2 (`2:00`)** no final.
- **Estabilidade total no palco:** Iframes com carregamento seguro/sob demanda + fallback visual caso a rede oscile, navegação limpa por teclado (`←`/`→`) e indicador discreto de progresso.
- **Zero-Mock SSOT:** Todos os números devem bater 100% com `petroshield_verified_model.json`, sem nunca misturar `ROI Realizado 6,4×` (3 anos) com `ROI Exposição 47×` (Ano 1).
- **Convivência no Canvas:** Nunca apague nem sobrescreva os IDs `pitch-sync-*` no `pitch_board_3_5_10_15.canvas`.

### 3. Entregável Desta Primeira Fase (SDD Planning)
Apresente um plano SDD claro com:
1. Quantidade exata de slides (validando ou refinando a proposta de 13 slides da Spec) e o storyboard visual de cada tela;
2. Qual ativo real (infográfico, iframe ou vídeo) entra em cada slide e como ele reforça a fala sem competir com ela;
3. Arquitetura técnica do `pitchdeck.prod/` (tokens, grid, gestão de iframes/vídeos e plano de verificação no navegador).
```
