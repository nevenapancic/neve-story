import { education, teaching } from '../content';
import Figure from './Figure';
import Rich from './Rich';
import SectionHead from './SectionHead';

const leWagonPhoto = {
  src: '/media/life/le-wagon-team.webp',
  width: 1000,
  height: 756,
  alt: 'The Le Wagon teaching team posing together, laughing, in front of a white wall.',
  caption: 'With the Le Wagon teaching team.',
};

export default function Education() {
  return (
    <section id="education" className="section education" aria-labelledby="education-title">
      <div className="container">
        <SectionHead
          id="education"
          number="03"
          eyebrow="Education & teaching"
          title={
            <>
              Trained as a biologist, <em>still learning</em>
            </>
          }
        />

        <div className="degrees">
          {education.map((e) => (
            <article key={e.degree} className="degree" data-reveal>
              <p className="degree-period">{e.period}</p>
              <div className="degree-main">
                <h3>{e.degree}</h3>
                <p className="degree-school">{e.school}</p>
                <ul className="degree-facts">
                  {e.facts.map((f) => (
                    <li key={f}>{f}</li>
                  ))}
                </ul>
                <p className="degree-detail">
                  <Rich text={e.detail} />
                </p>
                {e.courses.length > 0 && (
                  <p className="degree-courses">
                    <span className="meta-label">Relevant coursework</span>
                    {e.courses.join(' · ')}
                  </p>
                )}
              </div>
              {e.photo && <Figure photo={e.photo} className="degree-photo" />}
            </article>
          ))}
        </div>

        <div id="teaching" className="teaching" aria-labelledby="teaching-title">
          <div className="teaching-text" data-reveal>
            <h3 id="teaching-title" className="earlier-title">
              Teaching
            </h3>
            <p className="teaching-lead">
              Twice now I have stood in front of a class: once teaching biology to secondary-school students in Belgrade, once teaching programming to career
              changers in Amsterdam, Barcelona and London. Explaining complex things clearly runs through both, and through my work with domain experts today.
            </p>
            {teaching.map((t) => (
              <article key={t.role} className="teaching-item">
                <p className="ledger-period">{t.period}</p>
                <h4>
                  {t.role} <span className="ledger-org">· {t.org}</span>
                </h4>
                <p>{t.text}</p>
              </article>
            ))}
          </div>
          <Figure photo={leWagonPhoto} className="teaching-photo" />
        </div>
      </div>
    </section>
  );
}
