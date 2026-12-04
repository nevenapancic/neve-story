import type { Photo } from '../content';

type Props = {
  photo: Photo;
  label?: string;
  className?: string;
  priority?: boolean;
};

/** A photograph with a journal-style caption. */
export default function Figure({ photo, label, className, priority }: Props) {
  return (
    <figure className={`photo${className ? ` ${className}` : ''}`}>
      <div className="photo-frame" style={{ aspectRatio: `${photo.width} / ${photo.height}` }}>
        <img
          src={photo.src}
          alt={photo.alt}
          width={photo.width}
          height={photo.height}
          loading={priority ? 'eager' : 'lazy'}
          decoding="async"
        />
      </div>
      <figcaption>
        {label && <span className="fig-label">{label}</span>}
        {photo.caption}
      </figcaption>
    </figure>
  );
}
