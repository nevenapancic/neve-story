import { fieldPhotos } from '../../content';
import Figure from '../Figure';

export default function FieldGallery({ label }: { label: string }) {
  return (
    <div className="field-gallery" data-reveal>
      <p className="gallery-label">
        <span className="fig-label">{label}</span>
        From the field, spring 2022
      </p>
      <div className="gallery-grid">
        {fieldPhotos.map((p, i) => (
          <Figure key={p.src} photo={p} className={`g-${i + 1}`} />
        ))}
      </div>
    </div>
  );
}
