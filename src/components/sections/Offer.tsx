import { Check, Lock } from 'lucide-react';
import { site, checkoutPending } from '@/content/site';
import { offerIncludes } from '@/content/sections';
import { Button } from '../ui/Button';
import { Logo } from '../ui/Logo';
import { Sparkle, Asterisk } from '../ui/Symbols';

export function Offer() {
  return (
    <section id="oferta" className="section grain overflow-hidden bg-aura-dark">
      <Asterisk className="absolute left-[6%] top-24 hidden h-16 w-16 animate-spin-slow text-butter/40 lg:block" />
      <Sparkle className="absolute bottom-24 right-[8%] hidden h-12 w-12 animate-float text-cream/60 lg:block" />

      <div className="container-page">
        <div className="reveal mx-auto max-w-[620px] text-center">
          <h2 className="font-display text-[clamp(2.6rem,9vw,5.5rem)] font-bold uppercase leading-[0.9] tracking-[-0.045em]">Entra a Grow Lab</h2>
          <p className="mt-5 text-xl text-cream/85">Construye una manera más inteligente de trabajar.</p>
        </div>

        <div className="reveal mx-auto mt-12 max-w-[560px] overflow-hidden rounded-[30px] bg-cream text-purple shadow-[0_40px_80px_-30px_rgba(26,0,47,.8)]">
          <div className="flex items-center justify-between bg-purple px-7 py-5">
            <Logo tone="mantequilla" className="h-8 w-auto" />
            <span className="tag bg-butter text-purple">Acceso completo</span>
          </div>
          <div className="p-7 sm:p-9">
            <p className="font-mono text-xs font-bold uppercase tracking-[0.14em] text-purple/60">Acceso a</p>
            <ul className="mt-4 grid gap-3">
              {offerIncludes.map((x) => (
                <li key={x} className="flex items-center gap-3 font-display text-lg font-semibold">
                  <span className="grid h-7 w-7 place-items-center rounded-full bg-orange text-purple"><Check aria-hidden className="h-4 w-4" strokeWidth={3} /></span>
                  {x}
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t-2 border-dashed border-purple/15 pt-7">
              <p className="font-display text-6xl font-bold tracking-[-0.04em]">{site.offer.price}</p>
              <p className="mt-1 font-mono text-sm uppercase tracking-[0.1em] text-purple/65">{site.offer.paymentType}</p>
              {site.offer.note && <p className="mt-2 text-sm text-purple/70">{site.offer.note}</p>}
            </div>

            <Button size="xl" className="mt-8 w-full" />
            <p className="mt-4 flex items-center justify-center gap-2 text-sm text-purple/65">
              <Lock aria-hidden className="h-4 w-4" /> Pago seguro a través de Beacons
            </p>
            {checkoutPending && (
              <p className="mt-3 rounded-xl bg-butter px-3 py-2 text-center font-mono text-[11px] text-purple">
                Falta configurar el link de checkout en src/content/site.ts
              </p>
            )}
          </div>
        </div>

        <p className="reveal mt-10 text-center font-display text-xl font-bold sm:text-2xl">
          <span className="text-lavender">Aprende.</span> <span className="text-butter">Crea.</span> <span className="text-warm">Automatiza.</span> <span className="text-orange">Crece.</span>
        </p>
      </div>
    </section>
  );
}
