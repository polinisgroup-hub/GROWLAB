import { differences, labLoop } from '@/content/sections';
import { SectionHeading } from '../ui/SectionHeading';
import { Asterisk } from '../ui/Symbols';

const loopColors = ['text-lavender', 'text-butter', 'text-warm', 'text-orange', 'text-cream', 'text-butter'];

export function Difference() {
  return (
    <section id="diferente" className="section overflow-hidden bg-purple">
      <div className="container-page">
        <SectionHeading
          eyebrow="Qué hace diferente a Grow Lab"
          title={<>No coleccionamos herramientas. <span className="text-butter">Aprendemos qué construir con ellas.</span></>}
        />

        <ul className="mt-14 divide-y divide-cream/10 border-y border-cream/10">
          {differences.map((d, i) => (
            <li key={d.no} className="reveal grid gap-3 py-7 sm:grid-cols-[1fr_1.4fr] sm:items-center sm:gap-8" style={{ ['--d' as string]: `${i * 80}ms` }}>
              <p className="flex items-center gap-3 text-cream/45">
                <span className="tag shrink-0 border border-cream/25 text-cream/60">No</span>
                <span className="font-display text-xl line-through decoration-orange decoration-2 sm:text-2xl">“{d.no}”</span>
              </p>
              <p className="flex items-center gap-3">
                <span className="tag shrink-0 bg-butter text-purple">Sí</span>
                <span className="font-display text-2xl font-bold leading-tight sm:text-3xl">“{d.yes}”</span>
              </p>
            </li>
          ))}
        </ul>

        <div className="reveal mt-20 grid items-center gap-10 lg:grid-cols-[auto_1fr]">
          <p className="font-display text-[clamp(2.4rem,7vw,4.5rem)] font-bold leading-[0.95] tracking-[-0.04em]">
            Grow Lab<br />es <span className="text-orange">laboratorio.</span>
          </p>
          <ol className="flex flex-wrap items-center gap-x-3 gap-y-2" aria-label="Cómo trabajamos">
            {labLoop.map((w, i) => (
              <li key={w} className="flex items-center gap-3">
                <span className={`font-display text-2xl font-bold sm:text-4xl ${loopColors[i]}`}>{w}</span>
                {i < labLoop.length - 1 && <Asterisk className="h-4 w-4 text-cream/30" />}
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
