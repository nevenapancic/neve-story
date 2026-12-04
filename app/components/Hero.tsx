import { glance, hero, site } from '../content';
import Figure from './Figure';

export default function Hero() {
  return (
    <section className="hero" id="top" aria-labelledby="hero-title">
      <div className="container hero-grid">
        <div className="hero-text">
          <p className="eyebrow hero-kicker">{hero.kicker}</p>
          <h1 id="hero-title">
            {hero.titleLead} <em>{hero.titleTail}</em>
          </h1>
          <p className="hero-subtitle">{hero.subtitle}</p>
          <div className="hero-actions">
            <a className="btn btn-solid" href="#research">
              Research projects
            </a>
            <a className="btn" href="#software">
              Software projects
            </a>
            <a className="btn btn-quiet" href={site.cv.href} download>
              {site.cv.label} <span aria-hidden="true">↓</span>
            </a>
          </div>
        </div>
        <Figure photo={hero.portrait} className="hero-portrait" priority />
      </div>

      <div className="container">
        <div className="glance" aria-labelledby="glance-title">
          <h2 id="glance-title" className="glance-title">
            The short version
          </h2>
          <ol className="glance-list">
            {glance.map((item, i) => (
              <li key={item.label}>
                <a href={item.href}>
                  <span className="glance-label">
                    <span className="glance-num">{String(i + 1).padStart(2, '0')}</span>
                    {item.label}
                  </span>
                  <span className="glance-value">{item.value}</span>
                </a>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
