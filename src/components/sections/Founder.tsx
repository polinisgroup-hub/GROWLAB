/* eslint-disable @next/next/no-img-element */
import { founder } from '@/content/landing';
import { site } from '@/content/site';
import { Eyebrow } from '../ui/Eyebrow';
import { Mascot } from '../ui/Logo';
import { Sparkle } from '../ui/Symbols';

export function Founder() {
  return (
    <section id="natasha" className="section overflow-hidden">
      <div className="container-page grid items-center gap-14 lg:grid-cols-[0.9fr_1.1fr] lg:gap-20">
        <div className="reveal relative mx-auto w-full max-w-[400px]">
          <div aria-hidden className="absolute -inset-4 rotate-3 rounded-[34px] bg-aura-fire" />
          <div className="grain relative aspect-[4/5] overflow-hidden rounded-[30px] bg-aura-cream">
            {founder.photo ? (
              <img src={founder.photo} alt={founder.photoAlt} width={1000} height={1414} className="h-full w-full object-cover object-top" loading="lazy" />
            ) : (
              <div className="flex h-full flex-col items-center justify-center gap-4 p-8 text-center text-purple">
                <Mascot className="w-3/5" alt="" />
                <p className="font-hand text-3xl">hola, soy Natasha</p>
              </div>
            )}
          </div>
          <span className="absolute -bottom-5 left-6 rotate-[-3deg] rounded-full bg-butter px-4 py-2 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-purple shadow-lg">
            Fundadora · Grow Lab
          </span>
          <Sparkle className="absolute -right-3 -top-3 h-10 w-10 text-warm" />
        </div>

        <div className="reveal">
          <Eyebrow>{founder.eyebrow}</Eyebrow>
          <h2 className="h-section mt-5">{founder.title} <span aria-hidden>👋🏻</span></h2>
          <div className="mt-8 space-y-4 text-lg leading-relaxed text-purple/80">
            {founder.paragraphs.map((p) => <p key={p}>{p}</p>)}
          </div>
          <p className="mt-6 font-display text-[clamp(1.5rem,3.2vw,2.2rem)] font-bold leading-tight text-purple"><span className="marker">{founder.question}</span></p>

          <ul className="mt-7 grid grid-cols-2 gap-2 sm:grid-cols-4">
            {founder.steps.map((s, i) => (
              <li key={s} className={`rounded-2xl px-4 py-3 font-display text-[15px] font-bold leading-tight ${i === 3 ? 'bg-orange text-purple' : 'bg-white/70 ring-1 ring-purple/10'}`}>{s}</li>
            ))}
          </ul>

          <p className="mt-8 border-l-4 border-orange pl-5 text-lg">
            {founder.closing[0]}<br />
            <strong className="font-display font-bold text-orange">{founder.closing[1]}</strong>
          </p>
        </div>
      </div>
    </section>
  );
}
