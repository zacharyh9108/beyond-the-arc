# Beyond the Arc

A static React/TypeScript MVP exploring an experimental 26-foot NBA three-point line. Content follows `project_plan.md` and `RESEARCH.md`; empirical observations and hypothetical scenarios are explicitly separated.

## Run

- `npm install` (existing dependencies only)
- `npm run dev` — development server
- `npm run build` — TypeScript, Vite, and static route entry generation
- `npm run preview` — preview at `/beyond-the-arc/`
- `npx vitest run` — calculation, aggregate integrity, rendering, links, and built-entry checks (build first for the page checks)

The existing Vite base `/beyond-the-arc/` is preserved. Build output contains directory index files for direct visits and reloads on GitHub Pages; no rewrite server or live API is required. No GitHub configuration or deployment was performed.

## Pages

Home, Evolution, Analytics, Proposal, and Lab are independently accessible. Sources, Strategy, and Fan Perspective retain the original plan's supporting content. Analytics includes all 568 players with recorded attempts and league-wide counts, with distance, NBA zone, and two/three-point views. Lab assumptions include accuracy, distance, explicit accuracy loss per additional foot, shot mix, and attempt count.

## Data

The existing 2023–24 regular-season parquet files cover all 30 teams, 1,230 games, and 218,700 shot attempts. They remain unchanged and outside the public bundle. Run `.venv/bin/python scripts/prepare_data.py` to validate them and regenerate `src/data/shots.json` and the public downloadable aggregate. The script requires the existing Python environment and raw files; ordinary frontend builds do not.

Aggregation validates duplicate events, flags, team identities, and 82 games per team. Makes, attempts, and recorded points are summed before computing rates. Distance bins are lower-inclusive and upper-exclusive using NBA integer recorded distances; all heaves are retained. Empty categories have unavailable accuracy, not zero. Original acquisition timestamps are unknown; validation date is December 7, 2026. Sources and transformation details are on the Sources page.

Evolution's 2010–11 and 2020–21 shares are published rounded aggregates, not a synthetic annual series. All eight essay references from the plan are retained with verification limits. Unverified numerical claims are not used in charts. The full original essay was unavailable; the supplied plan and research are the content foundation.

## Verification and limits

Production build passed. Four calculation/data tests and ten page/link checks passed. The build reports a nonfatal large-chunk warning because the local aggregate dataset is bundled for offline functionality. Browser automation was unavailable, so visual interaction and screen-reader checks remain unverified. JavaScript is required for the application; a noscript notice is included. No mobile redesign was undertaken.

Lab results are illustrative, not predictions, and exclude free throws, rebounds, turnovers, and strategic adaptation. The default proposed court has no shorter straight corner segments; retaining 22-foot corners is an explicit alternative on Proposal. At sufficiently small Lab radii, the uniform circle can leave some baseline corner space beyond the line.
