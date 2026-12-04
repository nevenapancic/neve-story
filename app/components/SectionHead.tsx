type Props = { id: string; number: string; eyebrow: string; title: React.ReactNode; lead?: React.ReactNode };

/** Running-head style section opener: number, eyebrow, title, standfirst. */
export default function SectionHead({ id, number, eyebrow, title, lead }: Props) {
  return (
    <div className="section-head" data-reveal>
      <p className="eyebrow">
        <span className="eyebrow-num">{number}</span>
        {eyebrow}
      </p>
      <h2 id={`${id}-title`}>{title}</h2>
      {lead && <p className="section-lead">{lead}</p>}
    </div>
  );
}
