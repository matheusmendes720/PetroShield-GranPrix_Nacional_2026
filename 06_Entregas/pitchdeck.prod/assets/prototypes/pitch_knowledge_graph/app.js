(() => {
  const state = {
    graph: null,
    viewMode: "topology", // "topology" | "narrative"
    showAllActive: true, // true = todos os cards e setas 100% visíveis; false = modo foco
    activeLayers: new Set(["threat", "technology", "business", "financial", "pitch_slide"]),
    selectedId: "threat-bacia-campos",
    searchQuery: "",
    activeTour: null,
    tourIndex: 0,
  };

  // Títulos conceituais em PT-BR, badges semânticas e KPIs limpos (sem títulos numéricos)
  const CONCEPTUAL_META = {
    "threat-bacia-campos": {
      title: "Exfiltração Sísmica Offshore & Cadeia de Suprimentos",
      badge: "NATUREZA DO ATAQUE",
      lane: "threats",
      act: "act1",
      kpis: [["Taxa Exfil", "1,25 GB/h"], ["Janela BR", "9,66 TB"]],
    },
    "threat-xr-oauth-prompt": {
      title: "Headsets XR, Sequestro OAuth & Vazamento de Prompt",
      badge: "AMEAÇA MULTIMODAL",
      lane: "threats",
      act: "act1",
      kpis: [["Via Terceiros", "62%"], ["Frota XR", "180 un."]],
    },
    "slide-04": {
      title: "Cinco Vetores Convergentes de Ataque Industrial",
      badge: "SUPERFÍCIE DE ATAQUE",
      lane: "threats",
      act: "act1",
      kpis: [["Vetores", "5"], ["Risco Fornecedor", "62%"]],
    },
    "slide-05": {
      title: "Cenário de Incidente na Bacia de Campos",
      badge: "CASO ÂNCORA",
      lane: "threats",
      act: "act1",
      kpis: [["Volume Roubado", "90 GB / 72h"], ["Impacto Base", "R$ 100M"]],
    },
    "slide-06": {
      title: "Exposição OT/IT na Infraestrutura O&G Brasileira",
      badge: "INFRA CRÍTICA",
      lane: "threats",
      act: "act1",
      kpis: [["Setores OT", "4"], ["Volume OT", "410,4 TB/ano"]],
    },
    "tech-xr-ot-telemetry": {
      title: "Malha de Telemetria XR Industrial & SCADA/OT",
      badge: "AMBIENTE DE DADOS",
      lane: "tech",
      act: "act2",
      kpis: [["Fluxo Diário", "1.464 GB/d"], ["XR / OT", "22% / 78%"]],
    },
    "tech-4-layers-cots": {
      title: "Arquitetura Zero-Trust & Proxy Semântico DLP L7",
      badge: "STACK CYBERSEC",
      lane: "tech",
      act: "act2",
      kpis: [["Camadas", "L1–L4"], ["Implantação", "90 dias"]],
    },
    "tech-agentic-soc": {
      title: "SOC Agêntico Autônomo (LangGraph + Kafka + UEBA)",
      badge: "DEFESA ATIVA",
      lane: "tech",
      act: "act2",
      kpis: [["Contenção", "12s MTTD"], ["Throughput", "17,35 MB/s"]],
    },
    "slide-07": {
      title: "Matriz de Mitigação 1:1 por Padrão de Ataque",
      badge: "MAPEAMENTO DEFESA",
      lane: "tech",
      act: "act2",
      kpis: [["Economia", "-83,2%/TB"], ["Lock-in", "Zero"]],
    },
    "slide-08": {
      title: "Postura Antifrágil Zero-Trust & Endurecimento Contínuo",
      badge: "POSTURA DEFENSIVA",
      lane: "tech",
      act: "act2",
      kpis: [["Pilares", "QR+SOC+DLP"], ["Modo", "Antifrágil"]],
    },
    "slide-09": {
      title: "Núcleo Proxy Camada 7 & Enclave VNet Privada",
      badge: "MOTOR CORE",
      lane: "tech",
      act: "act2",
      kpis: [["Soberania", "VNet Privada"], ["Vazamento", "<4,17 MB"]],
    },
    "biz-anchor-scope": {
      title: "Escopo Complexo Operacional Petrobras",
      badge: "ESCOPO ENTERPRISE",
      lane: "business",
      act: "act2",
      kpis: [["Ativos", "P-74/P-93/REPLAN"], ["Frota XR", "180 un."]],
    },
    "biz-antifragile-strategy": {
      title: "Estratégia Soberana de Resiliência Antifrágil",
      badge: "ESTRATÉGIA",
      lane: "business",
      act: "act2",
      kpis: [["Piloto", "90 dias"], ["Governança", "LGPD + ANP"]],
    },
    "biz-senai-rules": {
      title: "Playbook de Escrita & Critérios de Avaliação do Pitch",
      badge: "PLAYBOOK PITCH",
      lane: "business",
      act: "act1",
      kpis: [["Formato", "Pitch 3 min"], ["Dados", "Zero-Mock"]],
    },
    "biz-live-demo-delivery": {
      title: "Demonstração ao Vivo de Telemetria & Entrega Executiva",
      badge: "PROVA AO VIVO",
      lane: "business",
      act: "act3",
      kpis: [["Apps Vivos", "4 Iframes"], ["Versões", "3m/5m/10m"]],
    },
    "slide-01": {
      title: "O Abismo Assimétrico de Latência na Detecção",
      badge: "GANCHO EXECUTIVO",
      lane: "business",
      act: "act1",
      kpis: [["Global / BR", "197d / 322d"], ["AxeGuard", "12s"]],
    },
    "slide-02": {
      title: "Dados Sísmicos Offshore como Ativo Soberano",
      badge: "RISCO ESTRATÉGICO",
      lane: "business",
      act: "act1",
      kpis: [["Risco Anual", "R$ 354M"], ["Ativo", "Sísmica 3D"]],
    },
    "slide-03": {
      title: "O Paradoxo da Produtividade em XR Industrial",
      badge: "TENSÃO DE MERCADO",
      lane: "business",
      act: "act1",
      kpis: [["Fluxo XR", "9,72 TB/mês"], ["Desafio", "Habilitar Seguro"]],
    },
    "fin-cost-structure": {
      title: "Estrutura de Custos Enterprise & TCO em 3 Anos",
      badge: "UNIT ECONOMICS",
      lane: "financial",
      act: "act3",
      kpis: [["Ano 1", "R$ 7,54M"], ["TCO 3a", "R$ 18,86M"]],
    },
    "fin-legacy-benchmark": {
      title: "Benchmark SIEM Legado vs. SOC Agêntico",
      badge: "BENCHMARK",
      lane: "financial",
      act: "act3",
      kpis: [["Legado", "R$ 30M/ano"], ["Economia", "83,2%/TB"]],
    },
    "fin-roi-scenarios": {
      title: "ROI Realizado, VPL & Sensibilidade de Risco",
      badge: "PROVA FINANCEIRA",
      lane: "financial",
      act: "act3",
      kpis: [["ROI Realizado", "6,4×"], ["Payback", "2,3 meses"]],
    },
    "fin-exposure-roi": {
      title: "Índice de Proteção sobre Exposição Soberana",
      badge: "COBERTURA RISCO",
      lane: "financial",
      act: "act3",
      kpis: [["ROI Exposição", "47×"], ["Protegido", "R$ 354M/ano"]],
    },
    "slide-10": {
      title: "Viabilidade Econômica & Retorno Acelerado",
      badge: "TESE CFO",
      lane: "financial",
      act: "act3",
      kpis: [["VPL (NPV)", "R$ 80,55M"], ["Payback", "2,3 meses"]],
    },
    "slide-11": {
      title: "Convite Executivo: Piloto de 90 Dias no Complexo",
      badge: "CHAMADA À AÇÃO",
      lane: "financial",
      act: "act3",
      kpis: [["ROI Exposição", "47×"], ["Setup", "R$ 2,50M"]],
    },
  };

  const TOPOLOGY_LANES = [
    { id: "threats", title: "Natureza dos Ataques & Vetores", color: "var(--layer-threat)" },
    { id: "tech", title: "Ambiente de Dados & CyberSec", color: "var(--layer-technology)" },
    { id: "business", title: "Negócio & Estratégia Soberana", color: "var(--layer-business)" },
    { id: "financial", title: "Prova Financeira & Executiva", color: "var(--layer-financial)" },
  ];

  const NARRATIVE_LANES = [
    { id: "act1", title: "Ato I · Ameaça & Urgência", color: "var(--layer-threat)" },
    { id: "act2", title: "Ato II · Arquitetura CyberSec", color: "var(--layer-technology)" },
    { id: "act3", title: "Ato III · Viabilidade & Piloto 90 Dias", color: "var(--layer-financial)" },
  ];

  const LAYER_COLOR_MAP = {
    threat: "var(--layer-threat)",
    technology: "var(--layer-technology)",
    business: "var(--layer-business)",
    financial: "var(--layer-financial)",
    pitch_slide: "var(--layer-slide)",
  };

  const REL_LABELS_PT = {
    drills_into: "aprofunda em",
    anchors: "ancora",
    proves: "comprova",
    funds: "financia",
    mitigates: "mitiga",
    defends_against: "defende contra",
    exposes: "expõe",
    enables: "habilita",
  };

  const TOUR_TITLES_PT = {
    "exec-pitch-3m": "Pitch Executivo 3 Min (Arco Completo)",
    "cfo-viability": "Viabilidade Financeira CFO & Unit Economics",
    "ciso-architecture": "Arquitetura CISO Zero-Trust, DLP L7 & SOC Agêntico",
  };

  const els = {
    columnsGrid: document.getElementById("columnsGrid"),
    edgeLayer: document.getElementById("edgeLayer"),
    edgeLabelLayer: document.getElementById("edgeLabelLayer"),
    canvasStage: document.getElementById("canvasStage"),
    inspector: document.getElementById("inspector"),
    layerPills: document.getElementById("layerPills"),
    searchInput: document.getElementById("searchInput"),
    clientThemeSelect: document.getElementById("clientThemeSelect"),
    tourSelect: document.getElementById("tourSelect"),
    tourStatus: document.getElementById("tourStatus"),
    prevTourBtn: document.getElementById("prevTourBtn"),
    nextTourBtn: document.getElementById("nextTourBtn"),
    modeTopologyBtn: document.getElementById("modeTopologyBtn"),
    modeNarrativeBtn: document.getElementById("modeNarrativeBtn"),
    showAllBtn: document.getElementById("showAllBtn"),
    edgeTooltip: document.getElementById("edgeTooltip"),
  };

  function escapeHtml(str) {
    return String(str ?? "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function getMeta(node) {
    return (
      CONCEPTUAL_META[node.id] || {
        title: node.label,
        badge: node.layer.toUpperCase(),
        lane: node.layer === "pitch_slide" ? "business" : node.layer,
        act: "act2",
        kpis: [],
      }
    );
  }

  function matchesSearch(node, q) {
    if (!q) return true;
    const meta = getMeta(node);
    const hay = [
      node.id,
      meta.title,
      meta.badge,
      node.label,
      node.summary,
      node.pitchScriptCue,
      node.objectionHandler,
      ...(node.tags || []),
      JSON.stringify(node.metrics || {}),
    ]
      .join(" ")
      .toLowerCase();
    return hay.includes(q);
  }

  function getVisibleNodes() {
    const q = state.searchQuery.trim().toLowerCase();
    return state.graph.nodes.filter((n) => {
      if (!state.activeLayers.has(n.layer)) return false;
      return matchesSearch(n, q);
    });
  }

  function ensureNodeVisible(nodeId) {
    const node = state.graph.nodes.find((n) => n.id === nodeId);
    if (!node) return;
    if (!state.activeLayers.has(node.layer)) {
      state.activeLayers.add(node.layer);
      renderLayerPills();
    }
    const q = state.searchQuery.trim().toLowerCase();
    if (q && !matchesSearch(node, q)) {
      state.searchQuery = "";
      els.searchInput.value = "";
    }
  }

  function renderLayerPills() {
    els.layerPills.innerHTML = "";
    const labels = {
      threat: "Natureza dos Ataques",
      technology: "Tecnologia CyberSec",
      business: "Estratégia & Negócio",
      financial: "Prova Financeira",
      pitch_slide: "Blocos do Pitch",
    };
    state.graph.layers.forEach((layer) => {
      const active = state.activeLayers.has(layer.id);
      const pill = document.createElement("button");
      pill.type = "button";
      pill.className = `pill ${active ? "active" : "dimmed"}`;
      pill.innerHTML = `<span class="dot" style="background:var(${escapeHtml(layer.colorToken)})"></span>${escapeHtml(labels[layer.id] || layer.label)}`;
      pill.addEventListener("click", () => {
        if (state.activeLayers.has(layer.id)) {
          if (state.activeLayers.size > 1) state.activeLayers.delete(layer.id);
        } else {
          state.activeLayers.add(layer.id);
        }
        renderLayerPills();
        renderBoard();
      });
      els.layerPills.appendChild(pill);
    });
  }

  function renderTourOptions() {
    state.graph.tours.forEach((tour) => {
      const opt = document.createElement("option");
      opt.value = tour.id;
      opt.textContent = `Tour: ${TOUR_TITLES_PT[tour.id] || tour.title}`;
      els.tourSelect.appendChild(opt);
    });
  }

  function drawEdges(visibleIds, connectedIds, tourNodeSet, tourEdgeKeys) {
    const stageRect = els.canvasStage.getBoundingClientRect();
    const stageW = String(els.canvasStage.scrollWidth);
    const stageH = String(els.canvasStage.scrollHeight);
    els.edgeLayer.setAttribute("width", stageW);
    els.edgeLayer.setAttribute("height", stageH);
    els.edgeLayer.innerHTML = "";
    if (els.edgeLabelLayer) {
      els.edgeLabelLayer.setAttribute("width", stageW);
      els.edgeLabelLayer.setAttribute("height", stageH);
      els.edgeLabelLayer.innerHTML = "";
    }

    const cardCenters = new Map();
    els.columnsGrid.querySelectorAll(".node-card").forEach((card) => {
      const r = card.getBoundingClientRect();
      cardCenters.set(card.dataset.nodeId, {
        left: r.left - stageRect.left,
        right: r.right - stageRect.left,
        midY: r.top - stageRect.top + r.height / 2,
        midX: r.left - stageRect.left + r.width / 2,
      });
    });

    const edgeNS = "http://www.w3.org/2000/svg";
    const defs = document.createElementNS(edgeNS, "defs");
    const markerSpecs = [
      { id: "arrow-threat", color: "var(--layer-threat)" },
      { id: "arrow-defense", color: "var(--layer-technology)" },
      { id: "arrow-business", color: "var(--layer-business)" },
      { id: "arrow-value", color: "var(--layer-financial)" },
      { id: "arrow-tour", color: "var(--accent-primary)" },
    ];
    markerSpecs.forEach(({ id, color }) => {
      const m = document.createElementNS(edgeNS, "marker");
      m.setAttribute("id", id);
      m.setAttribute("viewBox", "0 0 10 10");
      m.setAttribute("refX", "8");
      m.setAttribute("refY", "5");
      m.setAttribute("markerWidth", "6");
      m.setAttribute("markerHeight", "6");
      m.setAttribute("orient", "auto-start-reverse");
      const poly = document.createElementNS(edgeNS, "path");
      poly.setAttribute("d", "M 0 1.5 L 9 5 L 0 8.5 z");
      poly.setAttribute("fill", color);
      m.appendChild(poly);
      defs.appendChild(m);
    });
    els.edgeLayer.appendChild(defs);

    const nodeById = new Map(state.graph.nodes.map((n) => [n.id, n]));
    const bgGroup = document.createElementNS(edgeNS, "g");
    const fgGroup = document.createElementNS(edgeNS, "g");
    const labelGroup = document.createElementNS(edgeNS, "g");
    els.edgeLayer.appendChild(bgGroup);
    els.edgeLayer.appendChild(fgGroup);
    (els.edgeLabelLayer || els.edgeLayer).appendChild(labelGroup);
    const placedLabels = [];

    const hideTooltip = () => {
      if (els.edgeTooltip) els.edgeTooltip.style.display = "none";
    };

    state.graph.edges.forEach((edge, idx) => {
      if (!visibleIds.has(edge.source) || !visibleIds.has(edge.target)) return;
      const a = cardCenters.get(edge.source);
      const b = cardCenters.get(edge.target);
      if (!a || !b) return;

      const sameColumn = Math.abs(b.midX - a.midX) <= 40;
      const stagger = ((idx % 5) - 2) * 5;
      let d = "";
      let midX = 0;
      let midY = 0;

      if (sameColumn) {
        const bowLeft = a.right > stageRect.width - 80;
        const x1 = bowLeft ? a.left : a.right;
        const y1 = a.midY + stagger * 0.5;
        const x2 = bowLeft ? b.left : b.right;
        const y2 = b.midY - stagger * 0.5;
        const bow = (26 + (idx % 3) * 10) * (bowLeft ? -1 : 1);
        const cx1 = x1 + bow;
        const cx2 = x2 + bow;
        d = `M ${x1} ${y1} C ${cx1} ${y1}, ${cx2} ${y2}, ${x2} ${y2}`;
        midX = 0.125 * x1 + 0.375 * cx1 + 0.375 * cx2 + 0.125 * x2;
        midY = 0.5 * (y1 + y2);
      } else {
        const goingRight = b.midX >= a.midX;
        const x1 = goingRight ? a.right : a.left;
        const y1 = a.midY + stagger;
        const x2 = goingRight ? b.left : b.right;
        const y2 = b.midY + stagger;
        const dx = Math.max(46, Math.abs(x2 - x1) * 0.42);
        const cx1 = goingRight ? x1 + dx : x1 - dx;
        const cx2 = goingRight ? x2 - dx : x2 + dx;
        d = `M ${x1} ${y1} C ${cx1} ${y1}, ${cx2} ${y2}, ${x2} ${y2}`;
        midX = 0.125 * x1 + 0.375 * cx1 + 0.375 * cx2 + 0.125 * x2;
        midY = 0.125 * y1 + 0.375 * y1 + 0.375 * y2 + 0.125 * y2;
      }

      const path = document.createElementNS(edgeNS, "path");
      path.setAttribute("d", d);

      let cls = "edge-path";
      let markerId = "arrow-defense";
      if (
        edge.relation === "defends_against" ||
        edge.relation === "mitigates" ||
        edge.relation === "exposes"
      ) {
        cls += " edge-threat";
        markerId = "arrow-threat";
      } else if (edge.relation === "funds" || edge.relation === "proves") {
        cls += " edge-value";
        markerId = "arrow-value";
      } else if (edge.relation === "anchors") {
        cls += " edge-business";
        markerId = "arrow-business";
      } else {
        cls += " edge-defense";
        markerId = "arrow-defense";
      }

      const isTourEdge = tourEdgeKeys.has(`${edge.source}->${edge.target}`);
      const isSelectedEdge = edge.source === state.selectedId || edge.target === state.selectedId;

      if (isTourEdge) {
        cls += " tour-path";
        markerId = "arrow-tour";
      } else if (isSelectedEdge) {
        cls += " active";
      } else if (!state.showAllActive && state.selectedId) {
        cls += " dimmed";
      }

      path.setAttribute("class", cls);
      path.setAttribute("marker-end", `url(#${markerId})`);

      const hit = document.createElementNS(edgeNS, "path");
      hit.setAttribute("d", d);
      hit.setAttribute("class", "edge-hit");

      const relText = REL_LABELS_PT[edge.relation] || edge.relation.replace(/_/g, " ");
      const srcNode = nodeById.get(edge.source);
      const tgtNode = nodeById.get(edge.target);
      const srcTitle = srcNode ? getMeta(srcNode).title : edge.source;
      const tgtTitle = tgtNode ? getMeta(tgtNode).title : edge.target;

      const onEnter = (ev) => {
        path.classList.add("active");
        if (!els.edgeTooltip) return;
        els.edgeTooltip.innerHTML = `${escapeHtml(srcTitle)}<span class="tt-rel">→ ${escapeHtml(relText)} →</span>${escapeHtml(tgtTitle)}`;
        els.edgeTooltip.style.display = "block";
        els.edgeTooltip.style.left = `${Math.min(window.innerWidth - 336, ev.clientX + 14)}px`;
        els.edgeTooltip.style.top = `${Math.min(window.innerHeight - 64, ev.clientY + 14)}px`;
      };
      const onMove = (ev) => {
        if (!els.edgeTooltip || els.edgeTooltip.style.display !== "block") return;
        els.edgeTooltip.style.left = `${Math.min(window.innerWidth - 336, ev.clientX + 14)}px`;
        els.edgeTooltip.style.top = `${Math.min(window.innerHeight - 64, ev.clientY + 14)}px`;
      };
      const onLeave = () => {
        if (!isSelectedEdge && !isTourEdge) path.classList.remove("active");
        hideTooltip();
      };

      hit.addEventListener("mouseenter", onEnter);
      hit.addEventListener("mousemove", onMove);
      hit.addEventListener("mouseleave", onLeave);
      hit.addEventListener("click", () => {
        hideTooltip();
        state.selectedId = edge.target === state.selectedId ? edge.source : edge.target;
        renderBoard();
        renderInspector();
      });

      const targetGroup = isTourEdge || isSelectedEdge ? fgGroup : bgGroup;
      targetGroup.appendChild(path);
      if (state.showAllActive || isSelectedEdge || isTourEdge) {
        targetGroup.appendChild(hit);
      }

      if (isSelectedEdge || isTourEdge) {
        const pillW = Math.max(54, relText.length * 6.2 + 12);
        const pillH = 16;
        let labelY = midY;
        const offsets = [0, 20, -20, 40, -40, 60, -60];
        for (const off of offsets) {
          const candY = midY + off;
          const x1 = midX - pillW / 2 - 3;
          const y1 = candY - pillH / 2 - 2;
          const x2 = midX + pillW / 2 + 3;
          const y2 = candY + pillH / 2 + 2;
          const collides = placedLabels.some(
            (b) => !(x2 < b.x1 || x1 > b.x2 || y2 < b.y1 || y1 > b.y2)
          );
          if (!collides) {
            labelY = candY;
            break;
          }
        }
        placedLabels.push({
          x1: midX - pillW / 2 - 3,
          y1: labelY - pillH / 2 - 2,
          x2: midX + pillW / 2 + 3,
          y2: labelY + pillH / 2 + 2,
        });
        const rect = document.createElementNS(edgeNS, "rect");
        rect.setAttribute("x", String(midX - pillW / 2));
        rect.setAttribute("y", String(labelY - pillH / 2));
        rect.setAttribute("width", String(pillW));
        rect.setAttribute("height", String(pillH));
        rect.setAttribute("class", "edge-label-bg");
        const txt = document.createElementNS(edgeNS, "text");
        txt.setAttribute("x", String(midX));
        txt.setAttribute("y", String(labelY));
        txt.setAttribute("class", "edge-label-text");
        txt.textContent = relText;
        labelGroup.appendChild(rect);
        labelGroup.appendChild(txt);
      }
    });
  }

  function renderBoard() {
    const visibleNodes = getVisibleNodes();
    const visibleIds = new Set(visibleNodes.map((n) => n.id));
    const lanes = state.viewMode === "narrative" ? NARRATIVE_LANES : TOPOLOGY_LANES;
    els.columnsGrid.className = `columns-grid ${state.viewMode === "narrative" ? "narrative-mode" : ""}`;
    els.columnsGrid.innerHTML = "";

    if (visibleNodes.length === 0) {
      els.edgeLayer.innerHTML = "";
      if (els.edgeLabelLayer) els.edgeLabelLayer.innerHTML = "";
      els.columnsGrid.innerHTML = `<div class="empty-state">Nenhum card corresponde à busca ou aos filtros ativos.</div>`;
      return;
    }

    const connectedIds = new Set([state.selectedId]);
    state.graph.edges.forEach((e) => {
      if (e.source === state.selectedId) connectedIds.add(e.target);
      if (e.target === state.selectedId) connectedIds.add(e.source);
    });

    const tourNodeSet = new Set(state.activeTour ? state.activeTour.nodeIds : []);
    const tourEdgeKeys = new Set();
    if (state.activeTour) {
      for (let i = 0; i < state.activeTour.nodeIds.length - 1; i++) {
        tourEdgeKeys.add(`${state.activeTour.nodeIds[i]}->${state.activeTour.nodeIds[i + 1]}`);
      }
    }

    lanes.forEach((lane) => {
      const laneNodes = visibleNodes.filter((n) => {
        const meta = getMeta(n);
        return (state.viewMode === "narrative" ? meta.act : meta.lane) === lane.id;
      });

      const col = document.createElement("div");
      col.className = "swimlane";
      col.innerHTML = `
        <div class="swimlane-header">
          <div class="swimlane-title" style="color:${lane.color}">
            <span class="dot" style="background:${lane.color}"></span>
            ${escapeHtml(lane.title)}
          </div>
          <span class="swimlane-count">${laneNodes.length}</span>
        </div>
      `;

      const layerTagPt = {
        threat: "AMEAÇA",
        technology: "TECNOLOGIA",
        business: "NEGÓCIO",
        financial: "FINANCEIRO",
      };

      laneNodes.forEach((node) => {
        const meta = getMeta(node);
        const accent = LAYER_COLOR_MAP[node.layer] || "var(--accent-secondary)";
        const isSelected = node.id === state.selectedId;
        const isConnected = connectedIds.has(node.id);
        const isTourMember = tourNodeSet.has(node.id);

        const card = document.createElement("article");
        card.className = "node-card";
        card.dataset.nodeId = node.id;
        card.style.setProperty("--card-accent", accent);
        if (isSelected) card.classList.add("selected");
        if (isTourMember) card.classList.add("tour-member");
        if (!state.showAllActive && state.selectedId && !isConnected && !isTourMember) card.classList.add("dimmed");

        const kpiHtml = (meta.kpis || [])
          .map(([k, v]) => `<span class="kpi-pill"><span>${escapeHtml(k)}</span>${escapeHtml(v)}</span>`)
          .join("");

        const refLabel = node.slideNumber
          ? `Bloco ${String(node.slideNumber).padStart(2, "0")}`
          : (layerTagPt[node.layer] || node.layer.toUpperCase());

        card.innerHTML = `
          <div class="card-eyebrow">
            <span class="card-badge">${escapeHtml(meta.badge)}</span>
            <span class="card-ref">${escapeHtml(refLabel)}</span>
          </div>
          <div class="card-title">${escapeHtml(meta.title)}</div>
          <div class="card-desc">${escapeHtml(node.summary)}</div>
          ${kpiHtml ? `<div class="card-kpis">${kpiHtml}</div>` : ""}
        `;

        card.addEventListener("click", () => {
          state.selectedId = node.id;
          renderBoard();
          renderInspector();
        });

        col.appendChild(card);
      });

      els.columnsGrid.appendChild(col);
    });

    requestAnimationFrame(() => drawEdges(visibleIds, connectedIds, tourNodeSet, tourEdgeKeys));
  }

  function renderInspector() {
    const node = state.graph.nodes.find((n) => n.id === state.selectedId) || state.graph.nodes[0];
    if (!node) return;
    const meta = getMeta(node);
    const accent = LAYER_COLOR_MAP[node.layer] || "var(--accent-primary)";

    const neighbors = state.graph.edges
      .filter((e) => e.source === node.id || e.target === node.id)
      .map((e) => {
        const otherId = e.source === node.id ? e.target : e.source;
        const other = state.graph.nodes.find((n) => n.id === otherId);
        return {
          id: otherId,
          title: other ? getMeta(other).title : otherId,
          rel: REL_LABELS_PT[e.relation] || e.relation.replace(/_/g, " "),
        };
      });

    const metricsEntries = Object.entries(node.metrics || {});
    const metricsHtml = metricsEntries.length
      ? `<div class="metric-grid">${metricsEntries
          .map(
            ([k, v]) =>
              `<div class="metric-cell"><div class="metric-key">${escapeHtml(k)}</div><div class="metric-val">${escapeHtml(v)}</div></div>`
          )
          .join("")}</div>`
      : `<p>Nenhum KPI numérico vinculado a este card.</p>`;

    const neighborsHtml = neighbors.length
      ? `<div class="neighbor-list">${neighbors
          .map(
            (nb) =>
              `<button class="neighbor-btn" data-jump="${escapeHtml(nb.id)}" type="button"><span>${escapeHtml(nb.title)}</span><span class="neighbor-rel">${escapeHtml(nb.rel)}</span></button>`
          )
          .join("")}</div>`
      : `<p>Nenhum card conectado.</p>`;

    els.inspector.innerHTML = `
      <div class="inspector-badge" style="color:${accent}">
        <span class="dot" style="background:${accent}"></span>
        ${escapeHtml(meta.badge)}
      </div>
      <h2>${escapeHtml(meta.title)}</h2>
      <p>${escapeHtml(node.summary)}</p>

      <div class="detail-box">
        <div class="detail-label">Diretriz de Escrita do Pitch</div>
        <p>${escapeHtml(node.pitchScriptCue)}</p>
      </div>

      <div class="detail-box">
        <div class="detail-label">Defesa de Objeção (CISO / Banca)</div>
        <p>${escapeHtml(node.objectionHandler)}</p>
      </div>

      <div class="detail-box">
        <div class="detail-label">Métricas Verificadas (SSOT)</div>
        ${metricsHtml}
      </div>

      <div class="detail-box">
        <div class="detail-label">Conexões de Ataque, Defesa &amp; Valor (${neighbors.length})</div>
        ${neighborsHtml}
      </div>

      <div class="detail-box">
        <div class="detail-label">Especificação Canônica</div>
        <div class="source-path">${escapeHtml(node.sourcePath)}</div>
      </div>
    `;

    els.inspector.querySelectorAll("[data-jump]").forEach((btn) => {
      btn.addEventListener("click", () => {
        state.selectedId = btn.dataset.jump;
        ensureNodeVisible(state.selectedId);
        renderBoard();
        renderInspector();
      });
    });
  }

  function applyTourStep() {
    if (!state.activeTour) {
      els.tourStatus.textContent = "Clique em qualquer card para rastrear fluxos de ataque, defesa e valor";
      els.prevTourBtn.disabled = true;
      els.nextTourBtn.disabled = true;
      renderBoard();
      return;
    }
    const ids = state.activeTour.nodeIds;
    state.selectedId = ids[state.tourIndex];
    ensureNodeVisible(state.selectedId);
    const tourTitle = TOUR_TITLES_PT[state.activeTour.id] || state.activeTour.title;
    els.tourStatus.textContent = `${tourTitle} · Passo ${state.tourIndex + 1}/${ids.length}`;
    els.prevTourBtn.disabled = state.tourIndex === 0;
    els.nextTourBtn.disabled = state.tourIndex >= ids.length - 1;
    renderBoard();
    renderInspector();
  }

  async function init() {
    let data = window.PITCH_KNOWLEDGE_GRAPH || null;
    if (!data) {
      const resp = await fetch("graph-data.json");
      if (!resp.ok) throw new Error(`Falha ao carregar graph-data.json (${resp.status})`);
      data = await resp.json();
    }
    state.graph = data;
    document.documentElement.setAttribute("data-client", data.defaultClientTheme || "petrobras");
    els.clientThemeSelect.value = data.defaultClientTheme || "petrobras";

    // Padrão: Todas as 5 camadas e todos os 24 cards ativos com conexões coloridas visíveis
    renderLayerPills();
    renderTourOptions();
    renderBoard();
    renderInspector();

    els.showAllBtn.addEventListener("click", () => {
      state.showAllActive = !state.showAllActive;
      els.showAllBtn.textContent = state.showAllActive ? "Todos Ativos: ON" : "Modo Foco: ON";
      if (state.showAllActive) {
        state.graph.layers.forEach((l) => state.activeLayers.add(l.id));
        renderLayerPills();
      }
      renderBoard();
    });

    els.modeTopologyBtn.addEventListener("click", () => {
      state.viewMode = "topology";
      els.modeTopologyBtn.classList.add("active");
      els.modeNarrativeBtn.classList.remove("active");
      renderBoard();
    });

    els.modeNarrativeBtn.addEventListener("click", () => {
      state.viewMode = "narrative";
      state.activeLayers.add("pitch_slide");
      renderLayerPills();
      els.modeNarrativeBtn.classList.add("active");
      els.modeTopologyBtn.classList.remove("active");
      renderBoard();
    });

    els.searchInput.addEventListener("input", (e) => {
      state.searchQuery = e.target.value;
      renderBoard();
    });

    els.clientThemeSelect.addEventListener("change", (e) => {
      document.documentElement.setAttribute("data-client", e.target.value);
    });

    els.tourSelect.addEventListener("change", (e) => {
      const id = e.target.value;
      state.activeTour = state.graph.tours.find((t) => t.id === id) || null;
      state.tourIndex = 0;
      applyTourStep();
    });

    els.prevTourBtn.addEventListener("click", () => {
      if (state.activeTour && state.tourIndex > 0) {
        state.tourIndex -= 1;
        applyTourStep();
      }
    });

    els.nextTourBtn.addEventListener("click", () => {
      if (state.activeTour && state.tourIndex < state.activeTour.nodeIds.length - 1) {
        state.tourIndex += 1;
        applyTourStep();
      }
    });

    window.addEventListener("resize", () => renderBoard());
  }

  init().catch((err) => {
    els.inspector.innerHTML = `<div class="detail-box"><div class="detail-label">Erro ao Carregar</div><p>${escapeHtml(err.message)}</p></div>`;
  });
})();
