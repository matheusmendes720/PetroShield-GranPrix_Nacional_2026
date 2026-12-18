#!/usr/bin/env python3
"""
Validate the compiled Understand-Anything pitch knowledge graph:
  1. Both .understand-anything/knowledge-graph.json and design/pitch_knowledge_graph/graph-data.json exist and match.
  2. Zero orphan nodes and zero dangling edge references.
  3. Zero broken sourcePath references inside the repository.
  4. 100% numeric parity against data/petroshield_verified_model.json.
  5. Every pitch slide (01..11) is connected to at least one Business, Financial, Technology, or Threat node.
  6. .understand-anything/knowledge-graph-native.json conforms strictly to Understand-Anything's KnowledgeGraphSchema.
"""

from __future__ import annotations

import json
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]
MODEL_PATH = REPO_ROOT / "data" / "petroshield_verified_model.json"
UA_GRAPH_PATH = REPO_ROOT / ".understand-anything" / "knowledge-graph.json"
UA_NATIVE_PATH = REPO_ROOT / ".understand-anything" / "knowledge-graph-native.json"
UI_GRAPH_PATH = REPO_ROOT / "design" / "pitch_knowledge_graph" / "graph-data.json"
UI_GRAPH_JS_PATH = REPO_ROOT / "design" / "pitch_knowledge_graph" / "graph-data.js"

# Canonical enums mirrored from tools/understand-anything/understand-anything-plugin/packages/core/src/schema.ts
UA_VALID_KINDS = {"codebase", "knowledge", "design"}
UA_VALID_NODE_TYPES = {
    "file", "function", "class", "module", "concept",
    "config", "document", "service", "table", "endpoint",
    "pipeline", "schema", "resource",
    "domain", "flow", "step",
    "article", "entity", "topic", "claim", "source",
    "page", "screen", "component", "componentSet", "instance", "token",
}
UA_VALID_EDGE_TYPES = {
    "imports", "exports", "contains", "inherits", "implements",
    "calls", "subscribes", "publishes", "middleware",
    "reads_from", "writes_to", "transforms", "validates",
    "depends_on", "tested_by", "configures",
    "related", "similar_to",
    "deploys", "serves", "provisions", "triggers",
    "migrates", "documents", "routes", "defines_schema",
    "contains_flow", "flow_step", "cross_domain",
    "cites", "contradicts", "builds_on", "exemplifies", "categorized_under", "authored_by",
    "instance_of", "variant_of", "uses_token",
}
UA_VALID_COMPLEXITIES = {"simple", "moderate", "complex"}
UA_VALID_DIRECTIONS = {"forward", "backward", "bidirectional"}


def verify_native_schema(native: dict, expected_node_count: int, expected_edge_count: int) -> None:
    assert isinstance(native.get("version"), str) and native["version"], "Native graph missing version"
    assert native.get("kind") in UA_VALID_KINDS, f"Invalid native kind: {native.get('kind')}"

    proj = native.get("project")
    assert isinstance(proj, dict), "Native graph missing project object"
    for key in ("name", "description", "analyzedAt", "gitCommitHash"):
        assert isinstance(proj.get(key), str) and proj[key], f"Native project missing {key}"
    for key in ("languages", "frameworks"):
        assert isinstance(proj.get(key), list) and all(isinstance(x, str) for x in proj[key]), (
            f"Native project.{key} must be string[]"
        )

    nodes = native.get("nodes")
    edges = native.get("edges")
    layers = native.get("layers")
    tour = native.get("tour")
    assert isinstance(nodes, list) and len(nodes) == expected_node_count, "Native node count mismatch"
    assert isinstance(edges, list) and len(edges) == expected_edge_count, "Native edge count mismatch"
    assert isinstance(layers, list) and len(layers) >= 1, "Native layers must be non-empty array"
    assert isinstance(tour, list) and len(tour) >= 3, "Native tour must have >= 3 steps"

    node_ids: set[str] = set()
    for n in nodes:
        nid = n.get("id")
        assert isinstance(nid, str) and nid and nid not in node_ids, f"Invalid/duplicate native node id: {nid}"
        node_ids.add(nid)
        assert n.get("type") in UA_VALID_NODE_TYPES, f"Invalid native node type on {nid}: {n.get('type')}"
        assert isinstance(n.get("name"), str) and n["name"], f"Native node {nid} missing name"
        assert isinstance(n.get("summary"), str) and n["summary"], f"Native node {nid} missing summary"
        assert isinstance(n.get("tags"), list) and all(isinstance(t, str) for t in n["tags"]), (
            f"Native node {nid} tags must be string[]"
        )
        assert n.get("complexity") in UA_VALID_COMPLEXITIES, (
            f"Invalid native complexity on {nid}: {n.get('complexity')}"
        )
        if "filePath" in n:
            assert isinstance(n["filePath"], str) and (REPO_ROOT / n["filePath"]).exists(), (
                f"Broken native filePath on {nid}: {n['filePath']}"
            )
        if "knowledgeMeta" in n:
            km = n["knowledgeMeta"]
            assert isinstance(km, dict), f"knowledgeMeta on {nid} must be object"
            if "category" in km:
                assert isinstance(km["category"], str) and km["category"], (
                    f"knowledgeMeta.category on {nid} must be non-empty string"
                )
            for link_key in ("wikilinks", "backlinks"):
                if link_key in km:
                    assert isinstance(km[link_key], list) and all(isinstance(w, str) for w in km[link_key]), (
                        f"knowledgeMeta.{link_key} on {nid} must be string[]"
                    )
        if native.get("kind") != "design":
            assert n.get("type") != "page", (
                f"Native non-design node {nid} uses 'page' (would be aliased to 'article' by normalizeGraph)"
            )

    seen_edges: set[tuple[str, str, str]] = set()
    for i, e in enumerate(edges):
        src, tgt, etype = e.get("source"), e.get("target"), e.get("type")
        assert src in node_ids, f"Native edge[{i}] dangling source: {src}"
        assert tgt in node_ids, f"Native edge[{i}] dangling target: {tgt}"
        assert src != tgt, f"Native edge[{i}] self-loop on {src}"
        assert etype in UA_VALID_EDGE_TYPES, f"Native edge[{i}] invalid type: {etype}"
        if native.get("kind") != "design":
            assert etype != "instance_of", (
                f"Native non-design edge[{i}] uses 'instance_of' (would be aliased to 'exemplifies')"
            )
        edge_sig = (src, tgt, etype)
        assert edge_sig not in seen_edges, f"Duplicate native edge[{i}]: {edge_sig}"
        seen_edges.add(edge_sig)
        assert e.get("direction") in UA_VALID_DIRECTIONS, f"Native edge[{i}] invalid direction: {e.get('direction')}"
        w = e.get("weight")
        assert isinstance(w, (int, float)) and not isinstance(w, bool) and 0 <= w <= 1, (
            f"Native edge[{i}] weight out of [0,1]: {w}"
        )

    layered_node_ids: set[str] = set()
    for layer in layers:
        for key in ("id", "name", "description"):
            assert isinstance(layer.get(key), str) and layer[key], f"Native layer missing {key}"
        assert isinstance(layer.get("nodeIds"), list) and all(nid in node_ids for nid in layer["nodeIds"]), (
            f"Native layer {layer.get('id')} has dangling nodeIds"
        )
        layered_node_ids.update(layer["nodeIds"])
    assert layered_node_ids == node_ids, (
        f"Native layers do not cover all nodes; missing: {sorted(node_ids - layered_node_ids)}"
    )

    for step in tour:
        order = step.get("order")
        assert isinstance(order, int) and not isinstance(order, bool), (
            f"Native tour step missing int order: {step}"
        )
        assert isinstance(step.get("title"), str) and step["title"], "Native tour step missing title"
        assert isinstance(step.get("description"), str) and step["description"], "Native tour step missing description"
        assert isinstance(step.get("nodeIds"), list) and all(nid in node_ids for nid in step["nodeIds"]), (
            f"Native tour step {step.get('title')} has dangling nodeIds"
        )


def main() -> int:
    assert MODEL_PATH.exists(), f"Missing model SSOT: {MODEL_PATH}"
    assert UA_GRAPH_PATH.exists(), f"Missing UA graph: {UA_GRAPH_PATH}"
    assert UA_NATIVE_PATH.exists(), f"Missing UA native graph: {UA_NATIVE_PATH}"
    assert UI_GRAPH_PATH.exists(), f"Missing UI graph: {UI_GRAPH_PATH}"
    assert UI_GRAPH_JS_PATH.exists(), f"Missing UI JS fallback bundle: {UI_GRAPH_JS_PATH}"

    model = json.loads(MODEL_PATH.read_text(encoding="utf-8"))
    ua_graph = json.loads(UA_GRAPH_PATH.read_text(encoding="utf-8"))
    ui_graph = json.loads(UI_GRAPH_PATH.read_text(encoding="utf-8"))
    js_text = UI_GRAPH_JS_PATH.read_text(encoding="utf-8").strip()
    assert js_text.startswith("window.PITCH_KNOWLEDGE_GRAPH = ") and js_text.endswith(";"), (
        "Invalid graph-data.js wrapper format"
    )
    ui_js_graph = json.loads(js_text[len("window.PITCH_KNOWLEDGE_GRAPH = ") : -1])

    assert ua_graph == ui_graph, "Mismatch between .understand-anything/knowledge-graph.json and UI graph-data.json"
    assert ua_graph == ui_js_graph, "Mismatch between .understand-anything/knowledge-graph.json and UI graph-data.js"

    nodes = ua_graph["nodes"]
    edges = ua_graph["edges"]
    tours = ua_graph["tours"]

    node_by_id = {n["id"]: n for n in nodes}
    assert len(node_by_id) == len(nodes), "Duplicate node IDs detected"

    # 1. Edge integrity & zero orphans
    connected: set[str] = set()
    neighbors: dict[str, set[str]] = {nid: set() for nid in node_by_id}
    for e in edges:
        src, dst = e["source"], e["target"]
        assert src in node_by_id, f"Dangling edge source: {src}"
        assert dst in node_by_id, f"Dangling edge target: {dst}"
        connected.add(src)
        connected.add(dst)
        neighbors[src].add(dst)
        neighbors[dst].add(src)

    orphans = sorted(set(node_by_id) - connected)
    assert not orphans, f"Orphan nodes found: {orphans}"

    # 2. Tour integrity
    assert len(tours) >= 3, f"Expected at least 3 guided tours, found {len(tours)}"
    for t in tours:
        for nid in t["nodeIds"]:
            assert nid in node_by_id, f"Tour {t['id']} references unknown node {nid}"

    # 3. Source path existence
    for n in nodes:
        sp = REPO_ROOT / n["sourcePath"]
        assert sp.exists(), f"Broken sourcePath on {n['id']}: {n['sourcePath']}"

    # 4. Slide 01..11 coverage & cross-layer connectivity
    for idx in range(1, 12):
        sid = f"slide-{idx:02d}"
        assert sid in node_by_id, f"Missing {sid}"
        non_slide_neighbors = [
            nid for nid in neighbors[sid] if node_by_id[nid]["layer"] != "pitch_slide"
        ]
        assert non_slide_neighbors, f"{sid} has no Business/Financial/Technology/Threat neighbor"

    # 5. Numeric parity with data/petroshield_verified_model.json
    opp = model["opportunityCost"]
    cost = model["costStructure"]
    tel = model["telemetryUnitEconomics"]
    base = model["scenarios"]["base"]

    assert node_by_id["slide-01"]["metrics"]["mttdGlobalDays"] == opp["mttdGlobalDays"]
    assert node_by_id["slide-01"]["metrics"]["mttdBrazilDays"] == opp["mttdBrazilDays"]
    assert node_by_id["slide-01"]["metrics"]["mttdAxeguardSeconds"] == opp["mttdAxeguardSeconds"]
    assert node_by_id["slide-10"]["metrics"]["year1TotalCashOutlayBRL"] == cost["year1TotalCashOutlayBRL"]
    assert node_by_id["slide-10"]["metrics"]["tco3YearsBRL"] == cost["tco3YearsBRL"]
    assert node_by_id["slide-10"]["metrics"]["roi3Years"] == base["roi3Years"]
    assert node_by_id["slide-10"]["metrics"]["npv12PctBRL"] == base["npv12PctBRL"]
    assert node_by_id["slide-10"]["metrics"]["paybackMonths"] == base["paybackMonths"]
    assert node_by_id["slide-11"]["metrics"]["exposureRoiY1"] == opp["exposureRoiY1"]
    assert node_by_id["fin-cost-structure"]["metrics"]["setupYear0BRL"] == cost["setupYear0BRL"]
    assert node_by_id["tech-xr-ot-telemetry"]["metrics"]["combinedDailyGB"] == tel["combinedThroughput"]["dailyGB"]

    # 6. Understand-Anything native KnowledgeGraphSchema validation
    ua_native = json.loads(UA_NATIVE_PATH.read_text(encoding="utf-8"))
    verify_native_schema(ua_native, expected_node_count=len(nodes), expected_edge_count=len(edges))

    print(
        f"OK pitch knowledge graph verified: {len(nodes)} nodes, {len(edges)} edges, "
        f"{len(tours)} tours, 11/11 slides linked, 100% SSOT numeric parity, "
        f"Understand-Anything native KnowledgeGraphSchema valid."
    )
    return 0


if __name__ == "__main__":
    sys.exit(main())
