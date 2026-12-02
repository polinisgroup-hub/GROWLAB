import { pillars } from '@/content/sections';
import { Eyebrow } from '../ui/Eyebrow';
import { Icon } from '../ui/Icon';

const tones = [
  { word: 'text-lavender', dot: 'bg-lavender', ring: 'ring-lavender/40' },
  { word: 'text-butter', dot: 'bg-butter', ring: 'ring-butter/40' },
  { word: 'text-warm', dot: 'bg-warm', ring: 'ring-warm/40' },
  { word: 'text-orange', dot: 'bg-orange', ring: 'ring-orange/40' },
];
/* escalones: cada etapa sube un poco más (crecimiento) */
const lift = ['lg:mt-48', 'lg:mt-32', 'lg:mt-16', 'lg:mt-0'];

export function Pillars() {
  return (
    <section id="pilares" className="section grain overflow-hidden bg-aura-night">
      <div className="container-page">
        <div className="reveal flex flex-col gap-5">
          <Eyebrow>El método Grow Lab</Eyebrow>
          <h2 className="font-display text-[clamp(2.6rem,10vw,7.5rem)] font-bold leading-[0.9] tracking-[-0.04em]">
            {pillars.map((p, i) => (
              <span key={p.word} className={`mr-3 inline-block ${tones[i].word}`}>{p.word}</span>
            ))}
          </h2>
          <p className="lead max-w-xl">Cuatro etapas conectadas. Cada una construye sobre la anterior.</p>
        </div>

        <ol className="relative mt-16 grid gap-10 lg:mt-12 lg:grid-cols-4 lg:gap-6">
          {/* línea de conexión: vertical en móvil, escalera en desktop */}
          <span aria-hidden className="absolute bottom-6 left-[27px] top-6 w-px bg-gradient-to-b from-lavender via-warm to-orange lg:hidden" />
          <svg aria-hidden className="pointer-events-none absolute inset-0 hidden h-full w-full lg:block" viewBox="0 0 100 100" preserveAspectRatio="none">
            <path d="M6 64 C 18 64, 22 48, 31 48 S 44 32, 56 32 S 70 16, 81 16" fill="none" stroke="url(#pg)" strokeWidth=".35" strokeDasharray="1.2 1.2" vectorEffect="non-scaling-stroke" />
            <defs>
              <linearGradient id="pg" x1="0" x2="1"><stop offset="0" stopColor="#BCACCE" /><stop offset=".5" stopColor="#FF9D21" /><stop offset="1" stopColor="#F94500" /></linearGradient>
            </defs>
          </svg>

          {pillars.map((p, i) => (
            <li key={p.word} className={`reveal relative pl-20 lg:pl-0 ${lift[i]}`} style={{ ['--d' as string]: `${i * 120}ms` }}>
              <span className={`absolute left-0 top-0 grid h-14 w-14 place-items-center rounded-full bg-purple ring-8 ${tones[i].ring} lg:relative`}>
                <span className={`grid h-11 w-11 place-items-center rounded-full ${tones[i].dot} text-purple`}>
                  <Icon name={p.icon} className="h-5 w-5" />
                </span>
              </span>
              <p className="mt-0 font-mono text-xs font-bold tracking-[0.14em] text-cream/55 lg:mt-6">ETAPA 0{i + 1}</p>
              <h3 className={`mt-2 font-display text-4xl font-bold uppercase tracking-[-0.03em] sm:text-5xl ${tones[i].word}`}>
                {p.word}
              </h3>
              <p className="mt-3 max-w-[30ch] text-cream/75">{p.text}</p>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
