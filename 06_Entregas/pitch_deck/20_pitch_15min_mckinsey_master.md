# 20 — Roteiro-Mestre Executivo 15:00 Min · Edição Broadcast & Banca (Padrão McKinsey)

> **Posicionamento Comercial:** Suíte de **Produtos de Dados para Defesa Cibernética da Petrobras** — atuando em **Prevenção de Ataques** e **Gerenciamento Imediato de Crise** sob viés financeiro (CFO) e arquitetural (CISO/CTO).  
> **Calibragem Exata de Tempo (15:00):** `~1.580 palavras faladas` (~10m30s em ritmo executivo de `150 pal/min`) + `1m15s` de interações/cliques ao vivo nos protótipos + `3m15s` de vídeos (`1m15s` vertical + `2m00s` final) = **15:00 exatos**.  
> **Regra SSOT:** `ROI Realizado 6,4×` (Slide 14) **nunca** se mistura com `ROI Exposição 47×` (Slide 16).

---

## ATO 1 — TESE EXECUTIVA, DIAGNÓSTICO & ANATOMIA DE CRISE (`0:00 – 3:30` · ~510 palavras)

### `[0:00 – 0:50]` Slide 01 · Hook Assimétrico (`197 dias → 12 segundos`)
*Tom: Firme, pausado, contato visual direto com a banca.*
> *"Bom dia a todos. Cento e noventa e sete dias. Segundo o relatório global da IBM, esse é o tempo médio que uma organização leva apenas para descobrir que foi invadida. No Brasil, esse número sobe para **trezentos e vinte e dois dias**.*
> *Quando trazemos esse número para a infraestrutura crítica de óleo e gás, ele deixa de ser uma estatística de tecnologia da informação e passa a ser um **risco direto de balanço patrimonial e soberania nacional**. Enquanto o relógio corre no escuro, um invasor não fica parado: ele mapeia a rede, escala privilégios e exfiltra em média **5,9 terabytes** de propriedade intelectual sem disparar um único alarme.*
> *Hoje, apresento a vocês o **PetroShield**, impulsionado pelo motor autônomo **AxeGuard**: uma suíte de **produtos de dados para defesa cibernética da Petrobras**, desenhada para reduzir essa janela de detecção de **197 dias para 12 segundos** — cobrindo tanto a **prevenção de ataques** quanto o **gerenciamento imediato de crise**."*

### `[0:50 – 1:50]` Slide 02 · Diagnóstico Global & Vulnerabilidades Nacionais (`62%` Supply Chain)
*Tom: Analítico (estilo consultoria McKinsey — Situação → Complicação).*
> *"Por que empresas que investem milhões em segurança tradicional continuam sendo invadidas? Porque **sessenta e dois por cento** das violações no setor de energia não começam por uma falha direta na empresa-alvo, mas pela **cadeia de suprimentos** — um fornecedor legítimo, com contrato ativo e credenciais válidas.*
> *A história recente do setor industrial comprova o tamanho dessa conta. Em 2017, o ataque **NotPetya**, ligado ao grupo russo Sandworm, usou uma atualização de software terceirizado e causou **dez bilhões de dólares** de prejuízo global. Em 2020, o ataque à **SolarWinds** custou mais de **cem milhões de dólares** e contaminou dezoito mil organizações. Em 2019, a **Norsk Hydro** perdeu **setenta milhões de dólares**. E em 2021, nos Estados Unidos, o grupo **DarkSide** paralisou a **Colonial Pipeline** por seis dias inteiros — gerando desabastecimento de combustível — a partir de uma única credencial de **VPN** (rede privada virtual) antiga e sem **MFA**, o segundo fator de autenticação.*
> *No Brasil, a exposição é estruturalmente idêntica: fornecedoras bilionárias que operam lado a lado com a Petrobras — como **OceanPact** e **Oceânica** — compartilham o mesmo perímetro híbrido onde a rede corporativa de escritório (**IT**) encosta na rede industrial de produção (**OT/SCADA**, o sistema que controla válvulas, bombas e turbinas)."*

### `[1:50 – 2:40]` Slide 03 · As 5 Superfícies de Ataque (Tradução Técnica Elegante)
*Tom: Didático, marcando cada um dos 5 pontos com clareza.*
> *"Ao fazermos a engenharia reversa desses incidentes, mapeamos **cinco superfícies de ataque** que convergem hoje em operações offshore e de refino:*
> *Primeira: **Supply Chain** — o acesso herdado de terceiros e prestadores de serviço.*
> *Segunda: **Endpoint XR** — óculos de realidade estendida e dispositivos móveis usados em campo sem blindagem física de hardware.*
> *Terceira: **Roubo de sessão OAuth** — quando um atacante captura o token digital de login e entra no sistema sem precisar digitar a senha.*
> *Quarta: **Exfiltração via Proxy na Camada 7** — dados confidenciais saindo disfarçados dentro de consultas normais de internet ou prompts enviados para inteligências artificiais.*
> *E quinta: **Paralisia Operacional** — quando o **SOC**, o Centro de Operações de Segurança, se afoga em milhares de alertas falsos e perde a capacidade de conter a crise a tempo."*

### `[2:40 – 3:30]` Slide 04 · Caso-Âncora Bacia de Campos + Paradoxo XR
*Tom: Investigativo, gerando tensão máxima antes do vídeo.*
> *"Em novembro de 2025, na **Bacia de Campos** — berço da engenharia offshore brasileira — esses cinco vetores se uniram. O grupo de ransomware **Everest** comprometeu a fornecedora geofísica **SA Exploration** através de um e-mail falso contra o administrador de TI. Dentro do servidor da fornecedora, encontrou a senha da VPN da Petrobras salva em texto claro, compartilhada entre doze funcionários e sem autenticação multifator.*
> *Em apenas **setenta e duas horas**, um script automatizado extraiu **noventa gigabytes** de dados sísmicos 3D do pré-sal usando **DNS-over-HTTPS** — um túnel criptografado que esconde o roubo de dados dentro do tráfego comum de internet — rumo a um servidor na Moldávia. O vazamento só foi descoberto noventa dias depois, à venda na dark web, com impacto modelado entre **quinze e vinte e cinco milhões de dólares**.*
> *E agora, como mostra o infográfico ao lado, ao colocarmos **180 óculos XR** nas plataformas para dar produtividade mãos-livres aos engenheiros, multiplicamos exponencialmente essa superfície de vazamento."*

---

## RESPIRO 1 — VÍDEO VERTICAL (`3:30 – 4:45` · Slide 05 · `75s`)
> *"Antes de abrir nossos três produtos de dados rodando ao vivo, assistam em setenta e cinco segundos à jornada completa do PetroShield — do mar à sede."*
> → **[PLAY VÍDEO VERTICAL `composition_video-pitch.drift` — 75s de respiro vocal enquanto o TOC animado acende os 8 takes].**

---

## ATO 2 — PRODUTOS DE DADOS EM AÇÃO: PREVENÇÃO & GESTÃO DE CRISE (`4:45 – 9:45` · ~520 palavras + 1m15s cliques)

### `[4:45 – 6:15]` Slides 06 & 07 · Produto 1: `SOC-sys` (Visibilidade & Telemetria 24/7)
* **Slide 06 (Infográficos `SOC 24/7` + aba `SOC Admin Panel`):**
  > *"Todo gerenciamento de crise começa por eliminar a cegueira operacional. Um **SOC** — Centro de Operações de Segurança — é a torre de controle que monitora a rede 24 horas por dia. O gargalo do SOC tradicional é depender de analistas humanos triando alertas horas ou semanas depois que o dado já saiu."*
* **Slide 07 (`LIVE SOC-sys` — clicar e navegar 20s):**
  > *"Aqui está o nosso primeiro produto de dados rodando ao vivo: o **SOC-sys**. Ele acompanha a entropia de pacotes, o comportamento de rede e anomalias de transmissão em tempo real. É essa camada de telemetria contínua que transforma um ponto cego de trezentos e vinte e dois dias em consciência situacional instantânea antes que o primeiro gigabyte deixe a plataforma."*

### `[6:15 – 8:00]` Slides 08 & 09 · Produto 2: `AXE-Guard` (Arquitetura SOC + DLP & Agentes Autônomos)
* **Slide 08 (Infográfico `Arquitetura Integrada SOC + DLP`):**
  > *"Para conter uma crise sem interromper a produção da refinaria, o PetroShield compõe **quatro camadas de tecnologias prontas de mercado** — chamadas **COTS** — integradas em noventa dias e sem aprisionamento de fornecedor:*
  > *Na camada do aparelho, o **MDM** trava os óculos em modo quiosque. Na identidade, substituímos senhas por **QR Code com biometria** preso ao **chip TPM 2.0**, o selo físico na placa do equipamento: se um malware copiar o token, ele não funciona em nenhum outro lugar. Na aplicação, entra o nosso **Proxy DLP**. E no topo, nosso **SOC Agêntico** orquestra a resposta."*
* **Slide 09 (`LIVE AXE-Guard` — mostrar agentes ao vivo 20s):**
  > *"No **AXE-Guard** ao vivo, vocês veem seis agentes autônomos em **LangGraph** cruzando a matriz **MITRE ATT&CK** — o mapa mundial de táticas de invasão — para identificar e isolar movimentos laterais entre a rede de escritório e as redes industriais **OT/SCADA** em menos de **doze segundos**."*

### `[8:00 – 9:45]` Slides 10 & 11 · Produto 3: `Motor DLP L7` + `Finance-CyberSec` (Zero Mock)
* **Slide 10 (Infográficos `Motor AxeGuard DLP` + aba `DLP Primer`):**
  > *"O coração da prevenção preventiva é o nosso **DLP** — Prevenção contra Perda de Dados — operando como uma alfândega inteligente na Camada 7. Antes que qualquer comando de voz ou texto de um engenheiro chegue ao nosso **Enclave Privado de IA** em rede isolada, o motor mascara segredos operacionais em quatorze milissegundos."*
* **Slide 11 (`LIVE Finance-CyberSec` — disparar prompt P-74 + clicar Profit Matrix 35s):**
  > *"E aqui está o nosso terceiro produto de dados: o **Finance-CyberSec**, com **zero dados mockados** e base auditada em Python. Vejam ao vivo: ao simular um comando citando a **Plataforma P-74** e uma credencial, o proxy substitui instantaneamente por `[ATIVO_RESTRITO]` e `[CREDENCIAL_BLOQUEADA]`. Ao mesmo tempo, na **Profit Matrix**, o CFO acompanha em tempo real quanto risco financeiro cada bloqueio protegeu."*

---

## ATO 3 — MODELO DE NEGÓCIO, VIABILIDADE CFO & INFRAESTRUTURA (`9:45 – 12:30` · ~470 palavras)

### `[9:45 – 10:30]` Slides 12 & 13 · Ordem de Grandeza & Modelo de Negócio (Lean Canvas)
> *"Resumindo o salto de ordem de grandeza que acabamos de provar ao vivo: reduzimos a detecção de **197 dias para 12 segundos**, derrubamos a janela máxima de vazamento de **5,9 terabytes para apenas 4 megabytes** e cortamos o custo por terabyte em **83,2%**.*
> *No nosso **Lean Canvas**, o modelo comercial é **B2B Enterprise recorrente** por complexo operacional — unindo taxa de implantação de **90 dias** com assinatura mensal de operação gerenciada de SOC Agêntico e DLP, desenhado para se pagar ainda no primeiro trimestre."*

### `[10:30 – 11:40]` Slides 14 & 15 · Viabilidade Econômica (`ROI 6,4×`) & Infraestrutura (`-83,2%`)
> *"Olhando a conta auditada para um complexo-âncora da Petrobras — **180 óculos XR** e quatro zonas críticas (**Campos P-74**, **Santos P-93**, **REPLAN** e **REDUC**) — processamos **43,92 terabytes por mês**, ou **527 terabytes por ano**, a um custo de **R$ 9.563 por terabyte**. Um **SIEM** tradicional custa **R$ 56.922 por terabyte** nessa mesma escala: somos **83,2% mais eficientes**.*
> *Com setup inicial de **R$ 2,50 milhões** e operação mensal de **R$ 420 mil**, o **TCO** — custo total de propriedade em três anos — é de **R$ 18,86 milhões**, contra **R$ 120 milhões** em perdas esperadas evitadas. O resultado é um lucro líquido de **R$ 101 milhões**, **VPL** — valor presente líquido — de **R$ 80,55 milhões**, **ROI realizado de 6,4 vezes** e **payback em apenas 2,3 meses**.*
> *E para garantir rigor de conselho de administração, testamos o **cenário conservador**: mesmo cortando a frequência de ataques pela metade e reduzindo o custo do incidente para setenta e cinco milhões, o projeto ainda entrega **2,39 vezes de ROI** e payback em **6 meses**."*

### `[11:40 – 12:30]` Slides 19 & 16 · Roadmap 90 Dias & CTA (`ROI Exposição 47×`)
> *"Como tiramos isso do papel sem parar nenhuma refinaria? Com um **Roadmap de 90 dias**: 30 dias de diagnóstico e modelagem de ameaças em tap passivo, 30 dias de integração das quatro camadas e 30 dias de operação assistida com trilha de auditoria pronta para **LGPD** e **ANP**.*
> *Olhando exclusivamente para a exposição anual de risco no primeiro ano — **R$ 354 milhões** protegidos frente a **R$ 7,54 milhões** de desembolso — entregamos **47 vezes de retorno sobre exposição**."*

---

## RESPIRO 2 — VÍDEO FINAL (`12:30 – 14:30` · Slide 16 · `2:00 min`)
> *"De cento e noventa e sete dias para doze segundos. Encerro minha apresentação deixando vocês com dois minutos da nossa operação completa em ação."*
> → **[PLAY VÍDEO FINAL — 2:00 min].**

---

## FECHAMENTO & ARSENAL Q&A (`14:30 – 15:00` · Slides 17, 18, 20 · ~80 palavras)
> *"Muito obrigado pela atenção de toda a banca. Para qualquer aprofundamento técnico, arquitetural ou financeiro nas perguntas, deixei embarcados aqui nos últimos slides o nosso **Grafo de Conhecimento Interativo**, a topologia do **Cybersec Archify System** e a nossa **Documentação Viva** completa. Estou totalmente à disposição."*
