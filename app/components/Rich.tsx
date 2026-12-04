/**
 * Minimal inline markup for content strings: *text* renders in italics.
 * Used for scientific names, which are conventionally italicised.
 */
export default function Rich({ text }: { text: string }) {
  const parts = text.split(/(\*[^*]+\*)/g);
  return (
    <>
      {parts.map((p, i) =>
        p.length > 2 && p.startsWith('*') && p.endsWith('*') ? <i key={i}>{p.slice(1, -1)}</i> : p,
      )}
    </>
  );
}
