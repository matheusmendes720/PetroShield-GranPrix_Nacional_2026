# 21 — Dossiê Completo de Estudo & Defesa TCC ("Shark Tank Armor")

> **Uso:** Guia mestre de preparação para a apresentação de **5 minutos** (3:00 min pitch + demo ao vivo + 2:00 min vídeo) e arguição (Q&A) da banca universitária.  
> **Liberdade TCC:** Todos os nomes reais de empresas, fornecedores, grupos atacantes e fontes acadêmicas estão abertos e citados com transparência.  
> **Fonte Única de Verdade:** [petroshield_verified_model.json](file:///C:/Users/mathe/code_space/work/PetroShield-GranPrix_Nacional_2026/data/petroshield_verified_model.json) · [20_Relatorio_Ciencia_Dados_Financeiro.md](file:///C:/Users/mathe/code_space/work/PetroShield-GranPrix_Nacional_2026/06_Entregas/20_Relatorio_Ciencia_Dados_Financeiro.md)

---

## 1. Engenharia Reversa Completa — Caso Petrobras × SA Exploration (Nov 2025)

### 1.1 Cronologia Pública & Anatomia Técnica Reconstruída

| Marco | Fato / Etapa | Detalhe Técnico & Financeiro |
|---|---|---|
| **T-30 dias** | **Infiltração Inicial** | Phishing direcionado ao administrador de TI da **SA Exploration** (e-mail falso Microsoft solicitando reset de MFA → roubo do código 2FA em tempo real e acesso corporativo). |
| **T-7 dias** | **Descoberta de Credenciais** | Credenciais da VPN da Petrobras armazenadas em texto claro em servidor de arquivos interno compartilhado (`petrobras-portal-vpn-2024.txt`), senha única sem MFA individual. |
| **14/Nov/2025** | **Comprometimento Everest** | Grupo **Everest Ransomware** compromete sistemas da SA Exploration e faz movimentação lateral para o portal de dados sísmicos da Petrobras (API legada sem 2FA nem geofencing). |
| **T-0 → T+72h** | **Exfiltração (1,25 GB/h)** | Script automatizado fragmenta pacotes em *chunks* de 50 MB (base64 + AES-GCM) via **DNS-over-HTTPS (DoH)** para VPS na Moldávia. Resultado: **90 GB** da Petrobras (sísmica 3D Bacias de Campos e Santos, posições OBN e DGPS) + **176 GB** da SAE. |
| **17/Nov/2025** | **Pressão & Mercado** | Everest publica *countdown timer* na dark web no mesmo dia em que a Petrobras anuncia descoberta em Campos. **PETR4 cai -1,2%** no dia (`-0,9%` vs Ibovespa), recuperando `+2,4%` em 1 semana e `+8,5%` em 1 mês. |
| **20–25/Nov/2025** | **Confirmação & Leak** | Petrobras confirma exposição não autorizada em 20/Nov; em 25/Nov, **190 GB** são vazados após não pagamento. |
| **T+90 dias** | **Descoberta Tardia & Dano** | Descoberto por terceiros via inteligência dark web — não por detecção interna. Impacto modelado FAIR: **US$ 15M–25M** (**R$ 75M–125M**) em PI sísmica, contencioso e risco regulatório (LGPD/ANP). |

### 1.2 As 5 Falhas de Controle × Resposta Direta PetroShield / AxeGuard

| # | Falha no Caso Real | Camada PetroShield / AxeGuard que Fecha | Ganho Mensurável |
|---|---|---|---|
| **1** | Credencial VPN compartilhada em `.txt` sem MFA individual | **Camada 2 (OAuth 2.0 Device Flow RFC 8628 + PKCE + Chip TPM 2.0):** QR Code validado por biometria no celular + JWT de 15 min preso ao hardware físico | Senha ou token copiado fora do dispositivo é rejeitado |
| **2** | Rede plana (*flat*) permitindo acesso amplo ao portal sísmico | **Camada 1+2 (MDM Kiosk + Zero Trust Microsegmentado):** fornecedor acessa apenas o namespace estrito do contrato | Contenção imediata de movimento lateral (`T1133`, `T1550`) |
| **3** | 90 GB exfiltrados por DNS-over-HTTPS sem alerta | **Camada 3 (Proxy DLP L7: FastAPI + Regex O&G + SpaCy NLP + Channel Inspector):** bloqueia DoH anômalo e mascara ativos sísmicos | **90 GB → 0 GB** exfiltrados |
| **4** | Ausência de análise comportamental (UEBA) sobre volume/horário | **Camada 5 (SOC Agêntico LangGraph + UEBA):** correlaciona volume (1,25 GB/h), destino e contexto em tempo real | **MTTD 90 dias (197d global / 322d BR) → 12 segundos** |
| **5** | Credenciais não revogadas após mudança de escopo/contrato | **Governança Contínua (Vendor Risk Scorecard):** expiração automática de sessão e suspensão em 1 clique | Fechamento da janela de exposição de terceiros (**62%** dos breaches) |

---

## 2. Fichas Rápidas de Casos Globais, Fornecedores & Ameaças 2026

> Use estas fichas tanto para **citar exemplos concretos no prólogo do pitch** quanto para **responder perguntas da banca com precisão factual**.

### 2.1 Seis Casos Globais Comparativos

1. **Colonial Pipeline (2021, EUA — DarkSide RaaS)**
   - *Vetor:* Conta VPN legada ativa sem MFA (senha vazada na dark web).
   - *Camada atingida:* Identidade → IT Billing → Paralisação preventiva da rede **OT** de dutos.
   - *Prejuízo real `[public_verified]`:* **US$ 5M** de resgate + **6 dias** de paralisação + desabastecimento na Costa Leste dos EUA.
   - *Como teria evitado em 1 frase:* Tokens OAuth2 de curta duração presos a hardware (TPM) + microsegmentação rígida impedindo que um login de TI parasse dutos OT.

2. **Norsk Hydro (2019, Noruega — LockerGoga)**
   - *Vetor:* Phishing direcionado + movimentação lateral no Active Directory.
   - *Camada atingida:* Endpoint → Rede Corporativa → **170 plantas industriais** (operação manual).
   - *Prejuízo real `[public_verified]`:* **US$ 70M+** (`R$ 350M`) diretos + **-8% nas ações** na Bolsa de Oslo + **12 meses** de recuperação.
   - *Como teria evitado em 1 frase:* MDM Kiosk travando execução não assinada na borda + SOC Agêntico isolando sub-redes ao primeiro comportamento lateral anômalo.

3. **SolarWinds Orion / SUNBURST (2020, Global — APT29 Rússia)**
   - *Vetor:* Backdoor injetado dentro do pipeline de build de atualização legítima assinada.
   - *Camada atingida:* Supply Chain CI/CD → **18.000 clientes** corporativos e governamentais.
   - *Prejuízo real `[public_verified]`:* **US$ 100M+** (`R$ 500M`) + queda de **-25% a -40%** no valor de mercado.
   - *Como teria evitado em 1 frase:* Inventário **SBOM** + assinatura criptográfica (Sigstore) + inspeção de egresso L7 bloqueando o *beaconing* de comando e controle (C2).

4. **NotPetya / Maersk (2017, Global — Sandworm GRU)**
   - *Vetor:* Update comprometido do software fiscal ucraniano M.E.Doc.
   - *Camada atingida:* Supply Chain Software → Active Directory global → **49.000 endpoints / 76 terminais portuários**.
   - *Prejuízo real `[public_verified]`:* **US$ 300M** (`R$ 1,5B`) apenas na Maersk · **US$ 10B+** global.
   - *Como teria evitado em 1 frase:* Microsegmentação Zero Trust por unidade operacional + bloqueio de execução lateral não autorizada.

5. **MOVEit Transfer / Shell & 2.700+ Orgs (2023 — Cl0p)**
   - *Vetor:* Zero-day SQL Injection (`CVE-2023-34362`) em aplicação de transferência de arquivos exposta.
   - *Camada atingida:* Aplicação L7 na borda → exfiltração em massa (77M+ pessoas).
   - *Prejuízo real `[public_verified]`:* **US$ 65M+** estimativa média em grandes corporações afetadas.
   - *Como teria evitado em 1 frase:* Proxy L7 inspecionando payload/volume anômalo + Enclave VNet isolado sem exposição direta à internet pública.

6. **Equifax (2017, EUA)**
   - *Vetor:* Vulnerabilidade conhecida em Apache Struts (`CVE-2017-5638`) + alerta ignorado por meses.
   - *Camada atingida:* Aplicação Web → Banco de Dados PII não segmentado (**147 milhões de registros**).
   - *Prejuízo real `[public_verified]`:* **US$ 1,4B** (`R$ 7,0B`) + queda imediata de **-35%** nas ações.
   - *Como teria evitado em 1 frase:* SOC Agêntico eliminando fadiga de alertas (**197d → 12s**) + mascaramento DLP de PII em trânsito.

### 2.2 Ecossistema Petrobras & Ameaças Ativas 2026

- **Oceânica Engenharia (`R$ 4,2B`, Score 89 CRITICAL):** Vetor de proxy reverso clandestino contornando DLP tradicional em ambiente offshore — mesmo padrão de risco de um óculos XR mal configurado em plataforma.
- **OceanPact (`R$ 3,2B`, 80+ OSVs, Score 82 HIGH):** Tokens OAuth expostos em servidores de bordo VSAT desatualizados — prova de que wearables XR sem TPM viram o "novo servidor VSAT".
- **Subsea 7 (`R$ 2,8B`, Score 64 HIGH)** & **Valaris (`R$ 1,9B`, Score 22 LOW, baseline compliant)**.
- **Ameaças Ativas 2026 (`[public_verified]` CISA / Threat Intel):** **MuddyWater / APT34** (ataques a PLCs Siemens/Schneider), **Storm-1175 / Medusa** (RaaS em português no setor de energia LATAM), **CrystalX RAT** (roubo de tokens OAuth/Chromium e *QR Code Hijacking*).

---

## 3. Os 4 Drill-Downs Extras para Defesa de TCC

### 3.1 Resiliência Offline & Latência VSAT Offshore
Plataformas offshore operam sob links satelitais (VSAT) com latência variável ou quedas temporárias. No PetroShield/AxeGuard, o **MDM Kiosk + validação de assinatura TPM 2.0 + regras Regex do Proxy L7** rodam localmente na borda/gateway da unidade: mesmo sem internet externa, nenhum app não assinado abre, nenhum token roubado funciona e nenhum termo sísmico (`P-74`, `Pré-Sal`) sai para APIs externas. A telemetria é enfileirada em buffer local e sincronizada com o SOC Agêntico assim que o enlace estabiliza.

### 3.2 Soberania Energética & Conformidade Regulatória (LGPD + ANP)
Vazamentos de sísmica do pré-sal não são apenas perda financeira — são violação de soberania nacional e exposição regulatória:
- **LGPD (Lei 13.709/2018) & Lei 15.352/2026 (ANPD como Autarquia Especial):** multas de até **2% do faturamento** (limitadas a R$ 50M por infração) + sanções reputacionais.
- **ANP Resolução 882/2022 & Decretos 12.572–12.573/2025:** exigência de governança sobre infraestrutura crítica de petróleo/gás e notificação de incidentes.
- **Resposta AxeGuard:** O Proxy DLP L7 mascara PII (CPF, credenciais) e ativos estratégicos antes de saírem da VNet privada, gerando trilha de auditoria imutável (`PromptAuditLog`).

### 3.3 Batalha Competitiva Direta (Por que não apenas Palo Alto / CrowdStrike / Sentinel?)

| Solução | Custo Ano 1 | Tempo Deploy | O que Cobre | O que Falta (Onde o PetroShield Vence) |
|---|---:|---:|---|---|
| **Palo Alto + CrowdStrike + Splunk** | ~R$ 30,0M | ~270 dias | Endpoint tradicional + SIEM | Não entende semântica O&G dentro de prompts de voz em óculos XR; cobra por volume bruto |
| **MS Defender P2 + Sentinel** | ~R$ 15,0M | ~180 dias | Endpoint + SIEM + Entra ID | Sem proxy DLP semântico para termos sísmicos/SCADA nem orquestração multiagente autônoma |
| **Projeto Customizado Interno** | R$ 50,0M+ | ~540 dias (18m) | Teórica | Risco altíssimo de atraso e custo de manutenção contínua |
| **PetroShield / AxeGuard** | **R$ 7,54M** (TCO 3A R$ 18,86M) | **90 dias** | 4 Camadas COTS + Proxy DLP L7 + SOC Agêntico | **Zero lock-in, -83,2% no custo por TB (`R$ 9.563/TB` vs `R$ 56.922/TB`), payback em 2,3 meses** |

### 3.4 Governança de `10.000+` Fornecedores (Risco de 3ª e 4ª Parte)
A Petrobras opera com **10.000+ fornecedores** (`~500` críticos e `~2.000` com alto acesso). O **Vendor Risk Scorecard** do PetroShield pontua continuamente 6 fatores (*Acesso a Dados 25%, Escopo OT/IT 20%, Maturidade 20%, Saúde Financeira 15%, Risco Geopolítico 10%, Histórico 10%*). Quando um fornecedor ultrapassa o limiar crítico (ex.: `SA Exploration` 95 ou `Oceânica` 89), o sistema suspende sessões automaticamente sem esperar auditoria anual.

---

## 4. Top 15 Perguntas Difíceis da Banca (Respostas de 20 Segundos)

1. **"Por que vocês usam dois ROIs diferentes (`6,4×` e `47×`)?"**  
   *Resposta:* São métricas complementares e nunca misturadas: **`6,4×`** é o ROI econômico realizado em 3 anos (`R$ 120M` de perda esperada evitada ÷ `R$ 18,86M` de TCO completo, com VPL de `R$ 80,55M`). Já **`47×`** é o ROI de exposição anual no Ano 1 (`R$ 354M` de superfície de risco anual ÷ `R$ 7,54M` de investimento no Ano 1).

2. **"Onde está o ponto de equilíbrio (*break-even*) do modelo se os ataques forem raros?"**  
   *Resposta:* Calculamos a matriz 2D completa (`F × C`). Nosso break-even exige `EAL ≥ R$ 6,29M/ano` (`US$ 1,26M/ano`). No cenário conservador (`F=0,2`, `C=R$ 75M`), já entregamos `2,39×` de ROI; um único incidente evitado no Ano 1 paga `9,95×` o investimento em `36,7 dias`.

3. **"Quais números são dados públicos reais e quais são estimativas do modelo?"**  
   *Resposta:* Separamos rigorosamente: `197d` global, `322d` Brasil, `62%` via fornecedores (IBM), `90 GB` em Campos e `PETR4 -1,2%` (caso SA Exploration Nov/2025) e os custos de Colonial/Norsk Hydro/SolarWinds são dados públicos verificados (`[public_verified]`). Já o TCO (`R$ 18,86M`), EAL (`R$ 120M`), volume (`43,92 TB/mês`) e MTTD de `12s` são parâmetros auditáveis do nosso modelo econométrico Python (`[econometric_model]`).

4. **"E se o chip dos óculos XR vier adulterado de fábrica (como nos Pagers de 2024)?"**  
   *Resposta:* Assumimos essa fronteira com honestidade técnica: MDM e verificação de firmware (SBOM/Sigstore) bloqueiam software malicioso e adulteração pós-fábrica, mas **não** substituem inspeção física de hardware comprometido em fábrica. Por isso o **Proxy DLP L7 e o SOC Agêntico** vigiam o tráfego de saída — mesmo se o hardware mentir, o dado sísmico não sai sem mascaramento.

5. **"Como o OAuth2 Device Flow impede que o atacante roube o QR Code (CrystalX RAT)?"**  
   *Resposta:* Aplicamos **PKCE + nonce criptográfico de 32 bytes + binding no chip TPM 2.0**. Mesmo que um malware capture a tela ou copie o token JWT, o servidor exige assinatura criptográfica vinculada ao TPM físico daquele óculos específico.

6. **"Por que o Proxy DLP L7 não atrasa o engenheiro em campo?"**  
   *Resposta:* A camada determinística (Regex O&G + CPF + comandos Modbus/PLC) executa em **milissegundos** antes da chamada ao LLM privado. O engenheiro fala naturalmente no óculos e recebe a resposta útil sem nunca expor o identificador real (`P-74`, `Tupi`) para fora do enclave.

7. **"Como o sistema lida com os 43,92 TB/mês sem explodir a conta de nuvem?"**  
   *Resposta:* Ao contrário de SIEMs legados que cobram por ingestão bruta de logs (`R$ 56.922/TB`), nossa borda L7 filtra ruído e só envia telemetria enriquecida e anomalias ao cluster LangGraph, reduzindo o custo por TB protegido em **83,2%** (`R$ 9.563/TB`).

8. **"O dashboard `PetroShield_Finance-CyberSec` tem dados reais ou é só mockup?"**  
   *Resposta:* Zero mock: todos os gráficos, séries de 36 meses, contratos de fornecedores, ativos geo e testes de redação DLP L7 são alimentados diretamente pelo JSON compilado do nosso script Python (`build_financial_model.py`), rodando em modo dual (Express + SQLite local e motor determinístico no Netlify).

9. **"Por que usar COTS (tecnologias de prateleira) em vez de criar tudo do zero?"**  
   *Resposta:* Um projeto customizado do zero leva **18 meses** e custa **R$ 50M+**. Compondo COTS auditáveis (ArborXR, Entra ID, Azure VNet) com nossa inteligência proprietária (Proxy DLP L7 O&G + SOC Agêntico), implantamos em **90 dias** sem *vendor lock-in*.

10. **"Qual a diferença real entre IT e OT aqui?"**  
    *Resposta:* **IT** é a rede corporativa (e-mail, ERP, billing); **OT** é a automação física que controla válvulas, bombas e plataformas (`Modbus`, `OPC-UA`, `DNP3`). Um ataque que entra por IT/fornecedor (como Colonial Pipeline) ou por um wearable XR em campo pode paralisar ou adulterar o mundo físico OT.

11. **"Por que um SOC Agêntico com 6 agentes e não 1 único script de automação?"**  
    *Resposta:* Scripts rígidos quebram diante de ataques inéditos e geram fadiga de alertas. Separar papéis (`Supervisor`, `Edge_DLP`, `Threat_Hunter`, `RAG_Intel`, `Recovery_Engine`, `CLevel_Reporter`) permite paralelismo: enquanto um agente isola a sub-rede/token, outro consulta a memória histórica (RAG) e outro gera o laudo executivo para LGPD/ANP.

12. **"Como vocês garantem que a IA do Enclave não treina com os segredos da Petrobras?"**  
    *Resposta:* Mesmo após a sanitização no Proxy L7, a inferência ocorre em **Azure OpenAI sob VNet Private Endpoint** (sem tráfego na internet pública) com contrato corporativo **No-Train B2B** e chaves gerenciadas pelo cliente (CMK).

13. **"Por que o Brasil tem MTTD de 322 dias contra 197 dias da média global?"**  
    *Resposta:* Menor maturidade de visibilidade unificada IT/OT, escassez de analistas de SOC 24/7 e alta dependência de cadeias terceirizadas sem monitoramento comportamental contínuo — exatamente o gargalo que o SOC Agêntico reduz para **12 segundos**.

14. **"Se a Petrobras já tem firewall e antivírus, por que isso falhou em Campos?"**  
    *Resposta:* Porque o invasor não usou malware nem explorou porta aberta — ele entrou pela porta da frente com **credencial VPN válida de um fornecedor legítimo**. Firewall e antivírus tradicionais não bloqueiam acesso autorizado; apenas UEBA + DLP L7 + Token Binding param esse vetor.

15. **"Qual o próximo passo real após o piloto de 90 dias?"**  
    *Resposta:* Validar o piloto em 1 complexo-âncora (`180` wearables XR + `4` zonas críticas), comprovar redução de MTTD e zero vazamentos L7 em auditoria, e escalar horizontalmente o mesmo cluster de SOC Agêntico para as demais refinarias e FPSOs da frota.
