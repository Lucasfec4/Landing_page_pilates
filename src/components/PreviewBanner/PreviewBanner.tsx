import { BUSINESS } from '../../data/business';

export function PreviewBanner() {
  return (
    <div
      role="note"
      aria-label="Aviso de prévia"
      className="border-b border-line bg-stone px-4 py-2 text-center text-xs tracking-wide text-muted"
    >
      <p className="mx-auto max-w-6xl">{BUSINESS.disclaimer}</p>
    </div>
  );
}
