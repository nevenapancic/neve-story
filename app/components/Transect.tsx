import { bridge, disciplineLabel, transect, type Discipline } from '../content';

const order: Discipline[] = ['ecology', 'teaching', 'software'];

export function DisciplineMark({ d }: { d: Discipline }) {
  return <span className={`dmark dmark-${d}`} aria-hidden="true" />;
}

export default function Transect() {
  return (
    <section className="transect-section" aria-labelledby="transect-title">
      <div className="container">
        <div className="transect-intro" data-reveal>
          <p className="eyebrow">Connecting disciplines</p>
          <h2 id="transect-title">{bridge.title}</h2>
          <p className="section-lead">{bridge.lead}</p>
        </div>

        <figure className="transect-figure" data-reveal>
          <ul className="transect-legend" aria-label="Legend">
            {order.map((d) => (
              <li key={d}>
                <DisciplineMark d={d} /> {disciplineLabel[d]}
              </li>
            ))}
          </ul>
          <ol className="transect">
            {transect.map((s, i) => (
              <li key={i} className={`station station-${s.discipline}`}>
                <DisciplineMark d={s.discipline} />
                <span className="station-year">{s.year}</span>
                <span className="station-title">{s.title}</span>
                <span className="station-place">{s.place}</span>
                <span className="visually-hidden"> ({disciplineLabel[s.discipline]})</span>
              </li>
            ))}
          </ol>
          <figcaption className="fig-caption">
            <span className="fig-label">Fig. 2</span>
            Sampling stations along one line, 2016 to today. Same person, more tools.
          </figcaption>
        </figure>

        <div className="bridge-points">
          {bridge.points.map((p) => (
            <div key={p.from} className="bridge-point" data-reveal>
              <h3>{p.from}</h3>
              <p>{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
