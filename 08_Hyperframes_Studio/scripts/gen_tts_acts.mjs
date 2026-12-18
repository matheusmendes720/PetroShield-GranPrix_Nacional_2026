import fs from 'node:fs';
import path from 'node:path';

const outDir = 'C:/Users/mathe/code_space/work/PetroShield-GranPrix_Nacional_2026/08_Hyperframes_Studio/audio';
fs.mkdirSync(outDir, { recursive: true });

const voiceId = 'nPczCjzI2devNBz1zQrb'; // Brian — confident masculine neural voice
const apiKey = process.env.EL_KEY;
if (!apiKey) {
  console.error('Missing EL_KEY env var');
  process.exit(1);
}

const acts = [
  {
    name: 'act1_dor.mp3',
    text: 'No Brasil, uma invasão cibernética leva em média trezentos e vinte e dois dias para ser descoberta. Hoje, dados estratégicos vazam silenciosamente por celulares, tablets e óculos XR offshore. Enquanto o mercado global demora cento e noventa e sete dias para reagir, cada segundo aberto multiplica o prejuízo operacional. Ao longo de toda a cadeia logística costeira, plataformas, navios e terminais operam interconectados — e basta um elo vulnerável para comprometer toda a operação. Foi assim no NotPetya, na Colonial Pipeline, no MOVEit e na Bacia de Campos, onde noventa gigabytes sísmicos vazaram em setenta e duas horas. O perímetro tradicional se dissolveu: dispositivos móveis, vestíveis de realidade estendida, fornecedores e APIs criaram quatro vetores invisíveis na borda.'
  },
  {
    name: 'act2_virada.mp3',
    text: 'Para eliminar essa cegueira, nasce o PetroShield. Do mar à sede, nosso SOC — Centro de Operações de Segurança — e o PAM auditam cada acesso privilegiado em tempo real. Substituímos vulnerabilidades legadas por antifragilidade: saímos de VPNs estáticas e cegueira operacional para resposta autônoma em doze segundos. Nossa arquitetura Zero-Trust fecha seis camadas: MDM em modo quiosque, chip físico TPM, OAuth, proxy DLP, PAM e isolamento SCADA. Da refinaria às válvulas industriais, cada pacote atravessa inspeção contínua sem jamais interromper a produção de óleo e gás. Tudo isso com implantação completa em noventa dias e retorno de quarenta e sete vezes sobre a exposição financeira já no primeiro ano.'
  },
  {
    name: 'act3_mecanismo.mp3',
    text: 'Por baixo do painel, nossa inteligência opera em tempo real sobre toda a cadeia de valor, conectando telemetria offshore, dispositivos de campo e governança corporativa em um único ecossistema blindado. Seis agentes de IA em subgrafos LangGraph ingerem, correlacionam sinais fracos e acionam playbooks autônomos com DLP agêntico em sandbox. É o duplo escudo do PetroShield em ação: o SOC trava a intrusão enquanto o Axe-Guard neutraliza qualquer tentativa de exfiltração. E a matemática comprova com zero dados mockados: dezoito vírgula oitenta e seis milhões em três anos contra cento e vinte milhões evitados — ROI de seis vírgula quatro vezes. Com valor presente líquido de oitenta vírgula cinquenta e cinco milhões e payback em apenas dois vírgula três meses, segurança deixa de ser custo e vira proteção direta de caixa. Processamos quarenta e três vírgula noventa e dois terabytes por mês em infraestrutura real — oitenta e três por cento mais barato que um SIEM legado.'
  },
  {
    name: 'act4_fechamento.mp3',
    text: 'De cento e noventa e sete dias para doze segundos. Defesa autônoma, governança auditável e soberania cibernética para a maior petrolífera do Brasil. PetroShield: proteção de ponta a ponta para a energia nacional. A seguir, vamos explorar nossa plataforma ao vivo.'
  }
];

for (const a of acts) {
  const res = await fetch(`https://api.elevenlabs.io/v1/text-to-speech/${voiceId}?output_format=mp3_44100_128`, {
    method: 'POST',
    headers: {
      'xi-api-key': apiKey,
      'Content-Type': 'application/json',
      'Accept': 'audio/mpeg'
    },
    body: JSON.stringify({
      text: a.text,
      model_id: 'eleven_v3',
      voice_settings: { stability: 0.5, similarity_boost: 0.78 }
    })
  });
  if (!res.ok) {
    console.error('ERR', a.name, res.status, await res.text());
    process.exit(1);
  }
  const buf = Buffer.from(await res.arrayBuffer());
  const outPath = path.join(outDir, a.name);
  fs.writeFileSync(outPath, buf);
  console.log('OK', a.name, buf.length, 'bytes');
}
