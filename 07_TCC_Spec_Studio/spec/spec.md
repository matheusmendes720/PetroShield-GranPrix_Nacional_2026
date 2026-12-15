# Functional & Quality Specification (EARS Notation)

## Pitch & Storytelling (`PITCH`)
- **PITCH-01:** The studio SHALL provide a 10-minute master script (`01_pitch_10min_youtube_master.md`, 1,200–1,650 words) formatted for TTS and Hyperframes rendering, covering global attacker origins, Bacia de Campos reverse engineering, 4-layer COTS + Agentic SOC, 3-tab CTO financial analysis, Lean Canvas, risks, and roadmap.
- **PITCH-02:** The studio SHALL provide a 5-minute solo rehearsal script (`02_pitch_5min_rehearsal.md`, 580–850 words) synced to the same slide arc and prototype moments.
- **PITCH-03:** The studio SHALL provide a 3-minute final live script (`03_pitch_3min_final_live.md`, 320–460 words + 3 fractional prototype moments = 180s) leaving 120s for the pre-recorded video, with instant plain-Portuguese translations for every technical acronym.
- **PITCH-04:** The studio SHALL provide a machine-readable `tts_timeline_10m_5m_3m.json` mapping every spoken segment to slide number, start/end timestamps, intonation cues, and optional iframe URL.

## Live Deck & Storyboard Canvas (`IFRAME` & `UX`)
- **IFRAME-01:** Slide deck `index.html` SHALL embed `https://petroshield-hub.netlify.app/` (with switcher to `/soc-sys/`) in Moment 1 right after Petrobras vulnerabilities.
- **IFRAME-02:** Slide deck `index.html` SHALL embed `https://petroshield-hub.netlify.app/axe-guard/` in Moment 2 immediately after the Agentic SOC architecture diagram.
- **IFRAME-03:** Slide deck `index.html` SHALL embed `https://petroshield-hub.netlify.app/petroshield-finance/` in Moment 3 immediately before Lean Model Canvas & Economic Viability.
- **IFRAME-04:** Slide deck `index.html` SHALL embed `https://petroshield-hub.netlify.app/docs/` on the final closing slide.
- **UX-01:** `netlify.toml` SHALL allow `https://matheusmendes720.github.io` in `Content-Security-Policy: frame-ancestors` and omit `X-Frame-Options = "SAMEORIGIN"`.
- **UX-02:** Interactive `canvas.html` SHALL allow switching between `3m`, `5m`, and `10m` tracks, displaying per-slide visual elements, narration, intonation, and justification alongside the 3 Nano Banana visuals and Veo 3 prompts.
- **UX-03:** `AXE-Guard` and `SOC-sys` SHALL render cleanly inside a 1000px–1280px slide `<iframe>` without horizontal overflow or stale AI Studio `<title>` tags.

## CTO 3-Tab Finance-CyberSec (`FIN`)
- **FIN-01:** `PetroShield_Finance-CyberSec` SHALL organize all views into 3 executive CTO tabs: `1. Financeira & Perdas`, `2. Negócio, Cadeia & XR`, and `3. Infra IT & Contabilidade`.
- **FIN-02:** Tab 1 SHALL display 36-month cumulative avoided-loss vs. TCO curves, global breach financial benchmarks, and the 2D `F × C` sensitivity break-even matrix (`EAL ≥ R$ 6,29M/ano`).
- **FIN-03:** Tab 2 SHALL display the end-to-end value chain (VPN → IT/OT → 180 XR → Proxy L7 DLP → 6-Agent SOC), real Petrobras vendor risk scores, interactive L7 DLP Prompt Sandbox, offline `world.geojson` ThreatMap, SCADA health, and clickable LangGraph agents.
- **FIN-04:** Tab 3 SHALL display itemized Setup (`R$ 2,50M`) and Monthly OPEX (`R$ 420k/mês`) IT service accounting, telemetry unit economics (`43,92 TB/mês`, `R$ 9.563/TB`, `-83,2%` vs SIEM), competitor comparison, and 90-day pilot roadmap.
- **FIN-05:** Every number SHALL trace to `petroshieldModel.generated.ts` with zero hardcoded mock placeholders and zero uncaught HTML-as-JSON errors on Netlify.

## Documentation Portal & CI/CD (`DOCS` & `CICD`)
- **DOCS-01:** `petro-shield/docs-portal/index.html` SHALL deploy to `/docs/` with a sticky Table of Contents, search filter, and 8 synchronized business/tech/cybersec chapters.
- **CICD-01:** `verify-dist.mjs` SHALL verify all 5 app entrypoints, `world.geojson`, `docs/index.html`, and CSP `frame-ancestors` before any deploy.
- **CICD-02:** `ship.ps1` and `rollback.ps1` SHALL log deploys to `.logs/deploys.jsonl` and support instant zero-rebuild rollback.
