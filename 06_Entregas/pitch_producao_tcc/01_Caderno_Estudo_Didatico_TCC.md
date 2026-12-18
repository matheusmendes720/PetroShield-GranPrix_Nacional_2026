# 01 — Caderno de Estudo Didático Pré-Pitch (Domínio Técnico, Comercial & Financeiro)

> **Propósito:** Este caderno precede o roteiro oral. Leia-o em **15 a 20 minutos** antes de ensaiar para sair da "camada superficial" e falar com **propriedade absoluta** — usando analogias cotidianas memoráveis (extraídas do seu NotebookLM de 148 fontes) sem perder 1% de integridade técnica.  
> **Fonte Única de Verdade (SSOT):** Auditado via `build_financial_model.py --verify` (`ALL ASSERTIONS PASSED`).

---

## 0. As 5 Analogias-Mestre (A "Aura" Didática para Bancas Não-Técnicas & Executivos)

Use estas 5 imagens mentais sempre que explicar a arquitetura ou responder perguntas:

1. **"Cancela de Estacionamento vs. Fiscal Rígido vs. Alfândega Inteligente" (Firewall vs. DLP Tradicional vs. Proxy DLP L7):**
   - **Firewall tradicional** = *cancela de estacionamento*: só olha a placa e o destino (IP/porta). Se o carro tem crachá válido, a cancela sobe — ele nunca olha o porta-malas.
   - **DLP tradicional** = *fiscal rígido com lista fixa*: vê qualquer palavra suspeita e trava a fila inteira (~15% de falsos positivos que param a operação).
   - **Nosso Proxy DLP L7 (`14ms`)** = *alfândega inteligente com scanner de contexto*: faz substituição atômica (*forward clean* — troca `P-74` por `[ATIVO_RESTRITO]`), entrega a resposta ao engenheiro sem atraso e derruba falsos positivos para **`<5%`**.
2. **"O Caminhão Barrado vs. Os Envelopes Lacrados" (Como `90 GB` vazaram via DNS-over-HTTPS / DoH):**
   - A empresa coloca seguranças fortes na doca para barrar caminhões carregados (FTP/uploads óbvios). O invasor pica a planta do pré-sal em milhares de tirinhas de `50 MB`, coloca em **envelopes lacrados de "carta comercial comum"** (consultas **DoH** criptografadas na porta 443) e despacha pelo correio interno durante 72 horas (`1,25 GB/h`). Nenhum segurança abre carta comum — até que o **Channel Inspector + UEBA (3-sigma)** percebe o volume anômalo e corta em `12s`.
3. **"O Caminhão da Lavanderia e a Porta Sem Corta-Fogo" (Supply Chain `62%` + IT encostando em OT/SCADA):**
   - Não adianta blindar a porta da frente da fortaleza se o **caminhão terceirizado da lavanderia** entra pelos fundos com crachá livre (`62%` dos ataques em energia). E deixar a rede de escritório (**IT**) encostar na rede industrial (**OT/SCADA**) é construir um prédio **sem porta corta-fogo** entre o almoxarifado e a sala de caldeiras.
4. **"Torre de Controle com Memória Fotográfica e Piloto Automático Supervisionado" (SOC AI-Native + RAG *Self-Healing* + HITL):**
   - O SOC tradicional sofre de paralisia cognitiva diante de `10.000+` alertas/dia (`197d` global / `322d` BR). Nosso SOC AI-Native tem **6 agentes LangGraph** ligados a uma **Memória Vetorial RAG compartilhada** (*Lessons-Learnt Writeback*): cada falso positivo ou ataque real torna o sistema **antifrágil** (*self-healing*). A IA resolve **80% automaticamente** e escala os **20% críticos** para o portão humano (**HITL**: *Approve / Modify / Reject*).
5. **"Apólice de Seguro com Retorno Positivo" (Assimetria Financeira para o CFO):**
   - Economizar R$ 5 mil/mês em monitoramento gera a *Cascata da Dívida Técnica* que termina numa paralisia de R$ 55M+. Com o PetroShield, **1 único incidente conservador (`R$ 75M`)** paga **9,95×** o Ano 1 em `36,7 dias`, e **menos de 4 horas (`3,98h`)** de parada evitada pagam o primeiro ano inteiro.

---

## 1. Dicionário de Palco — Regra "Cita & Traduz na Hora"

Sempre que pronunciar uma sigla na banca, entregue uma tradução natural de **4 a 7 palavras** logo em seguida. Isso demonstra domínio técnico *e* clareza didática para avaliadores não especialistas.

| Sigla / Conceito | Tradução Falada no Palco | O que Você Precisa Saber de Verdade (Profundidade) |
| :--- | :--- | :--- |
| **Proxy DLP (L7)** | *"...nosso DLP — Prevenção contra Perda de Dados na Camada 7, a alfândega inteligente..."* | Opera na camada de aplicação (lê o texto/prompt/payload antes de sair). Combina **Regex específico de O&G** + **NLP (SpaCy)** em **`14ms`**. |
| **Falsos Positivos (DLP)** | *"...sem travar o engenheiro com falsos positivos..."* | DLPs burros bloqueiam palavras soltas ("pressão", "poço") e travam a operação. O nosso usa **contexto semântico + redação cirúrgica** (`[ATIVO_RESTRITO]`, `[CREDENCIAL_BLOQUEADA]`): o engenheiro recebe a resposta da IA, mas o segredo nunca sai. |
| **Firewall Tradicional vs. DoH** | *"...um firewall comum vê o envelope, mas não lê a carta; por isso o DoH passou invisível..."* | **DNS-over-HTTPS (DoH)** esconde dados roubados dentro de consultas normais de endereço web criptografadas (porta 443). Firewalls tradicionais liberam a porta 443 para a empresa funcionar — e assim **`90 GB`** vazaram na Bacia de Campos sem disparar alarme. |
| **SOC AI-Native** | *"...nosso SOC — Centro de Operações de Segurança nativo em IA..."* | Torre de controle 24/7. No SOC tradicional, humanos triam 10.000 alertas/dia e levam **197 dias** (global) ou **322 dias** (Brasil) para detectar uma invasão. O nosso corta para **12 segundos** com 6 agentes autônomos (`LangGraph`). |
| **RAG + Self-Healing de Alertas** | *"...com base de conhecimento compartilhada em RAG e autocorreção de alertas..."* | **RAG** (*Retrieval-Augmented Generation*) conecta os agentes e os analistas humanos à mesma memória viva de incidentes. Quando um operador humano valida ou corrige uma classificação, o sistema faz **self-healing** (recalibra a regra e a memória) para não repetir o falso positivo. |
| **Human-in-the-Loop** | *"...administrado por um olhar crítico humano no comando..."* | A IA não "manda sozinha" na refinaria. Ela filtra o ruído, correlaciona na matriz **MITRE ATT&CK** e propõe/executa contenção em borda sob governança e auditoria do analista humano. |
| **IT vs. OT / SCADA** | *"...separando a rede IT de escritório da rede OT industrial SCADA, que comanda válvulas e turbinas..."* | **IT** = e-mail, ERP, notebooks. **OT/SCADA** = controladores físicos (**PLCs**) em plataformas (`P-74`, `P-93`) e refinarias (`REPLAN`, `REDUC`). O maior pesadelo industrial é um ataque entrar no IT e cruzar para o OT. |
| **COTS (4 Camadas)** | *"...quatro camadas de tecnologias prontas de mercado, chamadas COTS..."* | *Commercial Off-The-Shelf*: não inventamos hardware nem prendemos a Petrobras a um fornecedor (*zero vendor lock-in*). Integramos **MDM** (modo quiosque no óculos XR) + **OAuth 2.0 QR/TPM 2.0** (token preso ao chip físico) + **Proxy DLP L7** + **Enclave Privado de IA**. |
| **SIEM Legado vs. Borda** | *"...o SIEM tradicional cobra por volume bruto armazenado; nós filtramos na borda..."* | Ferramentas antigas (Splunk, Sentinel) cobram **`R$ 56.922/TB`** porque ingerem tudo sem filtro. Nosso processamento em borda entrega os mesmos **`43,92 TB/mês`** por **`R$ 9.563/TB`** (**`-83,2%`**). |
| **TCO / EAL / VPL / WACC** | *"...TCO é o custo total em 3 anos; EAL é a perda anual esperada evitada; VPL é o ganho trazido a valor de hoje..."* | **TCO 3 anos:** `R$ 18,86M`. **EAL 3 anos (Base):** `R$ 120M`. **VPL (WACC 12%):** `R$ 80,55M`. **WACC 12%** = taxa mínima de atratividade nominal em reais para projetos de risco no setor de energia brasileiro. |
| **Breakeven Downtime** | *"...menos de 4 horas de parada evitada já pagam o primeiro ano inteiro..."* | O desembolso do Ano 1 (`R$ 7,54M`) se paga evitando apenas **`3,98 horas`** de parada não planejada no portfólio (`9,97 horas` pagam os 3 anos inteiros). |

---

## 2. Os Casos Históricos como "Branches" Argumentativas (Não Decoreba)

Não recite os casos como notícias de jornal. Cada caso existe na sua fala para **provar um vetor de risco específico** que você vai fechar na página financeira:

| Caso Real (Ano) | O que Falhou (Vetor) | Dano Real Verificado | Branch que Abre na Sua Fala |
| :--- | :--- | :--- | :--- |
| **NotPetya / Maersk** (2017) | Update contaminado de software fiscal terceirizado (Sandworm). | **US$ 300M** na Maersk (**US$ 10B+** global). | **Branch 1 (Supply Chain):** `62%` dos ataques em energia entram por fornecedores legítimos. |
| **Norsk Hydro** (2019) | Phishing + movimento lateral no Active Directory (LockerGoga). | **US$ 70M+** diretos + **-8%** nas ações + 170 plantas no manual. | **Branch 2 (IT → OT):** Sem microsegmentação, um e-mail no escritório paralisa a indústria. |
| **SolarWinds** (2020) | Backdoor em atualização assinada (APT29). | **US$ 100M+** diretos + 18.000 clientes + até **-40%** valor de mercado. | **Branch 3 (Cegueira de Egresso):** Confiar apenas em "software assinado" não basta; precisa vigiar a saída (L7). |
| **Colonial Pipeline** (2021) | 1 única senha de VPN legada sem MFA (DarkSide). | **US$ 5M** resgate + **6 dias** de dutos parados nos EUA. | **Branch 4 (Identidade Fraca):** Senha compartilhada sem hardware binding (TPM 2.0) derruba infraestrutura crítica. |
| **Bacia de Campos / SA Exploration** (Nov 2025) | Senha da VPN da Petrobras em `.txt` + exfiltração via **DoH** (Everest). | **90 GB** de sísmica 3D do pré-sal em **72h** · descoberto **90 dias** depois · impacto **US$ 15–25M** (`R$ 75–125M`) · **PETR4 -1,2%** no dia. | **Branch 5 (Precedente Petrobras):** Não é hipótese — já aconteceu aqui, exatamente pela falta de DLP L7 + SOC rápido. |

---

## 3. Os 7 Casos de Borda (Como Cortar o Ceticismo da Banca Pela Raiz)

A banca (técnica ou financeira) vai testar se a sua tese sobrevive ao mundo real. Domine estas 7 respostas curtas:

1. **"Proxy DLP em tempo real não gera falsos positivos que travam o engenheiro?"**
   - *Resposta:* Não, porque não usamos bloqueio burro de palavra-chave. O motor L7 (`14ms`) faz **redação cirúrgica semântica** (troca `P-74` por `[ATIVO_RESTRITO]`): a pergunta segue para a IA, o engenheiro recebe a instrução técnica, e o dado sigiloso nunca cruza o perímetro. E qualquer alerta duvidoso é refinado via **RAG + self-healing** com validação humana.
2. **"Por que o firewall milionário da Petrobras não barrou a Bacia de Campos?"**
   - *Resposta:* Porque o atacante entrou com **credencial válida** (VPN legítima) e saiu por **DNS-over-HTTPS (DoH)** na porta 443. O firewall tradicional vê tráfego criptografado legítimo e deixa passar; só uma inspeção comportamental (UEBA) + Proxy DLP L7 enxerga `1,25 GB/h` de sísmica saindo fora do padrão.
3. **"Se a IA do SOC erra, ela pode desligar uma plataforma offshore sozinha?"**
   - *Resposta:* Jamais. Nossa arquitetura é **Human-in-the-Loop** com **tap passivo** na rede OT/SCADA. O SOC Agêntico isola sessões de borda/IT e bloqueia exfiltração em `12s`, mas decisões críticas sobre operação industrial passam pelo olhar crítico humano na central, com trilha auditável para **ANP** e **LGPD**.
4. **"E se o cenário financeiro estiver otimista demais (frequência menor de ataques)?"**
   - *Resposta:* Rodamos teste de estresse conservador: mesmo cortando a frequência pela metade (`F=0,20/ano`) e baixando o custo do incidente para `R$ 75M`, o projeto ainda entrega **ROI de `2,39×`** e **payback em `6 meses`**. Além disso, bastam **`3,98 horas`** de parada evitada no Ano 1 para pagar o investimento inteiro do ano.
5. **"Por que aparece `ROI 6,4×` e depois `47×`? Não é contradição?"**
   - *Resposta:* São métricas diferentes e rigorosamente separadas: **`6,36×` (`6,4×`)** é o **ROI Realizado em 3 anos** (`R$ 120M` evitados ÷ `R$ 18,86M` TCO 3a). Já **`46,95×` (`47×`)** é o **ROI sobre Exposição no Ano 1** (`R$ 354M` de risco anual exposto ÷ `R$ 7,54M` desembolso Ano 1).
6. **"Por que não usar apenas Palo Alto, CrowdStrike ou Microsoft Sentinel?"**
   - *Resposta:* EDR/SIEM tradicionais não fazem *hardware attestation* (`TPM 2.0`) em frota de **180 óculos XR**, não têm DLP semântico nativo de O&G e custam **`R$ 56.922/TB`** contra nossos **`R$ 9.563/TB`** (**`-83,2%`**) — com implantação em **90 dias** (vs. 270 dias de stacks legados).
7. **"E se um óculos XR vier adulterado de fábrica ou ficar sem internet em alto-mar (VSAT)?"**
   - *Resposta:* Em alto-mar (latência/queda VSAT), o **MDM Kiosk + TPM 2.0 + Regex local** rodam na borda sem depender da nuvem, enfileirando logs até o link voltar. E se o hardware for hostil, o **Proxy DLP de rede** vigia o egresso independentemente do aparelho.
