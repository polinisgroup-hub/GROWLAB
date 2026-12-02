/**
 * Mascota de Claude: asterisco naranja con carita (en la línea del logo 3D de Claude
 * y del estilo de personajes Grow Lab: trazo amable, ojos grandes, sonrisa simple).
 * `look` mueve las pupilas (−1…1 en x/y) para que "mire" hacia un punto.
 */
type Props = { className?: string; look?: { x: number; y: number }; blink?: boolean };

const RAYS = [
  { a: -90, l: 74 }, { a: -60, l: 64 }, { a: -30, l: 72 }, { a: 0, l: 62 },
  { a: 30, l: 74 }, { a: 60, l: 66 }, { a: 90, l: 76 }, { a: 120, l: 62 },
  { a: 150, l: 72 }, { a: 180, l: 64 }, { a: 210, l: 74 }, { a: 240, l: 60 },
];

export function ClaudeMascot({ className = '', look = { x: 0, y: 0 }, blink = false }: Props) {
  const px = look.x * 4.5;
  const py = look.y * 3.5;
  const ray = (offset = 0) =>
    RAYS.map(({ a, l }) => {
      const r = (a * Math.PI) / 180;
      return (
        <line
          key={a}
          x1={100 + Math.cos(r) * 18 + offset}
          y1={100 + Math.sin(r) * 18 + offset}
          x2={100 + Math.cos(r) * l + offset}
          y2={100 + Math.sin(r) * l + offset}
        />
      );
    });

  return (
    <svg viewBox="0 0 200 200" className={className} role="img" aria-label="Mascota de Claude mirando tus tareas">
      <defs>
        <linearGradient id="cm-ray" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#FF9D21" />
          <stop offset=".55" stopColor="#F94500" />
          <stop offset="1" stopColor="#E03C00" />
        </linearGradient>
        <radialGradient id="cm-face" cx=".4" cy=".35" r=".75">
          <stop offset="0" stopColor="#FFB35C" />
          <stop offset=".6" stopColor="#F96A1C" />
          <stop offset="1" stopColor="#F94500" />
        </radialGradient>
      </defs>

      {/* rayos */}
      <g stroke="url(#cm-ray)" strokeWidth="21" strokeLinecap="round">{ray()}</g>
      {/* brillo de los rayos */}
      <g stroke="#FFFFFF" strokeWidth="5" strokeLinecap="round" opacity=".35">
        {RAYS.filter((_, i) => i % 3 === 0).map(({ a, l }) => {
          const r = (a * Math.PI) / 180;
          return <line key={a} x1={100 + Math.cos(r) * (l - 22) - 3} y1={100 + Math.sin(r) * (l - 22) - 3} x2={100 + Math.cos(r) * (l - 8) - 3} y2={100 + Math.sin(r) * (l - 8) - 3} />;
        })}
      </g>

      {/* cara */}
      <circle cx="100" cy="102" r="44" fill="#E03C00" opacity=".35" />
      <circle cx="100" cy="100" r="44" fill="url(#cm-face)" />

      {/* ojos */}
      <g style={{ transformOrigin: '100px 92px', transform: blink ? 'scaleY(0.12)' : 'scaleY(1)', transition: 'transform 90ms ease' }}>
        <ellipse cx="84" cy="92" rx="11" ry="13" fill="#FFFFFF" stroke="#23003F" strokeWidth="3" />
        <ellipse cx="116" cy="92" rx="11" ry="13" fill="#FFFFFF" stroke="#23003F" strokeWidth="3" />
        <g style={{ transform: `translate(${px}px, ${py}px)`, transition: 'transform 450ms cubic-bezier(.22,1,.36,1)' }}>
          <circle cx="84" cy="93" r="5.6" fill="#23003F" />
          <circle cx="116" cy="93" r="5.6" fill="#23003F" />
          <circle cx="86" cy="90.5" r="1.8" fill="#FFFFFF" />
          <circle cx="118" cy="90.5" r="1.8" fill="#FFFFFF" />
        </g>
      </g>

      {/* mejillas y sonrisa */}
      <ellipse cx="72" cy="111" rx="6.5" ry="4" fill="#FFE7A0" opacity=".7" />
      <ellipse cx="128" cy="111" rx="6.5" ry="4" fill="#FFE7A0" opacity=".7" />
      <path d="M90 113c5 6.5 15 6.5 20 0" fill="none" stroke="#23003F" strokeWidth="3.5" strokeLinecap="round" />
    </svg>
  );
}
