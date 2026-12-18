# 20B — Teleprompter Puro 15:00 Min (Leitura Direta · Gravação YouTube Quinta 17:00)

---

**[SLIDE 01 · 0:00]**
Bom dia a todos. Cento e noventa e sete dias. Segundo o relatório global da IBM, esse é o tempo médio que uma organização leva apenas para descobrir que foi invadida. No Brasil, esse número sobe para trezentos e vinte e dois dias.

Quando trazemos esse número para a infraestrutura crítica de óleo e gás, ele deixa de ser uma estatística de tecnologia da informação e passa a ser um risco direto de balanço patrimonial e soberania nacional. Enquanto o relógio corre no escuro, um invasor mapeia a rede, escala privilégios e exfiltra em média 5,9 terabytes de propriedade intelectual sem disparar um único alarme.

Hoje, apresento o PetroShield, impulsionado pelo motor autônomo AxeGuard: uma suíte de produtos de dados para defesa cibernética da Petrobras, desenhada para reduzir essa janela de detecção de 197 dias para 12 segundos — cobrindo tanto a prevenção de ataques quanto o gerenciamento imediato de crise.

**[SLIDE 02 · 0:50]**
Por que empresas que investem milhões em segurança tradicional continuam sendo invadidas? Porque sessenta e dois por cento das violações no setor de energia não começam por uma falha direta na empresa-alvo, mas pela cadeia de suprimentos — um fornecedor legítimo, com contrato ativo e credenciais válidas.

A história recente comprova o tamanho dessa conta. Em 2017, o ataque NotPetya usou uma atualização de software terceirizado e causou dez bilhões de dólares de prejuízo global. Em 2020, o SolarWinds custou mais de cem milhões de dólares e contaminou dezoito mil organizações. Em 2019, a Norsk Hydro perdeu setenta milhões. E em 2021, nos Estados Unidos, o grupo DarkSide paralisou a Colonial Pipeline por seis dias inteiros a partir de uma única credencial de VPN — rede privada virtual — antiga e sem MFA, o segundo fator de autenticação.

No Brasil, a exposição é idêntica: fornecedoras bilionárias da Petrobras — como OceanPact e Oceânica — compartilham o mesmo perímetro híbrido onde a rede corporativa de escritório (IT) encosta na rede industrial de produção (OT/SCADA, o sistema que controla válvulas, bombas e turbinas).

**[SLIDE 03 · 1:50]**
Na nossa engenharia reversa, mapeamos cinco superfícies de ataque que convergem em operações offshore e de refino:
Um: Supply Chain — o acesso herdado de terceiros.
Dois: Endpoint XR — óculos de realidade estendida e dispositivos móveis em campo sem blindagem física.
Três: Roubo de sessão OAuth — quando um atacante captura o token digital de login sem precisar da senha.
Quatro: Exfiltração via Proxy na Camada 7 — dados confidenciais saindo disfarçados dentro de consultas normais de internet ou prompts de IA.
E cinco: Paralisia Operacional — quando o SOC, o Centro de Operações de Segurança, se afoga em alertas falsos e não contém a crise a tempo.

**[SLIDE 04 · 2:40]**
Em novembro de 2025, na Bacia de Campos, esses cinco vetores se uniram. O grupo Everest comprometeu a fornecedora geofísica SA Exploration por phishing contra o administrador de TI, encontrou a senha da VPN da Petrobras em texto claro compartilhada entre doze funcionários e, em setenta e duas horas, extraiu noventa gigabytes de dados sísmicos 3D do pré-sal usando DNS-over-HTTPS — um túnel criptografado que esconde o roubo dentro do tráfego comum — rumo à Moldávia. O vazamento só foi descoberto noventa dias depois na dark web, com impacto modelado entre quinze e vinte e cinco milhões de dólares.

E agora, como mostra o infográfico ao lado, ao colocarmos 180 óculos XR nas plataformas para dar produtividade mãos-livres aos engenheiros, multiplicamos essa superfície de vazamento.

**[SLIDE 05 · 3:30 — PLAY VÍDEO VERTICAL 75s]**
Antes de abrir nossos três produtos de dados rodando ao vivo, assistam em setenta e cinco segundos à jornada completa do PetroShield — do mar à sede.
*(PAUSA: 1m15s de vídeo)*

**[SLIDE 06 & 07 · 4:45 — SOC-SYS AO VIVO]**
Todo gerenciamento de crise começa por eliminar a cegueira operacional. Um SOC — Centro de Operações de Segurança — é a torre de controle que monitora a rede 24 horas por dia. O gargalo do SOC tradicional é depender de triagem humana lenta.

Aqui está nosso primeiro produto de dados ao vivo: o SOC-sys. Ele acompanha entropia de pacotes, comportamento de rede e anomalias em tempo real, matando o ponto cego de trezentos e vinte e dois dias antes que o primeiro gigabyte deixe a plataforma.

**[SLIDE 08 & 09 · 6:15 — AXE-GUARD AO VIVO]**
Para conter uma crise sem parar a refinaria, o PetroShield compõe quatro camadas de tecnologias prontas de mercado — COTS — integradas em noventa dias e sem aprisionamento de fornecedor: MDM trava os óculos em modo quiosque; QR Code com biometria prende a sessão ao chip físico TPM 2.0; o Proxy DLP filtra a aplicação; e o SOC Agêntico orquestra a resposta.

No AXE-Guard ao vivo, vocês veem seis agentes autônomos em LangGraph cruzando a matriz MITRE ATT&CK para isolar movimentos laterais entre IT e OT/SCADA em menos de doze segundos.

**[SLIDE 10 & 11 · 8:00 — DLP L7 & FINANCE-CYBERSEC AO VIVO]**
O coração da prevenção é o nosso DLP — Prevenção contra Perda de Dados — operando como uma alfândega inteligente na Camada 7. Antes que qualquer comando chegue ao Enclave Privado de IA, o motor mascara segredos em quatorze milissegundos.

Aqui no Finance-CyberSec, com zero dados mockados e base auditada em Python: ao simular um comando citando a Plataforma P-74 e uma credencial, o proxy substitui instantaneamente por [ATIVO_RESTRITO] e [CREDENCIAL_BLOQUEADA], enquanto a Profit Matrix mostra ao CFO o risco financeiro protegido em tempo real.

**[SLIDE 12 & 13 · 9:45 — ORDEM DE GRANDEZA & LEAN CANVAS]**
Resumindo o salto de ordem de grandeza: reduzimos a detecção de 197 dias para 12 segundos, derrubamos a janela máxima de vazamento de 5,9 terabytes para apenas 4 megabytes e cortamos o custo por terabyte em 83,2%.

No Lean Canvas, o modelo comercial é B2B Enterprise recorrente por complexo operacional — unindo implantação em 90 dias com operação gerenciada de SOC Agêntico e DLP.

**[SLIDE 14 & 15 · 10:30 — VIABILIDADE CFO & INFRAESTRUTURA]**
Para um complexo-âncora da Petrobras — 180 óculos XR e quatro zonas críticas (Campos P-74, Santos P-93, REPLAN e REDUC) — processamos 43,92 terabytes por mês a R$ 9.563 por terabyte, contra R$ 56.922 de um SIEM legado: 83,2% mais barato.

Com setup de R$ 2,50 milhões e operação de R$ 420 mil por mês, o TCO em três anos é de R$ 18,86 milhões contra R$ 120 milhões em perdas esperadas evitadas. Lucro líquido de R$ 101 milhões, VPL de R$ 80,55 milhões, ROI realizado de 6,4 vezes e payback em 2,3 meses. Mesmo no cenário conservador — metade da frequência de ataques — o ROI ainda é de 2,39 vezes com payback em 6 meses.

**[SLIDE 19 & 16 · 11:40 — ROADMAP 90 DIAS & CTA 47×]**
Nosso Roadmap de 90 dias implanta tudo sem parar a produção: 30 dias de diagnóstico passivo, 30 dias de integração das quatro camadas e 30 dias de operação assistida com trilha LGPD e ANP.

Olhando exclusivamente para a exposição anual do primeiro ano — R$ 354 milhões protegidos frente a R$ 7,54 milhões de desembolso — entregamos 47 vezes de retorno sobre exposição.

**[SLIDE 16 · 12:30 — PLAY VÍDEO FINAL 2:00]**
De cento e noventa e sete dias para doze segundos. Encerro deixando vocês com dois minutos da nossa operação completa em ação.
*(PAUSA: 2m00s de vídeo)*

**[SLIDES 17, 18, 20 · 14:30 — FECHAMENTO Q&A]**
Muito obrigado pela atenção de toda a banca. Para qualquer aprofundamento técnico, arquitetural ou financeiro, deixei embarcados nos últimos slides o Grafo de Conhecimento Interativo, o Cybersec Archify System e a Documentação Viva completa. Estou à disposição para perguntas.
