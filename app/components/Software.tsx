import { software } from '../content';
import Figure from './Figure';
import SectionHead from './SectionHead';

export default function Software() {
  const { employer } = software;
  return (
    <section id="software" className="section software" aria-labelledby="software-title">
      <div className="container">
        <SectionHead
          id="software"
          number="02"
          eyebrow="Software & technology"
          title={
            <>
              Software that has to be <em>exactly right</em>
            </>
          }
          lead={software.intro}
        />

        <p className="employer-line" data-reveal>
          <span>{employer.role}</span>
          <span>{employer.org}</span>
          <span>{employer.place}</span>
          <span>{employer.period}</span>
        </p>

        <div className="products">
          {software.products.map((p) => (
            <article key={p.name} className="product" aria-labelledby={`${p.name}-title`} data-reveal>
              <h3 id={`${p.name}-title`}>{p.name}</h3>
              <p className="product-tagline">{p.tagline}</p>

              <ol className="flow" aria-label={`How ${p.name} works`}>
                {p.flow.map((step, i) => (
                  <li key={step}>
                    <span className="flow-num">{String(i + 1).padStart(2, '0')}</span>
                    {step}
                  </li>
                ))}
              </ol>

              <p className="meta-label">In plain words</p>
              <p className="product-plain">{p.plain}</p>

              <p className="meta-label">My work</p>
              <ul className="product-work">
                {p.work.map((w) => (
                  <li key={w}>{w}</li>
                ))}
              </ul>
              <ul className="tags tags-dark" aria-label="Technology">
                {p.stack.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>

        <div className="earlier">
          <h3 className="earlier-title" data-reveal>
            Before CarbonLeap
          </h3>
          {software.earlier.map((job) => (
            <article key={job.org} className="ledger-row" data-reveal>
              <p className="ledger-period">{job.period}</p>
              <div className="ledger-main">
                <h4>
                  {job.role} <span className="ledger-org">· {job.org}, {job.place}</span>
                </h4>
                <p className="ledger-summary">{job.summary}</p>
                <ul className="ledger-points">
                  {job.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
              </div>
              {job.photo && <Figure photo={job.photo} className="ledger-photo" />}
            </article>
          ))}
          <p className="ledger-crosslink" data-reveal>
            Teaching programming at Le Wagon is under <a href="#teaching">Education &amp; teaching</a>.
          </p>
        </div>
      </div>
    </section>
  );
}
