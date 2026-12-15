## O que muda
<!-- 1-3 linhas: qual artefato (deck v3m/v5m/v10m, canvas, dado, script) e por quê -->

## Cluster / Issue(s)
Closes #
<!-- cluster:pitch-decks | cluster:hyperframes | cluster:data-product | cluster:ux-ui | cluster:ci-cd -->

## Spec IDs afetados
<!-- PITCH-01..04, IFRAME-01..04, FIN-01..05, UX-01..03, DOCS-01, CICD-01..02 -->

## Preview / Evidência
- Deck: <!-- https://matheusmendes720.github.io/PetroShield-GranPrix_Nacional_2026/v3m/ -->
- Netlify preview: <!-- URL do deploy preview, se aplicável -->
- Screenshot / gravação: <!-- anexar -->

## Checklist de revisão
- [ ] `python scripts/build_pitch_decks.py` rodado e saída versionada (v3m/v5m/v10m coerentes com o master)
- [ ] `python scripts/analytics/verify_pitch_specs.py --deck` passa
- [ ] Números financeiros vêm de `data/petroshield_verified_model.json` (sem valores digitados à mão)
- [ ] Toda sigla falada tem tradução imediata no roteiro correspondente
- [ ] Iframes carregam (CSP `frame-ancestors` ok) e há fallback "Abrir ↗"
- [ ] Tempo do roteiro confere (3m ≈ 180s, 5m ≈ 300s, 10m ≈ 600s)
- [ ] Mudança é reversível (commit atômico; deploy anterior identificado para rollback)
