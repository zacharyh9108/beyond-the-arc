import { useEffect, useId, useState } from "react";
import shots from "./data/shots.json";
import sources from "./data/sources.json";
import { arcPath, projectedAccuracy, scenario } from "./model";
import "./App.css";

const base = import.meta.env.BASE_URL;
const href = (route = "") => `${base}${route ? route + "/" : ""}`;
const pct = (n: number, d: number) =>
  d ? `${((100 * n) / d).toFixed(1)}%` : "Unavailable";
const num = (n: number) => n.toLocaleString("en-US");
const routes = [
  ["", "Home"],
  ["evolution", "Evolution"],
  ["analytics", "Analytics"],
  ["proposal", "Proposal"],
  ["lab", "Lab"],
  ["sources", "Sources"],
];
function Cite({
  id = "s1",
  children = "Source & limitations",
}: {
  id?: string;
  children?: React.ReactNode;
}) {
  return (
    <a className="citation" href={`${href("sources")}#${id}`}>
      {children} ↗
    </a>
  );
}
function Intro({
  tag,
  title,
  children,
}: {
  tag: string;
  title: string;
  children: React.ReactNode;
}) {
  return (
    <>
      <p className="eyebrow">{tag}</p>
      <h1>{title}</h1>
      <div className="lede">{children}</div>
    </>
  );
}
function Bars({
  rows,
  max = 100,
  unit = "%",
}: {
  rows: { label: string; value: number | null }[];
  max?: number;
  unit?: string;
}) {
  return (
    <div
      className="bars"
      aria-label={`Comparison, scale from 0 to ${max} ${unit}`}
    >
      {rows.map((r, i) => (
        <div className="bar-row" key={r.label}>
          <span>{r.label}</span>
          <div className="track">
            <div
              className={`bar color-${i % 2}`}
              style={{
                width: `${Math.max(0, Math.min(100, ((r.value ?? 0) / max) * 100))}%`,
              }}
            />
          </div>
          <strong>
            {r.value === null ? "N/A" : `${r.value.toFixed(2)}${unit}`}
          </strong>
        </div>
      ))}
      <small>
        Common scale: 0–{max}
        {unit}. Values labeled directly.
      </small>
    </div>
  );
}
function Court({
  distance = 26,
  corners = false,
  mode = "both",
}: {
  distance?: number;
  corners?: boolean;
  mode?: string;
}) {
  const clip = useId();
  return (
    <figure>
      <svg
        className="court"
        viewBox="-2 -3 54 43"
        role="img"
        aria-label={`Half-court comparison: current 23.75-foot arc, proposed ${distance}-foot arc ${corners ? "with 22-foot corner segments" : "clipped to the court, without shorter corner segments"}. Orange solid is current; teal dashed is proposed.`}
      >
        <defs>
          <clipPath id={clip}>
            <rect x="0" y="0" width="50" height="38" />
          </clipPath>
        </defs>
        <rect
          x="0"
          y="0"
          width="50"
          height="38"
          fill="#172634"
          stroke="#b4bdc6"
          strokeWidth=".18"
        />
        <g fill="none" stroke="#82909b" strokeWidth=".15">
          <path d="M 17 0 V 19 H 33 V 0 M 22 4 H 28" />
          <circle cx="25" cy="19" r="6" />
          <circle cx="25" cy="5.25" r=".75" />
        </g>
        {mode !== "proposed" && (
          <path
            d={arcPath(23.75, true)}
            fill="none"
            stroke="#ffad66"
            strokeWidth=".4"
          />
        )}
        {mode !== "current" &&
          (corners ? (
            <path
              d={arcPath(distance, true)}
              fill="none"
              stroke="#78ddd3"
              strokeWidth=".4"
              strokeDasharray="1 .6"
            />
          ) : (
            <circle
              cx="25"
              cy="5.25"
              r={distance}
              clipPath={`url(#${clip})`}
              fill="none"
              stroke="#78ddd3"
              strokeWidth=".4"
              strokeDasharray="1 .6"
            />
          ))}
        <text x="25" y="36.5" textAnchor="middle" fill="white" fontSize="1.3">
          50-foot court width · basket center 5.25 ft from baseline
        </text>
      </svg>
      <figcaption>
        Orange solid: current 23′9″ arc / 22′ corners. Teal dashed: hypothetical{" "}
        {distance}′ arc
        {corners ? " / retained 22′ corners" : " / no shorter corner segments"}.
        One coordinate scale; partial half-court shown. <Cite id="geometry" />
      </figcaption>
    </figure>
  );
}
function Home() {
  return (
    <>
      <Intro
        tag="An argument worth testing"
        title="Would a longer arc bring more variety back to basketball?"
      >
        <p>
          Test a 26-foot three-point line, define what happens in the corners,
          and measure how the game responds. A controlled experiment could
          reveal more than a permanent change made on intuition.
        </p>
      </Intro>
      <div className="columns">
        <section>
          <h2>Change the incentive. Study the response.</h2>
          <p>
            Three points can reward a lower-percentage shot more than two. But
            changing that incentive does not guarantee better basketball:
            players adapt, defenses adjust, and enjoyment is personal.
          </p>
          <a className="button" href={href("lab")}>
            Try the interactive Lab →
          </a>
          <p>
            <a href={href("proposal")}>Read the 26-foot proposal</a>
          </p>
          <aside>
            <strong>The strongest objection</strong>
            <p>
              Great shooting is a skill worth rewarding. A longer line might
              lower shot quality without restoring variety. The experiment must
              be allowed to fail.
            </p>
          </aside>
        </section>
        <Court />
      </div>
      <div className="cards">
        {[
          [
            "evolution",
            "Follow the evidence",
            "Compare historical shot selection.",
          ],
          [
            "analytics",
            "Understand the math",
            "Explore 218,700 observed shots from 2023–24.",
          ],
          [
            "proposal",
            "Define the experiment",
            "Compare the lines and corner alternatives.",
          ],
        ].map(([r, t, d]) => (
          <a className="card" href={href(r)} key={r}>
            <h2>{t}</h2>
            <p>{d}</p>
          </a>
        ))}
      </div>
    </>
  );
}
const history = [
  { season: "2010–11", three: 22.2, mid: 31 },
  { season: "2020–21", three: 39.2, mid: 13 },
];
function Evolution() {
  const [season, setSeason] = useState("both");
  const [category, setCategory] = useState("both");
  const rows = history
    .filter((h) => season === "both" || h.season === season)
    .flatMap((h) => [
      ...(category !== "mid"
        ? [{ label: `${h.season} · Threes`, value: h.three }]
        : []),
      ...(category !== "three"
        ? [{ label: `${h.season} · Mid-range`, value: h.mid }]
        : []),
    ]);
  return (
    <>
      <Intro tag="Observed history" title="The shot mix changed.">
        <p>
          Threes rose from 22.2% to 39.2% of attempts; mid-range fell from 31%
          to 13% (2010–11 → 2020–21). <Cite />
        </p>
      </Intro>
      <section>
        <h2>Share of all field-goal attempts</h2>
        <div className="controls">
          <label>
            Season
            <select value={season} onChange={(e) => setSeason(e.target.value)}>
              <option value="both">Compare both</option>
              {history.map((h) => (
                <option key={h.season}>{h.season}</option>
              ))}
            </select>
          </label>
          <label>
            Shot category
            <select
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="both">Both categories</option>
              <option value="three">Threes</option>
              <option value="mid">Mid-range</option>
            </select>
          </label>
          <button
            onClick={() => {
              setSeason("both");
              setCategory("both");
            }}
          >
            Reset
          </button>
        </div>
        <Bars rows={rows} />
        <details>
          <summary>View chart data</summary>
          <table>
            <thead>
              <tr>
                <th>Season / category</th>
                <th>Attempt share</th>
              </tr>
            </thead>
            <tbody>
              {rows.map((r) => (
                <tr key={r.label}>
                  <th>{r.label}</th>
                  <td>{r.value}%</td>
                </tr>
              ))}
            </tbody>
          </table>
        </details>
        <p className="caption">
          Published rounded aggregates, NBA regular season. Mid-range excludes
          paint and threes. Two observations, not an annual series. Attempt
          share is different from shooting accuracy. <Cite />
        </p>
      </section>
      <section>
        <h2>Rules have changed before</h2>
        <div className="cards">
          <article>
            <h3>1979–80</h3>
            <p>NBA introduces the three-point line.</p>
          </article>
          <article>
            <h3>1994–95 to 1996–97</h3>
            <p>A uniform 22-foot line replaces the longer arc.</p>
          </article>
          <article>
            <h3>1997–98</h3>
            <p>The original distance returns.</p>
          </article>
        </div>
        <p>
          These precedents motivate testing; they cannot isolate how today's
          teams would react to 26 feet. <Cite id="chronology" />
        </p>
      </section>
      <a href={href("analytics")}>Explore observed efficiency →</a>
    </>
  );
}
type Count = { label: string; attempts: number; makes: number; points: number };
function DataTable({ rows }: { rows: Count[] }) {
  return (
    <table>
      <caption>Counts and weighted rates from the selected population</caption>
      <thead>
        <tr>
          <th>Category</th>
          <th>Makes</th>
          <th>Attempts</th>
          <th>FG%</th>
          <th>Points / attempt</th>
        </tr>
      </thead>
      <tbody>
        {rows.map((r) => (
          <tr key={r.label}>
            <th>{r.label}</th>
            <td>{num(r.makes)}</td>
            <td>{num(r.attempts)}</td>
            <td>{pct(r.makes, r.attempts)}</td>
            <td>
              {r.attempts ? (r.points / r.attempts).toFixed(3) : "Unavailable"}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
function Analytics() {
  const [player, setPlayer] = useState("league");
  const [view, setView] = useState("bins");
  const selected =
    player === "league"
      ? shots.league
      : (shots.players.find((p) => p.id === player) ?? shots.league);
  const rows =
    view === "bins"
      ? selected.bins
      : view === "zones"
        ? selected.zones
        : selected.types;
  return (
    <>
      <Intro
        tag="Observed · 2023–24 regular season"
        title="What were shots actually worth?"
      >
        <p>
          Explore league-wide and individual shooting using the existing NBA
          shot records. Every percentage is weighted by attempts.{" "}
          <Cite id="dataset" />
        </p>
      </Intro>
      <section>
        <div className="controls">
          <label>
            Perspective / player
            <select value={player} onChange={(e) => setPlayer(e.target.value)}>
              <option value="league">NBA league-wide · all 30 teams</option>
              {shots.players.map((p) => (
                <option value={p.id} key={p.id}>
                  {p.name}
                </option>
              ))}
            </select>
          </label>
          <label>
            Group shots by
            <select value={view} onChange={(e) => setView(e.target.value)}>
              <option value="bins">Recorded distance</option>
              <option value="zones">NBA shot zone</option>
              <option value="types">Two / three points</option>
            </select>
          </label>
          <button
            onClick={() => {
              setPlayer("league");
              setView("bins");
            }}
          >
            Reset
          </button>
        </div>
        <h2>{selected.name}</h2>
        <p>
          {num(selected.total.attempts)} attempts ·{" "}
          {pct(selected.total.makes, selected.total.attempts)} overall FG% ·{" "}
          {selected.total.attempts
            ? (selected.total.points / selected.total.attempts).toFixed(3)
            : "N/A"}{" "}
          points per attempt
        </p>
        <Bars
          rows={rows.map((r) => ({
            label: r.label,
            value: r.attempts ? (r.makes / r.attempts) * 100 : null,
          }))}
        />
        <DataTable rows={rows} />
        <p className="caption">
          Distance bins include the lower bound and exclude the upper bound; 30+
          includes all longer shots. NBA recorded distances are integer feet.
          All attempts, including heaves, are retained. Small samples are
          unstable. Zone view separates corner and above-the-break threes.
          Points use each shot's recorded 2/3-point classification, not distance
          rounding.
        </p>
      </section>
      <aside>
        <h2>Historical accuracy is not a forecast</h2>
        <p>
          Deep shots reflect who chose to take them, the defense, and the shot
          clock. Moving the line changes those choices. Points per field-goal
          attempt exclude fouls, free throws, turnovers, and rebounds; they are
          not points per possession.
        </p>
      </aside>
      <Calculator compact />
    </>
  );
}
function Field({
  label,
  value,
  onChange,
  min = 0,
  max = 100,
  step = "any",
}: {
  label: string;
  value: string;
  onChange: (v: string) => void;
  min?: number;
  max?: number;
  step?: string;
}) {
  const invalid =
    value.trim() === "" ||
    !Number.isFinite(Number(value)) ||
    Number(value) < min ||
    Number(value) > max ||
    (step === "1" && !Number.isInteger(Number(value)));
  return (
    <label>
      {label}
      <input
        type="number"
        min={min}
        max={max}
        step={step}
        value={value}
        aria-invalid={invalid}
        onChange={(e) => onChange(e.target.value)}
      />
      {invalid && (
        <small className="error">
          Enter {step === "1" ? "a whole number" : "a number"} from {min} to{" "}
          {max}.
        </small>
      )}
    </label>
  );
}
function Calculator({ compact = false }: { compact?: boolean }) {
  const defaults = {
    two: "45",
    three: "36",
    distance: "26",
    penalty: "1.5",
    share: "40",
    attempts: "100",
  };
  const [values, setValues] = useState(defaults);
  const set = (key: keyof typeof defaults) => (v: string) =>
    setValues((s) => ({ ...s, [key]: v }));
  const { two, three, distance, penalty, share, attempts } = Object.fromEntries(
    Object.entries(values).map(([k, v]) => [k, Number(v)]),
  );
  const valid =
    Object.values(values).every(
      (v) => v.trim() !== "" && Number.isFinite(Number(v)),
    ) &&
    two >= 0 &&
    two <= 100 &&
    three >= 0 &&
    three <= 100 &&
    distance >= 23.75 &&
    distance <= 30 &&
    penalty >= 0 &&
    penalty <= 10 &&
    share >= 0 &&
    share <= 100 &&
    attempts >= 1 &&
    attempts <= 10000 &&
    Number.isInteger(attempts);
  const future = compact ? three : projectedAccuracy(three, distance, penalty);
  const baseline = scenario(two, three, share, attempts),
    result = scenario(two, future, share, attempts);
  return (
    <section>
      <h2>{compact ? "Expected-value calculator" : "Build your scenario"}</h2>
      <p className="badge">
        Hypothetical assumptions · not observed data or a prediction
      </p>
      <div className="controls">
        <Field
          label="Two-point accuracy (%)"
          value={values.two}
          onChange={set("two")}
        />
        <Field
          label={
            compact
              ? "Three-point accuracy (%)"
              : "Three-point accuracy at 23.75 ft (%)"
          }
          value={values.three}
          onChange={set("three")}
        />
        {!compact && (
          <>
            <Field
              label="Proposed arc radius (feet)"
              value={values.distance}
              onChange={set("distance")}
              min={23.75}
              max={30}
            />
            <Field
              label="Assumed accuracy loss (percentage points / extra foot)"
              value={values.penalty}
              onChange={set("penalty")}
              max={10}
            />
            <Field
              label="Three-point attempt share (%)"
              value={values.share}
              onChange={set("share")}
            />
            <Field
              label="Field-goal attempts"
              value={values.attempts}
              onChange={set("attempts")}
              min={1}
              max={10000}
              step="1"
            />
          </>
        )}
      </div>
      <div className="controls">
        <button onClick={() => setValues(defaults)}>Reset example</button>
        <button
          onClick={() =>
            setValues((s) => ({ ...s, three: String(100 / 3), penalty: "0" }))
          }
        >
          Exact ⅓ three-point preset
        </button>
        <button
          onClick={() =>
            setValues((s) => ({
              ...s,
              three: String((Number(s.two) * 2) / 3),
              penalty: "0",
            }))
          }
        >
          Break-even preset
        </button>
      </div>
      {valid ? (
        <>
          <div aria-live="polite" className="results">
            <strong>Two: {result.ev2.toFixed(3)} pts/attempt</strong>
            <strong>Three: {result.ev3.toFixed(3)} pts/attempt</strong>
            <strong>Difference: {(result.ev3 - result.ev2).toFixed(3)}</strong>
          </div>
          <Bars
            max={3}
            unit=" pts/attempt"
            rows={[
              { label: "Two-point shot", value: result.ev2 },
              { label: "Three-point shot", value: result.ev3 },
            ]}
          />
          <p>
            A three must go in {result.breakEven.toFixed(2)}% of the time to
            match these twos. Formula: 2 × two-point probability = 3 ×
            three-point probability.
          </p>
          {!compact && (
            <>
              <div className="columns">
                <div>
                  <h3>Baseline vs proposed scenario</h3>
                  <table>
                    <thead>
                      <tr>
                        <th>Metric</th>
                        <th>23.75′ baseline</th>
                        <th>{distance}′ scenario</th>
                      </tr>
                    </thead>
                    <tbody>
                      <tr>
                        <th>Three-point accuracy</th>
                        <td>{three.toFixed(2)}%</td>
                        <td>{future.toFixed(2)}%</td>
                      </tr>
                      <tr>
                        <th>Mixed points / attempt</th>
                        <td>{baseline.mixed.toFixed(3)}</td>
                        <td>{result.mixed.toFixed(3)}</td>
                      </tr>
                      <tr>
                        <th>Points / {num(attempts)} attempts</th>
                        <td>{baseline.points.toFixed(2)}</td>
                        <td>{result.points.toFixed(2)}</td>
                      </tr>
                    </tbody>
                  </table>
                  <p>
                    Same {share}% three-point share and two-point accuracy in
                    both scenarios. Expected field-goal points change by{" "}
                    {(result.points - baseline.points).toFixed(2)}.
                  </p>
                  <h3>Hypothetical distance sensitivity</h3>
                  <Bars
                    max={3}
                    unit=" pts/attempt"
                    rows={[23.75, 25, 26, 27, 28, 30].map((d) => ({
                      label: `${d} ft`,
                      value: scenario(
                        two,
                        projectedAccuracy(three, d, penalty),
                        share,
                        attempts,
                      ).mixed,
                    }))}
                  />
                </div>
                <Court distance={distance} />
              </div>
              <p className="caption">
                Assumed three-point accuracy = baseline accuracy − (extra feet ×
                your penalty), clamped to 0–100%. Mixed value = three-point
                share × three-point value + remaining share × two-point value.
                This simple linear assumption is deliberately editable and is
                not fitted to historical shots. Court scenario uses a uniform
                radius clipped to the court, removing shorter corner segments.
                Below about 25.55 feet, some baseline corner space can remain
                beyond the circle.
              </p>
            </>
          )}
        </>
      ) : (
        <p role="alert" className="error">
          Correct the marked inputs to calculate a valid scenario.
        </p>
      )}
      <p className="caption">
        Illustrative defaults from the essay: 45% on twos and 36% on threes.
        These are not league averages. Free throws, turnovers, rebounds,
        changing defenses, and adaptation are excluded.
      </p>
      {compact && (
        <a href={href("lab")}>Change distance and shot mix in the Lab →</a>
      )}
    </section>
  );
}
function Lab() {
  return (
    <>
      <Intro
        tag="The interactive Lab"
        title="Move the line. Question the assumptions."
      >
        <p>
          Control distance, accuracy, shot mix, and volume. The outputs show the
          consequences of your assumptions, not what the NBA would necessarily
          do.
        </p>
      </Intro>
      <Calculator />
      <aside>
        <h2>Keep the evidence separate</h2>
        <p>
          The <a href={href("analytics")}>Analytics page</a> contains observed
          2023–24 shots. Nothing here reclassifies those records or predicts
          player adaptation. A better result in this model does not establish a
          better offense or greater fan enjoyment.
        </p>
      </aside>
    </>
  );
}
function Proposal() {
  const [mode, setMode] = useState("both");
  const [corners, setCorners] = useState(false);
  return (
    <>
      <Intro
        tag="A proposal, not an adopted rule"
        title="Test 26 feet. Measure more than threes."
      >
        <p>
          Move the above-the-break arc back 2.25 feet. Start with a defined
          experimental competition and a clear corner policy before considering
          NBA adoption.
        </p>
      </Intro>
      <section>
        <div className="controls">
          <label>
            Court comparison
            <select value={mode} onChange={(e) => setMode(e.target.value)}>
              <option value="both">Overlay both lines</option>
              <option value="current">Current only</option>
              <option value="proposed">Proposed only</option>
            </select>
          </label>
          <label>
            Proposed corner policy
            <select
              value={corners ? "retain" : "remove"}
              onChange={(e) => setCorners(e.target.value === "retain")}
            >
              <option value="remove">
                Arc ends at sidelines · no short corners
              </option>
              <option value="retain">Retain 22-foot corners · exception</option>
            </select>
          </label>
          <button
            onClick={() => {
              setMode("both");
              setCorners(false);
            }}
          >
            Reset
          </button>
        </div>
        <div className="columns">
          <Court corners={corners} mode={mode} />
          <div>
            <h2>The corners are the constraint</h2>
            <p>
              A 26-foot radius exceeds half the court width. A uniform arc
              cannot preserve ordinary baseline corner threes on a 50-foot
              court.
            </p>
            <p>
              {corners
                ? "This alternative joins the 26-foot arc to 22-foot corner segments. It preserves a shorter shot and could concentrate attempts there."
                : "Our default design ends the arc at each sideline, about 12.39 feet up from the baseline. The baseline corners offer no three-point area."}
            </p>
            <table>
              <tbody>
                <tr>
                  <th>Current arc radius</th>
                  <td>23.75 ft</td>
                </tr>
                <tr>
                  <th>Proposed arc radius</th>
                  <td>26 ft</td>
                </tr>
                <tr>
                  <th>Proposed short corners</th>
                  <td>{corners ? "22 ft horizontal offset" : "None"}</td>
                </tr>
                <tr>
                  <th>Court width</th>
                  <td>50 ft, unchanged</td>
                </tr>
              </tbody>
            </table>
            <p>
              Widening the court is another possibility, but a separate
              intervention with venue and spacing costs. The essay did not
              settle corner design; the default here is an explicit design
              choice. <Cite id="geometry" />
            </p>
          </div>
        </div>
      </section>
      <Strategy />
      <section>
        <h2>What supports a trial?</h2>
        <p>
          The essay connects shot allocation, expected rewards, and historical
          rule changes. Its scholarly references are useful starting points, but
          none establishes 26 feet as an optimal distance.{" "}
          <Cite id="s2">Shot-selection model</Cite> ·{" "}
          <Cite id="s4">Historical allocation study</Cite>
        </p>
        <p>
          Goldsberry's commentary motivates the distance question; the essay's
          precise deep-shot figures remain unverified and are not used as
          projections. The EuroLeague reference is retained for follow-up rather
          than treated as a reproduced experiment. <Cite id="s7" /> ·{" "}
          <Cite id="s8" />
        </p>
        <h2>A test that can change our minds</h2>
        <ol>
          <li>
            <strong>Specify:</strong> arc, corners, competition, comparison
            games, and thresholds for benefit or harm before collecting results.
          </li>
          <li>
            <strong>Pilot:</strong> seek a preseason or developmental
            competition trial; compare similar rosters and opponents under
            unchanged other rules.
          </li>
          <li>
            <strong>Measure:</strong> shot mix, team differences, efficiency per
            possession, turnovers, tactical actions, and separately sampled fan
            enjoyment.
          </li>
          <li>
            <strong>Follow adaptation:</strong> monitor multiple seasons if the
            pilot warrants continuation. Experimental competition results may
            not transfer to the NBA.
          </li>
          <li>
            <strong>Decide:</strong> revise or abandon if shooting quality falls
            without meaningful variety or enjoyment gains. Fewer threes alone is
            not success.
          </li>
        </ol>
      </section>
      <a href={href("lab")}>Test your assumptions in the Lab →</a>
    </>
  );
}
function Strategy() {
  const [choice, setChoice] = useState(0);
  const cases = [
    [
      "Defenders follow",
      "Elite deep shooters may pull defenders farther out, opening driving lanes, cuts, and post entries. This depends on credible shooting threats.",
    ],
    [
      "Defenders concede",
      "If deep accuracy falls, defenders may protect the paint and concede long shots. Drives could become harder and spacing could deteriorate.",
    ],
    [
      "Players adapt",
      "Training and selection may restore three-point efficiency and volume. A retained short corner may become an even stronger target.",
    ],
  ];
  return (
    <section>
      <h2>Strategic possibilities, not tracking results</h2>
      <div className="controls">
        {cases.map(([t], i) => (
          <button
            key={t}
            aria-pressed={choice === i}
            onClick={() => setChoice(i)}
          >
            {t}
          </button>
        ))}
      </div>
      <aside aria-live="polite">
        <h3>{cases[choice][0]}</h3>
        <p>{cases[choice][1]}</p>
      </aside>
      <p>
        Mid-range opportunities might change, but location diversity does not
        capture every offensive action.{" "}
        <Cite id="s5">Essay's strategic context</Cite>
      </p>
    </section>
  );
}
function Fans() {
  const [style, setStyle] = useState("shooting");
  return (
    <>
      <Intro tag="Fan perspective" title="Variety is also a matter of taste.">
        <p>
          Exceptional shooting, post play, cuts, and drives can all be
          compelling. A rule trial should ask fans directly without assuming one
          preferred style.
        </p>
      </Intro>
      <section>
        <h2>What the essay's survey can tell us</h2>
        <p>
          Bonnstetter's report uses a convenience sample recruited through
          social media. It cannot represent all NBA fans or establish that
          threes cause a decline in viewing. The essay's percentages are
          withheld here because question wording and subgroup denominators have
          not been independently checked. <Cite id="s6" />
        </p>
        <label>
          Your private reflection
          <select value={style} onChange={(e) => setStyle(e.target.value)}>
            <option value="shooting">Deep shooting</option>
            <option value="inside">Cuts, drives, and post play</option>
            <option value="mix">A mix of scoring styles</option>
          </select>
        </label>
        <p aria-live="polite">
          {style === "shooting"
            ? "Would the trial preserve the moments of exceptional shooting you enjoy?"
            : style === "inside"
              ? "Would the trial actually create better interior opportunities, or crowd the paint?"
              : "How would you distinguish varied shot locations from varied offensive actions?"}
        </p>
        <p className="caption">
          Local reflection only. No response is stored or submitted; no
          community results are implied.
        </p>
      </section>
    </>
  );
}
function Sources() {
  return (
    <>
      <Intro tag="Evidence & methods" title="Trace the claims.">
        <p>
          Original references are preserved below. Located sources, checked
          claims, and reproduced data are different levels of evidence.
        </p>
      </Intro>
      <section id="dataset">
        <h2>Local NBA shot dataset · version 1</h2>
        <p>
          2023–24 regular season: {num(shots.league.total.attempts)} attempts,
          1,230 games, all 30 teams, and {shots.players.length} players.
          Existing parquet snapshots were acquired through NBA Stats
          ShotChartDetail by scripts/fetch_shots.py. Original retrieval
          timestamps were not recorded. Validated and aggregated December 7,
          2026; raw files remain unchanged.
        </p>
        <p>
          Validation checks required fields, attempt/make flags, team IDs,
          duplicate game/event IDs, 82 games per team, and full league game
          coverage. Counts are summed before calculating rates. Players traded
          between teams are combined by player ID. Distance bins use recorded
          integer feet, lower inclusive / upper exclusive; no heave exclusions.
          Zero attempts produce unavailable rates.
        </p>
        <p>
          NBA Mid-Range is the zone label used in the local data; paint and
          threes remain separate. Points per attempt use recorded shot value.
          Evolution uses the essay's two published historical observations
          rather than extending this one-season dataset.
        </p>
        <a href="https://www.nba.com/stats/players/shooting">
          NBA Stats source
        </a>{" "}
        ·{" "}
        <a href={`${base}data/shots-summary.json`} download>
          Download the local aggregate JSON
        </a>
        <p className="caption">
          Source attribution does not imply unrestricted rights to republish raw
          NBA data. No raw shot-level files are bundled with the site. Reproduce
          aggregates with .venv/bin/python scripts/prepare_data.py.
        </p>
      </section>
      <section id="geometry">
        <h2>Court geometry</h2>
        <p>
          <a href="https://official.nba.com/rule-no-1-court-dimensions-equipment/">
            NBA Official, Rule No. 1
          </a>
          . Official dimensions checked December 7, 2026. Proposed lines are
          mathematical illustrations. Arc intersections use y = √(radius² −
          horizontal offset²) relative to the basket.
        </p>
      </section>
      <section id="chronology">
        <h2>Rule chronology</h2>
        <p>
          <a href="https://faq.sports-reference.com/portal/en/kb/articles/a-history-of-major-nba-rule-changes">
            Sports Reference, A History of Major NBA Rule Changes
          </a>
          . Historical dates from the project's research register; the shortened
          period is also supported by Schuhmann's article. No causal estimate is
          inferred.
        </p>
      </section>
      {sources.map((s) => (
        <section id={s.id} key={s.id}>
          <h2>{s.author}</h2>
          <p>
            <a href={s.url}>{s.title}</a>
          </p>
          <p>{s.note}</p>
          <p className="caption">
            {s.id === "s1"
              ? "The two historical attempt-share comparisons were checked against the original article on December 7, 2026. Published aggregates are not reconstructed shot-level data."
              : "Bibliography retained from the project plan. Source findings and numerical claims have not been independently reproduced in this implementation; unverified sample sizes and results are not plotted."}
          </p>
        </section>
      ))}
      <section>
        <h2>Definitions & limitations</h2>
        <p>
          <strong>FG%:</strong> makes ÷ attempts.{" "}
          <strong>Three-point share:</strong> three-point attempts ÷ all
          attempts. <strong>Expected points:</strong> probability × shot value.{" "}
          <strong>Percentage point:</strong> an absolute difference between
          percentages.
        </p>
        <p>
          Lab assumptions are hypothetical. They exclude possession interactions
          and do not predict fan enjoyment. No optimal distance has been
          established here. The full original essay file was unavailable;
          content follows the supplied project plan and research foundation.
        </p>
        <p>
          Correction record, December 7, 2026: local shot files were found
          despite the research document's earlier report of no public datasets.
          The MVP uses these validated observations; no synthetic historical
          seasons were added.
        </p>
      </section>
    </>
  );
}
export default function App() {
  const route = window.location.pathname
    .replace(base, "")
    .replace(/^\/+|\/+$/g, "");
  const title =
    routes.find(([r]) => r === route)?.[1] ??
    (route === "strategy"
      ? "Strategy"
      : route === "fan-perspective"
        ? "Fan Perspective"
        : "Page not found");
  useEffect(() => {
    document.title = `${title} | Beyond the Arc`;
  }, [title]);
  return (
    <>
      <a className="skip" href="#main">
        Skip to content
      </a>
      <header>
        <a className="brand" href={href()}>
          BEYOND <span>THE ARC</span>
        </a>
        <nav aria-label="Main navigation">
          {routes.map(([r, t]) => (
            <a
              key={r}
              href={href(r)}
              aria-current={r === route ? "page" : undefined}
            >
              {t}
            </a>
          ))}
        </nav>
      </header>
      <main id="main">
        {route === "" ? (
          <Home />
        ) : route === "evolution" ? (
          <Evolution />
        ) : route === "analytics" ? (
          <Analytics />
        ) : route === "proposal" ? (
          <Proposal />
        ) : route === "lab" ? (
          <Lab />
        ) : route === "sources" ? (
          <Sources />
        ) : route === "strategy" ? (
          <>
            <Intro
              tag="Strategic hypotheses"
              title="How might the game respond?"
            >
              <p>Explore competing responses to a longer arc.</p>
            </Intro>
            <Strategy />
          </>
        ) : route === "fan-perspective" ? (
          <Fans />
        ) : (
          <>
            <h1>Page not found</h1>
            <p>
              <a href={href()}>Return home</a> or explore any page in the
              navigation.
            </p>
          </>
        )}
      </main>
      <footer>
        <p>Beyond the Arc · Evidence, assumptions, and an experiment.</p>
        <div>
          <a href={href("proposal")}>Read the proposal</a>
          <a href={href("strategy")}>Strategy</a>
          <a href={href("fan-perspective")}>Fan perspective</a>
          <a href={href("sources")}>Sources & methodology</a>
        </div>
      </footer>
    </>
  );
}
