# Beyond the Arc — Project Plan

Date: December 7, 2026  
Deliverable: An evidence-based basketball argument website advocating a controlled trial of an approximately 26-foot NBA three-point line.

## 1. Project basis and inspection

This plan uses the complete essay supplied in this conversation, **“Changing the NBA Three-Point Line: Bringing Variety Back to the NBA,”** including its Works Cited. The original `Basketball-argumentative-essay.txt` attachment was not accessible; the pasted text supplies the substantive source material.

The accessible project directory was inspected and was empty. No application, framework, package manifest, repository configuration, or existing design system was available to inspect. The referenced “Create Project Plan” conversation contained only the request to create a project plan. Consequently, the architecture below is a proposed implementation approach, not a description of an existing application.

This document specifies future work. It does not claim that the website, datasets, charts, or tests have been completed.

## 2. Purpose, audience, and goals

**Purpose:** Turn the essay into an engaging, understandable argument that readers can question and explore through evidence and interactive explanations.

**Primary audience:** NBA fans interested in changing shot selection and the entertainment value of basketball.

**Secondary audiences:** Students and teachers evaluating an argumentative project; players and coaches exploring offensive incentives; readers interested in sports analytics without advanced statistical knowledge.

### Goals

- Explain how scoring incentives influence shot selection.
- Present the essay’s historical evidence without confusing older observations with current statistics.
- Let readers calculate expected shot value and understand its limitations.
- Explain why approximately 26 feet is a proposed experimental starting point.
- Make corner geometry, defensive responses, and long-term adaptation central to the proposal.
- Represent counterarguments fairly and distinguish evidence from predictions and preferences.
- Make every factual claim traceable to its source.
- Deliver a responsive, accessible site that works without accounts or live data services.

### Reader outcomes

A reader should be able to explain the proposal, calculate the essay’s expected-value example, identify at least two uncertainties, and find the source behind a displayed statistic. A small usability review should check these outcomes with both casual fans and readers comfortable with statistics; record actual findings rather than inventing success rates.

## 3. Thesis and argument

**Central thesis:** The NBA should experiment with extending the three-point line to approximately 26 feet, with an explicitly defined corner configuration, to reduce the shot’s relative mathematical advantage and encourage offensive variety. The league should evaluate shooting, strategy, efficiency, and fan experience over multiple seasons before considering permanent adoption.

The site must preserve the essay’s distinction between a promising experiment and a proven solution. It should not claim that moving the line will necessarily reduce three-point volume, restore mid-range shooting, or improve enjoyment.

| Argument stage | Content | Necessary qualification |
| --- | --- | --- |
| Problem | Shot selection has shifted toward threes and away from mid-range attempts. | Shot distribution alone does not measure every form of strategic variety. |
| Mechanism | Teams respond rationally to expected scoring rewards. | A simple shot-value calculation excludes possession context. |
| Precedent | Earlier line changes provide evidence that incentives affect behavior. | Historical changes are not a controlled prediction of a 26-foot NBA line. |
| Strategy | Longer shots may alter spacing, defensive help, cuts, and post opportunities. | Defenders may also concede low-percentage deep shots. |
| Fan perspective | Some surveyed fans associate modern play with predictability. | A convenience sample does not represent all NBA fans. |
| Proposal | Trial an approximately 26-foot configuration and evaluate it. | Corner design and adaptation remain important unresolved variables. |

### Counterarguments to include

- Three-point shooting rewards skill and can be exciting.
- Teams may adapt and return to high three-point volume.
- A longer line could reduce scoring quality without increasing variety.
- Spacing could improve for elite shooters but deteriorate for other lineups.
- A retained short corner could concentrate attempts there.
- Rule changes have implementation costs and should outperform keeping the current rules.

Respond with evidence and testable questions, not dismissive language or nostalgia.

## 4. Information architecture

| Page | Route | Reader question | Main next step |
| --- | --- | --- | --- |
| Home | `/` | Why consider changing the line? | Explore the evolution |
| Evolution | `/evolution` | How did shot selection change? | Understand the math |
| Analytics | `/analytics` | Why are threes attractive? | Explore strategic consequences |
| Strategy | `/strategy` | How might teams respond? | Consider the fan experience |
| Fan Perspective | `/fan-perspective` | What makes basketball engaging? | Evaluate the proposal |
| Proposal | `/proposal` | What should the NBA test? | Inspect the evidence |
| Sources | `/sources` | Where do these claims come from? | Return to the cited passage |

Include methodology and glossary sections within `/sources` for the MVP. Separate `/methodology` or `/about` pages can follow if content warrants them. Provide a useful not-found page.

### Shared features

- Consistent header, active-page indication, keyboard-accessible mobile menu, and footer.
- Clear page titles, a short introductory takeaway, and previous/next chapter navigation.
- Inline citations linking to stable source anchors, with backlinks where practical.
- Reusable claim, counterargument, limitation, figure, and source components.
- A “Read the proposal” link available throughout the site.
- Chart captions containing units, population, season, source, and interpretation limits.
- Unique page metadata and share descriptions; canonical URLs once hosting is selected.
- Printable articles and data tables; no essential information hidden behind animation.

## 5. Page specifications

### Home — `/`

Open with the question: **Would a longer three-point line bring more variety back to basketball?** Follow with the thesis, a simple court illustration, and a short explanation of the proposed trial.

Present three entry points: historical change, the mathematical incentive, and the experiment. Use only verified statistics in headline cards. Introduce the strongest counterargument alongside the argument. End with links to Evolution and Proposal.

**Acceptance:** A first-time reader can identify the proposed distance, the experimental nature of the recommendation, and the route to supporting evidence without scrolling through the entire essay.

### Evolution — `/evolution`

Build a timeline around the essay’s historical anchors: the 1994–95 shortening, the 1997–98 restoration, and the 2010–11 versus 2020–21 shot-selection comparison. Verify event details against original sources before publishing.

Include the interactive shot-profile comparison described below. Explain the difference between the percentage of attempts that are threes and the percentage of threes made. Discuss historical rule changes without treating them as proof of future results.

**Acceptance:** Timeline events have citations; chart values retain their seasons; no invented intermediate seasons appear between two known observations.

### Analytics — `/analytics`

Lead with the essay’s example: 36% three-point shooting produces 1.08 points per attempt, while 45% two-point shooting produces 0.90. Provide an interactive calculator, break-even explanation, and accessible results table.

Explain why an observed historical accuracy rate beyond a distance is not a forecast after moving the line. Identify selection effects: who takes deep shots, whether they are defended, shot-clock pressure, and which attempts count as heaves.

**Acceptance:** Readers can change both percentages, reset the example, and see accurate results. The page explicitly distinguishes points per field-goal attempt from points per possession.

### Strategy — `/strategy`

Use original court diagrams to explain spacing, defensive help, drive-and-kick decisions, cuts, post play, and mid-range opportunities. Present at least two plausible responses: defenders follow elite shooters farther out, or concede lower-percentage deep attempts.

Use buttons to step through scenarios, with equivalent written explanations. Label player locations and arrows as illustrative rather than tracking data. Explain that more varied shot locations and more varied offensive actions are related but different outcomes.

**Acceptance:** Every diagram is understandable through its text alternative, and the page includes a scenario in which the proposal does not work as hoped.

### Fan Perspective — `/fan-perspective`

Present the essay’s fan-survey evidence with its sample, recruitment method, date, and limitations. Explain that the reported 51% predictability response concerns a subgroup, not automatically all 376 respondents.

Balance criticism of repetitive possessions with the appeal of exceptional shooting. Include a private reflection prompt such as “Which scoring styles do you enjoy watching?” An optional local-only selection may update explanatory text, but must not display fictional community results.

**Acceptance:** Survey denominators are explicit; no claim suggests that the study represents all NBA fans or proves a causal decline in viewing.

### Proposal — `/proposal`

Specify the proposal as an experimental configuration, not an adopted NBA rule. Include a current-versus-proposed court comparison, corner alternatives, pilot phases, evaluation measures, objections, and conditions for changing or abandoning the proposal.

Retain the essay’s preseason/developmental-league trial idea and multi-season follow-up. Explain that developmental or preseason results do not transfer automatically to regular-season NBA competition.

**Acceptance:** Readers can identify the proposed change, its geometry problem, how success would be measured, and why initial results would not settle the question.

### Sources — `/sources`

Include all eight essay references, verified links where available, source types, publication dates, claim mappings, and limitations. Add methodology, metric definitions, dataset versions, retrieval dates, transformation notes, and correction history.

Separate an original publication being located from a numerical claim being checked or a dataset being reproduced. Do not present an inaccessible source as fully verified.

**Acceptance:** Every published statistic and research claim resolves to a matching source entry; every chart resolves to the underlying data or a clearly described published aggregate.

## 6. Interactive charts and diagrams

### C1. Historical shot-profile comparison — MVP

- **Location:** Evolution; a lightweight preview may appear on Home.
- **Question:** How did the share of threes and mid-range attempts change?
- **Inputs:** The essay reports 2010–11 and 2020–21 shares of 22.2% and 39.2% for threes, and 31% and 13% for mid-range attempts.
- **Display:** Grouped bars with a common zero baseline. Both metrics use all field-goal attempts as the denominator.
- **Controls:** Select a season or compare both; select a shot category; reset; show data table.
- **Integrity:** Verify source definitions before release. Do not equate all non-three-point attempts with mid-range attempts. Do not invent annual values or connect two points into a purported detailed trend.
- **Fallback:** A captioned table and written comparison remain available if interaction fails.

### C2. Expected-value explorer — MVP

- **Location:** Analytics, with a link from Proposal.
- **Inputs:** Two-point and three-point accuracy, each 0–100%, with labeled number inputs and optional synchronized sliders.
- **Outputs:** Expected points per attempt, difference, break-even accuracy, and a two-bar comparison.
- **Default:** 45% on twos and 36% on threes; results 0.90 and 1.08, difference 0.18.
- **Additional preset:** 33⅓% on threes produces 1.00, still above 0.90 on the example twos. This is a scenario, not a predicted 26-foot accuracy.
- **Formulas:** `EV2 = 2 × p2`; `EV3 = 3 × p3`; three-point break-even `p3 = 2 × p2 / 3`. Probabilities are fractions internally.
- **Limits:** Excludes free throws, fouls, turnovers, offensive rebounds, defensive pressure, and changing shot opportunities. It cannot determine the best complete offense.
- **Behavior:** Reject invalid input clearly; retain usable focus; announce results politely; compute at full precision and round only for display.

### C3. Court-configuration comparison — MVP

- **Location:** Proposal.
- **Display:** Original scalable court drawing with current and proposed lines, a clear legend, dimensions, and a textual comparison.
- **Controls:** Current configuration; approximately 26-foot configuration; corner alternatives.
- **Geometry:** A uniform 26-foot radius cannot preserve ordinary corner threes on a standard 50-foot-wide court. Show the consequences rather than drawing an impossible arc.
- **Alternatives:** Retain shorter corner segments; remove corner three-point opportunities using an arc ending at the sidelines; or consider widening the court as a separate, larger intervention.
- **Default illustration:** Use the arc-ending-at-sidelines alternative, clearly labeled as a design option added for comparison, not a corner configuration specified by the essay.
- **Integrity:** Check dimensions against the official court diagram before release. Changing distance must not automatically generate a predicted accuracy or fan-satisfaction score.

### C4. Fan-survey comparison — optional after verification

Use separate labeled bars for the essay’s 67%, 51%, and 62% findings. Keep subgroup denominators visible; do not put these non-exclusive responses into a pie chart or add them together. Include survey methods beside the figure. A concise table is sufficient for MVP.

### C5. Expanded trend and distance explorer — later phase

Add an annual trend only after obtaining a consistent season series. Add shooting percentage by distance only with actual attempt/make counts, documented bins, heave exclusions, and sample sizes. Show gaps and sparse bins honestly. Historical observations must never become an unlabeled simulator of future rule changes.

### Common interaction requirements

All charts need visible labels, units, a legend where necessary, keyboard-operable controls, touch support, a text summary, and an equivalent table. Do not rely on hover or color alone. Handle missing data, empty selections, errors, and reset actions. Table values and chart values must come from the same data model.

## 7. Evidence and data provenance

### Initial claim ledger

These numerical claims originate in the supplied essay. Source discovery during planning does not constitute a complete data audit.

| Claim | Essay source | Publication requirement |
| --- | --- | --- |
| Three-point share: 22.2% to 39.2%; mid-range: 31% to 13% | Schuhmann | Check seasons, classification, and original passage. |
| 36% × 3 = 1.08; 45% × 2 = 0.90 | Arithmetic example | Label illustrative inputs; test calculations. |
| 263,557 attempts from 300 players | Neiman and Loewenstein | Confirm sample and the specific distance-related inference. |
| 57 players across nine seasons | Romanowich et al. | Explain selection criteria and historical context. |
| 376 fans; 67%, 51%, and 62% responses | Bonnstetter | Confirm question wording, subgroup denominator, and sampling. |
| Nearly 70,000 non-heaves; 33.33% beyond 25.773 feet | Goldsberry | Verify original analysis and distance definition; do not imply an exact optimal line. |
| EuroLeague attempts fell from 29.4 to 27.1 per 100 possessions | Contreras García and Molina Portillo | Retain league, period, possession definition, and adaptation caveats. |

### Source register

1. **Schuhmann, John.** “NBA’s 3-Point Revolution: How 1 Shot Is Changing the Game.” NBA.com, October 14, 2021. [Original article](https://www.nba.com/news/3-point-era-nba-75). Located; intended for historical shot-selection claims.
2. **Skinner, Brian.** “The Problem of Shot Selection in Basketball.” PLOS ONE 7(1), 2012. [Publication](https://journals.plos.org/plosone/article?id=10.1371/journal.pone.0030776). Located; a theoretical shot-selection model, not a trial of moving the line.
3. **Neiman, Tal, and Yonatan Loewenstein.** “Spatial Generalization in Operant Learning: Lessons from Professional Basketball.” PLOS Computational Biology 10(5), 2014. [Publication](https://journals.plos.org/ploscompbiol/article?id=10.1371/journal.pcbi.1003623). Located; its main subject is learning and shot allocation. Check the essay’s distance interpretation against the actual analysis.
4. **Romanowich, Paul, Jason Bourret, and Timothy R. Vollmer.** “Further Analysis of the Matching Law to Describe Two- and Three-Point Shot Allocation by Professional Basketball Players.” Journal of Applied Behavior Analysis 40(2), 2007. [Full text](https://pmc.ncbi.nlm.nih.gov/articles/PMC1885414/). Located; historical observational evidence with a selected player sample.
5. **Aldridge, David.** “Broad Sweep of NBA Illustrates Game’s Transition.” NBA.com, December 26, 2016. [Article](https://www.nba.com/news/morning-tip-evolution-and-state-nba-game). Located; qualitative strategic context.
6. **Bonnstetter, Max.** “The NBA’s Modern Style of Play and Increased Reliance on the 3-point Shot: Impact on NBA Fan Engagement.” Medium, May 23, 2021. [Original report](https://maxhoops.medium.com/the-nbas-modern-style-of-play-and-increased-reliance-on-the-3-point-shot-impact-on-nba-fan-c1f3cbb66429). Located; describes convenience sampling through social media. Do not treat its responses as a population estimate.
7. **Goldsberry, Kirk.** “The NBA Is Obsessed with 3s, So Let’s Finally Fix the Thing.” ESPN, April 30, 2019. [Essay-provided URL](https://www.espn.com/nba/story/_/id/26633540/the-nba-obsessed-3s-let-fix-thing). Direct access was blocked during planning; numerical details remain pending original-source verification.
8. **Contreras García, José Miguel, and Elena Molina Portillo.** “Immediate Disruption and Long-Term Tactical Adaptation after the Three-Point Line Extension in EuroLeague Basketball: A Segmented Longitudinal Analysis, 2007–2026.” Journal of Sports Sciences, online August 24, 2026. [Publication and DOI](https://doi.org/10.1080/02640414.2026.2722815). Located; final citation lists volume 44(21), pages 2970–2980. Its abstract reports temporary volume reduction followed by recovery, with caution about only three pre-change seasons. Full methods and data reproduction remain future work.

Additional implementation references: [NBA court rules](https://official.nba.com/rule-no-1-court-dimensions-equipment/), [NBA statistics glossary](https://www.nba.com/stats/help/glossary), [team statistics](https://www.nba.com/stats/teams/traditional), and [shooting dashboard](https://www.nba.com/stats/teams/shots-general). These are reference locations, not datasets already imported.

### Required provenance records

Each source record needs a stable ID, author, title, publisher, publication date, URL/DOI, access date, source type, verification status, and linked claim IDs. Each dataset needs its source ID, coverage, units, population, filters, extraction method, version, license/reuse notes, and transformation history.

Each chart row must retain a source reference. Distinguish **reported aggregate**, **reproduced calculation**, **illustrative scenario**, and **hypothesis**. Keep raw inputs separate from processed values. Preserve citations when correcting data and record the reason for each change.

### Data handling rules

- Use versioned local JSON/CSV snapshots for the MVP; no runtime dependence on a third-party statistics API.
- Keep regular season and playoffs separate; identify incomplete seasons explicitly.
- Store makes and attempts when available. Calculate aggregate accuracy as total makes divided by total attempts, not the mean of team percentages.
- Define three-point attempt share as `3PA / FGA`; do not confuse it with `3PM / 3PA`.
- Derive two-point attempts as `FGA − 3PA`; this does not identify mid-range attempts.
- Use null for missing values, never zero. Validate duplicate rows, valid seasons, nonnegative counts, and makes not exceeding attempts.
- Do not mix per-game rates, attempt shares, and per-100-possession rates on one unlabeled scale.
- For per-team-game rates, use total team appearances as the denominator; each league game has two team appearances.
- Do not fabricate raw observations from published percentages. Identify rounded figures and uncertain denominators.
- Release only validated chart data. If a claim cannot be verified, qualify or remove it without inventing a replacement.

## 8. Proposal evaluation framework

The website describes a potential league experiment; building the website does not conduct that experiment.

1. **Define the intervention:** Exact arc, corner rules, participating competition, timing, and unchanged rules.
2. **Establish baseline:** Comparable games and rosters; fixed shot-zone and possession definitions.
3. **Run a limited trial:** Preseason or developmental competition, subject to actual league decisions.
4. **Evaluate early effects:** Accuracy, shot shares, offensive efficiency, turnovers, and tactical observations.
5. **Monitor adaptation:** Follow over multiple seasons if the trial continues; distinguish initial disruption from durable effects.
6. **Decide:** Retain, revise, or abandon the configuration using criteria set before analyzing results.

Track mid-range, rim, and three-point shares; differences between team shot profiles; offensive points per 100 possessions; and fan responses using consistent questions and disclosed sampling. Fewer threes alone is not success. Shot-location diversity also cannot capture every tactical difference.

A real study must set sample-size requirements and meaningful improvement/harm thresholds with qualified analysts. Account for roster changes, opponent strength, pace, other rule changes, and competition differences. Report uncertainty and adverse results. Do not invent pilot results or claim that historical correlations establish causality.

## 9. Visual design

Use a basketball editorial style: dark navy or charcoal, warm off-white reading surfaces, restrained orange accents, and a distinct secondary chart color. Treat colors as proposed tokens and verify contrast before use.

Use a strong display face for headlines and a highly readable body face with system fallbacks. Keep paragraphs around 60–75 characters wide, body text approximately 16–18 pixels, and generous line spacing. Prefer original court graphics and licensed imagery; no unlicensed team marks or copied broadcast footage.

Use consistent page spacing, restrained cards, clear chart titles, and intentional whitespace. On phones, stack content vertically and put chart controls above the figure. Keep decoration out of data regions. Avoid autoplay, scroll hijacking, excessive motion, and dashboard clutter.

## 10. Accessibility

Target WCAG 2.2 AA using the [W3C reference](https://www.w3.org/WAI/WCAG22/quickref/). Validate implementation rather than claiming conformance from a checklist alone.

- Semantic landmarks, logical headings, skip link, descriptive titles, and correct page language.
- Complete keyboard operation, visible unobscured focus, and no keyboard traps.
- Sufficient text and control contrast; information never conveyed through color alone.
- Explicit input labels, understandable errors, and accessible result announcements.
- Text alternatives and data tables for figures; captions/transcripts for any media.
- Reduced-motion support and no essential hover-only information.
- Usable zoom and narrow-screen reflow; contained table scrolling where needed.
- Adequate touch targets and alternatives to dragging.

Test manually with keyboard navigation and at least one screen reader, including menus, calculator inputs, chart controls, citations, and route changes.

## 11. Architecture and implementation boundaries

### Preserve existing architecture if it becomes available

Before implementation, inspect the actual source tree, project instructions, package manager, router, styling, components, data flow, and deployment setup. Record baseline checks and existing failures. Reuse the established framework, route conventions, layout, tokens, chart library, and build commands. Do not migrate the application or replace configuration merely to match this plan.

No stack was found in the currently empty directory. If it remains empty, use a small static-first implementation: semantic pages, shared styling, local data, and limited JavaScript for interactions. Select the smallest suitable build approach at kickoff; a backend and database are unnecessary for this MVP.

### Logical boundaries

| Layer | Responsibilities |
| --- | --- |
| Content | Page copy, claims, citations, glossary, proposal language |
| Data | Source registry, dataset snapshots, validation and transformations |
| Shared UI | Navigation, article shell, citations, figure containers, tables |
| Interactions | Calculator, chart selections, court configurations |
| Routes | Assemble page content and components without duplicating data |
| Quality and delivery | Build, link checks, accessibility review, deployment configuration |

These are responsibilities, not claims that corresponding directories already exist. Adapt physical file locations to the eventual project.

Keep evidence content separate from presentation. Use stable IDs for sources, claims, datasets, and figures. Keep calculator logic independent of rendering. Validate incoming data once at its boundary. Avoid embedding source values separately in charts, captions, and tables.

### Delivery and resilience

- Prefer prerendered readable content and progressive enhancement.
- Ensure direct visits and reloads work on every route.
- Preserve article text, default results, and tables when scripts fail.
- Load advanced interactions only where needed; reserve figure dimensions to avoid layout shifts.
- Use optimized assets and avoid third-party embeds in the critical reading path.
- Do not collect personal data or add tracking for the MVP.
- Add public voting, comments, accounts, live feeds, or analytics only as separate scoped work.

## 12. Milestones

| Milestone | Work and deliverables | Dependency | Completion gate |
| --- | --- | --- | --- |
| M0 — Confirm foundations | Inspect available code; document architecture; reconcile essay claims and source status; choose data scope. | None | Actual stack and preservation constraints recorded; unresolved evidence listed. |
| M1 — Build content model | Draft all seven pages, claim/source registry, glossary, counterarguments, and proposal details. | M0 | Essay thesis preserved; every factual passage has a source or explicit pending status. |
| M2 — Establish site shell | Add routes within the existing router or chosen static structure; shared layout, navigation, typography, responsive styles. | M0 | All routes load directly; desktop/mobile navigation works. |
| M3 — Prepare evidence | Verify chart aggregates; build local datasets and validation; document provenance and limitations. | M1 | Chart-ready values are traceable and validated; no invented series. |
| M4 — Add interactions | Implement C1, C2, C3 and strategy explanations; provide tables and fallbacks. | M2, M3 | Controls work; calculations and diagram geometry checked. |
| M5 — Integrate argument | Connect claims, charts, counterarguments, sources, and chapter navigation. | M1–M4 | Complete reading journey; no placeholder copy or unsupported headline numbers. |
| M6 — Verify MVP | Run appropriate project checks, route checks, calculation tests, accessibility review, and responsive usability review. | M5 | All required acceptance criteria pass; material issues resolved. |
| M7 — Prepare release | Configure chosen host, deep links, metadata, and deployment notes; perform preview smoke test. | M6 | Reviewable release build and deployment instructions ready. |

Use small, reviewable changes. Preserve unrelated work and established configuration. Add dependencies only when a requirement justifies them. Website deployment is a later action; this planning task only delivers this document.

## 13. MVP scope and acceptance criteria

### Required MVP

- [ ] All seven routes exist and support direct loading, refresh, and working navigation.
- [ ] Home and Proposal advocate an approximately 26-foot trial, with corners and multi-season evaluation addressed.
- [ ] Evolution includes sourced historical context and the verified two-season comparison.
- [ ] Analytics includes the working expected-value calculator and its limitations.
- [ ] Strategy presents multiple plausible offensive and defensive responses.
- [ ] Fan Perspective explains sampling limitations and subgroup denominators.
- [ ] Sources includes all eight essay references, claim mappings, methodology, and verification status.
- [ ] C1 historical comparison, C2 calculator, and C3 court comparison are interactive and accessible.
- [ ] Every empirical value has a source, units, coverage, and appropriate qualification.
- [ ] No simulated values appear as observed data; no historical percentage is advertised as a future prediction.
- [ ] Every figure includes a text explanation and equivalent data or configuration table.
- [ ] Keyboard-only and screen-reader reading journeys work without critical barriers.
- [ ] Layout works at representative phone, tablet, and desktop widths, including 320 CSS pixels for ordinary text content.
- [ ] Readable content and tables remain usable if scripts or external services fail.
- [ ] No broken internal links, missing citation targets, uncaught interaction errors, or placeholder controls remain.
- [ ] Existing project checks pass, or unrelated baseline failures are clearly documented.

### Meaningful validation cases

- Calculator: 45% twos/36% threes yields 0.90/1.08; 45% twos/30% threes yields equal 0.90; 0%, 100%, blank, negative, and over-100 inputs behave correctly.
- Precision: the exact one-third preset yields 1.00 without treating rounded 33.33% as mathematically exact.
- Historical comparison: displayed values and tables agree; absent years do not become zeros or fabricated estimates.
- Geometry: court alternatives are drawn to the same scale, stay within stated boundaries, and disclose corner consequences.
- Routing: each route loads directly and browser back/forward navigation behaves normally.
- Accessibility: controls have labels, focus remains usable after updates, and results are understandable without color or pointer hover.

### Deferred scope

Live NBA feeds, player-level shot maps, advanced distance modeling, public polls, comments, accounts, CMS integration, automated dataset refreshes, and a dedicated research dashboard are outside the MVP. Add them only after the core argument and evidence are reliable.

## 14. Risks and completion handoff

| Risk | Mitigation |
| --- | --- |
| Misrepresenting the essay | Use its experimental recommendation and retain its stated uncertainties. |
| Inaccessible or weak source support | Track claim-level verification; qualify or omit unsupported claims. |
| Misleading prediction | Clearly label observations, arithmetic scenarios, and hypotheses. |
| Corner configuration changes the proposal | Show alternatives and identify the chosen illustration as an added design decision. |
| Architecture becomes available later | Reinspect and adapt before writing application code. |
| Charts overwhelm the argument | Keep one main question per figure and offer a guided reading path. |
| Historical data presented as current | Display season and publication dates next to every relevant figure. |
| Scope grows beyond an essay website | Enforce the MVP checklist and defer backend-dependent features. |

Implementation handoff should include the site source, verified content and source registry, dataset snapshots, transformation notes, asset credits, verification results, and run/build/deployment instructions appropriate to the actual stack. Remaining editorial or evidence gaps must be explicit. The project is ready for release only when the required MVP criteria are satisfied; this plan itself does not certify that readiness.
