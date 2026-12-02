import { site } from '@/content/site';
import { Button } from '../ui/Button';
import { Logo } from '../ui/Logo';

export function FinalCta() {
  return (
    <section id="final" className="grain relative overflow-hidden bg-aura-dark py-24 sm:py-32">
      <div className="container-page text-center">
        <p className="reveal font-display text-[clamp(2rem,6vw,4rem)] font-bold leading-[1] tracking-[-0.04em] text-cream/45">
          Puedes seguir haciendo todo manualmente.
        </p>
        <p className="reveal my-6 font-hand text-4xl text-butter" style={{ ['--d' as string]: '200ms' }}>o…</p>
        <p className="reveal mx-auto max-w-4xl font-display text-[clamp(2.4rem,7.5vw,5.5rem)] font-bold leading-[0.95] tracking-[-0.045em]" style={{ ['--d' as string]: '350ms' }}>
          Puedes aprender una manera <span className="text-butter">más inteligente</span> de trabajar.
        </p>

        <div className="reveal mx-auto mt-16 flex max-w-3xl flex-col items-center gap-3 sm:flex-row sm:justify-center" aria-label="Tú más Claude más tus herramientas es igual a un negocio con sistemas">
          {['Tú', 'Claude', 'Tus herramientas'].map((w, i) => (
            <div key={w} className="flex flex-col items-center gap-3 sm:flex-row">
              <span className={`rounded-full px-6 py-3 font-display text-xl font-bold uppercase ${i === 1 ? 'bg-orange text-purple' : 'border-2 border-cream/30'}`}>{w}</span>
              {i < 2 && <span aria-hidden className="font-display text-3xl font-bold text-butter">+</span>}
            </div>
          ))}
        </div>
        <p aria-hidden className="reveal mt-4 font-display text-4xl text-butter">↓</p>
        <p className="reveal mt-2 inline-block rounded-[22px] bg-cream px-6 py-4 font-display text-[clamp(1.5rem,4vw,2.5rem)] font-bold uppercase leading-none tracking-[-0.02em] text-purple">
          Un negocio con sistemas.
        </p>

        <div className="reveal mt-14 flex flex-col items-center gap-6">
          <Button size="xl" className="w-full sm:w-auto">{site.cta.final}</Button>
          <p className="font-display text-lg font-bold sm:text-xl">
            <span className="text-lavender">Aprende.</span> <span className="text-butter">Crea.</span> <span className="text-warm">Automatiza.</span> <span className="text-orange">Crece.</span>
          </p>
          <Logo tone="crema" className="mt-6 h-14 w-auto sm:h-16" />
        </div>
      </div>
    </section>
  );
}
