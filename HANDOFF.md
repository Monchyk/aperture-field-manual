# Aperture Field Manual — Build Handoff

**Purpose:** everything a fresh session needs to continue this zine without re-deriving
context. Read this first. It is the door-open artifact. Last updated 2026-12-09 (burn run: §2 table
refreshed to 13/13, mobile audit, stale gear refs repointed — see §10 top block).

---

## 1. What this is

A Portal/Aperture-Science-flavoured interactive web zine — an in-universe "field manual"
documenting Klaas's project landscape, AI-orchestration system, and the neurodivergent
operating system around it. Narrated by **GLaDOS** (the governor/roaster) and **Cave
Johnson** (the motivator). Second in a series; the first is the **burn-lights** zine
(`https://monchyk.github.io/burn-lights/`), whose CSS/JS this project forked.

**Audience:** tech-savvy friends (a dev brother, dev circles) who appreciate .NET/C#
architecture, EF Core, DB design, and the meta-layer. Navigable so people skip to interests.

**Original plan:** `C:\Users\klaas\.claude\plans\i-want-to-share-rustling-moonbeam.md`
(12-page spec + per-page MVP/stretch table + curated GLaDOS/Cave lines). Still the design
bible for unbuilt chambers — but **its source-file paths are partly stale** (see §7).

**Repo:** `C:\Users\klaas\Documents\Coding\Personal Projects\Repositories\aperture-field-manual\`
Remote: `github.com/Monchyk/aperture-field-manual` (exists; `main` tracks `origin/main`).
Deploys via `.github/workflows/deploy.yml` on push to `main`, custom domain `klaasm.be` (CNAME).
_(Older text here said "not on GitHub yet" — stale since the repo was created.)_

---

## 2. Current state

**Built & live (13 of 13 chambers; table refreshed 2026-12-09):**

| # | File | Chamber | Interactive |
|---|------|---------|-------------|
| 00 | `index.html` | Facility Directory (card grid) | — |
| 01 | `pages/governor.html` | The Governor | ✅ battery pre-flight form (`#governor-battery-form`) — gate retired, advisory |
| 02 | `pages/gears.html` | The Gear System | ✅ gear-verbosity switcher (`#gear-switcher`) — SUPERSEDED period piece, do not retro-edit |
| 03 | `pages/workshop.html` | The Workshop | (accordions) |
| 04 | `pages/emotionhue.html` | EmotionHue | ✅ light-room console (`#hue-canvas`) |
| 05 | `pages/letssavefood.html` | Let's Save Food | ✅ audit-trail generator (`#lsf-audit-demo`) |
| 06 | `pages/schrutelibrary.html` | The Schrute Memorial Library | ✅ Charity Poker book (`#poker-book`) |
| 07 | `pages/graveyard.html` | The Graveyard | ✅ three-generation timeline (`#graveyard-timeline`) — scope shrinks, shipped grows |
| 08 | `pages/livingvault.html` | The Living Vault | ✅ `#lv-context-web` + `#lv-constellation` + Mermaid (CDN, this page only) + Point of Origin dial (§11) |
| 09 | `pages/hardware.html` | The Hardware | ✅ 8 GB VRAM allocator (`#hardware-vram`) — concurrent OOMs, sequential fits |
| 10 | `pages/miscwing.html` | The Misc Wing | ✅ Schematics Lab (`#schem-app`) + spy flies |
| 11 | `pages/philosophy.html` | The Prime Directive | ✅ radial convergence map (`#philosophy-radial`, 12 nodes by design) |
| 12 | `pages/collab.html` | Collaboration Protocol | ✅ joint-operations authorization form (`#collab-auth`) |
| 13 | `pages/calibration.html` | The Calibration Lab (appendix) | ✅ wiring test (`#calib-wiring`) + four-run selector (`#calib-runs`) |
| — | `style.css`, `script.js` | shared infra | — |
| — | `README.md`, `HANDOFF.md` | docs | — |

**Nothing sealed.** Side pages in the same repo, outside the chamber chain (not part of the zine
narrative): `cat/` (Spiral Cat), `cat2/` (Spiral Tiles), `kjell/` (Kjell gallery: Moon Raft,
Poncho, Night Loom), `synapse/` (Deep House wiring network demo).

**⚠ Deploy note:** `.github/workflows/deploy.yml` publishes on every push to `main` (CNAME
`klaasm.be`). Committing locally is safe; **pushing = publishing.**

> **Coordination note, resolved:** the earlier note here flagged Chamber 06 vs. 10 as
> candidate homes for the Schematics Lab. 06 went to Charity Poker; **the Schematics Lab
> is built as Chamber 10 (Misc Wing)**, per the note's own recommendation. Both are now live.

**Linear read order (verified 2026-12-09, nav-next + footer prev/next consistent):**
governor(01) → gears(02) → workshop(03) → emotionhue(04) → letssavefood(05) →
schrutelibrary(06) → graveyard(07) → livingvault(08) → hardware(09) → miscwing(10) →
philosophy(11) → collab(12) → calibration(13) → index. Philosophy is still the thematic
convergence point (the radial), but no longer the end of the chain.

**⚠ New dependency (scoped):** `livingvault.html` is the FIRST page to load an external library —
Mermaid.js from `cdn.jsdelivr.net/npm/mermaid@11` via a `<script type="module">` at page end,
**only on that page** (all others stay dependency-free). It renders the flow/loop/ledger diagrams;
the hero `#lv-context-web` is bespoke SVG (no lib). If you ever want zero-dep purity back, the
Mermaid blocks can be swapped for hand-drawn SVGs — the user was offered all-bespoke and may still
choose it (they were away when the hybrid was picked as best-judgment).

---

## 3. Architecture & conventions (how to build a page that matches)

### Page skeleton (every page in `pages/`)
```html
<!DOCTYPE html><html lang="en"><head>
  <meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title>NAME — Aperture Field Manual</title>
  <link rel="stylesheet" href="../style.css">
</head><body>
<nav class="nav-bar">
  <a href="../index.html" class="nav-home">◄ FACILITY DIRECTORY</a>
  <span class="nav-title">CHAMBER NN — NAME</span>
  <a href="NEXT.html" class="nav-next">NEXT ►</a>
</nav>
<div class="page" data-page-num="AFM-0NN"> … </div>
<nav class="page-footer-nav">
  <a href="PREV.html">◄ PREV</a>
  <a href="../index.html" class="dir">FACILITY DIRECTORY</a>
  <a href="NEXT.html">NEXT ►</a>
</nav>
<script src="../script.js"></script>
</body></html>
```
**Paths are the #1 footgun:** `index.html` (root) uses `./style.css` / `./script.js`;
files in `pages/` use `../`. Get it wrong → Pages 404s silently.

### Shared CSS component library (`style.css`) — reuse these, don't reinvent
- **Layout:** `.page[data-page-num]`, `.nav-bar`, `.page-footer-nav`
- **Panels:** `.panel`, `.panel-dark`, `.panel-title`, `.warning-box`(`.danger`/`.info`), `.caution-stripe`
- **Content blocks:** `.classification`(`.ok`/`.info`), `.doc-id`, `.stat-row`/`.stat-box`/`.stat-value`/`.stat-label`, `.parts-list`(`.qty`/`.note`), `.steps`/`.step`/`.step-num`, `.compare`(`.bad`/`.good`/`.compare-vs`/`.compare-title`), `.grid-2`/`.grid-3`, `.badge`, `.topology`(`.node`/`.brain`/`.output`), `.socket-row`/`.socket`(`.active`/`.planned`), `.fake-form`, `.annotation`/`.margin-note`/`.revision-stamp`/`.redacted`, `.pictogram`
- **Zine-specific (added here):** `.card-grid`/`.section-card`(`.locked`) + card-head/num/status(`.operational`/`.construction`/`.sealed`)/title/desc/cat, `.cat-legend`/`.cat-chip`, `.accordion`/`.accordion-trigger`/`.accordion-title`/`.accordion-icon`/`.accordion-content[hidden]`, `.glados-quote`, `.cave-quote`, `.quote-attribution`, `.cascade`/`.cascade-stage`(`.intervention`)/stage-num/name/desc/tag + `.cascade-arrow`, `.battery-row`/`.battery`/`.cell`(`.filled`/`.low`), `.sealed-ref`, `.prime-rule`/rule-text/rule-sub
- **Interactive CSS:** `.bp-*` (battery), `.gear-demo`/`.gear-btn`/`.gear-level`, `.radial-node`/`.rn-line`/`.rn-dot`/`.rn-text`(+`.sealed`), `#hue-canvas`/`.hue-btn`/`.hue-group`/`#hue-energy`

### `script.js` = one file, page-detect pattern
Structure: Perlin/fBm (shared, used by `initHueConsole`) → **global** `initAccordions`/`initRedacted`/`initLocked` (run everywhere)
→ **page-specific** init functions, each early-returns if its gate element is absent →
`boot()` calls the globals + `initPages()`, and `initPages()` calls every page-specific fn.

**To add an interactive to a new page:**
1. Put a gate element with a unique `id` in the HTML (e.g. `id="lsf-entity-explorer"`).
2. Write `initLsfExplorer()` that does `const el = document.getElementById('lsf-entity-explorer'); if (!el) return;` then wires up.
3. Add `initLsfExplorer();` to `initPages()`.
4. Add its CSS to the "INTERACTIVE COMPONENTS" block in `style.css`.

Existing gates: `#governor-battery-form`, `#gear-switcher`, `#philosophy-radial`, `#hue-canvas`.

### Accordion markup (the primary "deeper detail" pattern)
```html
<div class="accordion">
  <button class="accordion-trigger" aria-expanded="false">
    <span class="accordion-title">TITLE</span><span class="accordion-icon">▸</span>
  </button>
  <div class="accordion-content" hidden> … </div>
</div>
```
JS is global — just use this structure and it works.

---

## 4. Cross-link recipe — DO THIS every time you unseal a chamber

Forgetting a step here is the easiest way to break the zine. When building chamber NN:
1. Create `pages/<name>.html` (skeleton above).
2. `index.html`: flip its card from `<div class="section-card locked">…construction…</div>`
   to `<a class="section-card" href="pages/<name>.html">…operational…</a>`.
3. `index.html`: bump the facility-log counts ("N operational / M sealed").
4. `philosophy.html`: in the radial SVG, find the node `<g class="radial-node sealed">` for
   NN, remove `sealed`, add `data-href="<name>.html"` (keeps it clickable + keyboard-nav).
   Also add/light its socket in the "Trace the convergence" `.socket-row`.
5. **Previous chamber's `nav-next` + footer-next**: point them at the new page (the linear
   chain must not skip). E.g. when LSF(05) lands, update `emotionhue.html` next → LSF.
6. New page's own nav: next → the next built page (or philosophy if the following is sealed).
7. `README.md` + this `HANDOFF.md` §2 table.
8. Run the verification suite (§9).

---

## 5. Voices & privacy (non-negotiable)

- **GLaDOS** (`.glados-quote`): clinical, cold, roasts unfinished/overengineered work and
  the human. **Use sparingly now** — see audit §6. Retire "I want you to sit with that" (overused).
- **Cave Johnson** (`.cave-quote`): all-caps grit, shipping, motivation.
- **Dwight Schrute**: NOT a narrator — a *showcase item* (the Hue project's real teaching
  persona). Quote it verbatim from `Hue program/CLAUDE.md` only.
- **Privacy:** no other people's PII; the "Secrets" project is off-limits as *content*
  (its patterns/techniques are showable, anonymized). The neurodivergence framing is written
  third-person, factual, anonymized ("the subject"). Never name housemates/meetings/chats.

---

## 6. THE VERIFICATION MANDATE (learned the hard way)

**Do not copy facts from the burn-lights zine or the plan into a page. Verify every claim
against the actual source repo first.** The EmotionHue page was ~40% fiction on first build:
it inherited "8 person profiles / 5-axis VAD+Plutchik / room blending / QR identity / Safe
Harbor named blends" and "14 weather presets / Sunny Breaks" from burn-lights — **none of
which exist in the Hue repo.** The real system is a 2-axis valence/arousal `CheckIn.Suggest`
+ `MoodCatalog` + `AutoMoodScheduler`, with real scenes (Moving Clouds, Rainy Day, Sunset
Drift, Calm Tide, Fireplace, Glow). It was corrected only after reading `Hue program/ARCHITECTURE.md`.

Rule: **read the repo's `CLAUDE.md` + `ARCHITECTURE.md` + entity files, count things, then
write.** A tech brother will diff your claims against the code.

---

## 7. Open honest audit (carry-forward critique — don't repeat these)

- **HIGH — portfolio is inverted for the audience.** 4 of 5 live chambers are the
  self-management *apparatus*; only EmotionHue is real software. Building LSF next is the
  correction — it's the actual engineering showcase this audience wants.
- **HIGH — tone is very confessional.** Anonymized, but relentless self-deprecation across
  pages. A conscious choice, currently set to "maximally confessional." LSF is naturally
  less confessional (it's a food-bank product) — good rebalance.
- **MEDIUM — GLaDOS fatigue.** ~11 GLaDOS + ~6 Cave quotes, same rhythm every page. The plan
  said humor should "emerge from diagrams, not punchlines." Cut ~30%. **Keep LSF quote-light,
  engineering-heavy.**
- **MEDIUM — convergence-footer liturgy.** "The governor enforces / gears route / …" repeats
  ~4× nearly verbatim. Vary or cut.
- **MEDIUM — under-delivered on diagram density.** burn-lights had bespoke SVGs per page; this
  leans on prose/accordions/tables. **LSF is the page to fix this** — it should be the most
  diagram-dense chamber (ER diagram + audit-flow diagram, hand-drawn-style SVG).
- **LOW —** gear-switcher "cumulative reveal" reads as 4 stacked takes, not one answer
  deepening; "35 layers" is really ~32 counted; ~~`initNoiseCanvas` dead code~~ (removed
  2026-11-22 with its `#noise-canvas` CSS rule; Perlin/fBm kept for the Hue console);
  mobile: headless 375px pass done 2026-12-09 (all 14 pages: 0 horizontal overflow, 0 JS
  errors; all 11 interactives render within 335px) — still unverified on a real phone, and
  `#lv-context-web` labels are tiny (~5px) at 375px (SVG scales down; needs a design call);
  convergence-footer liturgy: re-checked 2026-12-09, footers are now varied per page; ~~battery cells lack grouped a11y labels~~ (fixed
  2026-11-22: sample cells `role="img"`+label, pre-flight scales `role="group"`, `aria-pressed`, live verdict).

---

## 8. NEXT TASK — Chamber 05: Let's Save Food

The engineering showcase. Belgian food-bank inventory, real FAVV regulatory compliance.
**This is the audience's page — make it product-heavy and diagram-dense, quote-light.**

### VERIFIED source paths (plan's vault paths were WRONG — use these)
- `C:\Users\klaas\Documents\Coding\Personal Projects\Repositories\LetsSaveFood\CLAUDE.md`
- `…\LetsSaveFood\Docs\lsf-database-design.md`  ← likely the Mermaid class diagrams
- `…\LetsSaveFood\Docs\01-entity-design.md`
- `…\LetsSaveFood\Docs\02-dbcontext-config.md`
- `…\LetsSaveFood\Docs\03-services-layer.md`
- `…\LetsSaveFood\Docs\05-favv-compliance.md` (and other `Docs\0*-*.md`)
- Entity source: `…\LetsSaveFood\LetsSaveFood\` (Razor Pages project; read the actual `.cs` entities + `DbContext`)
- ⚠️ The plan's `claude-vault/projects/LetsSaveFood/OVERVIEW.md` and `/docs/` **do not exist.**

### Confirmed from build output (net10.0 bin): .NET 10, Npgsql + EF Core (PostgreSQL). Good.

### Claims to VERIFY against the repo before writing them (don't trust the plan's numbers):
- Entity chain "Product ← InventoryItem → Volunteer → AuditLog" (check real names/relations)
- `SaveChanges` override auto-stamps CreatedAt/UpdatedAt + auto-emits `AuditLog` rows
- Soft-delete-only + immutable audit trail (FAVV) — confirm in `05-favv-compliance.md` + code
- **"154,200 Open Food Facts products imported"** — verify the real number
- Result / `Result<T>` pattern, immutable command records, cookie-auth volunteer picker,
  barcode scanner (html5-qrcode), Dagoverzicht daily report
- Exact stack strings (C# 13 / .NET 10 / ASP.NET Core Razor Pages / EF Core 10 / PostgreSQL)

### Build spec (from plan Page 5)
- **MVP:** entity-relationship diagram (bespoke SVG), audit-trail flow diagram, stat callouts.
- **Stretch interactive:** clickable entity explorer (expand an entity → fields/relations/
  constraints) and/or an audit-trail demo ("receive item" → show the auto-generated AuditLog
  row). Gate id e.g. `#lsf-entity-explorer`; follow §3 interactive recipe.
- **Voice:** one Cave line max ("We're not building a startup. We're feeding people."). Let
  the architecture carry it. This is where you prove you ship real regulated software.
- **Cross-link:** follow §4. Update `emotionhue.html` next → LSF; LSF next → philosophy
  (06 Schrute is sealed).

---

## 9. Verification suite (run before calling any page done)
From the repo root:
```bash
node --check script.js                      # JS syntax
```
```bash
# tag balance + broken internal links + interactive gate/control cross-check + stale-term scan
C:/Python312/python.exe -c "import re,glob,os; files=glob.glob('*.html')+glob.glob('pages/*.html'); [print('TAG',f,t,o,c) for f in files for t in ['div','nav','blockquote','button','svg','a','ul','table','tr','g'] for o,c in [(len(re.findall('<'+t+r'[\s>]',open(f,encoding='utf-8').read())),len(re.findall('</'+t+'>',open(f,encoding='utf-8').read())))] if o!=c]"
```
The working checks used this session (tag balance = 0, broken links = 0, JS OK, HTML control
values ⊆ JS keys, stale-term scan clean) are the bar. Also **open the page in a browser** —
headless checks can't confirm accordions expand, canvases animate, or mobile layout.

---

## 10. Quick status line for the next session

> **2026-12-09 burn run (unattended, local commits only, not pushed):** 13/13 still live; this
> was finishing work, not new chambers. (1) Index card 02 + governor footer described the
> four-gear engine as current → now say "since superseded" and link Chamber 13. (2) §1/§2/read
> order refreshed (table had been stale since 9/12). (3) Headless mobile audit at 375px via
> Python Playwright + installed Chrome: clean, one design note (§7). Burn report kept
> privately (not in this public repo). **Next candidates:** real-phone pass; `#lv-context-web` mobile
> legibility; GLaDOS count is now ~18 site-wide (governor has 4 — the densest page).

> **(Historical note — §2 table refreshed 2026-12-09.)** Since it was written, the facility
> was completed (Graveyard 07, Hardware 09, Collab 12 all built — commit `1e2444f`) and then a
> **13th chamber was appended: `pages/calibration.html` — The Calibration Lab** (2026-08-06).
> **13/13 live, nothing sealed.**
>
> **Chamber 13 is the meta-chamber and the only one whose subject is the facility itself.** It
> documents the measured finding that the four-gear routing dial in Chamber 02 was **never
> connected to model selection** (one code reader; it rendered a display string; 131/255 spawns
> inherited the session model anyway) — *but* that the gear **prose** did bind, proven by the
> May-3 stress test with the model held constant. Also: the four-run stress series
> (May 3 prose / Jul 6 prose+model / Aug 4 effort / Aug 6 tier), the collapse of 4 gears into 3
> independent axes (tier · effort · max_parallel), the incident where a rule the subject had
> explicitly killed **regrew across 7 documents** and got re-certified, and the honest re-timing
> of the founding sprint (34.6h elapsed, ~40min of actual architecture).
>
> **Two new interactives**, both in `script.js`, gated + wired into `initPages()` per §3:
> - `#calib-wiring` → `initCalibWiring()` — the **wiring test**. Four gear buttons; the left lamp
>   ("MODEL SELECTED") is *deliberately identical every time* — that null result IS the finding —
>   while the right lamp ("OBSERVED BEHAVIOUR") genuinely varies. Shift 4× for a closing line.
>   **Do not "fix" the left lamp's non-responsiveness. It is the point of the page.**
> - `#calib-runs` → `initCalibRuns()` — the **four-run selector**; tabs swap a varied/held matrix,
>   the question that run answered, and the recorded verdict.
> - New CSS lives in a `CHAMBER 13 — THE CALIBRATION LAB` block at the end of `style.css`
>   (`.calib-wiring`/`.cw-*`, `.calib-runs`/`.cr-*`).
>
> **Two existing chambers were corrected in the same pass** (both had gone factually stale):
> - `gears.html` — now carries a **SUPERSEDED banner** at the top and a full **retirement-notice
>   epilogue** at the bottom. The original body is left *exactly* as written, deliberately: it is a
>   period piece, and what it got wrong is the evidence. Do not retro-edit it.
> - `governor.html` — the **battery gate is retired**. R3's accordion, the GLaDOS "test postponed"
>   quote (kept, but re-labelled as a historical transcript with a correction box), and the "five
>   rules are physical gates" line all now reflect: advisory mood-journal, never an execution lock,
>   with exactly one guaranteed-to-be-*said* nudge (emotional ≤2 two days running).
>
> Cross-links done per §4: index card 13 added + a revised Facility Log addendum; `collab.html`
> nav-next and footer-next repointed to Calibration (the chain must not skip). Philosophy's radial
> has 12 nodes by design and was left alone — 13 is an appendix, not part of the original twelve.
>
> Verification suite (§9) run and clean: `node --check` OK · 0 tag mismatches · 0 broken links ·
> gate/init cross-check OK · privacy scan clean (no names/PII introduced).
>
> **Next candidates:** nothing is sealed, so future work is depth not breadth — e.g. the §7 audit
> items still open (GLaDOS fatigue, convergence-footer repetition, diagram density on the older
> chambers), or a mobile pass on the two new interactives (headless checks can't confirm layout).

### Earlier status lines (pre-Chamber-13)
> **9/12 chambers live**, all cross-linked. **The Point of Origin minigame is DONE** (see
> `HANDOFF-point-of-origin.md`) — six hidden Stargate-style chevrons (`.origin-chevron[data-chevron]`)
> tucked into governor/gears/workshop/emotionhue/letssavefood/livingvault (each carries a
> small `title` character-egg — DMX cue, a tempo marking, `SELECT * FROM truth WHERE source
> = 'fingertips'`, etc.), tracked in `localStorage` (`origin.chevrons`), with a fixed
> `#origin-dial-widget` corner indicator (7 slots, minimizable). All shared logic lives in
> `script.js` (`initOriginChevrons`, `initOriginDialWidget`, `initOriginDial`) and
> `style.css` (new "POINT OF ORIGIN" section) — no new files, per the one-shared-script
> convention. The 7th glyph (Tau'ri) is traced by hand on `livingvault.html`'s sealed
> subject node (`#origin-overlay`): a genuine pointer-gesture verifier (resample to 32
> points, normalize, compare against 11 target waypoints, reject clicks/lines/too-fast/
> too-slow) gates a kawoosh → cake SVG → Web Audio "Still Alive" chiptune (off by default,
> toggle persisted) → a quiet closing line linking to Philosophy. Nothing about the gate can
> be skipped by flipping a boolean in the console — the success path only runs from inside
> the real `pointerup` handler. **Chamber 10 The Misc Wing is also DONE** — the Schematics
> Lab (`#schem-app` in `pages/miscwing.html`): draggable ER-diagram entities (pointer-drag,
> re-renders on move), toggle-visibility + cardinality-cycling controls, live DDL/Mermaid
> `erDiagram` output with a "TRANSCRIBE" clipboard button, 3 presets (FACILITY/VAULT/CANTEEN),
> and 3 animated spy flies (wander/scheme state machine, frozen under reduced motion) sharing
> the same `.spyfly`/`initSpyflies()` infra a future page could reuse. Cross-linked per §4
> (index card flipped + count bumped to 9 operational/3 sealed, philosophy radial node 10 +
> socket unsealed, Living Vault's next repointed to Misc Wing, Misc Wing's next → Philosophy).
> First site-wide `prefers-reduced-motion` block added (scoped to only the new elements).
> **Next candidate:** 07 Graveyard or 09 Hardware.
>
> _(Earlier:)_ **8/12 chambers live**, all cross-linked. **Chamber 06 The Schrute Memorial Library is
> DONE** — the sealed card's own joke premise (an inheritance hierarchy to model a note on
> a page in a book) became the literal data model: `LibraryItem > Shelf > Book > Chapter >
> Page > Note`, drawn as a `.topology` chain. The Shelf holds three "Books" — only
> **Charity Poker: a Book on Giving** is checked out and readable (`#poker-book`): pick a
> real effective-giving cause (data verified live against effectiefgeven.be — Zorggroepen
> dropped per privacy call), watch 6 simulated poker Chapters (zero-sum, skill+luck
> weighted), then the Colophon reveals the 60/25/15 pot split by cause. The other two
> shelf spines (S&Box Zombie Survival, Piano-to-MIDI) are inert `.locked` placeholders —
> no fabricated detail, per the verification mandate. Reused `.card-grid`/`.section-card`/
> `.topology`/`.grid-3`/`.panel` throughout; only new CSS was the pool-bar chart. Cross-linked
> per §4 (index card flipped, philosophy radial node 06 + socket unsealed, LSF's next
> repointed to Schrute, Schrute's next → Living Vault). **See the coordination note in §2**
> — Chamber 10 (Misc Wing), not 06, is the open slot for the point-of-origin build's
> Schematics Lab. **Next candidate:** 07 Graveyard or 09 Hardware.
>
> _(Earlier:)_ (all previously below, unchanged) **7/12 chambers live**, all cross-linked, all interactives verified (JS OK · 0 tag mismatches ·
> 0 broken links · index 7 operational/5 sealed · philosophy 7 live radial nodes). **Chamber 08
> The Living Vault is DONE** — the vault documents *itself* (this Obsidian project). Mermaid flow
> diagrams (pipeline sync→concept→status→digest→governor; the closed drift-loop; the dual-key
> ledger) + a bespoke **interactive context web** (`#lv-context-web`) drawn from real `graph.json`
> data: ~20 genuine edges among privacy-safe technical nodes, hover to light real neighbours,
> click chamber-mapped nodes to travel. Every claim verified against `claude-vault/*.py`,
> `docs/living-vault.md`, `graphify-out/{GRAPH_REPORT.md,graph.json}` (420 nodes/555 edges/37
> communities/991,830 one-time tokens are all real). **Privacy win:** the subject (K.) is the #1
> god node (18 edges) but ALL his edges are personal → rendered as a *sealed* redacted centre; no
> AuDHD/therapy/housemate content drawn. **Later refined (per user):** kept the curated web as the
> "process spine" and ADDED a second colour-by-community **constellation** (`#lv-constellation`, 62
> nodes/54 edges) matching graphify's `graph.html` vibe (deep `#0f0f1a`, Tableau-10 by
> `community%10`), plus verbatim `graphify explain "Living Vault"` + `graphify path` ("No path
> found") artifacts, plus a "three layers" clarifier (vault / pipeline / graphify are distinct).
> **Constellation reproducibility:** technical slice of `graph.json` — exclude communities 0/4/14 +
> a personal-term denylist on LABELS only (never source_file — it's a `C:\Users\klaas` path that
> false-positives on `klaas`); per-community top-5 by degree; verify 0 denylist hits on drawn
> labels before shipping. Mermaid.js is on this page only (first CDN dep). **Next candidate:**
> Chamber 06 Schrute Library or 07 Graveyard (both sealed, both have vault source).
>
> _(Earlier:)_ **Chamber 05 Let's Save Food is DONE** — bespoke ER + audit-flow SVGs, FAVV compliance table, OFF streaming-import diagram,
> and a live audit-trail generator (`#lsf-audit-demo`) that mirrors `InventoryService` +
> the `SaveChanges` audit override. Every claim verified against the LSF repo (entities,
> `LsfDbContext`, configs, `Program.cs`, the FAVV + OFF docs) — corrected the plan's fictional
> "154,200" to the real ~4.55M-streamed → ~50–200K-kept, and the auth story to a real
> cookie/volunteer-picker. **Next candidate:** Chamber 06 Schrute Library, 07 Graveyard, or
> 08 Living Vault — all sealed, all have source material in the vault. Repo still needs manual
> GitHub creation before deploy.

### LSF build note (for future reference)
Verified source of truth used: `LetsSaveFood/LetsSaveFood/Models/{Product,InventoryItem,Volunteer,AuditLog,Enums}.cs`,
`Data/LsfDbContext.cs` (the `SaveChanges` → `SetTimestamps` + `WriteAuditLogs` override, `SuppressAuditLog`),
`Data/Configurations/*.cs` (named `"SoftDelete"` query filter, unique Barcode index, `ComplexProperty().ToJson()`,
`UseIdentityAlwaysColumn()`), `Services/InventoryService.cs` (`Result<T>`, soft-delete-on-empty),
`Program.cs` (cookie auth + `AuthorizeFolder("/")` + `--import-off`), `Pages/Account/Login.cshtml.cs`
(passwordless volunteer picker), and `Docs/{05-favv-compliance,07-off-bulk-import,lsf-database-design}.md`
(the CRUD-vs-event-sourced decision). Key correction: `AuditLog` is polymorphic `(TableName, RecordId)` —
NOT FK'd to InventoryItem — and its Id is `long`/bigserial, not Guid.
