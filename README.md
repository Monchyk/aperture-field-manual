# Aperture Field Manual

An in-universe Aperture Science field manual documenting one test subject's project
landscape, AI-orchestration infrastructure, and the neurodivergent operating system
built around it. A Portal-flavoured interactive web zine — narrated by GLaDOS (the
governor), motivated by Cave Johnson (the grit).

Second in a series. The first — the **[Aperture Forest Operations Manual](https://monchyk.github.io/burn-lights/)**
(burn-lights) — proved the format. This one is broader, deeper, and indexed for navigation.

**Live:** deployed from `main` by `.github/workflows/deploy.yml` (custom domain in `CNAME`).

---

## Status — complete (13/13 chambers live)

Built (13 chambers live):

- `index.html` — Facility Directory (navigation hub, card grid)
- `pages/governor.html` — **The Governor**: speed limiter + **interactive battery pre-flight**
- `pages/gears.html` — **The Gear System**: 4-gear engine, stress test + **live gear switcher**
- `pages/workshop.html` — **The Workshop**: the human operating model
- `pages/emotionhue.html` — **EmotionHue**: light engine + **interactive customisation console**
- `pages/letssavefood.html` — **Let's Save Food**: .NET/EF Core food-bank engine + **interactive audit-trail generator**
- `pages/schrutelibrary.html` — **The Schrute Memorial Library**: an over-engineered class hierarchy (LibraryItem > Shelf > Book > Chapter > Page > Note) that turns out to be load-bearing + **interactive Charity Poker book** — pick a real effective-giving cause, watch a simulated poker night, see the pot split 60/25/15
- `pages/graveyard.html` — **The Graveyard** (07): three generations of a pipeline + **interactive timeline** (scope shrinks, shipped grows)
- `pages/livingvault.html` — **The Living Vault**: zero-quota self-monitoring pipeline, Mermaid flow diagrams + **two interactive graphs** (a curated "process spine" and a colour-by-community "constellation", both from real graph.json) + verbatim `graphify explain`/`path` output
- `pages/hardware.html` — **The Hardware** (09): one 8 GB card + **interactive VRAM allocator** (concurrent loads OOM, sequential fits)
- `pages/collab.html` — **Collaboration Protocol** (12): **joint-operations authorization form**
- `pages/calibration.html` — **The Calibration Lab** (13): the facility measures its own instruments. Interactive **wiring test** (turn the retired gear dial, watch the model lamp stay dead while the behaviour lamp moves) + a **four-run selector** for the stress-test series. Documents the gear→model null result, the prose-binds finding, the collapse to tier/effort/max_parallel, and a rejected rule that regrew across 7 documents
- `pages/miscwing.html` — **The Misc Wing**: auxiliary test chambers, starting with a **draggable ER/schema explorer** (drag entities, toggle visibility, cycle cardinality) + live DDL/Mermaid output + copy-to-clipboard, patrolled by three animated spy flies
- `pages/philosophy.html` — **The Prime Directive**: the one rule + **interactive radial map**
- `style.css`, `script.js` — shared component library + behaviour

**Interactive elements (all plain JS, no libraries):** battery pre-flight (GLaDOS gates the
session), gear switcher (page rewrites its own verbosity), radial convergence map
(hover-to-light, click-to-travel), EmotionHue console (drive a virtual light room by
weather + emotional profile + master knob), Let's Save Food audit generator (run real
inventory operations, watch each one append the exact `AuditLog` row EF Core would write),
Living Vault context web (hover the real 420-node graph to trace genuine EXTRACTED/INFERRED
connections). One scoped exception to the no-library rule: `livingvault.html` loads
**Mermaid.js** from a CDN (only that page) to render its flow diagrams — mirroring the vault's
own `concept.py`, which emits Mermaid natively.

All 13 chambers are live. Chamber 13 (The Calibration Lab) was appended after the facility was declared complete: the routing engine documented in Chamber 02 was measured and found never to have been connected to model selection. It holds the autopsy, the four-run stress-test series, and the three-axis system that replaced the four-gear dial.

**Point of Origin** (hidden, site-wide): six small Stargate-style chevrons are tucked into the
six live chambers below — find them all, then interact with the sealed subject node on the
Living Vault page to open the dial. The seventh glyph can only be completed by tracing it by
hand; no click can substitute. Reward is not documented here on purpose.

---

## Structure

```
aperture-field-manual/
  index.html          # Page 0: Facility Directory
  style.css           # Shared industrial CSS (forked from burn-lights)
  script.js           # Shared JS: Perlin noise, accordions, page-detect
  pages/
    governor.html     # Page 1
    philosophy.html   # Page 11
    ...               # (added per phase)
  README.md
```

## Tech

Plain HTML/CSS/JS. No framework, no build step, no bundler. One `style.css`, one
`script.js` shared across every page; page-specific behaviour is gated by element IDs
so nothing runs where it doesn't belong.

Fonts load from Google Fonts (`Share Tech Mono`, `Barlow`, `Barlow Condensed`) — the
only external dependency. Works on GitHub Pages; degrades to system monospace/sans
offline.

**Paths:** `index.html` at root uses `./style.css`; files in `pages/` use `../style.css`.
Get this wrong and GitHub Pages 404s the stylesheet silently.

## Run locally

Open `index.html` in a browser. That's it. For clean relative paths you can also serve
the folder:

```
python -m http.server 8000
# then open http://localhost:8000
```

## Deploy (GitHub Pages)

1. Create the `aperture-field-manual` repo on GitHub.
2. Push these files to `main`.
3. Settings → Pages → Source: `main` / root.
4. Site publishes at `https://<user>.github.io/aperture-field-manual/`.

---

*"We do what we must, because we can." — with apologies to Aperture Science.*
