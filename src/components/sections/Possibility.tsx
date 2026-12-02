import { claudeKnows } from '@/content/sections';
import { SectionHeading } from '../ui/SectionHeading';
import { ClaudeChat } from './ClaudeChat';
import { HandArrow } from '../ui/Symbols';

export function Possibility() {
  return (
    <section id="posibilidad" className="section grain overflow-hidden bg-aura-cream text-purple">
      <div className="container-page grid items-center gap-14 lg:grid-cols-[1fr_1.05fr]">
        <div className="min-w-0">
          <SectionHeading
            tone="light"
            eyebrow="Una nueva posibilidad"
            title={<>¿Y si Claude <span className="marker">conociera tu negocio</span>?</>}
            sub="No solamente para hacerle preguntas. Para trabajar contigo."
          />
          <div className="reveal mt-10">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-purple/60">Que conozca</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {claudeKnows.map((k) => (
                <li key={k} className="rounded-full border-2 border-purple bg-cream px-4 py-1.5 font-display text-[15px] font-semibold">
                  {k}
                </li>
              ))}
            </ul>
          </div>
          <p className="reveal relative mt-10 inline-block font-hand text-3xl text-orange">
            entonces puedes decirle…
            <HandArrow className="absolute -right-16 top-2 hidden h-10 w-14 text-orange lg:block" />
          </p>
        </div>

        <div className="reveal min-w-0" style={{ ['--d' as string]: '120ms' }}>
          <ClaudeChat />
        </div>
      </div>

      <div className="container-page mt-20 text-center">
        <a
          href="#pilares"
          className="reveal group inline-flex flex-col items-center gap-3"
        >
          <span className="font-display text-[clamp(2.6rem,9vw,6.5rem)] font-bold leading-none tracking-[-0.04em] transition-colors group-hover:text-orange">
            Eso es Grow Lab.
          </span>
          <span className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-purple/60">↓ mira cómo funciona</span>
        </a>
      </div>
    </section>
  );
}
