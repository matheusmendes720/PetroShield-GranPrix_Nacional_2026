# Visual Design System, Hyperframes Motion & Layout Specification

## 1. Canonical Color Tokens
- **Primary Canvas:** `#060A0F` (Obsidian Cyber) / `#05070A` (Deep Terminal)
- **Surface Glass:** `rgba(10, 25, 41, 0.72)` with `backdrop-filter: blur(10px)`
- **PetroShield Matrix Green:** `#00FF41` / `#39FF14` (positive ROI, DLP sanitized, active shield)
- **Petrobras Sovereign Gold:** `#D4A017` / `#FFC83D` (executive highlights, Brazilian sovereignty, key metrics)
- **Telemetry Cyan:** `#00F2FF` (network/OT flows, interactive controls, Hyperframes accents)
- **Breach Alert Red:** `#FF3131` / `#FF4757` (attack vectors, unmitigated risk, SIEM legacy cost)

## 2. Typography & Readability Inside Iframes
- **Display / Headings:** `Space Grotesk` / `Inter` (`700`, tight tracking)
- **Telemetry / Financial Figures:** `JetBrains Mono` / `Courier New` (`tabular-nums` so counters never jitter)
- **Iframe Viewport Target:** All 4 embedded apps MUST remain legible at `1080×580` (typical 16:9 slide iframe inner box) with zero horizontal scrollbars.

## 3. Hyperframes & Motion Choreography Guidelines
- **Text-Motion Cadence:** Headlines enter with `240ms` ease-out translateY (`12px -> 0`); key KPIs use `tabular-nums` animated count-ups (`0 -> 197`, `0 -> 47x`).
- **Animated Charts:** Cumulative 36-month ROI curve highlights the `M03` (`2,3m`) payback intersection; horizontal benchmark bars animate left-to-right comparing historical losses (`US$ 5M–300M`) vs PetroShield Year 1 (`R$ 7,54M`).
- **Vertical 9:16 Scientific Motion Clips (Veo 3 / Nano Banana):** Framed cleanly as side-by-side hero visual cards on problem, XR DLP, and Agentic SOC slides, never obscuring text.
