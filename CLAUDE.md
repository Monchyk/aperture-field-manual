
# Aperture Field Manual

## Gear

Default gear: 2

## Plan storage

Plan storage: HANDOFF.md (in this repo — the real source of truth)
Original plan: ~/.claude/plans/i-want-to-share-rustling-moonbeam.md (design bible, partly stale paths)

## Halt behavior

halt: false

## Active modes

# sonnet:build    — execute a clear plan
# sonnet:reason   — interpret, synthesize, structure
# opus:plan       — multi-phase planning
# opus:review     — validation gate before execution

## Stack

Language: HTML / CSS / JavaScript
Framework: None (plain static site)
Key dependencies: Google Fonts (Share Tech Mono, Barlow, Barlow Condensed), Mermaid.js CDN (livingvault.html only)
Test runner: Browser (manual) + tag-balance/link-check scripts (see HANDOFF.md §9)
Hosting: GitHub Pages, custom domain klaasm.be
Deploy: GitHub Actions `.github/workflows/deploy.yml` — every push to main uploads the WHOLE repo root to Pages (so never commit private notes here)

## Active phase

Current phase: complete — 13/13 chambers operational, nothing sealed (2026-12-09).
Remaining work is depth (HANDOFF.md §7 audit + §10), not breadth.

Checklist state:
- [x] Phase 1: Shared CSS/JS + Index + Philosophy + Governor
- [x] Phase 2: Gear System + Workshop + EmotionHue
- [x] Phase 3: Let's Save Food + Living Vault
- [x] Schrute Library (Charity Poker book) — landed ahead of schedule, out of order
- [x] Phase 4: Graveyard + Hardware
- [x] Phase 5: Misc Wing + Collaboration Protocol
- [x] Chamber 13 Calibration Lab (appendix, 2026-08-06)
- [ ] Phase 6: Cross-linking pass + voice consistency

## Notes

# READ HANDOFF.md FIRST — it has architecture, conventions, cross-link recipe, verification mandate
# Privacy: no other people's PII, Secrets project OFF LIMITS, neurodivergent framework in 3rd person
# Verification mandate: verify every claim against the actual source repo before writing (see HANDOFF.md §6)
# One script.js with page-detection pattern (element ID gates)
# Relative paths: root = ./style.css, pages/ = ../style.css (the #1 footgun)
# GLaDOS quote fatigue — keep new pages quote-light, engineering-heavy

- Kjell pieces (`kjell/`): printed dots are OFF by default. Any dots slider starts at 0, previews and thumbs are rendered without dots. Applies to new pieces too; source projects may still default to 100, so set it when copying in. (K. 2026-12-23)
