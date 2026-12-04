import { diatomProtocol } from '../../content';

export default function ProtocolFigure({ label }: { label: string }) {
  return (
    <figure className="figure protocol" data-reveal>
      <ol className="protocol-steps">
        {diatomProtocol.map((s, i) => (
          <li key={s.step}>
            <span className="protocol-num">{i + 1}</span>
            <span className="protocol-step">{s.step}</span>
            <span className="protocol-detail">{s.detail}</span>
          </li>
        ))}
      </ol>
      <figcaption className="fig-caption">
        <span className="fig-label">{label}</span>
        From frog skin to permanent slide: the laboratory protocol used to clean and mount the diatom samples.
      </figcaption>
    </figure>
  );
}
