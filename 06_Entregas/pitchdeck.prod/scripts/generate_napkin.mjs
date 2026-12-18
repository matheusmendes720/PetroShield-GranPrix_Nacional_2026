/**
 * Napkin.ai CLI Generator for PetroShield pitchdeck.prod/
 * Usage: $env:NAPKIN_API_KEY="sk-..."; node scripts/generate_napkin.mjs
 */
import fs from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const API_KEY = process.env.NAPKIN_API_KEY;
if (!API_KEY) {
  console.error('Missing NAPKIN_API_KEY environment variable.');
  process.exit(1);
}

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const OUT_DIR = path.resolve(__dirname, '../assets/napkin');

const VISUALS = [
  {
    file: 'slide01_cancela_vs_alfandega.png',
    content:
      'Comparação direta em 2 colunas: (1) Cancela Burra: bloqueia tudo, alto falso positivo, trava a operação. vs. (2) Alfândega Inteligente (Proxy DLP L7): inspeção semântica em 14ms, mascara P-74 em [ATIVO_RESTRITO], menos de 5% de falsos positivos.',
    context: 'Slide executivo minimalista de cibersegurança industrial (PetroShield) em fundo escuro verde-petróleo. Estilo limpo, poucos rótulos, leitura em 1 segundo.',
  },
  {
    file: 'slide02_porta_sem_cortafogo_it_ot.png',
    content:
      'Fluxo horizontal de 3 etapas: 62% Ataque via Supply Chain (Terceiros) → Movimento Lateral Silencioso na Rede Corporativa (IT) → Porta Sem Corta-Fogo → Paralisação da Operação Industrial Crítica (OT / Energia).',
    context: 'Diagrama horizontal minimalista para slide executivo em fundo escuro verde-petróleo sobre impacto IT para OT.',
  },
  {
    file: 'slide03_envelopes_lacrados_doh.png',
    content:
      'Analogia visual em 3 passos: Dado Sísmico Pré-Sal (90 GB em 72h) → Envelope Lacrado via DNS-over-HTTPS (DoH) → Firewall Clássico Cego (vê o tráfego sair mas não lê o conteúdo).',
    context: 'Micro-diagrama horizontal limpo em fundo escuro verde-petróleo para explicar exfiltração via DoH em 1 segundo.',
  },
  {
    file: 'slide05_torre_ai_native_80_20.png',
    content:
      'Fluxo horizontal de 3 blocos: 80% Triagem Autônoma IA (RAG self-healing) → 20% Decisão Crítica HITL (Humano no Comando) → Resultado: 12 segundos de MTTD (vs 197d Global / 322d BR).',
    context: 'Micro-diagrama executivo minimalista em fundo escuro verde-petróleo para cibersegurança AI-Native.',
  },
  {
    file: 'slide08_apolice_retorno_positivo.png',
    content:
      'Equação visual de valor financeiro em 3 etapas: Investimento TCO 3 Anos (R$ 18,86M) → Perda Evitada EAL (R$ 120M) → Retorno Líquido Positivo (VPL R$ 80,55M | ROI 6,4x | Payback 2,3 meses).',
    context: 'Diagrama financeiro minimalista estilo executivo CFO em fundo escuro verde-petróleo.',
  },
  {
    file: 'slide13_sintese_petroshield.png',
    content:
      '3 pilares convergindo para Resiliência Operacional: (1) 14ms Proxy DLP L7 · (2) 12s MTTD SOC AI-Native · (3) VPL R$ 80,55M (-83,2% custo/TB).',
    context: 'Diagrama de encerramento limpo e memorável em fundo escuro verde-petróleo para banca de TCC.',
  },
];

async function sleep(ms) {
  return new Promise((r) => setTimeout(r, ms));
}

async function generateOne(item) {
  const outPath = path.join(OUT_DIR, item.file);
  try {
    await fs.access(outPath);
    console.log(`  ↷ Skipping existing ${item.file}`);
    return;
  } catch {}
  console.log(`→ Requesting Napkin PNG: ${item.file}`);
  const res = await fetch('https://api.napkin.ai/v1/visual', {
    method: 'POST',
    headers: {
      Authorization: `Bearer ${API_KEY}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      format: 'png',
      content: item.content,
      context: item.context,
      language: 'pt-BR',
      number_of_visuals: 1,
      transparent_background: true,
      inverted_color: true,
    }),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`POST /v1/visual failed (${res.status}): ${errText}`);
  }

  const job = await res.json();
  const id = job.id;
  console.log(`  Job ID: ${id} (status: ${job.status})`);

  let statusData = job;
  for (let attempt = 0; attempt < 30; attempt++) {
    if (statusData.status === 'completed') break;
    if (statusData.status === 'failed') {
      throw new Error(`Napkin job ${id} failed: ${JSON.stringify(statusData)}`);
    }
    await sleep(2500);
    const sRes = await fetch(`https://api.napkin.ai/v1/visual/${id}/status`, {
      headers: { Authorization: `Bearer ${API_KEY}` },
    });
    if (!sRes.ok) {
      throw new Error(`GET status failed (${sRes.status}): ${await sRes.text()}`);
    }
    statusData = await sRes.json();
    console.log(`  [${attempt + 1}] status: ${statusData.status}`);
  }

  if (statusData.status !== 'completed' || !statusData.generated_files?.length) {
    throw new Error(`Job ${id} did not complete with files: ${JSON.stringify(statusData)}`);
  }

  const fileUrl = statusData.generated_files[0].url;
  const fRes = await fetch(fileUrl, {
    headers: { Authorization: `Bearer ${API_KEY}` },
  });
  if (!fRes.ok) {
    throw new Error(`Download failed (${fRes.status}): ${await fRes.text()}`);
  }

  const buf = Buffer.from(await fRes.arrayBuffer());
  await fs.writeFile(outPath, buf);
  console.log(`  ✓ Saved ${outPath} (${buf.length} bytes)`);
}

async function main() {
  await fs.mkdir(OUT_DIR, { recursive: true });
  for (const item of VISUALS) {
    await generateOne(item);
  }
  console.log('All Napkin SVGs generated successfully!');
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
