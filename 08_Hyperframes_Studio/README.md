# Hyperframes Studio — Render & Audio Pipeline

Deterministic HTML-to-MP4 rendering and timeline stitching pipeline for **PetroShield — GranPrix Nacional 2026**.

## Prerequisites

- **Node.js 18+**
- **Playwright + Chromium** (installed locally in `08_Hyperframes_Studio` or globally resolvable):
  ```powershell
  cd C:\Users\mathe\code_space\work\PetroShield-GranPrix_Nacional_2026\08_Hyperframes_Studio
  npm init -y
  npm install playwright
  npx playwright install chromium
  ```
- **FFmpeg** on `PATH`:
  ```powershell
  winget install Gyan.FFmpeg
  ```

---

## 1. Preview a Scene in Your Browser

Start a lightweight local HTTP server from `08_Hyperframes_Studio` and open `player.html`:

```powershell
cd C:\Users\mathe\code_space\work\PetroShield-GranPrix_Nacional_2026\08_Hyperframes_Studio
npx serve . -l 4173
```

Then open in your browser:
- Vertical (`9x16`): `http://localhost:4173/player.html?scene=HF-01&aspect=9x16`
- Widescreen (`16x9`): `http://localhost:4173/player.html?scene=HF-01&aspect=16x9`

---

## 2. Render a Scene to MP4

`render.mjs` serves `08_Hyperframes_Studio`, drives `window.__seek(t)` frame-by-frame in headless Chromium, and pipes PNG frames directly into FFmpeg (`libx264`, `yuv420p`, `+faststart`).

### Vertical (`9x16` — 1080x1920)
```powershell
cd C:\Users\mathe\code_space\work\PetroShield-GranPrix_Nacional_2026\08_Hyperframes_Studio
node render.mjs --scene HF-01 --aspect 9x16 --fps 30 --duration 8 --out output\HF-01_9x16.mp4
```

### Widescreen (`16x9` — 1920x1080) with Audio Muxing
```powershell
cd C:\Users\mathe\code_space\work\PetroShield-GranPrix_Nacional_2026\08_Hyperframes_Studio
node render.mjs --scene HF-01 --aspect 16x9 --fps 30 --duration 8 --audio audio\HF-01_narration.mp3 --out output\HF-01_16x9.mp4
```

---

## 3. Stitch Hyperframes + Veo 3.1 Clips + ElevenLabs Audio

`scripts\concat_timeline.ps1` normalizes every clip to the target resolution and frame rate (letterboxing/pillarboxing as needed), concatenates them in order, and applies EBU R128 loudness normalization (`loudnorm=I=-14:TP=-1.5:LRA=11`) to the narration track.

### Vertical Master (`9x16`)
```powershell
cd C:\Users\mathe\code_space\work\PetroShield-GranPrix_Nacional_2026\08_Hyperframes_Studio
.\scripts\concat_timeline.ps1 `
  -Clips @(
    "output\HF-01_9x16.mp4",
    "..\07_Veo3_Clips\veo_shot_01.mp4",
    "output\HF-02_9x16.mp4",
    "..\07_Veo3_Clips\veo_shot_02.mp4"
  ) `
  -Audio "..\06_Audio_ElevenLabs\narration_master.mp3" `
  -Aspect 9x16 `
  -Fps 30 `
  -Out "output\final_tcc_9x16.mp4"
```

### Widescreen Master (`16x9`)
```powershell
cd C:\Users\mathe\code_space\work\PetroShield-GranPrix_Nacional_2026\08_Hyperframes_Studio
.\scripts\concat_timeline.ps1 `
  -Clips @(
    "output\HF-01_16x9.mp4",
    "..\07_Veo3_Clips\veo_shot_01_16x9.mp4",
    "output\HF-02_16x9.mp4"
  ) `
  -Audio "..\06_Audio_ElevenLabs\narration_master.mp3" `
  -Aspect 16x9 `
  -Fps 30 `
  -Out "output\final_tcc_16x9.mp4"
```

---

## 4. Visual-Semiotic Architecture & Hyperframes Loop (`HF-01..HF-10`)

Canonical visual/semiotic structure for artifact sequencing (pre-TTS visual narrative blueprint):

### Chromatic & Semiotic Grammar
- **Obsidian (`#060A0F` / `#0C131D`)**: Tactical control-room canvas; establishes industrial sobriety and high-contrast legibility on 9:16 mobile/vertical projection.
- **Alert Red (`#FF3131`)**: Systemic risk, supply-chain breach, legacy vulnerability, and operational blindness (`322d BR / 197d Global`).
- **Gold (`#D4A017`)**: Transition vector, economic tension, and intermediate milestone markers.
- **Cyan (`#00F2FF`)**: Telemetry, edge devices, identity/DLP inspection, and structural flow.
- **Emerald (`#00FF41`)**: Antifragility, Zero-Trust lock-in, autonomous containment (`< 12s`), and audited financial return (`ROI 6,4x`, `VPL R$ 80,55M`, `47x` Ano 1).

### Narrative Artifact Sequence (Prologue → Diagnosis → Prototype → Proof)
1. **Diagnostic Prologue (`HF-08` → `HF-09` → `HF-10`, 8s each, 9:16)**:
   - `HF-08` — *Anatomia de Ataques Globais à Cadeia Logística & Fornecedores*: Impact bars + threat-actor attribution (`NotPetya/Maersk`, `Colonial Pipeline`, `MOVEit/Shell`, `Bacia de Campos / SA Exploration`). Punch: `1 ELO FRÁGIL NA CADEIA → PARALISIA BILIONÁRIA`.
   - `HF-09` — *Superfície de Ataque: Móveis, Portáteis, Vestíveis (XR) & Serviços Online*: 4-track `[DISPOSITIVO] → [CAUSA / VETOR] → [CONSEQUÊNCIA]` flow covering Offshore Mobile, 180 XR wearables, Third-Party VPN/Notebooks, and OAuth/APIs (`322 dias BR`). Punch: `PERÍMETRO DISSOLVIDO · 4 VETORES INVISÍVEIS NA BORDA`.
   - `HF-10` — *Diagnóstico Petrobras: Vulnerabilidade Legada × Contraste Antifragilidade*: Split-screen Red vs. Emerald matrix across 4 critical layers (`Terceiros & Borda`, `Dados Sísmicos & XR`, `Redes OT/SCADA`, `Cegueira Operacional`). Punch: `DO RISCO SISTÊMICO À ANTIFRAGILIDADE OPERACIONAL`.
2. **Core Technical & Economic Proof (`HF-01..HF-05`, `HF-07`)**:
   - `HF-01` (8s) — MTTC containment delta (`197d Global / 322d BR → 12s AxeGuard`).
   - `HF-02` (10s) — TCO vs. Perdas Evitadas (`R$ 120M` avoided vs. `R$ 18,86M` TCO 3Y, `VPL R$ 80,55M`, `ROI 6,4x`, `Payback 2,3 meses`).
   - `HF-03` (10s) — Telemetry & Unit Economics (`43,92 TB/mês`, `-83,2%` cost/TB vs. legacy SIEM).
   - `HF-04` (8s) — Multi-Agent LangGraph + DLP Sandbox (`6` autonomous nodes converging on `AXE-Guard Orchestrator`).
   - `HF-05` (8s) — Zero-Trust 6-Layer Defense (`MDM → QR/TPM 2.0 → OAuth 2.0 → Proxy DLP L7 → PAM → OT/SCADA < 12s`).
   - `HF-07` (8s) — 90-Day Rollout (`D0-30`, `D31-60`, `D61-90`) & `47x` Year-1 Exposure Return CTA (`petroshield-hub.netlify.app`).
