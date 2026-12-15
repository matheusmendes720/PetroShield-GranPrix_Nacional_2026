# 01 — Roteiro Master 10:00 Min (YouTube, Portfólio & Renderização TTS / Hyperframes)

> **Alvo:** ~1.350 palavras faladas (~2,3 pal/s ≈ 10 min com pausas e 4 inserções ao vivo).  
> **Estrutura:** Contexto Global (países & grupos) → Engenharia Reversa Bacia de Campos → **Momento Iframe 1 (`Hub + SOC-sys`)** → Arquitetura 4 Camadas + SOC Agêntico → **Momento Iframe 2 (`AXE-Guard`)** → **Momento Iframe 3 (`Finance-CyberSec` 3 Abas CTO)** → Lean Canvas, Riscos, Roadmap → **Momento Iframe 4 (`Live Docs`)**.

---

### [0:00 – 1:15] Bloco 1 · Prólogo Global: O Campo de Batalha e os Atacantes (Slides 1, 2, 4)

Cento e noventa e sete dias. Segundo o relatório global da IBM, esse é o tempo médio que uma organização leva apenas para descobrir que foi invadida. No Brasil, esse número sobe para trezentos e vinte e dois dias. Enquanto o relógio corre no escuro, o invasor não está esperando: ele está mapeando redes, copiando segredos e preparando o golpe.

Para entender o tamanho do risco que estamos resolvendo hoje com o **PetroShield** e seu motor autônomo **AxeGuard**, precisamos olhar para a anatomia real dos maiores ataques industriais do mundo. Na infraestrutura crítica de energia e indústria, sessenta e dois por cento das violações não começam por uma falha direta na empresa-alvo, mas pela porta de um fornecedor confiável.

Olhem para a geopolítica recente: em 2017, o grupo **Sandworm**, ligado à inteligência militar da Rússia, comprometeu uma atualização fiscal no software M.E.Doc e lançou o **NotPetya**, causando trezentos milhões de dólares de prejuízo apenas na gigante marítima Maersk e mais de dez bilhões de dólares no mundo. Em 2020, o grupo russo **APT29** invadiu a cadeia de build da **SolarWinds**, contaminando dezoito mil organizações e gerando mais de cem milhões de dólares em custos diretos e queda de até quarenta por cento em valor de mercado. Em 2019, o ransomware **LockerGoga** atingiu a **Norsk Hydro**, na Noruega, custando mais de setenta milhões de dólares e derrubando oito por cento de suas ações. Em 2021, nos Estados Unidos, o grupo **DarkSide** paralisou a **Colonial Pipeline** por seis dias inteiros com uma única credencial de **VPN** — rede privada virtual — antiga e sem segundo fator de autenticação, exigindo cinco milhões de dólares de resgate e provocando desabastecimento de combustível. E em 2023, o grupo **Cl0p** explorou uma falha no **MOVEit**, atingindo mais de duas mil e setecentas empresas, incluindo a Shell.

Todas essas empresas poderiam ter evitado o colapso com três travas simples que faltavam: autenticação presa ao dispositivo físico, inspeção inteligente de dados na camada de aplicação e isolamento rigoroso entre a rede de escritório e a rede industrial.

---

### [1:15 – 2:45] Bloco 2 · Engenharia Reversa: Bacia de Campos & Vulnerabilidades Petrobras (Slides 5, 6)

Agora tragam esse mesmo filme para o Brasil, em novembro de 2025, na Bacia de Campos, berço da engenharia offshore nacional. A fornecedora norte-americana de serviços geofísicos **SA Exploration** sofreu um ataque de phishing contra seu administrador de TI. Dentro do servidor de arquivos da fornecedora, havia um documento em texto claro com a senha da **VPN** da Petrobras, compartilhada entre doze funcionários e sem autenticação multifator individual.

O grupo de ransomware **Everest** usou essa credencial legítima, entrou pela porta da frente em uma **API** — interface de conexão — legada sem cerca geográfica e disparou um script automatizado. Em setenta e duas horas, a uma taxa de um vírgula vinte e cinco gigabytes por hora, noventa gigabytes de dados estratégicos do pré-sal — mapas de reservatórios, sísmica 3D e coordenadas de posicionamento — saíram disfarçados por **DNS-over-HTTPS**, um túnel que esconde tráfego malicioso dentro de consultas normais de internet, rumo a um servidor na Moldávia. O incidente só foi descoberto noventa dias depois, na dark web, com impacto modelado entre quinze e vinte e cinco milhões de dólares e queda imediata de um vírgula dois por cento nas ações da **PETR4** no dia do anúncio.

E o cenário na Petrobras não para aí: fornecedoras críticas de bilhões de reais como a **Oceânica Engenharia**, de quatro vírgula dois bilhões, e a **OceanPact**, de três vírgula dois bilhões com mais de oitenta embarcações, enfrentam exatamente os mesmos vetores de proxy reverso clandestino e tokens expostos em servidores marítimos. Somem a isso ameaças ativas de 2026 como o grupo iraniano **MuddyWater**, focado em controladores industriais **PLC**, o **Storm-1175** na América Latina e o **CrystalX RAT**, que rouba códigos QR de autenticação.

---

### [2:45 – 3:45] Bloco 3 · Inserção 1: Hub Central + SOC-sys em Tempo Real (Iframe 1)

Vejam agora ao vivo no nosso primeiro módulo integrado: aqui está o **PetroShield Unified Hub**, nossa central de comando que conecta três aplicações especializadas em tempo real. Ao clicarmos no **SOC-sys**, vocês observam o nosso **SOC** — o Centro de Operações de Segurança — monitorando a entropia de pacotes, o tráfego de rede e o ciclo de vida operacional em oito estágios. É essa visibilidade contínua que transforma um ponto cego de trezentos e vinte e dois dias em consciência situacional instantânea antes que qualquer dado deixe a refinaria ou a plataforma.

---

### [3:45 – 5:25] Bloco 4 · O Paradoxo XR & O Mecanismo Físico-Virtual em 4 Camadas + SOC Agêntico (Slides 3, 7, 8, 9, 10, 11)

Esse desafio fica ainda mais urgente quando colocamos óculos **XR** — de realidade estendida, como HoloLens e RealWear — na cabeça dos engenheiros em campo. O óculos dá mãos livres e instrução por inteligência artificial em tempo real, mas cria cinco superfícies novas de ataque: cadeia de suprimentos, instalação clandestina de aplicativos, roubo de senha digitada no ar, vazamento por voz e sobrecarga de alertas humanos.

Para resolver isso sem reinventar a roda, o PetroShield compõe quatro camadas de tecnologias prontas de mercado, chamadas **COTS**, integradas em noventa dias sem aprisionamento de fornecedor:

Na **Camada 1**, no mundo físico do aparelho, o **MDM** — controle remoto corporativo — trava os óculos em modo quiosque e exige lista criptográfica de componentes, o **SBOM**, impedindo aplicativos clandestinos.

Na **Camada 2**, na identidade, eliminamos senhas digitadas no ar com **OAuth 2.0 Device Flow**: o óculos exibe um **QR Code** único, o engenheiro aprova com biometria no celular e o token de sessão de quinze minutos fica preso ao **chip TPM 2.0** — o selo físico na placa do óculos. Se um malware copiar o token, ele não funciona em nenhum outro aparelho.

Na **Camada 3**, na aplicação, colocamos nosso **Proxy DLP** — nossa alfândega inteligente de prevenção contra perda de dados. Quando o engenheiro pergunta por voz sobre a **Plataforma P-74**, o **poço Tupi** ou fala uma senha, nosso motor em **FastAPI** com expressões regulares e processamento de linguagem natural substitui o segredo por `[ATIVO_RESTRITO]` e `[CREDENCIAL_BLOQUEADA]` em quatorze milissegundos, antes de o texto sair.

Na **Camada 4**, o dado já limpo vai apenas para um **Enclave Privado** em rede isolada, com contrato que proíbe o uso dos dados para treinamento de modelos externos.

E tudo isso é vigiado pelo nosso **SOC Agêntico** em **LangGraph** — que vocês veem no diagrama agora — com seis agentes especializados que separam a rede **IT** de escritório da rede **OT** industrial **SCADA**, responsável por válvulas e turbinas, cruzando a matriz **MITRE**, o mapa mundial de táticas de ataque, para isolar ameaças em **doze segundos**.

---

### [5:25 – 6:10] Bloco 5 · Inserção 2: AXE-Guard Shell & Logs dos Agentes Autônomos (Iframe 2)

Olhem o motor por trás desse diagrama rodando ao vivo no **AXE-Guard Multi-Agent Shell**. À esquerda, vocês acompanham o fluxo de orquestração dos agentes **Supervisor**, **Edge_DLP**, **Threat_Hunter**, **RAG_Intel**, **Recovery_Engine** e **CLevel_Reporter** caçando anomalias em portas industriais como Modbus e verificando integridade de controladores **PLC**. À direita, a tradução imediata para a diretoria: cada ameaça neutralizada aparece mapeada na matriz MITRE e convertida em horas de parada evitadas e capital protegido.

---

### [6:10 – 8:20] Bloco 6 · Inserção 3: PetroShield Finance-CyberSec — 3 Abas de Visão CTO (Iframe 3)

Agora vamos à pergunta que todo **CTO** e diretor financeiro faz: como a tecnologia se paga diante do volume real de dados da Petrobras? Desenhamos o **PetroShield Finance-CyberSec** em três abas executivas sem nenhum dado fictício — tudo calculado em nosso modelo auditável em Python:

Na **Aba 1 — Financeira e Perdas Evitadas**, mostramos a curva de trinta e seis meses: em azul, nosso **TCO** — custo total de propriedade em três anos — de **dezoito vírgula oitenta e seis milhões de reais**, ou **três vírgula setenta e sete milhões de dólares**. Em verde, as perdas esperadas evitadas no cenário base: **cento e vinte milhões de reais**, gerando um benefício líquido de **cento e um vírgula um milhões**, **VPL** — valor presente líquido — de **oitenta vírgula cinquenta e cinco milhões**, **ROI de seis vírgula quatro vezes** e **payback em dois vírgula três meses**. Apenas um incidente evitado já paga o investimento do primeiro ano em trinta e sete dias.

Na **Aba 2 — Negócio, Cadeia de Valor e XR**, conectamos toda a logística: desde as dez mil empresas fornecedoras até as quatro zonas críticas — Campos **P-74**, Santos **FPSO P-93**, **REPLAN** e **REDUC** — e a frota de **cento e oitenta óculos XR**. Ao testarmos o sandbox ao vivo com um prompt da **P-74**, o proxy mascara o segredo na hora e atualiza o risco evitado no mapa geográfico.

Na **Aba 3 — Infraestrutura IT e Contabilidade**, abrimos a conta transparente de engenharia: setup inicial de **dois vírgula cinco milhões de reais** e operação mensal de **quatrocentos e vinte mil reais**, processando **quarenta e três vírgula noventa e dois terabytes por mês** — quinhentos e vinte e sete terabytes por ano — ao custo unitário de **nove mil quinhentos e sessenta e três reais por terabyte**. Isso é **oitenta e três vírgula dois por cento mais barato** do que ferramentas **SIEM** legadas que custam trinta milhões de reais por ano e não enxergam contexto semântico em óculos XR.

---

### [8:20 – 10:00] Bloco 7 · Plot-Twist Econômico, Lean Canvas, Riscos, Roadmap & Documentação Viva (Slides 12–22 + Iframe 4)

E aqui está a virada econômica no **Lean Model Canvas**: a janela média de cento e noventa e sete dias a um vírgula vinte e cinco gigabytes por hora significa deixar **cinco vírgula nove terabytes** expostos por incidente. Com o PetroShield, essa janela cai para **quatro vírgula dezessete megabytes** em doze segundos — um **ROI de exposição anual de quarenta e sete vezes** no primeiro ano.

Somos transparentes também quanto aos riscos e expectativas: a fronteira de equilíbrio exige perda anual esperada acima de seis vírgula vinte e nove milhões de reais, e tecnologias de software não substituem inspeção física se um chip vier adulterado de fábrica — por isso o proxy de rede vigia o egresso mesmo quando o endpoint é hostil. Nosso **Roadmap de noventa dias** começa com diagnóstico e modelagem de ameaças em trinta dias, implantação das quatro camadas na nuvem Petrobras aos sessenta, operação auditada aos setenta e cinco e escala horizontal para toda a frota aos noventa dias.

Por fim, no nosso último slide, entregamos nossa **Documentação Viva de Negócio e Tecnologia** publicada no portal `/docs/`, com índice completo de arquitetura, economia de dados e referências acadêmicas verificadas. Do Brasil para a fronteira da soberania energética: de **cento e noventa e sete dias para doze segundos**. Muito obrigado.
