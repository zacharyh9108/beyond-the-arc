# Beyond the Arc — Research and Content Foundation

## Purpose and provenance

This file gives the coding agent the research context for an interactive website arguing for an experimental extension of the NBA three-point line. Audience: NBA fans. Use concise explanations and meaningful visualizations.

This is a reconstruction from the user's stated argument and project requirements, supplemented with linked research. It is not a copy of the final argumentative essay. The full essay and its original bibliography were not available when this file was created. Preserve original citations if subsequently supplied; do not invent missing authors, quotations, or sources. New references below are supplemental, not a claim to reproduce the essay's bibliography.

## Central argument

The NBA should test moving the three-point arc farther back to reduce the shot's efficiency advantage and encourage a wider range of offensive choices. The website's candidate is a 26-foot arc. Improved entertainment is a proposed benefit and a matter for evaluation, not a demonstrated consequence.

Do not claim that 26 feet is scientifically established as optimal. Existing deep-shot performance cannot establish how an entire league would adapt to a new rule. Defenses, player development, and shot selection could change the outcome.

## Evidence and source register

### R1 — Official court geometry

NBA. “Rule No. 1: Court Dimensions—Equipment.” NBA Official.
https://official.nba.com/rule-no-1-court-dimensions-equipment/

Primary source; rule text inspected. The current arc is 23 feet 9 inches (23.75 feet) from the basket center. Straight corner segments run 3 feet inside the sidelines. The standard court is 50 feet wide, making the corner line 22 feet horizontally from the basket center. Use the official court diagram when implementing exact markings.

Supports: current court comparison and corner limitations. The proposed 26-foot geometry is a project scenario, not an NBA rule.

### R2 — Historical three-point context

NBA.com. “NBA's 3-point revolution: How 1 shot is changing the game.”
https://www.nba.com/news/3-point-era-nba-75

League-published historical overview. The shortened-line period covered 1994–95 through 1996–97. Use this as historical context, not evidence that lengthening today's line would produce an equal and opposite effect.

### R3 — Rule-change chronology

Sports Reference. “A History of Major NBA Rule Changes.”
https://faq.sports-reference.com/portal/en/kb/articles/a-history-of-major-nba-rule-changes

Historical reference: NBA adoption in 1979–80; uniform 22-foot line beginning in 1994–95; original distance restored in 1997–98. Cite the historical overview when showing these timeline entries. Mark the shortened-line seasons on charts so users can distinguish rule effects from longer-term trends.

### R4 — Original essay's identified commentary source

Kirk Goldsberry. “The NBA is obsessed with 3s, so let's finally fix the thing.” ESPN.
https://www.espn.com/nba/story/_/id/26633540/the-nba-obsessed-3s-let-fix-thing

The user previously identified this article as part of the essay's research. Treat it as analysis/commentary, not a controlled experiment. The ESPN page required browser verification during preparation; verify article details before attributing specific claims or quotations. Do not invent an exact recommended distance from this reference.

### R5 — Supplemental scholarly research lead

“Shot distribution in the NBA: did we see when 3-point shots became popular?”
https://pmc.ncbi.nlm.nih.gov/articles/PMC7712598/

Relevant to historical shot selection. Full text was blocked by browser verification during preparation. Verify authors, publication metadata, methods, and findings before using a specific numerical result. This is not confirmed to be one of the essay's original scholarly sources.

### R6 — Historical statistical data sources

NBA Stats, Teams / Traditional:
https://www.nba.com/stats/teams/traditional

NBA Stats, Players / Shooting:
https://www.nba.com/stats/players/shooting

Basketball Reference, NBA League Averages:
https://www.basketball-reference.com/leagues/NBA_stats_per_game.html

Use NBA data where available, or an explicitly attributed historical dataset. These links identify data sources; no league-wide season series or player statistics are embedded in this document. Do not infer dataset completeness from the existence of a URL or fetch script.

## Data requirements and integrity

Inspect local files first. Preserve existing observations and provenance. In the inspected checkout, scripts/config.py configures regular-season acquisition with starting years 1996 through 2025; public/data contained no files at inspection. Configuration is not proof that those seasons have been downloaded or validated.

Essential charts and calculators must use local static datasets and client-side calculations. Do not make the deployed site depend on live NBA API access.

For every dataset, record source URL, season range, regular season versus playoffs, retrieval date, units, filters, and transformations. Use completed seasons where possible; label incomplete seasons explicitly. Preserve counts of makes and attempts so percentages can be recomputed.

- League FG% = total makes / total attempts. Never average player or team percentages without weighting by attempts.
- Three-point attempt share = 3PA / FGA. Three-point accuracy = 3PM / 3PA. These measure different things.
- Define mid-range using the source's zones, excluding paint and three-point shots. Do not treat every two-pointer as mid-range.
- Show attempts alongside distance-bin accuracy and player statistics. Missing data is unavailable, not zero.
- Separate corner threes from above-the-break threes. Recorded shot distance can be rounded; do not infer precise line crossings solely from integer distance.
- State bin boundaries and whether endpoints are included. Do not connect missing observations as if measured.
- League-wide means the full intended population. If only selected players are available, label the scope accordingly.

## Calculator mathematics

Let p2 and p3 be make probabilities between 0 and 1. Convert percentage inputs before calculating.

- Two-point expected points per attempt: E2 = 2 × p2.
- Three-point expected points per attempt: E3 = 3 × p3.
- Break-even three-point probability: p3 = (2 × p2) / 3.
- For three-point attempt share s: expected points per field-goal attempt = s × E3 + (1 − s) × E2.
- For N field-goal attempts: expected field-goal points = N × expected points per attempt.

Illustrative assumptions from the essay discussion: 36% on threes yields 1.08 points per attempt; 45% on twos yields 0.90. A 30% three-point rate equals the latter. These are arithmetic examples, not sourced league averages. The 45% example must not be labeled league two-point accuracy.

This model excludes free throws, turnovers, offensive rebounds, and possession interactions. Do not call points per field-goal attempt points per possession or offensive rating.

A distance slider must not imply an empirically known accuracy curve. Let users supply projected accuracy directly, or expose an explicitly hypothetical accuracy penalty in percentage points per additional foot. Label all resulting curves and outputs as hypothetical. Changing distance alone must not silently invent observed shooting performance.

## Court geometry and proposal

The candidate arc is 26 feet, 2.25 feet farther than the current above-the-break arc. Preserve the distinction between radius and corner-line distance.

A uniform 26-foot arc cannot preserve baseline corner threes on a 50-foot-wide court. For the MVP, a clear experimental scenario is a 26-foot arc clipped at the sidelines, with no shorter straight corner-three segments. Identify this as the site's proposal. If an alternative keeps 22-foot corner segments, label the exception explicitly; it is not a uniform 26-foot line.

Use one coordinate scale for current and proposed court overlays. Keep shot markers tied to their actual locations. A historical shot reclassified under a proposed line is a counterfactual rescoring exercise; it does not predict what players would attempt under that rule.

Strategic hypotheses: farther shooting might reduce three-point efficiency, but added spacing might also help drives. Removing corner threes could change help defense and reduce an efficient spacing option. Elite shooters may adapt differently from other players. These effects require testing; avoid certainty about revived mid-range play or improved ratings.

Proposed evaluation: pilot in a suitable experimental competition before NBA adoption, define comparison conditions, and measure shot mix and efficiency. Evaluate fan enjoyment separately. Do not describe a proposed pilot as an announced or completed league experiment.

## Page content contract

| Page | Essential research-backed behavior |
| --- | --- |
| Home / | Present the argument and direct links to every page. |
| Evolution /evolution | Historical shot mix, three-point trends, and defined mid-range usage; annotate rule changes. |
| Analytics /analytics | Weighted efficiency and expected points; league/player selection; distance bins with sample sizes. |
| Proposal /proposal | Current versus 26-foot court controls; explicit corner policy; cited reasoning and experimental evaluation. |
| Lab /lab | Editable distance, shooting percentages, shot mix, and attempt count; immediate calculations and matching visualizations. |

All pages must be freely accessible. Show historical observations and hypothetical projections with distinct labels and legends. Place citations near relevant charts and explanations. If a verified dataset is unavailable, show an honest unavailable state rather than synthetic history. An unavailable required dataset remains an MVP gap to resolve, not a completed feature.

## Implementation boundaries

Preserve existing architecture and working features. Use current dependencies and static GitHub Pages-compatible routing and asset paths. Do not require a server for essential functionality. No mobile redesign, optional enhancements, commits, pushes, or deployment. Implement functionality before visual refinement; run one production build and essential checks after implementation, repeating only to resolve errors.
