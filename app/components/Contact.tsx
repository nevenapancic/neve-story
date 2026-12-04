import { contact, site } from '../content';

export default function Contact() {
  return (
    <footer id="contact" className="contact" aria-labelledby="contact-title">
      <div className="container">
        <p className="eyebrow" data-reveal>
          <span className="eyebrow-num">06</span>Contact
        </p>
        <h2 id="contact-title" data-reveal>
          {contact.title}
        </h2>
        <p className="contact-text" data-reveal>
          {contact.text}
        </p>
        <p className="contact-email" data-reveal>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
        <ul className="contact-links" data-reveal>
          <li>
            <a className="btn btn-light" href={site.linkedin} target="_blank" rel="noopener noreferrer">
              LinkedIn <span aria-hidden="true">↗</span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a className="btn btn-light" href={site.github} target="_blank" rel="noopener noreferrer">
              GitHub <span aria-hidden="true">↗</span>
              <span className="visually-hidden"> (opens in a new tab)</span>
            </a>
          </li>
          <li>
            <a className="btn btn-light btn-solid-light" href={site.cv.href} download>
              {site.cv.label} <span aria-hidden="true">↓</span>
            </a>
          </li>
          <li className="contact-location">{site.location}</li>
        </ul>
        <div className="colophon">
          <p>© {new Date().getFullYear()} Nevena Pančić. This site began life as “Neve’s Story”. Same story, more footnotes.</p>
          <p>Every photograph is my own or of me; the charts are redrawn from my research data.</p>
        </div>
      </div>
    </footer>
  );
}
