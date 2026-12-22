# Archive

Pages and experiments set aside for later. Jekyll skips folders whose names start
with `_`, so nothing in here is built or published.

- `resume/`: the HTML resume page that was at `/resume/` (removed from the site on
  2026-12-15). To bring it back, move the folder to the repo root as `resume/`, add
  `resume` back under `include:` in `_config.yml`, and restore the Resume links in the
  nav and footer of `_layouts/default.html` and the entry in `sitemap.xml`.
- `ribbons.js`: the multicolour ribbon background that ran on the main pages until
  2026-12-15, replaced by the CSS ambient glow (`.ambient` in `style.css`).
- `terminal-theme/`: the theme used until 2026-12-21: the typed terminal hero, the
  "secure session" loader, the 0/1 grid, the crosshair cursor and the emerald cards.
  Holds the old `index.md`, `style.css`, `script.js`, `default.html` (from `_layouts/`),
  `net-progress.html` (from `_includes/`), `home_featured.yml` (from `_data/`), the three
  scripts from `assets/js/`, and `cursor/` (from `assets/`). To bring it back, copy each
  file to where it came from and put `ambient: true` back in the inner pages' front matter.
- `ledger-theme/`: the "Audit Ledger" editorial theme tried on 2026-12-21 and 22, before the
  bento grid. Holds its `index.md`, `style.css`, `default.html` (from `_layouts/`),
  `net-progress.html` (from `_includes/`), and `home_featured.yml` and `skill_columns.yml`
  (from `_data/`). To bring it back, copy each file to where it came from.
  The newer typed intro (`terminal.js`) is in `bento-theme/`, with the 0/1 grid.
- `bento-theme/`: the bento grid theme, saved 2026-12-22 while trying out others: emerald
  dark mode, low-glare slate light mode, typed intro terminal, 0/1 grid. A full snapshot
  laid out like the repo. To bring it back, run `cp -r _archive/bento-theme/. .` from the
  repo root, then raise the `?v=` numbers in `_layouts/default.html`. The `_data` files
  come back as they were too, so keep any newer text from them first.
- `split-theme/`: the split-screen theme, saved 2026-12-22: sticky sidebar with
  intro and numbered section links, scrolling column on the right, dark by default, low-glare
  light mode, 0/1 grid. A full snapshot; restore it the same way as `bento-theme/`.
- `topology-theme/`: the topology map theme, saved 2026-12-22: clickable node map around the
  portrait with a docked inspector (an accordion on phones), then Artifacts, Capabilities
  Matrix, Experience, About, Contact. Dark by default, low-glare light mode, no 0/1 grid.
  A full snapshot; restore it the same way as `bento-theme/`.
- `runbook-theme/`: the runbook card deck theme, saved 2026-12-22: projects as SOP cards
  (PB-01 to PB-03) with prerequisites, procedure and an "Expected Output & Verification"
  drawer, then Capabilities Matrix, Operational Timeline, About, Contact. Dark by default,
  low-glare light mode. A full snapshot; restore it the same way as `bento-theme/`.
- `spec-sheet-theme/`: the Swiss spec sheet theme, saved 2026-12-22: identity beside a
  key-value table, then ruled tables (Lab & Tooling Specs, Domain Matrix, Service History,
  Background, Contact) that stack into label / value blocks on phones. Dark by default,
  low-glare light mode. A full snapshot; restore it the same way as `bento-theme/`.
