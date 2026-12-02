/* eslint-disable @next/next/no-img-element */
/**
 * Mascota oficial de Grow Lab (florecita) con ojos animados.
 * La imagen /brand/mascota-florecita.webp es la ilustración original con las pupilas borradas;
 * aquí se dibujan pupilas (recortadas a la forma de cada ojo) que se mueven hacia `look`,
 * y un párpado del mismo naranja para parpadear.
 * Coordenadas en píxeles de la imagen original (946 × 886).
 */
type Props = { className?: string; look?: { x: number; y: number }; blink?: boolean };

const EYES = [
  { id: 'l', cx: 406.5, cy: 369.5, rx: 47.5, ry: 53.5, r: 30 },
  { id: 'r', cx: 567.5, cy: 344.5, rx: 46.5, ry: 53.5, r: 29 },
];
const ORANGE = '#FE7629';

export function FlorMascot({ className = '', look = { x: 0, y: 0 }, blink = false }: Props) {
  const dx = look.x * 22;
  const dy = look.y * 26 - 4;
  return (
    <div className={`relative ${className}`} role="img" aria-label="Florecita, la mascota de Grow Lab, mirando tus tareas">
      <img src="/brand/mascota-florecita.webp" alt="" width={946} height={886} className="h-full w-full object-contain" />
      <svg viewBox="0 0 946 886" className="pointer-events-none absolute inset-0 h-full w-full" aria-hidden="true">
        <defs>
          {EYES.map((e) => (
            <clipPath key={e.id} id={`fm-eye-${e.id}`}>
              <ellipse cx={e.cx} cy={e.cy} rx={e.rx} ry={e.ry} />
            </clipPath>
          ))}
        </defs>
        {EYES.map((e) => (
          <g key={e.id} clipPath={`url(#fm-eye-${e.id})`}>
            <circle
              cx={e.cx}
              cy={e.cy}
              r={e.r}
              fill="#0B0B0B"
              style={{ transform: `translate(${dx}px, ${dy}px)`, transition: 'transform 450ms cubic-bezier(.22,1,.36,1)' }}
            />
            {/* párpado */}
            <ellipse
              cx={e.cx}
              cy={e.cy}
              rx={e.rx + 2}
              ry={e.ry + 2}
              fill={ORANGE}
              style={{
                transformBox: 'fill-box',
                transformOrigin: 'top',
                transform: blink ? 'scaleY(1)' : 'scaleY(0)',
                transition: 'transform 90ms ease',
              }}
            />
          </g>
        ))}
      </svg>
    </div>
  );
}
