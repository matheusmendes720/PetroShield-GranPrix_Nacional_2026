# 21 — Brief Comercial McKinsey & Arsenal de Defesa Q&A (Pitch 15 Min · PetroShield / AxeGuard)

> **Propósito:** Material de sustentação comercial e defesa oral para os **15 minutos** na banca (Sexta manhã) e gravação oficial YouTube (Quinta 17h).  
> **Tese Central (Pyramid Principle):** O PetroShield / AxeGuard não é "mais uma ferramenta de TI" — é uma **suíte de produtos de dados para defesa cibernética da Petrobras** que protege o balanço patrimonial atuando em dois eixos indissociáveis: **Prevenção de Ataques** e **Gerenciamento Imediato de Crise**.

---

## 1. Arquitetura Comercial Estilo McKinsey (3 Compradores · 1 Produto de Dados)

| Decisor | Dor Principal na Petrobras | Produto de Dados que Compra | Prova SSOT Irrefutável |
| :--- | :--- | :--- | :--- |
| **CFO (Diretor Financeiro)** | Risco de balanço (`R$ 100M` por incidente base; `R$ 354M/ano` exposição) + custo explosivo de SIEM legado (`R$ 56.922/TB`). | **Finance-CyberSec** (auditoria contínua de risco evitado vs. custo de infraestrutura). | TCO 3a **`R$ 18,86M`** vs **`R$ 120M`** evitados · **VPL `R$ 80,55M`** · **ROI `6,4×`** · **Payback `2,3 meses`** · **`-83,2%`/TB**. |
| **CISO (Segurança da Informação)** | Janela cega de **`197d` global / `322d` BR**, vazamentos via Supply Chain (`62%`) e óculos XR sem controle. | **SOC-sys + AXE-Guard DLP L7** (telemetria 24/7 + alfândega semântica + 6 agentes LangGraph). | Redução de MTTD para **`12 segundos`** · janela de vazamento cai de **`5,9 TB` para `4,17 MB`** · conformidade **LGPD & ANP**. |
| **CTO / Operações (OT/SCADA)** | Não pode parar refinaria (`REPLAN`, `REDUC`) nem plataforma (`P-74`, `P-93`), e precisa habilitar `180 óculos XR` com IA. | **4 Camadas COTS + Enclave Privado** (MDM + QR/TPM 2.0 + Proxy DLP 14ms + segmentação OT/IT). | Implantação em **`90 dias`** (vs `270d` legado) · **zero vendor lock-in** · tap passivo + fail-safe sem parada operacional. |

---

## 2. Os 2 Eixos de Valor: Prevenção vs. Gerenciamento de Crise

1. **Eixo 1 — Prevenção de Ataques (Antes do Incidente):**
   - **Dispositivo físico (Camada 1–2):** MDM trava os `180 óculos XR` em modo quiosque + `OAuth 2.0 Device Flow` preso ao **chip TPM 2.0** (token roubado não funciona em outro aparelho).
   - **Alfândega de Dados (Camada 3–4):** Proxy DLP L7 mascara segredos (`P-74`, poço Tupi, credenciais) em `14ms` antes do Enclave Privado de IA (zero retenção para treino público).
2. **Eixo 2 — Gerenciamento de Crise (Durante o Incidente):**
   - **Detecção em 12 segundos:** `SOC-sys` + 6 agentes autônomos `AXE-Guard` cruzam **MITRE ATT&CK** e isolam tráfego anômalo entre IT e **OT/SCADA** antes que a exfiltração escale.
   - **Trilha Auditável para Diretoria e Reguladores:** Evidência imediata para relatórios **ANP**, **LGPD** e comitê de crise executivo.

---

## 3. Arsenal Q&A — Top 8 Perguntas Difíceis da Banca (Respostas de 20–30s)

1. **"Por que `6,4×` num slide e `47×` no outro? Os números não se contradizem?"**
   - *Resposta:* *"Não — são duas métricas financeiras complementares e rigorosamente separadas. **`6,4×`** é o **ROI Realizado em 3 anos**: `R$ 120M` em perdas esperadas evitadas divididos pelo TCO de 3 anos (`R$ 18,86M`). Já **`47×`** é o **ROI sobre Exposição no Ano 1**: `R$ 354M` de risco anual exposto divididos pelo desembolso do Ano 1 (`R$ 7,54M`)."*
2. **"E se a frequência de ataques for menor que o cenário base?"**
   - *Resposta:* *"Testamos isso na matriz de sensibilidade: mesmo no **cenário conservador** — cortando a frequência pela metade (`F=0,2`) e o custo do incidente para `R$ 75M` — o projeto ainda entrega **ROI de `2,39×`** e **payback em `6 meses`**."*
3. **"Como vocês garantem `12 segundos` se a média da indústria é `197` a `322 dias`?"**
   - *Resposta:* *"A média de 197–322 dias vem de SIEMs legados que acumulam logs para triagem humana tardia. Nossa arquitetura opera em streaming determinístico: Proxy DLP L7 em `14ms` + Kafka/LangGraph com 6 agentes autônomos cruzando MITRE ATT&CK em tempo real."*
4. **"Os dados confidenciais da Petrobras vão para alguma IA pública (OpenAI/Google)?"**
   - *Resposta:* *"Jamais. Primeiro, o Proxy DLP L7 mascara qualquer ativo ou credencial antes de sair do perímetro. Segundo, o tráfego limpo vai exclusivamente para um **Enclave Privado em VNet isolada** com cláusula contratual de retenção zero para treinamento."*
5. **"CrowdStrike ou Splunk já não fazem isso?"**
   - *Resposta:* *"EDR e SIEM tradicionais protegem notebooks corporativos, mas têm dois pontos cegos críticos: não fazem attestation de hardware **TPM 2.0** para frotas **XR industriais** e custam em média `R$ 56.922/TB` no volume de `43,92 TB/mês` — nós entregamos por `R$ 9.563/TB` (`-83,2%`) com DLP semântico nativo de O&G."*
6. **"Vocês precisam parar a refinaria ou a plataforma para implantar?"**
   - *Resposta:* *"Não. A implantação de **90 dias** começa com tap passivo na rede OT/IT e proxy inline com fail-safe, garantindo zero parada operacional em `REPLAN`, `REDUC`, `P-74` e `P-93`."*
7. **"Existe aprisionamento tecnológico (vendor lock-in)?"**
   - *Resposta:* *"Zero. Toda a arquitetura é modular sobre componentes **COTS** prontos de mercado (`MDM`, `Entra ID`, `FastAPI`, `LangGraph`, `Kafka`), permitindo trocar qualquer peça sem refazer o projeto."*
8. **"Qual é o primeiro passo concreto para a Petrobras assinar amanhã?"**
   - *Resposta:* *"Um **piloto controlado de 90 dias** em 1 complexo operacional: 30 dias de diagnóstico e modelagem de ameaças (`R$ 250k`) + 60 dias de integração das 4 camadas e SOC assistido com KPIs auditáveis."*

---

## 4. Checklist de Execução (Quarta → Quinta 17:00 → Sexta Manhã)

- [ ] **Quarta (Hoje):** Ler o [20_pitch_15min_mckinsey_master.md](file:///C:/Users/mathe/code_space/work/PetroShield-GranPrix_Nacional_2026/06_Entregas/pitch_deck/20_pitch_15min_mckinsey_master.md) em voz alta com cronômetro usando o deck de treino (`index.html`). Marcar quais frases travam na dicção.
- [ ] **Quinta (Manhã):** Lapidar as frases marcadas + rodar o SDD do **Deck de Produção** alinhado 1:1 ao texto final aprovado.
- [ ] **Quinta (17:00):** **Gravar o vídeo completo de 15 min com rosto (YouTube)** exatamente como na banca.
- [ ] **Sexta (Manhã):** **Apresentação oficial à banca** com `Knowledge Graph`, `Archify System` e `MkDocs` prontos no apêndice para Q&A.
