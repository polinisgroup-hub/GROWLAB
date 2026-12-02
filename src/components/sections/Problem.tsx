import { problemThoughts } from '@/content/sections';
import { Button } from '../ui/Button';
import { SectionHeading } from '../ui/SectionHeading';

/** Notas tipo post-it con los pensamientos de todos los días. Paleta oficial, rotaciones suaves. */
const noteStyles = [
  'bg-butter text-purple -rotate-2',
  'bg-lavender text-purple rotate-1',
  'bg-cream text-purple -rotate-1',
  'bg-warm text-purple rotate-2',
  'bg-purple-800 text-cream border border-cream/15 -rotate-1',
];

export function Problem() {
  return (
    <section id="problema" className="section overflow-hidden bg-purple">
      <div className="container-page">
        <SectionHeading
          eyebrow="Si esto te suena familiar…"
          title={<>Tienes las herramientas. <span className="text-cream/45">Pero sigues haciendo todo tú.</span></>}
        />

        <div className="relative mt-14">
          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 sm:gap-4 lg:grid-cols-5" aria-label="Lo que piensas cada día">
            {problemThoughts.map((t, i) => (
              <li key={t} className="reveal" style={{ ['--d' as string]: `${(i % 5) * 90}ms` }}>
                <div
                className={`h-full rounded-2xl p-5 font-display text-lg font-semibold leading-snug shadow-[0_18px_40px_-20px_rgba(0,0,0,.6)] transition-transform duration-300 hover:rotate-0 hover:scale-[1.03] lg:min-h-[150px] ${noteStyles[i % noteStyles.length]}`}
                >
                <span className="mb-3 block font-mono text-[10px] font-bold uppercase tracking-[0.14em] opacity-60">
                  Pendiente {String(i + 1).padStart(2, '0')}
                </span>
                “{t}”
                </div>
              </li>
            ))}
          </ul>
          <p aria-hidden className="pointer-events-none mt-6 text-right font-hand text-2xl text-lavender sm:text-3xl">
            …y todo depende de ti.
          </p>
        </div>

        <div className="reveal mt-20 grid gap-8 border-t border-cream/10 pt-14 lg:grid-cols-[1fr_auto] lg:items-end">
          <p className="h-section text-balance">
            No necesitas hacer más.
            <br />
            <span className="text-butter">Necesitas mejores sistemas.</span>
          </p>
          <Button className="w-full sm:w-auto" />
        </div>
      </div>
    </section>
  );
}
