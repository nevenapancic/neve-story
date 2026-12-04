import { diatomTable } from '../../content';

/** Sequential ramp: one hue, light → dark (paper-green → forest). */
const LO = [0xee, 0xf0, 0xe4];
const HI = [0x1e, 0x4a, 0x36];
const DOMAIN_MAX = 25;

function shade(v: number) {
  const t = Math.min(1, v / DOMAIN_MAX);
  const rgb = LO.map((lo, i) => Math.round(lo + (HI[i] - lo) * t));
  return { background: `rgb(${rgb.join(' ')})`, dark: t > 0.55 };
}

const fmt = (v: number) => v.toFixed(1);

export default function DiatomHeatmap({ label }: { label: string }) {
  const { samples, rows } = diatomTable;
  return (
    <figure className="figure figure-wide heatmap-figure" data-reveal>
      <div className="heatmap-head">
        <p className="figure-title">Relative abundance of the most abundant diatom taxa, by sample</p>
        <div className="heat-legend" aria-hidden="true">
          <span className="heat-legend-bar" />
          <span className="heat-legend-ticks">
            {[0, 5, 10, 15, 20, 25].map((t) => (
              <span key={t}>{t}%</span>
            ))}
          </span>
        </div>
      </div>
      <div className="heatmap-scroll" tabIndex={0} role="region" aria-label="Diatom abundance table (scrolls horizontally on small screens)">
        <table className="heatmap">
          <caption className="visually-hidden">
            Percentage of counted diatom valves per sample for fourteen taxa. Empty cells mean the taxon was not recorded in that sample.
          </caption>
          <thead>
            <tr>
              <th scope="col">Taxon</th>
              {samples.map((s) => (
                <th scope="col" key={s.slide}>
                  <span className="heat-col">Slide {s.slide}</span>
                  <span className="heat-col-sub">frog no. {s.frog}</span>
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((r) => {
              const inAll = r.values.every((v) => v !== null);
              return (
                <tr key={r.taxon}>
                  <th scope="row">
                    {r.taxon.split(' var. ').map((part, k) => (
                      <span key={k}>
                        {k > 0 && ' var. '}
                        <i>{part}</i>
                      </span>
                    ))}
                    {inAll && (
                      <span className="heat-all" title="Recorded in all four samples">
                        <span aria-hidden="true">●</span>
                        <span className="visually-hidden"> (recorded in all four samples)</span>
                      </span>
                    )}
                  </th>
                  {r.values.map((v, i) => {
                    if (v === null)
                      return (
                        <td key={i} className="heat-empty">
                          <span aria-hidden="true">·</span>
                          <span className="visually-hidden">not recorded</span>
                        </td>
                      );
                    const s = shade(v);
                    return (
                      <td
                        key={i}
                        className={s.dark ? 'heat-dark' : undefined}
                        style={{ background: s.background }}
                        data-tip={`${r.taxon}, slide ${samples[i].slide}: ${v}%`}
                      >
                        {fmt(v)}
                      </td>
                    );
                  })}
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
      <figcaption className="fig-caption">
        <span className="fig-label">{label}</span>
        Share of counted valves (%) for the 14 most abundant of the 72 taxa recorded on four skin samples from <i>Pelophylax ridibundus</i> and{' '}
        <i>P. esculentus</i>, Deliblato Sands, 2019. <span className="heat-all-inline" aria-hidden="true">●</span> recorded in all four samples; · not recorded.
        Redrawn from the original project data table.
      </figcaption>
    </figure>
  );
}
