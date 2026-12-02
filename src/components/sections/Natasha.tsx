/* eslint-disable @next/next/no-img-element */
import { natasha } from '@/content/sections';
import { site } from '@/content/site';
import { Button } from '../ui/Button';
import { Mascot } from '../ui/Logo';
import { Sparkle } from '../ui/Symbols';

export function Natasha() {
  return (
    <section id="natasha" className="section overflow-hidden bg-purple">
      <div className="container-page grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="reveal relative mx-auto w-full max-w-[420px]">
          <div aria-hidden className="absolute -inset-4 rotate-3 rounded-[34px] bg-aura-fire" />
          <div className="grain relative aspect-[4/5] overflow-hidden rounded-[30px] bg-aura-cream">
            {natasha.photo ? (
              <img src={natasha.photo} alt={`${site.creator}, fundadora de Grow Lab`} className="h-full w-full object-cover" loading="lazy" />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center text-purple">
                <Mascot className="w-3/5" />
                <p className="font-hand text-3xl">hola, soy Natasha</p>
              </div>
            )}
          </div>
          <span className="absolute -bottom-5 left-6 rotate-[-3deg] rounded-full bg-butter px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-purple shadow-lg">
            Fundadora · Grow Lab
          </span>
          <Sparkle className="absolute -right-3 -top-3 h-10 w-10 text-butter" />
        </div>

        <div className="reveal">
          <h2 className="h-section">Hola, soy Natasha <span aria-hidden>👋🏻</span></h2>
          <div className="mt-8 space-y-5 text-lg leading-relaxed text-cream/80">
            {natasha.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
          <p className="mt-6 font-display text-[clamp(1.6rem,3.5vw,2.4rem)] font-bold leading-tight text-butter">{natasha.question}</p>
          <ul className="mt-8 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {natasha.closing.map((c, i) => (
              <li key={c} className={`rounded-2xl px-4 py-3 font-display text-[15px] font-bold leading-tight ${i === 3 ? 'bg-orange text-purple' : 'bg-cream/[0.08]'}`}>{c}</li>
            ))}
          </ul>
          <div className="mt-10">
            <Button href="#oferta" variant="butter" external={false} className="w-full sm:w-auto">{site.sloganText}</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
