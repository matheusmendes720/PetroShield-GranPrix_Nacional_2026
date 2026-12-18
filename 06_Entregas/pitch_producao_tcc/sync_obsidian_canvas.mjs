#!/usr/bin/env node
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const CANVAS_PATH =
  "G:\\Other computers\\My Laptop\\notas_estudo\\2_projeto\\business\\pitch_board_3_5_10_15.canvas";
const TELEPROMPTER_PATH = path.join(
  __dirname,
  "03_Teleprompter_e_Guia_Ensaio_15min.md"
);

// CLI args: --version v3 --delta "..."
const args = process.argv.slice(2);
const getArg = (flag, fallback) => {
  const idx = args.indexOf(flag);
  return idx !== -1 && args[idx + 1] ? args[idx + 1] : fallback;
};

const VERSION = getArg("--version", "v3");
const DELTA = getArg(
  "--delta",
  "Preserva layout horizontal do usuário + adiciona blocos verticais do teleprompter narrado sob cada ato"
);
const TIMESTAMP = new Date().toLocaleString("pt-BR", {
  timeZone: "America/Sao_Paulo",
});

function parseTeleprompterSections() {
  const raw = fs.readFileSync(TELEPROMPTER_PATH, "utf8");
  const extract = (startMarker, endMarker) => {
    const s = raw.indexOf(startMarker);
    if (s === -1) return "";
    const e = endMarker ? raw.indexOf(endMarker, s) : raw.length;
    return raw.slice(s, e === -1 ? raw.length : e).trim();
  };

  return {
    "00": extract("### [0:00] ATO 0", "### [1:15] ATO 1"),
    "01": extract("### [1:15] ATO 1", "### [2:55] ATO 2"),
    "02": extract("### [2:55] ATO 2", "> **`[4:15"),
    "03":
      "### [4:15 – 7:32] VÍDEO 1 · PRÓLOGO COMPACTO (`3:17`)\n\n" +
      "*Frase de Entrada (final do Ato 2):*\n" +
      "> \"Antes de abrir o nosso motor de defesa rodando ao vivo aqui na tela, eu preparei um prólogo compacto de três minutos que amarra toda a jornada do PetroShield.\"\n\n" +
      "**[▶ PLAY VÍDEO 1 — 3:17]**\n\n" +
      "- **Respiro vocal completo** (hidratar, baixar ombros).\n" +
      "- **Ação silenciosa:** deixar aberta a aba do **SOC-sys / AXE-Guard** para entrar direto no Ato 3.",
    "04": extract("### [7:32] ATO 3", "### [10:15] ATO 4"),
    "05": extract("### [10:15] ATO 4", null),
  };
}

function main() {
  if (!fs.existsSync(CANVAS_PATH)) {
    console.error(`ERRO: Canvas não encontrado em ${CANVAS_PATH}`);
    process.exit(1);
  }

  const data = JSON.parse(fs.readFileSync(CANVAS_PATH, "utf8"));
  const nodes = data.nodes || [];
  const edges = data.edges || [];

  // Map existing pitch-sync nodes by ID so we NEVER overwrite user's manual layout
  const nodeById = new Map(nodes.map((n) => [n.id, n]));

  // 1. Update Header & Group label with new version/delta (keeping exact x, y, w, h)
  const header = nodeById.get("pitch-sync-header");
  if (header) {
    header.text =
      `# PETROSHIELD / AXEGUARD — PITCH PRODUÇÃO TCC 15:00  \`${VERSION.toUpperCase()}\` · ${TIMESTAMP}\n\n` +
      `- **Tempo Calibrado:** \`15:00\` (\`1.467\` pal prosa fluida + \`1m00s\` demo + \`3m17s\` Vídeo 1 + \`2m00s\` Vídeo 2)\n` +
      `- **Tese Central:** Suíte AI-Native de Prevenção & Gestão de Crise (\`197d → 12s\` · \`-83,2%/TB\` · \`ROI 6,4×\` · \`VPL R$ 80,55M\`)\n` +
      `- **Delta (${VERSION}):** ${DELTA}`;
  }

  const group = nodeById.get("pitch-sync-group");
  if (group) {
    group.label = `PETROSHIELD — PITCH PRODUÇÃO TCC 15:00 (${VERSION.toUpperCase()})`;
  }

  // 2. Build/Update vertically aligned Teleprompter Script nodes under each pitch-sync-sec-XX
  const scripts = parseTeleprompterSections();
  const secIds = ["00", "01", "02", "03", "04", "05"];
  const colors = {
    "00": "1",
    "01": "2",
    "02": "3",
    "03": "6",
    "04": "5",
    "05": "4",
  };

  // Compute uniform top Y for all script cards below the lowest session card
  let maxSecBottom = 5080;
  for (const id of secIds) {
    const secNode = nodeById.get(`pitch-sync-sec-${id}`);
    if (secNode) {
      const bottom = (secNode.y || 0) + (secNode.height || 0);
      if (bottom > maxSecBottom) maxSecBottom = bottom;
    }
  }
  const scriptY = Math.round(maxSecBottom + 60);
  const scriptH = 780;

  // Remove old managed script nodes/edges before re-inserting (preserving user manual positions if already present)
  const existingScriptPos = new Map();
  for (const id of secIds) {
    const existing = nodeById.get(`pitch-sync-script-${id}`);
    if (existing) {
      existingScriptPos.set(id, {
        x: existing.x,
        y: existing.y,
        width: existing.width,
        height: existing.height,
      });
    }
  }

  const cleanedNodes = nodes.filter(
    (n) =>
      !(
        n.id &&
        (n.id.startsWith("pitch-sync-script-") ||
          n.id.startsWith("pitch-sync-cue-") ||
          n.id.startsWith("pitch-sync-ins-"))
      )
  );
  const cleanedEdges = edges.filter(
    (e) =>
      !(
        e.id &&
        (e.id.startsWith("pitch-sync-script-edge-") ||
          e.id.startsWith("pitch-sync-cue-edge-") ||
          e.id.startsWith("pitch-sync-ins-edge-"))
      )
  );

  // Preserve manual cue positions if already moved by user
  const existingCuePos = new Map();
  for (const id of secIds) {
    const existing = nodeById.get(`pitch-sync-cue-${id}`);
    if (existing) {
      existingCuePos.set(id, {
        x: existing.x,
        y: existing.y,
        width: existing.width,
        height: existing.height,
      });
    }
  }

  const CUES = {
    "00":
      "### ⏱️ CRONOMETRAGEM & PALCO · `0:00 – 1:15` (`1m15s`)\n" +
      "- **🖥️ PROTÓTIPO AO VIVO #1 (Iframe):** `Proxy DLP L7 Sandbox`\n" +
      "- **Fala:** `1m00s` | **Clique Demo:** **`15s`** (disparar `P-74` + credencial → apontar `14ms`)\n" +
      "- **Foco:** Impacto imediato + desmontar falsos positivos & firewall.",
    "01":
      "### ⏱️ CRONOMETRAGEM & PALCO · `1:15 – 2:55` (`1m40s`)\n" +
      "- **📊 SLIDE VISUAL (Sem Demo):** Cards Casos Globais (`62%` Supply Chain)\n" +
      "- **Fala:** **`1m40s` pura** | **Cliques:** `0s`\n" +
      "- **Foco:** Contato visual total + analogia *porta sem corta-fogo*.",
    "02":
      "### ⏱️ CRONOMETRAGEM & PALCO · `2:55 – 4:15` (`1m20s`)\n" +
      "- **📊 SLIDE VISUAL (Sem Demo):** Bacia de Campos (`90 GB / 72h`) + `180 XR`\n" +
      "- **Fala:** **`1m20s` pura** | **Cliques:** `0s`\n" +
      "- **Foco:** Analogia *envelopes lacrados (DoH)* → entregar para Vídeo 1.",
    "03":
      "### 🎬 PAUSA VÍDEO #1 (INSERÇÃO) · `4:15 – 7:32` (`3m17s`)\n" +
      "- **▶️ VÍDEO COMPACTO:** Prólogo da Solução (`3m17s` exatos)\n" +
      "- **Fala:** **`0s`** (respiro vocal completo)\n" +
      "- **Ação Silenciosa:** Deixar aba **SOC-sys + AXE-Guard** pronta.",
    "04":
      "### ⏱️ CRONOMETRAGEM & PALCO · `7:32 – 10:15` (`2m43s`)\n" +
      "- **🖥️ PROTÓTIPOS AO VIVO #2 & #3 (Iframes):** `SOC-sys` (`15s`) + `AXE-Guard` (`15s`)\n" +
      "- **Fala:** `2m13s` | **Navegação Demo:** **`30s`** (6 agentes + RAG + HITL)\n" +
      "- **Foco:** Provar `197d → 12s` e `80% IA / 20% humano` rodando ao vivo.",
    "05":
      "### 🖥️ PROTÓTIPO #4 + 🎬 VÍDEO #2 · `10:15 – 15:00` (`4m45s`)\n" +
      "- **🖥️ PROTÓTIPO AO VIVO #4 (Iframe):** `Finance-CyberSec` (**`15s`** Curva 36M + `/TB`) + **`2m15s` fala**\n" +
      "- **▶️ PAUSA VÍDEO #2 (Final):** **`2m00s`** (`12:45 – 14:45`)\n" +
      "- **🎤 Encerramento & Q&A:** **`15s`** (`14:45 – 15:00`).",
  };

  const cueH = 220;
  let maxCueBottom = 0;

  for (const id of secIds) {
    const secNode = nodeById.get(`pitch-sync-sec-${id}`);
    if (!secNode) continue;

    const pos = existingScriptPos.get(id) || {
      x: secNode.x,
      y: scriptY,
      width: secNode.width || 480,
      height: scriptH,
    };

    cleanedNodes.push({
      id: `pitch-sync-script-${id}`,
      type: "text",
      x: pos.x,
      y: pos.y,
      width: pos.width,
      height: pos.height,
      color: colors[id],
      text: `## 🎙️ TELEPROMPTER — TRECHO ${id}\n\n${scripts[id]}`,
    });

    cleanedEdges.push({
      id: `pitch-sync-script-edge-${id}`,
      fromNode: `pitch-sync-sec-${id}`,
      fromSide: "bottom",
      toNode: `pitch-sync-script-${id}`,
      toSide: "top",
      color: colors[id],
    });

    const cuePos = existingCuePos.get(id) || {
      x: pos.x,
      y: pos.y + pos.height + 40,
      width: pos.width,
      height: cueH,
    };
    const cueBottom = cuePos.y + cuePos.height;
    if (cueBottom > maxCueBottom) maxCueBottom = cueBottom;

    cleanedNodes.push({
      id: `pitch-sync-cue-${id}`,
      type: "text",
      x: cuePos.x,
      y: cuePos.y,
      width: cuePos.width,
      height: cuePos.height,
      color: id === "03" || id === "05" ? "6" : "5",
      text: CUES[id],
    });

    cleanedEdges.push({
      id: `pitch-sync-cue-edge-${id}`,
      fromNode: `pitch-sync-script-${id}`,
      fromSide: "bottom",
      toNode: `pitch-sync-cue-${id}`,
      toSide: "top",
      color: id === "03" || id === "05" ? "6" : "5",
    });
  }

  // --- DECOUPLED HORIZONTAL INSERTION COLUMNS: ATO 0.1 (DLP), ATO 3.1 (SOC/AXE), ATO 4.1 (FINANCE + V2) ---
  // Ensure clean horizontal gap between sec-00 and sec-01 for Ato 0.1 (w=400 + 60px margins = 460px)
  const sec00 = nodeById.get("pitch-sync-sec-00");
  const sec01 = nodeById.get("pitch-sync-sec-01");
  if (sec00 && sec01 && sec01.x - (sec00.x + sec00.width) < 460) {
    const shiftX = 460 - (sec01.x - (sec00.x + sec00.width));
    for (const id of ["01", "02", "03", "04", "05"]) {
      const s = nodeById.get(`pitch-sync-sec-${id}`);
      if (s) s.x += shiftX;
      const sc = cleanedNodes.find((n) => n.id === `pitch-sync-script-${id}`);
      if (sc) sc.x += shiftX;
      const cu = cleanedNodes.find((n) => n.id === `pitch-sync-cue-${id}`);
      if (cu) cu.x += shiftX;
    }
  }

  const sec04 = nodeById.get("pitch-sync-sec-04");
  const sec05 = nodeById.get("pitch-sync-sec-05");
  const insW = 400;

  const INSERTIONS = [
    {
      key: "01",
      x: sec00 ? sec00.x + sec00.width + 30 : 570,
      y: sec00 ? sec00.y : 4680,
      fromId: "pitch-sync-sec-00",
      toId: "pitch-sync-sec-01",
      outline:
        "### 🖥️ INSERÇÃO ATO 0.1 · OUTLINE (DLP AO VIVO)\n\n" +
        "**Objetivo Visual:** Provocação imediata no minuto 0 antes de qualquer slide.\n" +
        "- **Iframe (`Proxy DLP L7 Sandbox` · 15s):** Disparar prompt citando `Plataforma P-74` + credencial.\n" +
        "- **Prova na Tela:** Substituição atômica `[ATIVO_RESTRITO]` + `[CREDENCIAL_BLOQUEADA]` em **`14ms`**.",
      script:
        "### 🎙️ 0.1 TELEPROMPTER — TEXTO NARRADO AO VIVO (`15s`)\n\n" +
        "*\"Reparem no cronômetro aqui na tela. Em exatamente **quatorze milissegundos**, o nosso motor **DLP** interceptou a citação à **Plataforma P-74** e à credencial, trocou os segredos por `[ATIVO_RESTRITO]` e `[CREDENCIAL_BLOQUEADA]` e deixou o engenheiro receber a resposta sem travar o trabalho.\"*",
      cue:
        "### ⏱️ 0.1 CRONOMETRAGEM & OBS\n\n" +
        "- **Tempo Total:** **`15s` exatos** (clique + leitura do resultado `14ms`).\n" +
        "- **Gancho:** Emendar direto na analogia *Cancela de Estacionamento vs. Alfândega Inteligente*.\n" +
        "- **Transição:** Avançar para o Slide de Casos Globais (Ato 1).",
    },
    {
      key: "31",
      x:
        sec04 && sec05
          ? Math.round((sec04.x + sec04.width + sec05.x) / 2 - insW / 2)
          : 3360,
      y: sec04 ? sec04.y : 4716,
      fromId: "pitch-sync-sec-04",
      toId: "pitch-sync-sec-05",
      outline:
        "### 🖥️ INSERÇÃO ATO 3.1 · OUTLINE (SOC + AXE-GUARD)\n\n" +
        "**Objetivo Visual:** Provar ao vivo a central AI-Native antes de ir para o financeiro.\n" +
        "- **Iframe A (`SOC-sys` · 15s):** Telemetria 24/7 + entropia de pacotes em tempo real.\n" +
        "- **Iframe B (`AXE-Guard` · 15s):** 6 agentes LangGraph + RAG *self-healing* + portão humano **HITL (80/20)**.",
      script:
        "### 🎙️ 3.1 TELEPROMPTER — TEXTO NARRADO AO VIVO (`30s`)\n\n" +
        "*\"Olhem aqui ao vivo na tela: no **SOC-sys**, vocês veem a entropia de rede sendo vigiada em tempo real, fechando o ponto cego de 322 dias. E ao alternar para o **AXE-Guard**, vocês acompanham os seis agentes em LangGraph cruzando a matriz MITRE, gravando lições no RAG para derrubar falsos positivos abaixo de cinco por cento e escalando apenas os vinte por cento críticos para aprovação humana.\"*",
      cue:
        "### ⏱️ 3.1 CRONOMETRAGEM & OBS\n\n" +
        "- **Tempo Total:** **`30s` exatos** (`15s` SOC-sys + `15s` AXE-Guard).\n" +
        "- **Regra de Palco:** Não explicar código; apontar apenas **12 segundos**, **RAG self-healing** e **aprovação humana (HITL)**.\n" +
        "- **Transição:** Avançar para o Slide Financeiro (Ato 4).",
    },
    {
      key: "41",
      x: sec05 ? sec05.x + sec05.width + 60 : 4360,
      y: sec05 ? sec05.y : 4657,
      fromId: "pitch-sync-sec-05",
      toId: "pitch-sync-ins-42-outline",
      outline:
        "### 🖥️ INSERÇÃO ATO 4.1 · OUTLINE (FINANCE-CYBERSEC)\n\n" +
        "**Objetivo Visual:** Fechamento máximo CFO/Board com base 100% auditada em Python (Zero-Mock).\n" +
        "- **Iframe (`Finance-CyberSec` · 15s):** Curva 36M (`TCO R$ 18,86M` vs `EAL R$ 120M`), Unit Economics (`-83,2%/TB`) e Cenário Conservador (`ROI 2,39×`).",
      script:
        "### 🎙️ 4.1 TELEPROMPTER — TEXTO NARRADO AO VIVO (`15s`)\n\n" +
        "*\"Aqui na **Profit Matrix** ao vivo, vocês veem a curva de 36 meses sem um único dado fictício: **R$ 9.563 por terabyte**, **VPL de R$ 80,55 milhões**, **ROI de 6,4 vezes** e **payback em 2,3 meses** — e menos de quatro horas de parada evitada pagam o Ano 1.\"*",
      cue:
        "### ⏱️ 4.1 CRONOMETRAGEM & OBS\n\n" +
        "- **Protótipo Finance-CyberSec:** **`15s`** clicando Curva 36M + Unit Economics.\n" +
        "- **Transição:** Passagem rápida para os 3 artefatos de engenharia (Ato 4.2).",
    },
    {
      key: "42",
      x: sec05 ? sec05.x + sec05.width + 520 : 4820,
      y: sec05 ? sec05.y : 4657,
      fromId: "pitch-sync-ins-41-outline",
      toId: null,
      outline:
        "### 🧩 INSERÇÃO ATO 4.2 · SHOWCASE RÁPIDO (`35s`) + VÍDEO 2 (`2:00`)\n\n" +
        "**Objetivo Visual:** Fechamento conciso do Roadmap 90d & maturidade arquitetural para `43,92 TB/mês`.\n" +
        "- **Tech Docs (`petroshield-tech-docs.netlify.app`):** 3 páginas (`15s` — Design System + curva de complexidade).\n" +
        "- **Archify System:** 2 páginas (`10s` — topologia de defesa COTS).\n" +
        "- **Último Slide Duplo (`10s`):** `Pitch Knowledge Graph` + **Documentação Viva (`/docs/`)** em iframes lado a lado → **Vídeo 2 (`2:00`)**.",
      script:
        "### 🎙️ 4.2 TELEPROMPTER — FECHAMENTO RÁPIDO (`35s` + `2:00` V2)\n\n" +
        "*\"E para fechar mostrando a maturidade de engenharia por trás desse roadmap de noventa dias: deixamos no portal **petroshield-tech-docs** o Design System, a curva de complexidade e o dimensionamento para **43,92 TB/mês**; no **Archify**, a topologia completa; e aqui no último slide, o **Pitch Knowledge Graph** ao lado da **Documentação Viva (`/docs/`)**, conectando cada caso real à arquitetura e ao financeiro. De 197 dias para 12 segundos: encerro com dois minutos da nossa operação em ação.\"* **[▶ PLAY VÍDEO 2 — 2:00]**",
      cue:
        "### ⏱️ 4.2 CRONOMETRAGEM & OBS (`12:02 – 15:00`)\n\n" +
        "- **Showcase Rápido (`35s`):** `15s` Tech Docs (3p) + `10s` Archify (2p) + `10s` Slide Duplo (`Pitch Graph` + `/docs/`).\n" +
        "- **▶️ PAUSA VÍDEO 2 (Final):** **`2m00s`** (`12:37 – 14:37`).\n" +
        "- **🎤 Encerramento & Q&A:** **`23s`** (`14:37 – 15:00`).",
    },
  ];

  let maxRight = 0;
  for (const ins of INSERTIONS) {
    cleanedNodes.push(
      {
        id: `pitch-sync-ins-${ins.key}-outline`,
        type: "text",
        x: ins.x,
        y: ins.y,
        width: insW,
        height: 300,
        color: "6",
        text: ins.outline,
      },
      {
        id: `pitch-sync-ins-${ins.key}-script`,
        type: "text",
        x: ins.x,
        y: ins.y + 330,
        width: insW,
        height: 340,
        color: "6",
        text: ins.script,
      },
      {
        id: `pitch-sync-ins-${ins.key}-cue`,
        type: "text",
        x: ins.x,
        y: maxCueBottom - cueH,
        width: insW,
        height: cueH,
        color: "6",
        text: ins.cue,
      }
    );

    if (ins.x + insW > maxRight) maxRight = ins.x + insW;

    cleanedEdges.push(
      {
        id: `pitch-sync-ins-edge-${ins.key}-in`,
        fromNode: ins.fromId,
        fromSide: "right",
        toNode: `pitch-sync-ins-${ins.key}-outline`,
        toSide: "left",
        color: "6",
      },
      {
        id: `pitch-sync-ins-edge-${ins.key}-v1`,
        fromNode: `pitch-sync-ins-${ins.key}-outline`,
        fromSide: "bottom",
        toNode: `pitch-sync-ins-${ins.key}-script`,
        toSide: "top",
        color: "6",
      },
      {
        id: `pitch-sync-ins-edge-${ins.key}-v2`,
        fromNode: `pitch-sync-ins-${ins.key}-script`,
        fromSide: "bottom",
        toNode: `pitch-sync-ins-${ins.key}-cue`,
        toSide: "top",
        color: "6",
      }
    );

    if (ins.toId) {
      cleanedEdges.push({
        id: `pitch-sync-ins-edge-${ins.key}-out`,
        fromNode: `pitch-sync-ins-${ins.key}-outline`,
        fromSide: "right",
        toNode: ins.toId,
        toSide: "left",
        color: "6",
      });
    }
  }

  // Ensure group encloses width and height cleanly
  if (group) {
    const neededBottom = maxCueBottom + 60;
    const currentBottom = (group.y || 0) + (group.height || 0);
    if (neededBottom > currentBottom) {
      group.height = Math.round(neededBottom - group.y);
    }
    const neededRight = maxRight + 80;
    const currentRight = (group.x || 0) + (group.width || 0);
    if (neededRight > currentRight) {
      group.width = Math.round(neededRight - group.x);
    }
  }

  data.nodes = cleanedNodes;
  data.edges = cleanedEdges;

  fs.writeFileSync(CANVAS_PATH, JSON.stringify(data, null, 2), "utf8");
  console.log(
    `OK | Layout horizontal preservado | 6 blocos de teleprompter alinhados em y=${scriptY} (h=${scriptH})`
  );
  console.log(`Canvas atualizado (${VERSION} — ${DELTA})`);
}

main();
