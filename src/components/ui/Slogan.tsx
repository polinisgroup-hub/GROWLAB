import { site } from '@/content/site';

const pills = ['bg-lavender', 'bg-butter', 'bg-warm', 'bg-orange'];
const texts = ['text-lavender', 'text-butter', 'text-warm', 'text-orange'];

/**
 * "Aprende. Crea. Automatiza. Crece." con los colores de la marca.
 * Sobre fondos claros se muestra en píldoras (texto morado = buen contraste);
 * sobre fondos morados, como texto de color.
 */
export function Slogan({ className = '', onDark = false }: { className?: string; onDark?: boolean }) {
  return (
    <p className={`flex flex-wrap gap-x-2 gap-y-2 font-display font-bold ${className}`} aria-label={site.sloganText}>
      {site.slogan.map((w, i) =>
        onDark ? (
          <span key={w} aria-hidden className={texts[i]}>{w}</span>
        ) : (
          <span key={w} aria-hidden className={`rounded-full px-3 py-1 text-purple ${pills[i]}`}>{w}</span>
        ),
      )}
    </p>
  );
}
