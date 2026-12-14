# 20 — Relatório de Ciência de Dados, Modelagem Financeira & Mecanismo Técnico (TCC)

> **Fonte única de verdade:** [build_financial_model.py](file:///C:/Users/mathe/code_space/work/PetroShield-GranPrix_Nacional_2026/scripts/analytics/build_financial_model.py) → [petroshield_verified_model.json](file:///C:/Users/mathe/code_space/work/PetroShield-GranPrix_Nacional_2026/data/petroshield_verified_model.json)  
> **Escopo:** 1 Complexo Operacional Petrobras (*Bacia de Campos P-74 + Bacia de Santos FPSO P-93 + REPLAN + REDUC + 180 Wearables XR*) · Horizonte **3 anos** · **US$ 1,00 = R$ 5,00** · **WACC 12% a.a.** · **Inflação OPEX +8% a.a.**  
> **Padrão de Rigor Acadêmico (TCC):** Todo número abaixo está explicitamente classificado como **`[public_verified]`** (dado público auditável) ou **`[econometric_model]`** (parâmetro calculado pelo modelo).

---

## 1. Resumo Executivo Dual (`R$` e `US$`)

| Métrica | Valor (R$) | Valor (US$) | Classificação | Origem / Fórmula |
|---|---:|---:|---|---|
| **MTTD Global (O&G / Geral)** | — | — | `[public_verified]` | **197 dias** (IBM Cost of a Data Breach) |
| **MTTD Brasil** | — | — | `[public_verified]` | **322 dias** (IBM Cost of a Data Breach BR) |
| **MTTD PetroShield / AxeGuard** | — | — | `[econometric_model]` | **12 segundos** (SOC Agêntico LangGraph + UEBA) |
| **Janela de Exposição (1,25 GB/h)** | — | — | `[econometric_model]` | Global **5,91 TB** · Brasil **9,66 TB** → AxeGuard **4,17 MB** (`-99,99993%`) |
| **Setup Ano 0 (Único)** | R$ 2.500.000 | US$ 500.000 | `[econometric_model]` | Integração COTS L1–L4 + SOC + Enclave VNet |
| **OPEX Recorrente Ano 1** | R$ 420.000/mês | US$ 84.000/mês | `[econometric_model]` | R$ 5.040.000/ano (Desembolso total Ano 1 = **R$ 7.540.000**) |
| **TCO 3 Anos (+8%/ano OPEX)** | **R$ 18.861.856** | **US$ 3.772.371** | `[econometric_model]` | Setup + Y1 (5,04M) + Y2 (5,44M) + Y3 (5,88M) |
| **Perda Anual Esperada Evitada (EAL Base)** | **R$ 40.000.000/ano** | **US$ 8.000.000/ano** | `[econometric_model]` | `F = 0,4/ano × C = R$ 100M` (`R$ 120M` em 3 anos) |
| **Benefício Líquido 3 Anos (Base)** | **R$ 101.138.144** | **US$ 20.227.629** | `[econometric_model]` | EAL 3A (`R$ 120M`) − TCO 3A (`R$ 18,86M`) |
| **VPL / NPV (12% WACC, Base)** | **R$ 80.549.654** | **US$ 16.109.931** | `[econometric_model]` | Fluxos descontados exatos (`1,12^t`, `t=0..3`) |
| **ROI Realizado 3 Anos (Base)** | **6,36×** (~6,4×) | **6,36×** | `[econometric_model]` | `R$ 120M ÷ R$ 18,86M` |
| **Payback (Base / 1 Incidente Conservador)** | **2,26 meses** | **2,26 meses** | `[econometric_model]` | `2,3 meses` no Base · **36,7 dias** (`9,95×`) se evitar 1 incidente de R$ 75M |
| **ROI de Exposição Anual (Ano 1)** | **46,95×** (~47×) | **46,95×** | `[econometric_model]` | Exposição anual `R$ 354M` ÷ Investimento Ano 1 `R$ 7,54M` |
| **Volume Monitorado (XR + OT/SCADA)** | — | — | `[econometric_model]` | **43,92 TB/mês** (`527,04 TB/ano`) em 180 XR + 4 setores |
| **Custo Unitário por TB Protegido (Ano 1)** | **R$ 9.562,84/TB** | **US$ 1.912,57/TB** | `[econometric_model]` | **83,2% menor** que SIEM legado (`R$ 56.921,68/TB`) |

> **Regra de ouro de clareza financeira:** Nunca misturar **ROI Realizado (`6,4×`)** com **ROI de Exposição (`47×`)** no mesmo indicador. O primeiro mede retorno esperado líquido em 3 anos sobre o TCO completo; o segundo mede a superfície anual de risco coberta pelo investimento do Ano 1.

---

## 2. Análise Financeira Comparativa de Ataques (Petrobras + Casos Globais)

A tese do pitch parte do diagnóstico real: **a confiança legítima e a terceirização são o principal vetor de perda financeira em infraestrutura crítica** (`62%` dos ataques em Energia vêm via fornecedores — IBM X-Force `[public_verified]`).

### 2.1 Matriz Comparativa: Anatomia Técnica × Camada × Prejuízo × Prevenção

| Caso / Empresa (Ano) | Atores & Vetor de Entrada | Camada Físico-Virtual Atingida | Dano Financeiro & Mercado `[public_verified]` | Como Poderia Ter Sido Evitado |
|---|---|---|---|---|
| **Petrobras via SA Exploration (2025)** | **Everest Ransomware**: phishing admin TI + credenciais VPN em texto claro (`petrobras-portal-vpn-2024.txt`) + API legacy sem 2FA + DNS-over-HTTPS | **Identidade** (VPN sem MFA) → **Rede** (flat, sem microsegmentação) → **Dados** (90 GB sísmica 3D/OBN/DGPS) | **US$ 15M–25M** (`R$ 75M–125M` modelado); 190 GB vazados no total; **PETR4 -1,2%** no dia (Nov 17, 2025) | OAuth2 Device Flow + TPM 2.0 (inutiliza senha compartilhada); Proxy DLP L7 bloqueia DoH e mascara ativos; SOC Agêntico corta em **12s** (vs 90d). |
| **Colonial Pipeline (2021)** | **DarkSide (RaaS)**: conta VPN legada ativa sem MFA com senha vazada na dark web | **Identidade** (VPN sem MFA) → **IT Billing** → Paralisação preventiva de **OT/Dutos** | **US$ 5M** resgate + **6 dias** de parada + crise de combustível na Costa Leste dos EUA | Token de curta duração preso a hardware + revogação automática + microsegmentação rígida entre IT e OT. |
| **Norsk Hydro (2019)** | **LockerGoga Ransomware**: phishing direcionado + movimento lateral no Active Directory | **Endpoint** → **Rede Corporativa** → **170 plantas industriais** (operação manual) | **US$ 70M+** (`R$ 350M`) em perdas diretas; **-8% nas ações** na Bolsa de Oslo; **12 meses** de recuperação | MDM Kiosk bloqueando execução não assinada + UEBA + isolamento autônomo de sub-redes pelo SOC Agêntico. |
| **SolarWinds Orion (2020)** | **APT29 / Cozy Bear (Rússia)**: backdoor SUNBURST injetado no pipeline de build de update assinado | **Supply Chain CI/CD** → **18.000 clientes** corporativos e governamentais | **US$ 100M+** (`R$ 500M`) em remediação/litígios; **-25% a -40%** no valor de mercado | SBOM + validação Sigstore + Proxy L7/SOC detectando tráfego anômalo (beaconing C2) na saída. |
| **NotPetya / Maersk (2017)** | **Sandworm (GRU Rússia)**: update comprometido no software fiscal M.E.Doc | **Supply Chain Software** → **Active Directory global** → **49.000 endpoints / 76 portos** | **US$ 300M** (`R$ 1,5B`) só na Maersk; **US$ 10B+** global | Zero Trust microsegmentado por unidade operacional + bloqueio de execução lateral. |
| **MOVEit / Shell & 2.700+ Orgs (2023)** | **Cl0p Ransomware**: zero-day SQLi (`CVE-2023-34362`) em servidor de transferência exposto | **Aplicação L7 na borda** → exfiltração em massa de dados (77M+ pessoas) | **US$ 65M+** estimativa média em grandes empresas afetadas | Proxy L7 com inspeção de payload/volume anômalo + Enclave VNet sem exposição direta à internet pública. |
| **Equifax (2017)** | Exploit em Apache Struts (`CVE-2017-5638`) conhecido + alerta interno ignorado por meses | **Aplicação Web** → **Banco de Dados PII** não segmentado (147M registros) | **US$ 1,4B** (`R$ 7,0B`) em multas/acordos; **-35%** imediato nas ações | SOC Agêntico eliminando fadiga de alertas (197d → 12s) + mascaramento DLP de PII. |

### 2.2 Exposição Específica de Fornecedores Petrobras & Ameaças Ativas 2026

| Fornecedor / Ameaça | Escala Contratual / Natureza | Score / Risco | Vetor Crítico Mapeado |
|---|---:|---|---|
| **SA Exploration** | R$ 450M (Sísmica) | **95 (CRITICAL)** | **Breach Nov/2025 (Everest)**: 90 GB sísmica Petrobras exfiltrados em 72h via VPN + DoH |
| **Oceânica Engenharia** | R$ 4,2B (Subsea) | **89 (CRITICAL)** | Proxy reverso não autorizado contornando DLP tradicional em ambiente offshore |
| **OceanPact** | R$ 3,2B (80+ OSVs) | **82 (HIGH)** | Exposição de tokens OAuth em servidores VSAT desatualizados (análogo direto ao risco XR) |
| **Subsea 7** | R$ 2,8B (Subsea) | **64 (HIGH)** | Fluxo intenso de plantas CAD/3D de reservatórios pré-sal |
| **Valaris** | R$ 1,9B (Perfuração) | **22 (LOW)** | Baseline compliant com OAuth2 Device Flow + TPM 2.0 + MDM Kiosk |
| **Ameaças Ativas 2026** | CISA / Threat Intel | **Ativo LATAM** | **MuddyWater/APT34** (PLCs Siemens/Schneider), **Storm-1175/Medusa** (RaaS BR), **CrystalX RAT** (roubo de QR/OAuth) |

---

## 3. Economia de Volume de Dados & Infraestrutura (Setores Críticos Petrobras + Wearables XR)

Para sustentar no pitch que **o lucro sobre o custo de infraestrutura cresce conforme o volume de dados**, modelamos a telemetria real processada pelo **AxeGuard L7 DLP + SOC Agêntico** no complexo-âncora:

### 3.1 Frota de Dispositivos Vestíveis XR (`180` unidades)

| Dispositivo XR | Unidades | GB/Dia/Unidade | GB/Dia Total | TB/Mês | Workload Principal |
|---|---:|---:|---:|---:|---|
| **HoloLens 2** | 45 | 2,60 | 117,0 | 3,51 | Gêmeos digitais 3D, mapas sísmicos, prompts multimodais + MDM |
| **RealWear HMT-1** | 75 | 1,50 | 112,5 | 3,38 | Voz-para-LLM mãos livres em área classificada + telemetria |
| **Meta Quest 3** | 40 | 1,60 | 64,0 | 1,92 | Treinamento imersivo offshore + Time-Travel XR replay |
| **Magic Leap 2** | 20 | 1,525 | 30,5 | 0,92 | Overlay AR de instrumentação SCADA e válvulas |
| **Subtotal Wearables XR** | **180** | **1,80 (média)** | **324,0** | **9,72 TB/mês** | **22,1%** do volume total (116,64 TB/ano) |

### 3.2 Setores Críticos OT/SCADA & Acessos de Terceiros (`4` zonas)

| Setor Crítico Petrobras | GB/Dia | TB/Mês | Fluxos Monitorados |
|---|---:|---:|---|
| **Bacia de Campos (P-74)** | 360,0 | 10,80 | Sísmica 3D, OBN/DGPS, acessos VPN/API geofísicos |
| **Bacia de Santos (FPSO P-93)** | 310,0 | 9,30 | OPC-UA, automação de poços pré-sal, sessões XR |
| **REPLAN (Paulínia - SP)** | 260,0 | 7,80 | Modbus TCP (porta 502), PLCs Siemens S7-1500, logs DLP L7 |
| **REDUC (Duque de Caxias - RJ)** | 210,0 | 6,30 | DNP3, controle de dutos, identidade Entra ID + proxies |
| **Subtotal OT/SCADA + Terceiros** | **1.140,0** | **34,20 TB/mês** | **77,9%** do volume total (410,40 TB/ano) |

### 3.3 Eficiência de Custo de Infraestrutura

- **Throughput combinado:** **1.464 GB/dia** = **43,92 TB/mês** = **527,04 TB/ano** (`~17,35 MB/s` sustentados).
- **Custo por TB protegido (AxeGuard Ano 1):** `R$ 5.040.000 ÷ 527,04 TB` = **R$ 9.562,84/TB** (`US$ 1.912,57/TB`).
- **Custo por TB em SIEM Legado (`R$ 30M/ano`):** **R$ 56.921,68/TB** → **AxeGuard entrega 83,2% de redução no custo por TB** porque filtra na borda (L7 DLP) e correlaciona eventos via agentes autônomos em vez de indexar ruído bruto por GB/dia.
- **Custo alocado diretamente à frota XR:** **R$ 516,00/mês por óculos** (fração proporcional ao volume XR; ou **R$ 2.333/mês** considerando o cluster do complexo inteiro dividido por 180 XR).
- **Lucro / Perda Evitada sobre Custo de Infraestrutura (3 anos):** **6,36×** sobre o TCO completo (`R$ 120M ÷ R$ 18,86M`) e **7,33×** sobre o OPEX recorrente puro (`R$ 120M ÷ R$ 16,36M`).

---

## 4. Modelagem Financeira 3 Anos, Cenários & Sensibilidade 2D

### 4.1 Cenários (`EAL = F × C`)

| Cenário | Custo/Incidente (C) | Freq. (F/ano) | EAL Anual | EAL 3 Anos | Benefício Líquido 3A | ROI 3A | VPL (12%) | Payback |
|---|---:|---:|---:|---:|---:|---:|---:|---:|
| **Conservador** | R$ 75M (US$ 15M) | 0,20 | R$ 15M | R$ 45M | R$ 26,14M | **2,39×** | R$ 18,52M | **6,03 meses** |
| **Base (Realista)** | **R$ 100M (US$ 20M)** | **0,40** | **R$ 40M** | **R$ 120M** | **R$ 101,14M** | **6,36×** | **R$ 80,55M** | **2,26 meses** |
| **Otimista** | R$ 125M (US$ 25M) | 0,80 | R$ 100M | R$ 300M | R$ 281,14M | **15,91×** | R$ 224,64M | **0,90 meses** |

### 4.2 Correção Acadêmica Importante na Matriz de Sensibilidade 2D (`F × C`)

Na revisão matemática para o TCC, identificamos um ponto que a banca poderia questionar no modelo antigo:
- **Fronteira de Break-Even (`ROI = 1,0×`):** `F × C ≥ R$ 6.287.285/ano` (`US$ 1,26M/ano`).
- Isoladamente, `F = 0,1` (com `C = R$ 100M`) ou `C = R$ 25M` (com `F = 0,4`) ainda entregam **ROI = 1,59×** (payback 9,0 meses).
- Porém, no cruzamento extremo simultâneo (`F = 0,1` **e** `C = R$ 25M`), o EAL anual cai para `R$ 2,5M/ano`, resultando em `ROI = 0,40×` (abaixo do break-even). Ter essa fronteira exata (`R$ 6,29M/ano`) documentada torna sua defesa perante professores de finanças e computação **inabalável**.

---

## 5. DRILL-DOWN EXPANDIDO: O Mecanismo da Nossa Solução — Do Mundo Físico ao Virtual

> Esta seção responde diretamente ao mecanismo de ponta a ponta que sustenta a explicação didática no pitch: **como um ataque real atravessa a infraestrutura física e virtual de uma empresa, e exatamente como cada trava de engenharia do PetroShield + AxeGuard barra o invasor e protege o caixa.**

```
[MUNDO FÍSICO: Plataforma P-74 / Refinaria / Óculos XR do Engenheiro]
   │  (1) Hardware & SO do Wearable → Trava: MDM Kiosk + SBOM/Sigstore
   ▼
[BORDA DE IDENTIDADE: Login sem teclado no ar / VPN de Terceiros]
   │  (2) Autenticação → Trava: OAuth 2.0 Device Flow (QR) + PKCE + Chip TPM 2.0
   ▼
[CAMADA 7 — TRÂNSITO DE DADOS: Prompts de Voz/Texto, APIs, DNS-over-HTTPS]
   │  (3) Inspeção Semântica → Trava: Proxy DLP L7 (FastAPI + Regex O&G + SpaCy NLP + UEBA)
   ▼
[NUVEM / PROCESSAMENTO IA: Inferência LLM Corporativa]
   │  (4) Isolamento de Destino → Trava: Azure OpenAI VNet Private Endpoint (No-Train B2B)
   ▼
[OPERAÇÃO & RESPOSTA AUTÔNOMA: Telemetria Multi-Setor (43,92 TB/mês)]
      (5) Detecção & Contenção → Trava: SOC Agêntico LangGraph (197d → 12s) + Time-Travel XR
```

### 5.1 Dissecação Técnica Camada a Camada (Físico → Virtual → Financeiro)

1. **Camada Física & Endpoint Vestível (Chão de Plataforma / Refinaria):**
   - **O risco real:** Um engenheiro em área classificada (ou um técnico de fornecedor terceirizado) usa óculos XR (Android/AOSP modificado). Sem trava, qualquer APK malicioso (sideload), keylogger ou proxy reverso clandestino (caso *Oceânica Engenharia*) transforma câmera, microfone e tela em espiões dentro da zona OT.
   - **Mecanismo PetroShield/AxeGuard:** **MDM Corporativo (ArborXR / Hexnode UEM)** força *Kiosk Mode* estrito, bloqueia sideload e portas USB, exige assinatura criptográfica de firmware/SBOM (mitigando *SolarWinds / xz-utils*).
   - **Impacto financeiro protegido:** Fecha a porta de entrada em 100% dos 180 dispositivos XR antes que o dado sequer seja capturado.

2. **Camada de Identidade & Sessão (Ponte Físico-Digital sem Senha no Ar):**
   - **O risco real:** Digitar senha no ar em VR convida *shoulder-surfing*; credenciais estáticas compartilhadas em arquivo `.txt` (caso *SA Exploration / Bacia de Campos*) ou tokens expostos em servidores VSAT (caso *OceanPact*) permitem que invasores entrem pela porta da frente via VPN legítima.
   - **Mecanismo PetroShield/AxeGuard:** **OAuth 2.0 Device Flow (RFC 8628) + PKCE + Hardware Binding no Chip TPM 2.0**. O óculos exibe um QR Code único com *nonce* criptográfico; o engenheiro aprova com biometria no smartphone corporativo; o backend emite um JWT de curta duração (15 min) **assinado pelo chip TPM físico daquele óculos específico**. Se um malware como o *CrystalX RAT* roubar o token e tentar usá-lo de outro IP ou dispositivo, o servidor rejeita instantaneamente.
   - **Impacto financeiro protegido:** Neutraliza o vetor número 1 de breaches em energia (credenciais comprometidas de terceiros = **62%** dos incidentes).

3. **Camada de Rede & Aplicação L7 ("A Alfândega Inteligente" — Proxy DLP):**
   - **O risco real:** Mesmo com usuário e aparelho legítimos, um prompt falado (*"Compare a pressão do poço Tupi na Plataforma P-74 com os dados sísmicos da Bacia de Campos"*) ou um script automatizado em chunks de 50 MB via DNS-over-HTTPS (como os **90 GB** da Bacia de Campos) vaza segredos industriais para fora do país.
   - **Mecanismo PetroShield/AxeGuard:** Todo tráfego passa pelo **Proxy DLP de Camada 7 (FastAPI + Regex O&G + NLP SpaCy + Channel Inspector + UEBA)**. Antes de o pacote sair para a IA, o proxy executa substituição atômica em milissegundos: `"Plataforma P-74"` → `[ATIVO_RESTRITO]`, `"poço Tupi"` → `[RESERVATORIO_CONFIDENCIAL]`, senhas/CPFs → `[CREDENCIAL_BLOQUEADA]`. Simultaneamente, o inspetor de canal barra fragmentação suspeita e túneis DoH não autorizados.
   - **Impacto financeiro protegido:** Garante conformidade imediata com **LGPD (Lei 13.709/2018)** e **ANP Res. 882/2022**, reduzindo a exfiltração de **90 GB (US$ 15–25M)** para **0 GB**.

4. **Camada de Enclave IA (Destino Isolado):**
   - **O risco real:** Usar APIs públicas de IA expõe prompts sanitizados ou residuais a retenção de terceiros e treinamento de modelos externos.
   - **Mecanismo PetroShield/AxeGuard:** **Enclave Privado (Azure OpenAI em VNet via Private Endpoint / AWS Bedrock)** com contrato *B2B No-Train* e chaves gerenciadas pelo cliente (CMK). Nenhum tráfego toca a internet pública.

5. **Camada de Operação Autônoma (SOC Agêntico LangGraph + Time-Travel XR):**
   - **O risco real:** Ataques modernos geram 10.000+ alertas/dia; equipes humanas sofrem paralisia cognitiva (**197 dias** de MTTD global / **322 dias** no Brasil), dando tempo ao atacante para sugar **5,91 TB** de dados.
   - **Mecanismo PetroShield/AxeGuard:** Um **SOC (Security Operations Center) Agêntico** orquestrado em 6 papéis especializados (*Supervisor, Edge_DLP, Threat_Hunter, RAG_Intel, Recovery_Engine, CLevel_Reporter*) correlaciona os **43,92 TB/mês** de telemetria XR + OT/SCADA (Modbus 502, OPC-UA, DNP3), isola sub-redes/tokens comprometidos em **< 12 segundos** e gera replay forense 3D (*Time-Travel XR*) + relatório executivo em tempo real.
   - **Impacto financeiro protegido:** Transforma uma janela de **5,91 TB** em **4,17 MB bloqueados**, viabilizando **ROI de 6,36×**, **VPL de R$ 80,55M** e **Payback de 2,3 meses**.

### 5.2 Linhas Adicionais Sugeridas para Drill-Down no Loop 2 (Para Sua Aprovação)

Além do mecanismo acima, mapeamos **4 linhas complementares** que costumam aparecer nas perguntas da banca e que podemos detalhar no **Loop 2 (Dossiê Shark Tank)**:
1. **Resiliência Offline / Latência VSAT Offshore:** Como o cache local do Proxy L7 + validação TPM continuam protegendo plataformas em alto-mar quando o link satelital oscila.
2. **Soberania Energética & Jurídica (LGPD + Lei 15.352/2026 + ANP Res. 882/2022):** Como o bloqueio L7 evita multas de até 2% do faturamento e protege dados sísmicos do pré-sal como ativo estratégico nacional.
3. **Batalha Competitiva Direta (Por que não apenas Palo Alto + CrowdStrike + Sentinel?):** Comparativo técnico de por que ferramentas tradicionais de endpoint/SIEM não enxergam contexto semântico sísmico dentro de prompts de áudio em óculos XR e custam **4× mais** no Ano 1 (`R$ 30M` vs `R$ 7,54M`).
4. **Governança de 10.000+ Fornecedores (4th-Party Risk):** Como o Vendor Risk Scorecard automatizado (visto no `PetroShield_Finance-CyberSec`) suspende automaticamente acessos críticos (como *SA Exploration* e *Oceânica*) ao menor desvio comportamental.

---

## 6. Registro de Fontes & Referências Acadêmicas (TCC)

| Métrica / Fato | Fonte Oficial | Tipo |
|---|---|---|
| **MTTD 197d (Global), 322d (BR), Custo Médio ~US$ 4,88M–5M, Economia IA US$ 2,22M** | IBM Security · *Cost of a Data Breach Report* (2024 / 2025) | `[public_verified]` |
| **62% dos breaches em Energia/O&G via terceiros / supply chain** | IBM *X-Force Threat Intelligence Index* (2024) | `[public_verified]` |
| **Breach Petrobras / SA Exploration (Nov 2025): 90 GB / 190 GB, PETR4 -1,2% dia** | Divulgação Everest Leak Site & Cotações B3 PETR4 (Nov 2025) | `[public_verified]` |
| **Colonial Pipeline (2021), SolarWinds (2020), MOVEit (2023), APTs 2026** | CISA Advisories (`AA23-158A`, `ED 21-01`), US Senate & GAO Reports | `[public_verified]` |
| **Norsk Hydro (2019), NotPetya/Maersk (2017), Equifax (2017)** | Relatórios anuais corporativos (Hydro/Maersk) & Acordo FTC/SEC | `[public_verified]` |
| **Regulação BR: ANP Res. 882/2022, LGPD 13.709/2018, Lei 15.352/2026, Dec. 12.572–12.573/2025** | Diário Oficial da União / ANP / ANPD | `[public_verified]` |
| **Padrões Técnicos: OAuth2 Device Flow, Zero Trust, ICS** | IETF RFC 8628, NIST SP 800-207, MITRE ATT&CK for ICS | `[public_verified]` |
| **Modelo 3A (TCO R$ 18,86M, EAL R$ 120M, NPV R$ 80,55M, 43,92 TB/mês, ROI 6,36× / 47×)** | Modelagem Econométrica PetroShield (`build_financial_model.py`) | `[econometric_model]` |
