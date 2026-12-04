import { fieldCover, practice, research } from '../content';
import CaseStudy from './CaseStudy';
import Figure from './Figure';
import SectionHead from './SectionHead';
import DiatomHeatmap from './figures/DiatomHeatmap';
import FarmChangeChart from './figures/FarmChangeChart';
import FieldGallery from './figures/FieldGallery';
import MonitoringFigure from './figures/MonitoringFigure';
import ProtocolFigure from './figures/ProtocolFigure';

export default function Research() {
  const [sepa, diatoms, loznica] = research.cases;
  return (
    <section id="research" className="section research" aria-labelledby="research-title">
      <div className="container">
        <SectionHead
          id="research"
          number="01"
          eyebrow="Research & environmental projects"
          title={
            <>
              Field, lab and <em>data</em>
            </>
          }
          lead={research.intro}
        />

        <nav className="case-index" aria-label="Research projects">
          {research.cases.map((c) => (
            <a key={c.id} href={`#${c.id}`}>
              <span className="case-index-num">{c.number}</span>
              <span className="case-index-title">{c.title}</span>
              <span className="case-index-kicker">{c.kicker}</span>
            </a>
          ))}
        </nav>

        <CaseStudy data={sepa} figures={<MonitoringFigure label="Fig. 3" />} />

        <CaseStudy data={diatoms} figures={<ProtocolFigure label="Fig. 4" />} wide={<DiatomHeatmap label="Fig. 5" />} />

        <CaseStudy
          data={loznica}
          cover={
            <div className="case-cover" data-reveal>
              <Figure photo={fieldCover} label="Fig. 6" />
            </div>
          }
          figures={
            <>
              <FieldGallery label="Fig. 7" />
              <FarmChangeChart label="Fig. 8" />
            </>
          }
        />

        <aside className="practice" aria-labelledby="practice-title" data-reveal>
          <h3 id="practice-title" className="earlier-title">
            Also in practice: sustainability projects
          </h3>
          <ul>
            {practice.map((p) => (
              <li key={p.org}>
                <span className="practice-role">
                  {p.role} <span className="ledger-org">· {p.org}</span>
                </span>
                <span className="practice-text">{p.text}</span>
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </section>
  );
}
