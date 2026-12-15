# TLC Spec-Driven Tasks & Verification Matrix

| Slice | Scope | Requirement IDs | Verification Command / Proof | Status |
|---|---|---|---|---|
| **Slice 1** | Spec foundation (`product.md`, `technology.md`, `spec.md`, `design.md`, `veo3_scene_prompts.md`, `tasks.md`) | All | Files present & committed on `main` | `[x]` |
| **Slice 2** | 10m / 5m / 3m scripts + `tts_timeline_10m_5m_3m.json` + `verify_pitch_specs.py` | `PITCH-01..04` | `python scripts/analytics/verify_pitch_specs.py` | `[ ]` |
| **Slice 3** | 3 Nano Banana visuals + `canvas.html` + 4-iframe `index.html` + `gh-pages` deploy | `IFRAME-01..04`, `UX-02` | `python scripts/analytics/verify_pitch_specs.py --deck` + `HTTP 200` on `github.io` | `[ ]` |
| **Slice 4** | CTO 3-Tab `PetroShield_Finance-CyberSec` redesign + unit tests | `FIN-01..05` | `npm run lint`, `npm test`, `npm run build` | `[ ]` |
| **Slice 5** | `AXE-Guard` & `SOC-sys` iframe polish + `/docs/` portal + Netlify CSP `frame-ancestors` + Prod Ship | `UX-01`, `UX-03`, `DOCS-01`, `CICD-01..02` | `ship.ps1 -Mode prod` + `verify-dist.mjs` | `[ ]` |
| **Slice 6** | Full live HTTP & header audit across GitHub Pages + Netlify | All | All 9 live URLs return `200` with verified content/headers | `[ ]` |
