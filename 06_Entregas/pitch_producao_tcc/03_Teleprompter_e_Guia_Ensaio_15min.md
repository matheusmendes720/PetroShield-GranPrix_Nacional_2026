# 03 — Teleprompter de Palco (Prosa Fluida · 15:00 Exatos)

> **Como usar:** Leia em voz alta no seu ritmo natural de conversa executiva (`135–140 pal/min`). Onde houver **`[PAUSA]`**, respire por 1 segundo e olhe para a banca.

---

### [0:00] ATO 0 — APRESENTAÇÃO & DLP AO VIVO
Bom dia a todos os membros da banca, professores e convidados. Muito obrigado pelo tempo de vocês hoje. Meu nome é Matheus, e nos últimos meses eu mergulhei em um problema que hoje tira o sono de diretores financeiros e chefes de segurança no setor de energia: como proteger dados estratégicos de infraestrutura crítica sem travar a operação de quem está na ponta. **[PAUSA]**

Antes de abrir qualquer slide teórico, eu quero fazer um teste ao vivo com vocês aqui na tela. **[CLIQUE NO DLP — 10s]** Reparem no cronômetro. Em exatamente **quatorze milissegundos**, o nosso motor **DLP** — que significa Prevenção contra Perda de Dados na Camada 7 — interceptou uma pergunta real citando a **Plataforma P-74** e uma credencial de acesso. Ele substituiu os segredos por `[ATIVO_RESTRITO]` e `[CREDENCIAL_BLOQUEADA]` e deixou o engenheiro receber a resposta normalmente.

E aqui eu já desmonto a primeira objeção que qualquer especialista de mercado levantaria. Um **firewall tradicional** funciona como uma **cancela de estacionamento**: ele só olha a placa do carro e sobe se o crachá for válido, sem nunca abrir o porta-malas. Já um **DLP comum** parece um fiscal rígido demais — bloqueia a fila inteira por qualquer palavra suspeita, gerando **quinze por cento de falsos positivos** que param o trabalho. O que vocês acabaram de ver é uma **alfândega inteligente**: ela lê o contexto, limpa o segredo em quatorze milissegundos e evita um vazamento que, no setor de óleo e gás, custa em média **cem milhões de reais**. **[PAUSA]**

---

### [1:15] ATO 1 — PROVA HISTÓRICA & CASOS DE BORDA
Agora, eu sei o que um conselho de administração — ou uma banca exigente — pergunta logo em seguida: essa conta se sustenta no mundo real, ou estamos exagerando o risco? Para responder sem achismo, nós fizemos a engenharia reversa dos maiores desastres cibernéticos da indústria.

Existe um dado que muda completamente a forma de enxergar esse mercado: **sessenta e dois por cento** das invasões no setor de energia não começam por uma falha direta na empresa-alvo. Elas entram pela **cadeia de suprimentos**. Pensem comigo: não adianta gastar milhões blindando a porta da frente de uma fortaleza se o **caminhão terceirizado da lavanderia** entra pelos fundos com crachá livre.

Olhem o rastro real disso. Em 2017, o ataque **NotPetya** entrou por uma atualização de software fiscal terceirizado e causou **trezentos milhões de dólares** de prejuízo apenas na Maersk — e **dez bilhões** no mundo. Dois anos depois, na **Norsk Hydro**, um simples e-mail de phishing saltou do escritório para cento e setenta plantas industriais, custando **setenta milhões de dólares**. Em 2020, a **SolarWinds** provou que até uma atualização legítima e assinada pode carregar um código malicioso escondido, atingindo dezoito mil organizações. E em 2021, a **Colonial Pipeline** parou o abastecimento de combustível nos Estados Unidos por seis dias inteiros por causa de uma única senha de **VPN** — rede privada virtual — sem segundo fator de autenticação. **[PAUSA]**

O padrão que une todos esses casos é brutal: deixar a rede de escritório, o **IT**, encostar na rede industrial **OT/SCADA** — que é o cérebro que comanda válvulas e turbinas — é como construir um prédio **sem porta corta-fogo** entre o almoxarifado e a sala de caldeiras.

---

### [2:55] ATO 2 — PRECEDENTE PETROBRAS & BACIA DE CAMPOS
E quando trazemos esse cenário para dentro de casa, na **Petrobras**, essa exposição deixa de ser teoria. Estamos falando de um ecossistema gigantesco onde ativos críticos como **Campos P-74**, **Santos P-93**, **REPLAN** e **REDUC** operam conectados a fornecedoras bilionárias como **Oceânica** e **OceanPact**.

Em novembro de 2025, na **Bacia de Campos**, isso aconteceu de verdade. A fornecedora geofísica **SA Exploration** sofreu um ataque de phishing e tinha a senha da VPN da Petrobras salva em texto claro. Durante **setenta e duas horas**, o grupo **Everest** extraiu **noventa gigabytes** de dados sísmicos 3D do pré-sal sem disparar um único alarme. Como? Imaginem que a empresa barrou caminhões na doca de carga, mas o invasor picou a planta secreta em milhares de tirinhas e despachou dentro de **envelopes lacrados de carta comercial comum**. Na prática técnica, isso é **DNS-over-HTTPS** — dados fatiados escondidos dentro de consultas normais e criptografadas de internet. O vazamento só foi descoberto **noventa dias** depois, na dark web, com impacto estimado entre **quinze e vinte e cinco milhões de dólares**. **[PAUSA]**

E agora, ao colocarmos **cento e oitenta óculos XR** de realidade estendida nas plataformas para dar produtividade aos engenheiros, nós multiplicamos exatamente essa superfície de ataque.

Antes de abrir o nosso motor de defesa rodando ao vivo aqui na tela, eu preparei um prólogo compacto de três minutos que amarra toda a jornada do PetroShield.

> **`[4:15 – 7:32] ▶ PLAY VÍDEO 1 (3:17) — RESPIRE E POSICIONE O SOC-SYS / AXE-GUARD`**

---

### [7:32] ATO 3 — SOC AI-NATIVE, RAG SELF-HEALING & 4 CAMADAS
Como vocês acabaram de ver, o maior inimigo da segurança corporativa não é apenas o ataque — é a paralisia cognitiva. Um **SOC** tradicional, que é o Centro de Operações de Segurança, recebe mais de dez mil alertas por dia. Afogados nesse ruído, times humanos levam em média **cento e noventa e sete dias** no mundo — e impressionantes **trezentos e vinte e dois dias** no Brasil — apenas para descobrir que foram invadidos. Enquanto ninguém vê, **cinco vírgula nove terabytes** vazam no escuro.

É exatamente para quebrar essa cegueira que nós desenhamos o **PetroShield** com o motor **AxeGuard**. **[NAVEGAR NO SOC-SYS / AXE-GUARD — 30s]** Em vez de um painel passivo, vocês estão vendo uma **torre de controle nativa em IA com memória fotográfica e piloto automático supervisionado**.

Aqui dentro, seis agentes autônomos em **LangGraph** cruzam a matriz **MITRE ATT&CK** — o mapa mundial de táticas de invasão — conectados a uma **base de conhecimento compartilhada em RAG** com os operadores humanos. O grande salto arquitetural é a **antifragilidade**: toda vez que um analista valida ou corrige um alerta, o sistema faz **self-healing** — ele grava a lição de volta na memória vetorial, recalibra o DLP e derruba os falsos positivos para **menos de cinco por cento**. Na prática, a inteligência artificial resolve **oitenta por cento** das ocorrências sozinha e escala os **vinte por cento** críticos para o **olhar crítico humano** aprovar. Com isso, o tempo de detecção cai de **cento e noventa e sete dias para doze segundos**, e a janela de vazamento despenca de **cinco vírgula nove terabytes para apenas quatro megabytes**. **[PAUSA]**

E o melhor: entregamos tudo isso sem precisar trocar a rede da refinaria, apoiados em **quatro camadas COTS** — tecnologias prontas de mercado, sem aprisionamento de fornecedor. Travamos os óculos em modo quiosque com **MDM**, criamos uma **portaria biométrica por QR Code** presa ao **chip físico TPM 2.0**, colocamos nossa **alfândega Proxy DLP L7** em quatorze milissegundos e enviamos apenas dados limpos para um **Enclave Privado de IA**, com zero retenção para treinamento.

---

### [10:15] ATO 4 — FECHAMENTO NA PÁGINA FINANCEIRA
Agora, eu quero fechar todos os ganchos que abrimos até aqui na tela que realmente decide o voto de um conselho de administração: a nossa **página financeira auditada em Python**, sem um único dado fictício. **[MOSTRAR CURVA 36M & UNIT ECONOMICS — 15s]** Aqui, a cibersegurança deixa de ser um centro de custo de TI e vira uma **apólice de seguro com retorno positivo**.

Olhem primeiro para a conta de infraestrutura. Para proteger os cento e oitenta óculos XR e as quatro zonas críticas — **P-74, P-93, REPLAN e REDUC** — nós processamos **quarenta e três vírgula noventa e dois terabytes por mês**. Um **SIEM** tradicional cobra por volume bruto armazenado: **cinquenta e seis mil novecentos e vinte e dois reais por terabyte**. Como nossa arquitetura filtra o ruído na borda, entregamos o mesmo volume por **nove mil quinhentos e sessenta e três reais por terabyte** — **oitenta e três vírgula dois por cento mais barato**. **[PAUSA]**

Quando levamos isso para o horizonte de três anos, o setup inicial de **dois vírgula cinco milhões** somado à operação mensal de **quatrocentos e vinte mil reais** gera um **TCO** — custo total de propriedade — de **dezoito vírgula oitenta e seis milhões**, contra **cento e vinte milhões** em perdas esperadas evitadas. O resultado é um **VPL** a doze por cento ao ano de **oitenta vírgula cinquenta e cinco milhões**, um **ROI realizado de seis vírgula quatro vezes** e **payback em dois vírgula três meses**.

E para cortar pela raiz qualquer ceticismo de borda: mesmo rodando um **cenário conservador**, cortando a frequência de ataques pela metade, o **ROI ainda fica em dois vírgula trinta e nove vezes** com payback em **seis meses** — e bastam **menos de quatro horas** de parada evitada para pagar o primeiro ano inteiro. Separadamente, olhando a exposição anual de **trezentos e cinquenta e quatro milhões** no Ano 1, o retorno sobre exposição chega a **quarenta e sete vezes** — tudo implantado em **noventa dias**, com tap passivo e **zero parada operacional**. **[PAUSA]**

### [12:02] ATO 4.2 — SHOWCASE RÁPIDO (TECH DOCS · ARCHIFY · PITCH GRAPH + /DOCS · 35s)
E para fechar mostrando a maturidade de engenharia por trás desse roadmap de noventa dias: **[3 PÁG TECH DOCS — 15s]** deixamos documentado no nosso portal **petroshield-tech-docs** o Design System, a curva de complexidade na implantação e o dimensionamento real para **43,92 terabytes por mês**; **[2 PÁG ARCHIFY — 10s]** no **Archify**, a topologia completa da nossa defesa; **[SLIDE DUPLO: PITCH GRAPH + /DOCS — 10s]** e aqui no último slide, o **Pitch Knowledge Graph** ao lado da nossa **Documentação Viva (`/docs/`)**, conectando cada caso real à arquitetura e ao modelo financeiro. **[PAUSA]**

De cento e noventa e sete dias para doze segundos. Eu encerro minha fala deixando vocês com dois minutos da nossa operação completa em ação.

> **`[12:37 – 14:37] ▶ PLAY VÍDEO 2 (2:00)`**

### [14:37] ENCERRAMENTO
Muito obrigado pela atenção de toda a banca. Toda a arquitetura, o modelo financeiro em Python e a documentação viva estão abertos aqui para qualquer pergunta. Estou à disposição.
