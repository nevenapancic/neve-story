import type { CaseStudy as CaseStudyData } from '../content';
import Rich from './Rich';

type Props = {
  data: CaseStudyData;
  /** Full-width element directly under the heading, e.g. a cover photograph. */
  cover?: React.ReactNode;
  /** Figures shown in the main column, between methods and results. */
  figures?: React.ReactNode;
  /** Full-width figure shown after the article body. */
  wide?: React.ReactNode;
};

/** One research project, laid out like a journal article. */
export default function CaseStudy({ data, cover, figures, wide }: Props) {
  const titleId = `${data.id}-title`;
  return (
    <article className="case" id={data.id} aria-labelledby={titleId}>
      <header className="case-head" data-reveal>
        <span className="case-num" aria-hidden="true">
          {data.number}
        </span>
        <div>
          <p className="eyebrow">{data.kicker}</p>
          <h3 id={titleId}>{data.title}</h3>
          <p className="case-standfirst">
            <Rich text={data.standfirst} />
          </p>
        </div>
      </header>

      {cover}

      <div className="case-body">
        <aside className="case-meta" data-reveal>
          <dl>
            {data.meta.map((m) => (
              <div key={m.label}>
                <dt>{m.label}</dt>
                <dd>{m.value}</dd>
              </div>
            ))}
          </dl>
          {data.stats && (
            <ul className="case-stats" aria-label="Key numbers">
              {data.stats.map((s) => (
                <li key={s.label}>
                  <span className="case-stat-value">{s.value}</span>
                  <span className="case-stat-label">{s.label}</span>
                </li>
              ))}
            </ul>
          )}
          <div className="case-methods">
            <p className="meta-label">Methods</p>
            <ul className="tags">
              {data.methods.map((m) => (
                <li key={m}>{m}</li>
              ))}
            </ul>
          </div>
        </aside>

        <div className="case-main">
          <section className="case-part" data-reveal>
            <h4>Context</h4>
            {data.context.map((p, i) => (
              <p key={i}>
                <Rich text={p} />
              </p>
            ))}
          </section>

          <section className="case-part" data-reveal>
            <h4>{data.objective.length > 1 ? 'Research questions' : 'Objective'}</h4>
            {data.objective.map((o) => (
              <blockquote key={o.label} className="question">
                <span className="question-label">{o.label}</span>
                <p>
                  <Rich text={o.text} />
                </p>
              </blockquote>
            ))}
          </section>

          <section className="case-part" data-reveal>
            <h4>My contribution</h4>
            <ul className="prose-list">
              {data.contribution.map((c, i) => (
                <li key={i}>
                  <Rich text={c} />
                </li>
              ))}
            </ul>
          </section>

          {figures}

          <section className="case-part case-results" data-reveal>
            <h4>Results</h4>
            {data.results.intro && <p className="results-intro">{data.results.intro}</p>}
            <ul className="prose-list">
              {data.results.items.map((r, i) => (
                <li key={i}>
                  <Rich text={r} />
                </li>
              ))}
            </ul>
            {data.results.note && <p className="case-note">{data.results.note}</p>}
          </section>
        </div>
      </div>

      {wide}
    </article>
  );
}
