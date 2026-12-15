# Deck TOC & Grill Kit — Estrutura página a página (v3m · v5m · v10m)

> Base para a rodada "grill-me": cada linha traz o que a fala quer provar, o apoio visual proposto, o movimento (Hyperframes) e as perguntas abertas. Responda nas issues `cluster:pitch-decks` / `cluster:hyperframes`.
> Decks publicados: `/v3m/` (14 slides) · `/v5m/` (17 slides) · `/v10m/` (22 slides). Teleprompter: tecla **P**.

## 1. Mapa das versões (chave do slide no master → presença)

| Master # | Chave | Conteúdo | v3m | v5m | v10m |
|---|---|---|:-:|:-:|:-:|
| 1 | s1 | Hook 197 dias | ✔ | ✔ | ✔ |
| 2 | s2 | Caso âncora Bacia de Campos (teaser) | ✔ | ✔ | ✔ |
| 3 | s3 | Paradoxo da XR industrial | ✔ | ✔ | ✔ |
| 4 | s4 | Cinco superfícies de ataque | ✔ | ✔ | ✔ |
| 5 | s5 | Bacia de Campos — linha do tempo | ✔ | ✔ | ✔ |
| 6 | s6 | Vulnerabilidades BR / Petrobras | ✔ | ✔ | ✔ |
| 7 | live-1 | LIVE 01 Hub + SOC-sys | ✔ | ✔ | ✔ |
| 8 | s7 | Mitigação por vetor | — | ✔ | ✔ |
| 9 | s8 | Proposta única | ✔ | ✔ | ✔ |
| 10 | s9 | SOC agêntico playground | — | — | ✔ |
| 11 | s10 | Detecção e resposta autônoma | — | ✔ | ✔ |
| 12 | s11 | Proxy L7 + SOC (core) | ✔ | ✔ | ✔ |
| 13 | live-2 | LIVE 02 AXE-Guard | ✔ | ✔ | ✔ |
| 14 | live-3 | LIVE 03 Finance CTO (3 abas) | ✔ | ✔ | ✔ |
| 15 | s12 | Lean Canvas / viabilidade | ✔ | ✔ | ✔ |
| 16 | s13 | Custo de oportunidade | — | ✔ | ✔ |
| 17 | s14 | Piloto 90 dias + ROI de exposição | ✔ | ✔ | ✔ |
| 18–21 | s15–s18 | Apêndice (evidência, antes×depois, mercado, SOC resposta) | — | — | ✔ |
| 22 | live-4 | Docs vivos + storyboard Veo 3 | ✔ | ✔ | ✔ |

## 2. Blueprint por página (v3m — corte final de 3:00)

| # | Seção | Conceito da fala | Apoio visual / analogia | Movimento (Hyperframes) | Perguntas abertas |
|---|---|---|---|---|---|
| 1 | Hook | 197 dias para descobrir; 322 no Brasil | Contador 0→197 em verde-matrix; logo à direita | Count-up 1,2 s ease-out; glow pulse no 197 | Mostrar "322" no mesmo slide ou só falado? |
| 2 | Caso | SA Exploration / Everest, 90 GB em 72 h | 3 linhas: fornecedor legítimo, credencial válida, acesso autorizado | Slide-up do título; linhas entram em sequência | Citar o nome do fornecedor na tela ou só na fala? |
| 3 | Paradoxo XR | Mãos livres vs. 5 novas superfícies | Ganhos / vídeo do chip AXI / perdas | Vídeo em loop mudo | O vídeo roda 3 s antes da fala? |
| 4 | 5 vetores | Supply chain, endpoint, OAuth, proxy, paralisia | 5 cards numerados | Glow por card, um a um | Mostrar país/grupo atacante em cada card? |
| 5 | Linha do tempo | T-30d → T+90d, DoH para a Moldávia | Timeline 5 nós + 3 KPIs (90 GB, 72 h, 90 d) | Nós acendem na ordem da fala | Quanto detalhe técnico cabe em 12 s? |
| 6 | Vulnerabilidades | 62% via fornecedor; Oceânica, OceanPact | Duas colunas BR × Petrobras | Chip BR dourado entra por último | Citar MuddyWater/Storm-1175 aqui ou no 10m? |
| 7 | LIVE 01 | Hub → SOC-sys | Iframe + botões HUB / SOC-SYS | — (demo real) | Qual aba/estágio do SOC-sys mostrar? |
| 8 | Proposta única | QR + SOC + DLP + Zero Trust | 4 pilares | Entrada lateral por pilar | Uma analogia única ("portaria + alfândega + torre")? |
| 9 | Core L7 | Alfândega de dados + SOC 12 s | Diagrama `l7_proxy_zt.svg` + 3 cards | Fluxo do diagrama animado | Diagrama fica tela cheia ou com cards? |
| 10 | LIVE 02 | AXE-Guard: 6 agentes | Iframe | — | Pausar o loop num estágio específico? |
| 11 | LIVE 03 | Finance CTO: 3 abas | Iframe + dicas de aba | — | Ordem das abas na fala e cliques exatos? |
| 12 | Lean Canvas | Viabilidade e riscos | Canvas | Blocos entram por coluna | Mostrar break-even R$ 6,29M/ano? |
| 13 | Piloto 90 d | 47× exposição, 90 dias | KPI 47× + 4 fases | Count-up 47 | 6,4× e 47× em slides separados? |
| 14 | LIVE 04 | Docs + deixa do vídeo | Iframe /docs/ + 3 cenas 9:16 | Cenas Veo 3 em strip | Cena Veo 3 antes ou depois do iframe? |

## 3. Hyperframes — kit de pesquisa e especificação de movimento

**Texto em movimento**
- Entrada de título: 240 ms, `cubic-bezier(.22,1,.36,1)`, translateY 12 px → 0.
- KPIs numéricos: `tabular-nums`, count-up 1,2 s ease-out cúbico; nunca animar mais de 3 números por slide.
- Ênfase: glow pulse 600 ms só no número-âncora (197, 47×, 12 s).

**Gráficos animados**
- Curva 36 meses: desenhar "perdas evitadas" primeiro, depois TCO; marcar o payback (M03) com linha dourada.
- Benchmark de perdas: barras horizontais da esquerda p/ direita, PetroShield Ano 1 por último, em verde.
- Matriz F×C: células lucrativas em verde, abaixo do break-even em vermelho.

**Cor, gradiente e shader**
- Base `#060A0F`; verde `#00FF41`; ouro `#D4A017`; ciano `#00F2FF`; alerta `#FF3131`.
- Gradiente de fundo radial discreto (≤ 8% de opacidade) por cliente: ouro para Petrobras, verde para PetroShield.
- Shader/scanline só em slides de SOC; nunca sobre texto.

**Vertical 9:16 (Veo 3)**
- 3 cenas de 8 s: exfiltração interceptada, XR + escudo DLP, SOC de 6 agentes.
- Moldura lateral (strip) no slide de docs; sem texto dentro do vídeo.

**Rubrica de pacote de problemas visuais**
1. Legibilidade (tamanho mínimo 14 px em iframe 1080×580).
2. Hierarquia (título > KPI > detalhe).
3. Densidade (máx. 1 gráfico + 3 KPIs por tela de iframe).
4. Consistência (tokens de cor e espaçamento do `design.md`).
5. Tempo (cabe na janela de fala do roteiro da versão).

## 4. Perguntas transversais para a rodada grill-me
1. Quais slides do v10m entram no v5m como "respiro" e quais viram só fala?
2. O teleprompter (tecla P) deve seguir o cronômetro ou avançar por slide?
3. Nome do fornecedor aparece na tela? Em qual versão?
4. Moeda padrão dos slides: R$ com US$ entre parênteses?
5. O vídeo de 2 min entra depois do slide 14 do v3m ou como slide próprio?
