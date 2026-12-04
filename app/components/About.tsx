import { about } from '../content';
import Figure from './Figure';
import SectionHead from './SectionHead';

const roman = ['i', 'ii', 'iii', 'iv', 'v', 'vi'];

export default function About() {
  const { photos } = about;
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="container">
        <SectionHead id="about" number="05" eyebrow="About me" title={about.title} lead={about.lead} />

        <div className="about-grid">
          <div className="about-photos" data-reveal>
            <Figure photo={photos.cafe} label="Fig. 9" className="ap-1" />
            <Figure photo={photos.demo} label="Fig. 10" className="ap-2" />
            <Figure photo={photos.rome} label="Fig. 11" className="ap-3" />
          </div>

          <ol className="chapters">
            {about.chapters.map((c, i) => (
              <li key={c.title} className="chapter" data-reveal>
                <span className="chapter-num" aria-hidden="true">
                  {roman[i]}
                </span>
                <h3>{c.title}</h3>
                <p>{c.text}</p>
              </li>
            ))}
          </ol>
        </div>

        <div className="off-clock" data-reveal>
          <div className="off-clock-text">
            <h3 className="earlier-title">Off the clock</h3>
            <ul>
              {about.offClock.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
          <Figure photo={photos.barcelona} label="Fig. 12" className="oc-run" />
          <Figure photo={photos.zoran} label="Fig. 13" className="oc-zoran" />
        </div>
      </div>
    </section>
  );
}
