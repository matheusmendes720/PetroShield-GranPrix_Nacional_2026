# 22 — Guia Didático: Tradução Instantânea de Siglas & Arquitetura Físico-Virtual

> **Missão deste guia:** Permitir que você fale com **autoridade técnica máxima** e, no mesmo fôlego, torne cada conceito **100% cristalino** para uma banca universitária de não-especialistas (que conhece computação básica, mas não vive cibersegurança industrial todos os dias).

---

## 1. Regra de Ouro no Palco: "Cita & Traduz na Hora"

Sempre que citar uma sigla técnica na apresentação, anexe uma tradução humana de **4 a 7 palavras** logo após uma vírgula ou travessão. Nunca deixe o avaliador tentando adivinhar o que a sigla significa.

| Sigla / Termo | Nome Oficial Completo | Tradução Falada Instantânea (No Palco) | Analogia Didática (Para Q&A) |
|---|---|---|---|
| **SOC** | *Security Operations Center* | "...nosso **SOC**, o Centro de Operações de Segurança..." | É a torre de controle 24h que vigia alarmes e reage a invasões. |
| **SCADA** | *Supervisory Control and Data Acquisition* | "...redes **SCADA**, o cérebro que comanda válvulas e turbinas..." | É o painel nervoso que mede pressão e abre/fecha dutos físicos. |
| **OT vs IT** | *Operational Tech* vs *Information Tech* | "...separar **IT** de escritório da **OT**, a automação da planta..." | IT cuida de e-mail e planilhas; OT controla bombas, fornos e plataformas. |
| **DLP (L7)** | *Data Loss Prevention* (Camada 7) | "...um proxy **DLP**, nossa alfândega inteligente de dados..." | Lembra um scanner de aeroporto: lê o contexto antes de deixar qualquer frase sair. |
| **MITRE ATT&CK** | *Adversarial Tactics, Techniques & Common Knowledge* | "...a matriz **MITRE**, o mapa mundial das táticas de ataque..." | É a enciclopédia oficial de cada passo que um hacker dá dentro da rede. |
| **Zero Trust** | Arquitetura de Confiança Zero | "...modelo **Zero Trust** — confiança zero, verifica toda vez..." | Mesmo quem já tem crachá precisa validar acesso a cada porta. |
| **OAuth 2.0 Device Flow + PKCE** | *RFC 8628 Device Authorization Grant* | "...login via **QR Code** aprovado por biometria no celular..." | Igual entrar na TV da sala pelo celular: zero senha digitada no ar. |
| **TPM 2.0** | *Trusted Platform Module* | "...preso ao **chip TPM**, a identidade física do óculos..." | Um selo criptográfico soldado na placa-mãe; se copiar o token, não roda fora dali. |
| **MDM** | *Mobile Device Management* | "...trava **MDM**, o controle remoto corporativo do aparelho..." | Garante modo quiosque: o óculos só abre o app autorizado, nada mais. |
| **XR / AR / VR** | *Extended / Augmented / Virtual Reality* | "...óculos **XR**, de realidade estendida no campo..." | O capacete inteligente que dá mãos livres e instrução por voz/IA ao engenheiro. |
| **VPN / DoH** | *Virtual Private Network* / *DNS-over-HTTPS* | "...túnel **VPN** legítimo e canal disfarçado **DoH**..." | VPN é a via privada da empresa; DoH é quando o invasor esconde dados dentro de consultas de endereço web. |
| **UEBA** | *User and Entity Behavior Analytics* | "...análise **UEBA**, que detecta comportamento fora do padrão..." | Mesmo com senha certa, dispara alarme se alguém tentar baixar 90 GB às 3h da manhã. |
| **SBOM** | *Software Bill of Materials* | "...**SBOM**, a lista de ingredientes do software..." | Como o rótulo nutricional: garante que nenhuma biblioteca veio adulterada. |
| **SIEM** | *Security Information and Event Management* | "...**SIEM** tradicional, o cofre caro de logs..." | Ferramentas antigas que cobram por volume bruto armazenado em vez de filtrar na borda. |
| **MTTD** | *Mean Time to Detect* | "...**MTTD**, o tempo médio para descobrir uma invasão..." | Quanto tempo o ladrão fica dentro de casa antes de o alarme tocar (197 dias → 12 segundos). |
| **TCO / OPEX** | *Total Cost of Ownership* / *Operational Expenditure* | "...**TCO**, o custo total de implantação e operação em 3 anos..." | Setup inicial + mensalidade somados no horizonte do projeto. |
| **EAL / ROI / VPL** | *Expected Annual Loss* / *Return on Investment* / *Valor Presente Líquido* | "...**ROI** de 6,4 vezes e **VPL** de R$ 80 milhões já descontados no tempo..." | Quanto o projeto evita perder versus quanto custa, trazido a valor de hoje. |
| **LGPD / ANP** | Lei Geral de Proteção de Dados / Agência Nacional do Petróleo | "...multas da **LGPD** e regras críticas da **ANP**..." | Leis que punem vazamento de dados pessoais e falhas em infraestruturas de energia. |

---

## 2. Roteiro Visual Didático: Como o Ataque Entra vs. Como o PetroShield Barra

Imagine uma **plataforma offshore ou refinaria** em 6 camadas, de fora (mundo físico) para dentro (núcleo de IA e operação):

```
  ATAQUE REAL (O QUE ACONTECEU NO MUNDO)         DEFESA PETROSHIELD / AXEGUARD (COTS + IA)
  ──────────────────────────────────────         ──────────────────────────────────────────
  [1] Físico / Óculos XR (Norsk Hydro / Oceânica)
      APK clandestino ou proxy reverso       ──▶  MDM Kiosk Mode + SBOM (só roda app assinado)

  [2] Identidade / VPN (SA Exploration / Colonial)
      Senha em .txt ou QR/token roubado      ──▶  OAuth2 QR Code + PKCE + Chip TPM 2.0 (15 min)

  [3] Rede & Canal (Bacia de Campos 90 GB)
      Chunks de 50 MB via DNS-over-HTTPS     ──▶  Channel Inspector + Microsegmentação Zero Trust

  [4] Aplicação L7 (MOVEit / Voz-para-LLM)
      "Qual a pressão do poço Tupi na P-74?" ──▶  Proxy DLP L7 ("Alfândega"): vira [ATIVO_RESTRITO]

  [5] Destino Nuvem IA (Exposição Externa)
      IA pública retém prompt para treino    ──▶  Azure OpenAI VNet Enclave (No-Train B2B, privado)

  [6] Operação / Tempo (197d Global / 322d BR)
      10.000 alertas/dia paralisam humanos   ──▶  SOC Agêntico (6 agentes LangGraph): corte em 12s
```

### Frase-Ponte de Ouro para o Palco (Explicando o Mecanismo em 15 Segundos)
> *"Em resumo: nós não inventamos hardware nem trocamos a rede da refinaria. Nós colocamos uma **portaria biométrica presa ao chip do óculos**, uma **alfândega inteligente antes da inteligência artificial** que apaga qualquer segredo da Petrobras em milissegundos, e um **SOC — Centro de Operações de Segurança com agentes autônomos** que corta invasões de 197 dias para **12 segundos**."*
