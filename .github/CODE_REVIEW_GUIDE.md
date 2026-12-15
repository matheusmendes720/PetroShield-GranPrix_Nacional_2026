# Guia de Code Review — Artefatos de Pitch, Dados e Decks

Revisão rápida e objetiva. Cada PR responde a quatro perguntas.

## 1. Linhagem de dados
- Todo número exibido (slide, roteiro, dashboard, docs) existe em `data/petroshield_verified_model.json`?
- `[public_verified]` e `[econometric_model]` continuam separados?
- Houve alteração em `build_financial_model.py`? Então `--verify` passou e o JSON foi regenerado.

## 2. Interpretabilidade situacional (visual)
- Em 5 segundos, o público entende o ponto do slide?
- Hierarquia clara: título > número-chave > detalhe.
- Legível em iframe 1080×580 e em tela cheia.

## 3. Discurso e tempo
- Cada sigla tem tradução curta na hora (SOC, SCADA, DLP, MTTD, TCO, VPL…).
- Tempo por versão confere: 3m ≈ 180s · 5m ≈ 300s · 10m ≈ 600s.
- Roteiro, `tts_timeline_10m_5m_3m.json` e `canvas.html` contam a mesma história.

## 4. Reversibilidade
- Commit atômico, descrição diz o que muda e o que não muda.
- `python scripts/build_pitch_decks.py` regenera v3m/v5m/v10m sem diff inesperado.
- Deploy tem caminho de volta (git revert no gh-pages; `rollback.ps1` no Netlify).

## Fluxo
1. Issue do cluster certo (template) → branch `feat/<cluster>-<tema>` → PR com o template.
2. CI/gates locais: `verify_pitch_specs.py --deck`.
3. Merge por squash; publicar com `scripts/deploy_pitch_deck_pages.ps1`.
