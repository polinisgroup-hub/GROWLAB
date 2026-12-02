/**
 * Ilustración de la emprendedora en el estilo de personajes Grow Lab
 * (Manual v2.2 · 11): trazo morado redondeado, ojos cerrados, sonrisa simple,
 * un color principal + un acento, sin degradados dentro del personaje.
 */
export function Entrepreneur({ className = '' }: { className?: string }) {
  const s = { stroke: '#23003F', strokeWidth: 4.5, strokeLinecap: 'round' as const, strokeLinejoin: 'round' as const };
  return (
    <svg viewBox="0 0 200 190" className={className} role="img" aria-label="Ilustración de una emprendedora trabajando con su laptop">
      {/* moño */}
      <circle cx="100" cy="30" r="14" fill="#23003F" />
      {/* pelo atrás */}
      <path d="M62 96c-6-40 14-62 38-62s46 20 38 62c-2 14 4 26 10 34H52c6-8 12-20 10-34Z" fill="#23003F" />
      {/* cuerpo */}
      <path d="M40 190c2-34 26-50 60-50s58 16 60 50" fill="#F94500" {...s} />
      {/* cuello */}
      <path d="M90 118v20c0 6 20 6 20 0v-20" fill="#FFEED9" {...s} />
      {/* cara */}
      <ellipse cx="100" cy="88" rx="30" ry="33" fill="#FFEED9" {...s} />
      {/* flequillo */}
      <path d="M70 84c0-22 16-32 32-32 15 0 28 10 28 28-10-4-22-12-30-22-6 12-16 22-30 26Z" fill="#23003F" />
      {/* ojos cerrados + sonrisa */}
      <path d="M84 92c3 3.5 8 3.5 11 0M105 92c3 3.5 8 3.5 11 0" fill="none" {...s} strokeWidth={3.5} />
      <path d="M92 104c5 5 11 5 16 0" fill="none" {...s} strokeWidth={3.5} />
      <circle cx="80" cy="101" r="5" fill="#FF9D21" opacity=".55" />
      <circle cx="120" cy="101" r="5" fill="#FF9D21" opacity=".55" />
      {/* aretes */}
      <circle cx="69" cy="100" r="3.5" fill="#FFE7A0" stroke="#23003F" strokeWidth="2" />
      <circle cx="131" cy="100" r="3.5" fill="#FFE7A0" stroke="#23003F" strokeWidth="2" />
      {/* laptop */}
      <path d="M52 190l10-34h76l10 34Z" fill="#BCACCE" {...s} />
      {/* flor en la laptop */}
      <g transform="translate(100 172)">
        {[0, 60, 120, 180, 240, 300].map((r) => (
          <ellipse key={r} cx="0" cy="-6" rx="3.6" ry="6" fill="#FFE7A0" transform={`rotate(${r})`} />
        ))}
        <circle r="3" fill="#F94500" />
      </g>
    </svg>
  );
}
