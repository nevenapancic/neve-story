import { monitoringGroups } from '../../content';

/* Schematic line drawings, deliberately simple and labelled as such. */
function Macroinvertebrate() {
  return (
    <svg viewBox="0 0 120 80" aria-hidden="true">
      <ellipse cx="30" cy="40" rx="11" ry="9" />
      {[0, 1, 2, 3, 4, 5].map((i) => (
        <ellipse key={i} cx={46 + i * 10} cy="40" rx="6" ry={8 - i * 0.9} />
      ))}
      <path d="M104 40 Q112 34 118 26 M104 40 Q113 40 119 40 M104 40 Q112 46 118 54" />
      <path d="M26 31 Q20 20 12 16 M26 49 Q20 60 12 64 M38 33 L34 22 M38 47 L34 58 M48 32 L48 22 M48 48 L48 58" />
      <path d="M50 34 Q56 26 62 30 M58 34 Q64 26 70 30" />
    </svg>
  );
}

function Phytoplankton() {
  return (
    <svg viewBox="0 0 120 80" aria-hidden="true">
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={i} cx={22 + i * 19} cy={40 + (i % 2 === 0 ? -4 : 4)} r="9" />
      ))}
      {[0, 1, 2, 3, 4].map((i) => (
        <circle key={`n${i}`} cx={22 + i * 19} cy={40 + (i % 2 === 0 ? -4 : 4)} r="2.5" className="fill" />
      ))}
    </svg>
  );
}

function Diatom() {
  const striae = Array.from({ length: 15 }, (_, i) => 22 + i * 5.4);
  return (
    <svg viewBox="0 0 120 80" aria-hidden="true">
      <ellipse cx="60" cy="40" rx="50" ry="14" />
      <path d="M14 40 L54 40 M66 40 L106 40" />
      <circle cx="60" cy="40" r="3" />
      {striae.map((x) => (
        <path key={x} d={`M${x} 31 L${x} 36 M${x} 44 L${x} 49`} />
      ))}
    </svg>
  );
}

const drawings = [Macroinvertebrate, Phytoplankton, Diatom];

export default function MonitoringFigure({ label }: { label: string }) {
  return (
    <figure className="figure monitoring" data-reveal>
      <ol className="monitoring-groups">
        {monitoringGroups.map((g, i) => {
          const Drawing = drawings[i];
          return (
            <li key={g.name}>
              <Drawing />
              <span className="monitoring-name">{g.name}</span>
              <span className="monitoring-note">{g.note}</span>
            </li>
          );
        })}
      </ol>
      <p className="monitoring-flow" aria-label="Sample examination leads to an indicator of freshwater condition, which feeds monitoring and reporting">
        <span>Sample examination</span>
        <span aria-hidden="true">→</span>
        <span>Indicator of freshwater condition</span>
        <span aria-hidden="true">→</span>
        <span>Monitoring &amp; reporting</span>
      </p>
      <figcaption className="fig-caption">
        <span className="fig-label">{label}</span>
        The three groups of freshwater organisms I examined at SEPA. Schematic drawings, not to scale.
      </figcaption>
    </figure>
  );
}
