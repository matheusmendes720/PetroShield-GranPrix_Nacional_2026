#!/usr/bin/env python3
"""
Build the versioned PetroShield pitch decks from the single 22-slide master.

Outputs (under 06_Entregas/pitch_deck/):
  v3m/index.html   3-min final live cut   (14 slides, 03:00)
  v5m/index.html   5-min solo rehearsal   (17 slides, 05:00)
  v10m/index.html  10-min master / TTS    (22 slides, 10:00)
and (idempotently) injects a version switcher bar into index.html and canvas.html.

Stdlib only. Run:  python scripts/build_pitch_decks.py
"""

from __future__ import annotations

import json
import re
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[1]
DECK_DIR = REPO_ROOT / "06_Entregas" / "pitch_deck"
TIMELINE = REPO_ROOT / "07_TCC_Spec_Studio" / "pitch_scripts" / "tts_timeline_10m_5m_3m.json"

# Master deck order (0-based):
# 0 s1 hook | 1 s2 campos hook | 2 s3 xr paradox | 3 s4 5 vectors | 4 s5 campos timeline
# 5 s6 br vulnerabilities | 6 live-1 hub+soc | 7 s7 mitigation | 8 s8 unique proposal
# 9 s9 soc playground | 10 s10 autonomous detection | 11 s11 L7 core | 12 live-2 axe-guard
# 13 live-3 finance cto | 14 s12 lean canvas | 15 s13 opportunity cost | 16 s14 pilot CTA
# 17 s15 evidence | 18 s16 before/after | 19 s17 market | 20 s18 soc response | 21 live-4 docs
VERSIONS = {
    "3m": {
        "label": "3 MIN",
        "duration": 180,
        "title": "PetroShield · Pitch 3 min (Final Live)",
        "indices": [0, 1, 2, 3, 4, 5, 6, 8, 11, 12, 13, 14, 16, 21],
    },
    "5m": {
        "label": "5 MIN",
        "duration": 300,
        "title": "PetroShield · Pitch 5 min (Treino Solo)",
        "indices": [0, 1, 2, 3, 4, 5, 6, 7, 8, 10, 11, 12, 13, 14, 15, 16, 21],
    },
    "10m": {
        "label": "10 MIN",
        "duration": 600,
        "title": "PetroShield · Pitch 10 min (Master YouTube/TTS)",
        "indices": list(range(22)),
    },
}

BAR_START = "<!-- VERSION-BAR:START -->"
BAR_END = "<!-- VERSION-BAR:END -->"
TP_START = "<!-- TELEPROMPTER:START -->"
TP_END = "<!-- TELEPROMPTER:END -->"

BAR_CSS = """
.ver-bar{position:fixed;top:8px;left:50%;transform:translateX(-50%);z-index:9999;display:flex;gap:6px;
  align-items:center;padding:5px 8px;border-radius:8px;background:rgba(6,10,15,.88);
  border:1px solid rgba(0,242,255,.3);backdrop-filter:blur(6px);font-family:'JetBrains Mono',monospace}
.ver-bar a{font-size:11px;font-weight:700;letter-spacing:.8px;text-decoration:none;padding:4px 9px;border-radius:5px;
  color:#8fa6bf;border:1px solid transparent}
.ver-bar a:hover{color:#00f2ff;border-color:rgba(0,242,255,.4)}
.ver-bar a.cur{color:#00ff41;border-color:#00ff41;background:rgba(0,255,65,.12)}
.ver-bar .sep{width:1px;height:14px;background:rgba(255,255,255,.18)}
"""

TP_CSS = """
.tp-drawer{position:fixed;left:50%;bottom:54px;transform:translateX(-50%);z-index:9998;width:min(980px,94vw);
  background:rgba(6,10,15,.94);border:1px solid rgba(0,255,65,.4);border-radius:12px;padding:12px 16px;
  font-family:'Segoe UI',Inter,sans-serif;color:#e6f1ff;display:none;box-shadow:0 14px 40px rgba(0,0,0,.7)}
.tp-drawer.open{display:block}
.tp-top{display:flex;align-items:center;justify-content:space-between;gap:10px;margin-bottom:8px;
  font-family:'JetBrains Mono',monospace;font-size:12px}
.tp-clock{font-size:22px;font-weight:800;color:#00ff41}
.tp-clock.over{color:#ff3131}
.tp-btn{font-family:inherit;font-size:11px;font-weight:700;padding:5px 10px;border-radius:5px;cursor:pointer;
  border:1px solid rgba(0,242,255,.45);background:rgba(0,242,255,.1);color:#00f2ff;margin-left:6px}
.tp-bar{height:4px;background:rgba(255,255,255,.1);border-radius:2px;overflow:hidden;margin-bottom:8px}
.tp-bar>i{display:block;height:100%;width:0;background:#00ff41}
.tp-seg{font-size:11px;color:#d4a017;font-family:'JetBrains Mono',monospace}
.tp-text{font-size:19px;line-height:1.5;margin:6px 0;color:#fff}
.tp-meta{font-size:12px;color:#8fa6bf}
"""

BAR_JS_TOKEN = "__TP_DATA__"
TP_JS = """
(function(){
  var D = __TP_DATA__;
  var drawer = document.getElementById('tpDrawer');
  if(!drawer) return;
  var clock = document.getElementById('tpClock'), bar = document.getElementById('tpBar'),
      seg = document.getElementById('tpSeg'), txt = document.getElementById('tpText'),
      meta = document.getElementById('tpMeta'), go = document.getElementById('tpGo');
  var t0 = null, base = 0, timer = null;
  function fmt(s){ s=Math.max(0,Math.floor(s)); var m=Math.floor(s/60), r=s%60; return (m<10?'0':'')+m+':'+(r<10?'0':'')+r; }
  function elapsed(){ return base + (t0 ? (Date.now()-t0)/1000 : 0); }
  function current(e){
    var s = D.segments, pick = s[s.length-1];
    for (var i=0;i<s.length;i++){ if (e>=s[i].startSec && e<s[i].endSec){ pick=s[i]; break; } }
    return pick;
  }
  function render(){
    var e = elapsed(), left = D.duration - e;
    clock.textContent = (left>=0 ? '-' : '+') + fmt(Math.abs(left)) + ' / ' + fmt(D.duration);
    clock.className = 'tp-clock' + (left<0 ? ' over' : '');
    bar.style.width = Math.min(100, e/D.duration*100) + '%';
    var c = current(e);
    seg.textContent = 'Slide ' + c.slide + ' · ' + fmt(c.startSec) + '–' + fmt(c.endSec) + ' · ' + c.title;
    txt.textContent = c.spokenText;
    meta.textContent = 'Entonação: ' + (c.intonation||'-') + '  |  Justificativa: ' + (c.justification||'-');
    go.style.display = c.iframeUrl ? 'inline-block' : 'none';
    if (c.iframeUrl) go.href = c.iframeUrl;
  }
  function start(){ if(!t0){ t0=Date.now(); timer=setInterval(render,250);} render(); }
  function pause(){ if(t0){ base=elapsed(); t0=null; clearInterval(timer);} render(); }
  document.getElementById('tpStart').onclick = function(){ if(t0){pause(); this.textContent='▶ Retomar';} else {start(); this.textContent='⏸ Pausar';} };
  document.getElementById('tpReset').onclick = function(){ pause(); base=0; document.getElementById('tpStart').textContent='▶ Iniciar'; render(); };
  document.addEventListener('keydown', function(ev){
    if ((ev.key==='p'||ev.key==='P') && !ev.ctrlKey && !ev.metaKey){ drawer.classList.toggle('open'); render(); }
  });
  render();
})();
"""


def load_timeline(key: str) -> dict:
    data = json.loads(TIMELINE.read_text(encoding="utf-8"))
    return {"segments": data["tracks"][key]}


def strip_injected(html: str) -> str:
    for a, b in ((BAR_START, BAR_END), (TP_START, TP_END)):
        html = re.sub(r"\n?" + re.escape(a) + r".*?" + re.escape(b), "", html, flags=re.S)
    return html


def bar_html(current: str, prefix: str) -> str:
    """prefix: '' for root index.html/canvas.html, '../' for v*/index.html"""
    def link(key: str, label: str, href: str) -> str:
        cls = ' class="cur"' if key == current else ""
        return f'<a{cls} href="{href}">{label}</a>'

    parts = [
        link("3m", "3M", f"{prefix}v3m/"),
        link("5m", "5M", f"{prefix}v5m/"),
        link("10m", "10M", f"{prefix}v10m/"),
        '<span class="sep"></span>',
        link("full", "FULL", f"{prefix}index.html" if prefix else "index.html"),
        link("canvas", "CANVAS", f"{prefix}canvas.html"),
    ]
    return (
        BAR_START
        + f"<style>{BAR_CSS}</style>"
        + '<div class="ver-bar" id="verBar">'
        + "".join(parts)
        + "</div>"
        + BAR_END
    )


def teleprompter_html(key: str, duration: int) -> str:
    tl = load_timeline(key)
    data = {"duration": duration, "segments": tl["segments"]}
    js = TP_JS.replace(BAR_JS_TOKEN, json.dumps(data, ensure_ascii=False))
    return (
        TP_START
        + f"<style>{TP_CSS}</style>"
        + '<div class="tp-drawer" id="tpDrawer">'
        + '<div class="tp-top"><span class="tp-clock" id="tpClock">--:--</span>'
        + '<span>Teleprompter (tecla <b>P</b>)'
        + '<button class="tp-btn" id="tpStart" type="button">▶ Iniciar</button>'
        + '<button class="tp-btn" id="tpReset" type="button">⟲ Reset</button>'
        + '<a class="tp-btn" id="tpGo" href="#" target="_blank" rel="noopener" '
        + 'style="text-decoration:none;display:none">ABRIR DEMO ↗</a></span></div>'
        + '<div class="tp-bar"><i id="tpBar"></i></div>'
        + '<div class="tp-seg" id="tpSeg"></div>'
        + '<div class="tp-text" id="tpText"></div>'
        + '<div class="tp-meta" id="tpMeta"></div></div>'
        + f"<script>{js}</script>"
        + TP_END
    )


def inject_after_body(html: str, block: str) -> str:
    return re.sub(r"(<body[^>]*>)", lambda m: m.group(1) + "\n" + block, html, count=1)


def split_master(html: str):
    m_deck = re.search(r'<div class="deck" id="deck">', html)
    if not m_deck:
        raise SystemExit("deck container not found")
    sections = re.findall(r'<section class="slide[^>]*>.*?</section>', html, flags=re.S)
    if len(sections) != 22:
        raise SystemExit(f"expected 22 slides in master, found {len(sections)}")
    head = html[: m_deck.end()]
    tail_idx = html.rfind("</section>") + len("</section>")
    tail = html[tail_idx:]
    return head, sections, tail


def rewrite_paths(html: str) -> str:
    html = re.sub(r'(src|href|poster)="assets/', r'\1="../assets/', html)
    html = re.sub(r'(src|href)="diagrams/', r'\1="../diagrams/', html)
    html = re.sub(r"url\((['\"]?)assets/", r"url(\1../assets/", html)
    html = html.replace('href="./canvas.html"', 'href="../canvas.html"')
    return html


def build_version(master_clean: str, key: str, spec: dict) -> str:
    head, sections, tail = split_master(master_clean)
    kept = [sections[i] for i in spec["indices"]]

    # Only the first slide is "active".
    fixed = []
    for n, s in enumerate(kept):
        s = re.sub(r"\s+active(?=[\s\"])", "", s, count=1) if n else s
        fixed.append(s)
    assert "active" in fixed[0].split(">")[0], "first kept slide must be active"

    html = head + "\n\n" + "\n\n".join(fixed) + "\n" + tail

    # title + counter
    html = re.sub(r"<title>.*?</title>", f"<title>{spec['title']}</title>", html, count=1, flags=re.S)
    total = len(kept)
    html = re.sub(r"(</span>\s*/\s*)\d+(</div>)", rf"\g<1>{total}\g<2>", html, count=1)

    # CTX array filtered to kept slides
    m = re.search(r"const CTX = \[(.*?)\];", html, flags=re.S)
    if m:
        items = re.findall(r"'([^']*)'", m.group(1))
        ctx = [items[i] for i in spec["indices"]]
        html = html.replace(m.group(0), "const CTX = [" + ",".join(f"'{c}'" for c in ctx) + "];")

    html = rewrite_paths(html)
    html = inject_after_body(html, bar_html(key, "../") + teleprompter_html(key, spec["duration"]))
    return html


def patch_canvas(canvas: str) -> str:
    canvas = strip_injected(canvas)
    block = (
        BAR_START
        + '<div class="actions" style="display:none"></div>'
        + '<div style="position:fixed;bottom:14px;right:14px;z-index:60;display:flex;gap:6px;'
        + "font-family:'JetBrains Mono',monospace;font-size:11px\">"
        + '<a href="v3m/" style="color:#00ff41;border:1px solid #00ff41;padding:6px 10px;border-radius:6px;'
        + 'text-decoration:none;background:rgba(6,10,15,.9)">DECK 3M ↗</a>'
        + '<a href="v5m/" style="color:#00f2ff;border:1px solid #00f2ff;padding:6px 10px;border-radius:6px;'
        + 'text-decoration:none;background:rgba(6,10,15,.9)">DECK 5M ↗</a>'
        + '<a href="v10m/" style="color:#d4a017;border:1px solid #d4a017;padding:6px 10px;border-radius:6px;'
        + 'text-decoration:none;background:rgba(6,10,15,.9)">DECK 10M ↗</a></div>'
        + BAR_END
    )
    return inject_after_body(canvas, block)


def main() -> int:
    index_path = DECK_DIR / "index.html"
    master = strip_injected(index_path.read_text(encoding="utf-8"))

    for key, spec in VERSIONS.items():
        out = DECK_DIR / f"v{key}"
        out.mkdir(parents=True, exist_ok=True)
        html = build_version(master, key, spec)
        (out / "index.html").write_text(html, encoding="utf-8")
        print(f"built v{key}/index.html: {len(spec['indices'])} slides, {spec['duration']}s, {len(html)//1024} KB")

    full = inject_after_body(master, bar_html("full", ""))
    index_path.write_text(full, encoding="utf-8")
    print("patched index.html with version bar")

    canvas_path = DECK_DIR / "canvas.html"
    canvas_path.write_text(patch_canvas(canvas_path.read_text(encoding="utf-8")), encoding="utf-8")
    print("patched canvas.html with deck version links")
    return 0


if __name__ == "__main__":
    sys.exit(main())
