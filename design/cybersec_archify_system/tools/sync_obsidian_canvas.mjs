import fs from 'node:fs';
import LZString from 'lz-string';

const TARGET_FILE =
  process.env.OBSIDIAN_CANVAS_FILE ||
  'G:\\Other computers\\My Laptop\\notas_estudo\\Excalidraw\\Drawing 2026-12-16 10.45.44.excalidraw.md';

const MANAGED_BY = 'archify_overview_sync';
const VERSION = 'v1.0';

let seedCounter = 1001;
const nextSeed = () => (seedCounter += 17);

function baseProps(id, type, x, y, width, height, extra = {}) {
  return {
    id,
    type,
    x,
    y,
    width,
    height,
    angle: 0,
    strokeColor: '#e2e8f0',
    backgroundColor: 'transparent',
    fillStyle: 'solid',
    strokeWidth: 2,
    strokeStyle: 'solid',
    roughness: 0,
    opacity: 100,
    groupIds: [],
    frameId: null,
    index: null,
    roundness: { type: 3 },
    seed: nextSeed(),
    version: 1,
    versionNonce: nextSeed(),
    isDeleted: false,
    boundElements: [],
    updated: Date.now(),
    link: null,
    locked: false,
    customData: { managedBy: MANAGED_BY },
    ...extra,
  };
}

function makeText(id, x, y, text, opts = {}) {
  const fontSize = opts.fontSize || 16;
  const lineHeight = opts.lineHeight || 1.3;
  const lines = text.split('\n');
  const maxLen = Math.max(...lines.map((l) => l.length));
  const width = opts.width || Math.max(120, Math.round(maxLen * fontSize * 0.56));
  const height = opts.height || Math.round(lines.length * fontSize * lineHeight);
  return baseProps(id, 'text', x, y, width, height, {
    roundness: null,
    strokeColor: opts.color || '#f1f5f9',
    text,
    originalText: text,
    autoResize: true,
    fontSize,
    fontFamily: opts.fontFamily || 2, // Helvetica / sans-serif
    textAlign: opts.textAlign || 'left',
    verticalAlign: opts.verticalAlign || 'top',
    containerId: null,
    lineHeight,
  });
}

function makeCard(idPrefix, x, y, w, h, title, body, colors = {}) {
  const stroke = colors.stroke || '#06b6d4';
  const bg = colors.bg || '#0b1221';
  const titleColor = colors.titleColor || stroke;
  const bodyColor = colors.bodyColor || '#cbd5e1';

  const rect = baseProps(`${idPrefix}-box`, 'rectangle', x, y, w, h, {
    strokeColor: stroke,
    backgroundColor: bg,
    strokeWidth: 2,
  });

  const titleEl = makeText(`${idPrefix}-title`, x + 18, y + 14, title, {
    fontSize: 18,
    color: titleColor,
    width: w - 36,
  });

  const bodyEl = makeText(`${idPrefix}-body`, x + 18, y + 48, body, {
    fontSize: 14,
    color: bodyColor,
    width: w - 36,
  });

  return [rect, titleEl, bodyEl];
}

function makeArrow(id, x1, y1, x2, y2, strokeColor = '#94a3b8', strokeStyle = 'solid') {
  const dx = x2 - x1;
  const dy = y2 - y1;
  return baseProps(id, 'arrow', x1, y1, Math.abs(dx), Math.abs(dy), {
    strokeColor,
    strokeStyle,
    strokeWidth: 2,
    roundness: { type: 2 },
    points: [
      [0, 0],
      [dx, dy],
    ],
    lastCommittedPoint: null,
    startBinding: null,
    endBinding: null,
    startArrowhead: null,
    endArrowhead: 'arrow',
  });
}

function buildArchifyPanorama(startX, startY) {
  const els = [];
  const nowStr = new Date().toISOString().slice(0, 16).replace('T', ' ');

  // 0. Outer Container Banner
  const totalW = 2480;
  els.push(
    baseProps('archify-sync-backdrop', 'rectangle', startX - 30, startY - 30, totalW + 60, 1290, {
      strokeColor: '#1e2d4a',
      backgroundColor: '#050811',
      strokeWidth: 2,
      strokeStyle: 'dashed',
    })
  );

  // 1. Header Control Bar
  els.push(
    ...makeCard(
      'archify-sync-header',
      startX,
      startY,
      totalW,
      125,
      `PETROSHIELD — PANORAMA UNIFICADO ARCHIFY 3D & SCAFFOLDING DE PRODUÇÃO (${VERSION})`,
      `Visão de cima do tabuleiro (posicionado abaixo da Raia 4, sem alterar nenhuma raia anterior)  |  Sync: ${nowStr}\n` +
        `Inventário: 111 arquivos sincronizados (design/cybersec_archify_system == pitch_deck/assets/prototypes)  |  6 rotas Netlify: /constelacao · /area1 · /area2 · /stage · /membranas · /sistema-nervoso`,
      { stroke: '#06b6d4', bg: '#0b1221', titleColor: '#38bdf8', bodyColor: '#cbd5e1' }
    )
  );

  // 2. ROW 1: Pipeline de Origem -> Specs -> Renders -> Hub de Produção
  const r1Y = startY + 165;
  els.push(
    makeText('archify-sync-r1-label', startX, r1Y - 32, 'BLOCO A — ARQUITETURA DE ARTEFATOS: FONTES → SPECS → RENDERS → HUB DE PRODUÇÃO', {
      fontSize: 16,
      color: '#94a3b8',
    })
  );

  const colW = 580;
  const colGap = 53;
  const r1H = 290;

  const row1Cards = [
    {
      id: 'archify-sync-col1',
      title: '1. Fontes Blueprint TS (54 arquivos)',
      body:
        '• blueprint_constelacao_unificada_ptbr/ (24 arq)\n' +
        '   Fusão 5 setores: Membranas + Espinha + Agentes + SOC + Real\n' +
        '• blueprint_artifact1_membranas/ (8 arq)\n' +
        '   Membrana Externa, DLP/LGPD, Espinha ETL, Córtex Vetorial\n' +
        '• blueprint_artifact2_sistema_nervoso/ (10 arq)\n' +
        '   Sinapses DLP, Gânglios SOC L1/L2/L3, Reflexo Ativo\n' +
        '• blueprint_src/ (12 arq) — Blueprint macro original',
      colors: { stroke: '#3b82f6', bg: '#0b1221', titleColor: '#60a5fa' },
    },
    {
      id: 'archify-sync-col2',
      title: '2. Specs Candidatas Archify (3 JSONs)',
      body:
        '• area1_data_agentic_classification.architecture.json\n' +
        '   Schema v1 | profile: showcase | 7 componentes + 2 fronteiras\n' +
        '• area2_dls_soc_active_treatment.workflow.json\n' +
        '   Schema v2 | preset: signal-flow | animation: trace\n' +
        '   4 raias (DLP, SOC, Reflexo Ativo, Fechamento)\n' +
        '• artifact2_sistema_nervoso.choreography.json\n' +
        '   Stage animado 5 passos unindo Área 1 → Área 2',
      colors: { stroke: '#6366f1', bg: '#0b1221', titleColor: '#818cf8' },
    },
    {
      id: 'archify-sync-col3',
      title: '3. Renders Interativos (8 HTMLs + 5 Análises)',
      body:
        '• /constelacao → constelacao_3d_unificada_ptbr.html (433 KB)\n' +
        '• /area1 → area1_data_agentic_classification.html (923 KB)\n' +
        '• /area2 → area2_dls_soc_active_treatment.html (922 KB)\n' +
        '• /stage → artifact2_sistema_nervoso_animated_stage.html (396 KB)\n' +
        '• /membranas & /sistema-nervoso → Star Maps 3D\n' +
        '• + real_codebase_star_map_3d.html (AXE-Guard real)',
      colors: { stroke: '#8b5cf6', bg: '#0b1221', titleColor: '#a78bfa' },
    },
    {
      id: 'archify-sync-col4',
      title: '4. Hub, Deploy & Espelho Pitch Deck',
      body:
        '• index.html — Hub 3-cards (PT-BR, 100% offline)\n' +
        '   Atalhos de teclado [1] Constelação [2] Área 1 [3] Área 2\n' +
        '• netlify.toml + _redirects — 6 rotas limpas (status 200)\n' +
        '• DESIGN_SYSTEM_TWO_AREAS.md — Spec de tokens e gramática\n' +
        '• Espelho sincronizado (111/111 arquivos):\n' +
        '   06_Entregas/pitch_deck/assets/prototypes/cybersec_archify_system',
      colors: { stroke: '#10b981', bg: '#0b1221', titleColor: '#34d399' },
    },
  ];

  row1Cards.forEach((c, idx) => {
    const cx = startX + idx * (colW + colGap);
    els.push(...makeCard(c.id, cx, r1Y, colW, r1H, c.title, c.body, c.colors));
    if (idx < row1Cards.length - 1) {
      els.push(
        makeArrow(
          `archify-sync-r1-arrow-${idx}`,
          cx + colW + 4,
          r1Y + r1H / 2,
          cx + colW + colGap - 4,
          r1Y + r1H / 2,
          '#38bdf8'
        )
      );
    }
  });

  // 3. ROW 2: Como as Peças se Conectam — Espectro de 6 Camadas (Área 1 -> Área 2 -> Imunidade)
  const r2Y = r1Y + r1H + 95;
  els.push(
    makeText(
      'archify-sync-r2-label',
      startX,
      r2Y - 32,
      'BLOCO B — COMO AS PEÇAS SE CONECTAM: FLUXO DE PACOTES & ESPECTRO DE CORES (ÁREA 1 → ÁREA 2 → IMUNIDADE)',
      { fontSize: 16, color: '#94a3b8' }
    )
  );

  const stageW = 385;
  const stageGap = 34;
  const r2H = 225;

  const stages = [
    {
      id: 'archify-sync-s1',
      title: '1. Ingresso · Ciano',
      body: 'HEX #06B6D4\nMembrana Externa\nCaptura DPI L3–L7,\nSIEM & OT/SCADA.\nGera trace_id único.',
      stroke: '#06b6d4',
    },
    {
      id: 'archify-sync-s2',
      title: '2. Alerta DLP · Âmbar',
      body: 'HEX #F59E0B\nEspinha ETL + DLP/LGPD\nNormaliza, detecta PII/\nsegredos e indexa no\nCórtex (Chroma/Qdrant/pg).',
      stroke: '#f59e0b',
    },
    {
      id: 'archify-sync-s3',
      title: '3. Triagem L1 · Laranja',
      body: 'HEX #F97316\nClassificador LLM → DLS\nDeduplicação automática\ne score de prioridade\nantes da análise profunda.',
      stroke: '#f97316',
    },
    {
      id: 'archify-sync-s4',
      title: '4. SOC L2 · Carmesim',
      body: 'HEX #EF4444\nEnquadramento SOC\nMapeia MITRE ATT&CK +\nLGPD Art. 48 com prova\nrastreada pelo trace_id.',
      stroke: '#ef4444',
    },
    {
      id: 'archify-sync-s5',
      title: '5. HITL L3 · Violeta',
      body: 'HEX #8B5CF6\nPortão HITL TUI\nPlaybook de contenção\ncom preview de impacto:\nAprovar / Modificar / Rejeitar.',
      stroke: '#8b5cf6',
    },
    {
      id: 'archify-sync-s6',
      title: '6. Fechado · Esmeralda',
      body: 'HEX #10B981\nFechamento Ativo\nIsola ameaça, sintetiza\nregra WAF/pacote e grava\nimunidade na Memória.',
      stroke: '#10b981',
    },
  ];

  stages.forEach((s, idx) => {
    const sx = startX + idx * (stageW + stageGap);
    els.push(...makeCard(s.id, sx, r2Y, stageW, r2H, s.title, s.body, { stroke: s.stroke, bg: '#0b1221', titleColor: s.stroke }));
    if (idx < stages.length - 1) {
      els.push(
        makeArrow(
          `archify-sync-r2-arrow-${idx}`,
          sx + stageW + 4,
          r2Y + r2H / 2,
          sx + stageW + stageGap - 4,
          r2Y + r2H / 2,
          s.stroke
        )
      );
    }
  });

  // Feedback loop arrow from Stage 6 back to Stage 2 (Outer Memory writeback)
  const s6CenterX = startX + 5 * (stageW + stageGap) + stageW / 2;
  const s2CenterX = startX + 1 * (stageW + stageGap) + stageW / 2;
  const loopY = r2Y + r2H + 45;
  els.push(
    baseProps('archify-sync-feedback-loop', 'arrow', s6CenterX, r2Y + r2H + 4, Math.abs(s2CenterX - s6CenterX), 45, {
      strokeColor: '#10b981',
      strokeStyle: 'dashed',
      strokeWidth: 2,
      roundness: { type: 2 },
      points: [
        [0, 0],
        [0, 41],
        [s2CenterX - s6CenterX, 41],
        [s2CenterX - s6CenterX, 0],
      ],
      startArrowhead: null,
      endArrowhead: 'arrow',
    })
  );
  els.push(
    makeText(
      'archify-sync-feedback-label',
      s2CenterX + 420,
      loopY + 6,
      '↺ Loop de Imunidade Adaptativa: Lições aprendidas + regras WAF/pacote retroalimentam o Córtex de Memória Externa (Área 1)',
      { fontSize: 14, color: '#34d399' }
    )
  );

  // 4. ROW 3: Auditoria de Style Sheet & Ações de Alinhamento para Produção
  const r3Y = loopY + 85;
  els.push(
    makeText(
      'archify-sync-r3-label',
      startX,
      r3Y - 32,
      'BLOCO C — AUDITORIA DE STYLE SHEET & CHECKLIST DE ALINHAMENTO PARA PRODUÇÃO',
      { fontSize: 16, color: '#94a3b8' }
    )
  );

  const aW = 800;
  const aGap = 40;
  const r3H = 220;

  const auditCards = [
    {
      id: 'archify-sync-audit1',
      title: '1. Drift de Paleta / Style Sheet (4 temas ativos)',
      body:
        '• DESIGN_SYSTEM_TWO_AREAS.md: --bg-void #050811 / --bg-surface #0B1221\n' +
        '• index.html: --bg #070b14 / --surface #0f172a (Tailwind Slate)\n' +
        '• renders/*.html: --bg #020617 (tema padrão tt-a1i/archify)\n' +
        '• ALERTA: artifact2_sistema_nervoso_animated_stage.html está em\n' +
        '   LIGHT MODE (#f4f5f7 / #ffffff) — precisa alinhar ao NOC Dark Mode.',
      colors: { stroke: '#f59e0b', bg: '#0b1221', titleColor: '#fbbf24' },
    },
    {
      id: 'archify-sync-audit2',
      title: '2. Consistência PT-BR & Títulos de Navegação',
      body:
        '• index.html, Área 1 e Área 2 já estão 100% em PT-BR.\n' +
        '• artifact2_sistema_nervoso.choreography.json e animated_stage.html\n' +
        '   ainda têm textos em inglês nos 5 passos da coreografia.\n' +
        '• Os Star Maps 3D exibem nomes de pasta crus na tag <title>\n' +
        '   (ex.: "blueprint_constelacao_unificada_ptbr · Code Analysis").',
      colors: { stroke: '#ef4444', bg: '#0b1221', titleColor: '#f87171' },
    },
    {
      id: 'archify-sync-audit3',
      title: '3. Alinhamento Hub, Docs & Próximo Passo',
      body:
        '• index.html consolida 3 cards ([1] Constelação, [2] Área 1, [3] Área 2)\n' +
        '   mas não expõe link direto para /stage (Animated Stage 1080p60).\n' +
        '• DESIGN_SYSTEM_TWO_AREAS.md ainda documenta o fluxo antigo de 4 renders.\n' +
        '• Ação recomendada: unificar CSS tokens + traduzir /stage + atualizar\n' +
        '   index.html e espelhar no pitch_deck/assets/prototypes.',
      colors: { stroke: '#14b8a6', bg: '#0b1221', titleColor: '#2dd4bf' },
    },
  ];

  auditCards.forEach((c, idx) => {
    const ax = startX + idx * (aW + aGap);
    els.push(...makeCard(c.id, ax, r3Y, aW, r3H, c.title, c.body, c.colors));
  });

  return els;
}

function main() {
  if (!fs.existsSync(TARGET_FILE)) {
    console.error(`Target Excalidraw file not found: ${TARGET_FILE}`);
    process.exit(1);
  }

  const raw = fs.readFileSync(TARGET_FILE, 'utf8');
  const match = raw.match(/(```compressed-json\r?\n)([\s\S]*?)(\r?\n```)/);
  if (!match) {
    console.error('Could not find ```compressed-json block in target file.');
    process.exit(1);
  }

  const b64 = match[2].replace(/\r?\n/g, '');
  const jsonStr = LZString.decompressFromBase64(b64);
  if (!jsonStr) {
    console.error('Failed to decompress Excalidraw JSON.');
    process.exit(1);
  }

  const data = JSON.parse(jsonStr);
  const allElements = Array.isArray(data.elements) ? data.elements : [];

  // Preserve ALL elements not managed by this sync script
  const preserved = allElements.filter((el) => el?.customData?.managedBy !== MANAGED_BY);

  // Compute bounding box of preserved (non-deleted) elements
  let minX = Infinity;
  let maxY = -Infinity;
  for (const el of preserved) {
    if (el.isDeleted) continue;
    const x1 = el.x ?? 0;
    const y2 = (el.y ?? 0) + (el.height ?? 0);
    if (x1 < minX) minX = x1;
    if (y2 > maxY) maxY = y2;
  }

  const startX = Number.isFinite(minX) ? Math.round(minX) : 0;
  const startY = Number.isFinite(maxY) ? Math.round(maxY) + 260 : 0;

  const generated = buildArchifyPanorama(startX, startY);
  data.elements = [...preserved, ...generated];

  const recompressed = LZString.compressToBase64(JSON.stringify(data));
  // Wrap base64 at 256 chars per line to match Obsidian Excalidraw formatting
  const wrapped = recompressed.replace(/(.{256})/g, '$1\n\n').trim();

  const updatedRaw = raw.replace(match[0], `${match[1]}${wrapped}${match[3]}`);
  fs.writeFileSync(TARGET_FILE, updatedRaw, 'utf8');

  console.log(
    `Canvas atualizado (${VERSION} — Panorama Unificado Archify posicionado em x=${startX}, y=${startY}; preservados=${preserved.length}, gerados=${generated.length})`
  );
}

main();
