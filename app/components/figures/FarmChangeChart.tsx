import { farmChange } from '../../content';

const fmt = (v: number) => (v >= 100 ? v.toFixed(0) : v.toFixed(v >= 10 ? 1 : 2));

/**
 * Dumbbell chart: one row per indicator, each on its own 0-based scale
 * (indicators have different units, so rows are small multiples, not one axis).
 */
export default function FarmChangeChart({ label }: { label: string }) {
  return (
    <figure className="figure dumbbell-figure" data-reveal>
      <div className="dumbbell-head">
        <p className="figure-title">Farm indicators, 2002 vs 2022 (mean of 17 farms)</p>
        <ul className="dumbbell-legend" aria-label="Legend">
          <li>
            <span className="db-dot db-past" aria-hidden="true" /> 2002
          </li>
          <li>
            <span className="db-dot db-present" aria-hidden="true" /> 2022
          </li>
        </ul>
      </div>

      <ol className="dumbbell" aria-hidden="true">
        {farmChange.map((row) => {
          const max = Math.max(row.past, row.present) * 1.22;
          const a = (row.past / max) * 100;
          const b = (row.present / max) * 100;
          const lo = Math.min(a, b);
          const hi = Math.max(a, b);
          const pastIsLow = row.past <= row.present;
          return (
            <li key={row.indicator} className={row.significant ? 'is-sig' : undefined}>
              <span className="db-label">
                {row.indicator}
                {row.unit && <span className="db-unit"> {row.unit}</span>}
              </span>
              <span className="db-track">
                <span className="db-line" style={{ left: `${lo}%`, width: `${hi - lo}%` }} />
                <span className="db-dot db-past" style={{ left: `${a}%` }} />
                <span className="db-dot db-present" style={{ left: `${b}%` }} />
                <span className={`db-val ${pastIsLow ? 'db-val-left' : 'db-val-right'}`} style={{ left: `${a}%` }}>
                  {fmt(row.past)}
                </span>
                <span className={`db-val db-val-strong ${pastIsLow ? 'db-val-right' : 'db-val-left'}`} style={{ left: `${b}%` }}>
                  {fmt(row.present)}
                </span>
              </span>
              <span className="db-p">
                p {row.p.startsWith('<') ? row.p : `= ${row.p}`}
                {!row.significant && <span className="db-ns"> · n.s.</span>}
              </span>
            </li>
          );
        })}
      </ol>

      <details className="table-view">
        <summary>View as table</summary>
        <table>
          <thead>
            <tr>
              <th scope="col">Indicator</th>
              <th scope="col">2002 (mean ± SD)</th>
              <th scope="col">2022 (mean ± SD)</th>
              <th scope="col">Wilcoxon p</th>
            </tr>
          </thead>
          <tbody>
            {farmChange.map((r) => (
              <tr key={r.indicator}>
                <th scope="row">
                  {r.indicator}
                  {r.unit && ` (${r.unit})`}
                </th>
                <td>
                  {r.past} ± {r.sdPast}
                </td>
                <td>
                  {r.present} ± {r.sdPresent}
                </td>
                <td>{r.p}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </details>

      <figcaption className="fig-caption">
        <span className="fig-label">{label}</span>
        Selected indicators from the thesis (Table 1). Each row has its own scale starting at zero. Differences were tested with a Wilcoxon rank-sum test, and
        n.s. means not significant at p = 0.05. Both time points come from the 2022 interviews. Farms intensified in size and crop diversity, but nitrogen use
        stayed flat.
      </figcaption>
    </figure>
  );
}
