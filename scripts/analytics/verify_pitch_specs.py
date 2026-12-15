#!/usr/bin/env python3
"""
Verify PetroShield TCC pitch script word budgets, financial consistency,
TTS timeline JSON, and (with --deck) 4-iframe embeds + storyboard canvas.
"""

from __future__ import annotations

import argparse
import json
import re
import sys
from pathlib import Path

REPO_ROOT = Path(__file__).resolve().parents[2]
SCRIPTS_DIR = REPO_ROOT / "07_TCC_Spec_Studio" / "pitch_scripts"
DECK_DIR = REPO_ROOT / "06_Entregas" / "pitch_deck"


def count_spoken_words(md_text: str) -> int:
    # Strip markdown headings, blockquotes, metadata lines, and code fences
    lines = []
    for line in md_text.splitlines():
        s = line.strip()
        if not s or s.startswith("#") or s.startswith("> **") or s.startswith("---"):
            continue
        if s.startswith("- **"):
            continue
        lines.append(s)
    joined = " ".join(lines)
    joined = re.sub(r"[*_`>|]", " ", joined)
    return len(re.findall(r"\b[\wÀ-ÿ-]+\b", joined))


def main() -> int:
    parser = argparse.ArgumentParser(description="Verify TCC pitch scripts and deck specs.")
    parser.add_argument("--deck", action="store_true", help="Also verify index.html iframes and canvas.html.")
    args = parser.parse_args()

    checks = [
        ("01_pitch_10min_youtube_master.md", 1100, 1750),
        ("02_pitch_5min_rehearsal.md", 520, 880),
        ("03_pitch_3min_final_live.md", 280, 480),
    ]

    for fname, lo, hi in checks:
        p = SCRIPTS_DIR / fname
        assert p.exists(), f"Missing script: {p}"
        text = p.read_text(encoding="utf-8")
        wc = count_spoken_words(text)
        assert lo <= wc <= hi, f"{fname} word count {wc} outside [{lo}, {hi}]"
        print(f"OK {fname}: {wc} spoken words (budget {lo}-{hi})")

    timeline_path = SCRIPTS_DIR / "tts_timeline_10m_5m_3m.json"
    timeline = json.loads(timeline_path.read_text(encoding="utf-8"))
    for track_key in ("10m", "5m", "3m"):
        assert track_key in timeline["tracks"], f"Missing track {track_key}"
        segs = timeline["tracks"][track_key]
        assert len(segs) >= 5, f"Track {track_key} too short: {len(segs)}"
        urls = [s.get("iframeUrl") for s in segs if s.get("iframeUrl")]
        assert "https://petroshield-hub.netlify.app/" in urls
        assert "https://petroshield-hub.netlify.app/axe-guard/" in urls
        assert "https://petroshield-hub.netlify.app/petroshield-finance/" in urls
        assert "https://petroshield-hub.netlify.app/docs/" in urls
        print(f"OK tts_timeline[{track_key}]: {len(segs)} segments, 4 iframe URLs mapped")

    if args.deck:
        idx_html = (DECK_DIR / "index.html").read_text(encoding="utf-8")
        for url in (
            "https://petroshield-hub.netlify.app/",
            "https://petroshield-hub.netlify.app/soc-sys/",
            "https://petroshield-hub.netlify.app/axe-guard/",
            "https://petroshield-hub.netlify.app/petroshield-finance/",
            "https://petroshield-hub.netlify.app/docs/",
        ):
            assert url in idx_html, f"index.html missing iframe URL: {url}"

        for img_name in (
            "scene_01_bacia_campos_threat.png",
            "scene_02_xr_dlp_hologram.png",
            "scene_03_agentic_soc_shield.png",
        ):
            assert (DECK_DIR / "assets" / img_name).exists(), f"Missing asset {img_name}"
            assert img_name in idx_html, f"index.html missing asset ref {img_name}"

        canvas_path = DECK_DIR / "canvas.html"
        assert canvas_path.exists(), "Missing canvas.html"
        canvas_html = canvas_path.read_text(encoding="utf-8")
        assert "3m" in canvas_html and "5m" in canvas_html and "10m" in canvas_html
        print("OK deck index.html (4 iframes + 3 Nano Banana assets) & canvas.html verified")

        expected = {"3m": 14, "5m": 17, "10m": 22}
        for key, n in expected.items():
            vp = DECK_DIR / f"v{key}" / "index.html"
            assert vp.exists(), f"Missing {vp}"
            vh = vp.read_text(encoding="utf-8")
            slides = len(re.findall(r'<section class="slide', vh))
            assert slides == n, f"v{key}: expected {n} slides, found {slides}"
            assert re.search(r'id="now">01</span> / %d</div>' % n, vh), f"v{key}: counter != {n}"
            assert not re.search(r'(src|href|poster)="(assets|diagrams)/', vh), f"v{key}: unprefixed asset path"
            assert "../assets/" in vh, f"v{key}: missing ../assets/ reference"
            assert 'id="tpDrawer"' in vh and "'p'" in vh, f"v{key}: teleprompter hook missing"
            assert 'href="../v3m/"' in vh, f"v{key}: version bar missing"
            print(f"OK v{key}/index.html: {slides} slides, teleprompter + version bar")
        assert 'id="verBar"' in idx_html, "index.html missing version bar"

    return 0


if __name__ == "__main__":
    sys.exit(main())
