import { languages, skills } from '../content';
import SectionHead from './SectionHead';

export default function Skills() {
  return (
    <section id="skills" className="section skills" aria-labelledby="skills-title">
      <div className="container">
        <SectionHead
          id="skills"
          number="04"
          eyebrow="Methods & tools"
          title={
            <>
              Skills, with <em>receipts</em>
            </>
          }
          lead="Each skill is listed next to where I actually used it."
        />
        <div className="skill-groups">
          {skills.map((g) => (
            <div key={g.group} className="skill-group" data-reveal>
              <h3>{g.group}</h3>
              <ul>
                {g.items.map((s) => (
                  <li key={g.group + s.name}>
                    <span className="skill-name">{s.name}</span>
                    <span className="skill-where">{s.where}</span>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="languages" data-reveal>
          <h3 className="meta-label">Languages</h3>
          <ul>
            {languages.map((l) => (
              <li key={l.name}>
                <span className="skill-name">{l.name}</span> <span className="skill-where">{l.level}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
