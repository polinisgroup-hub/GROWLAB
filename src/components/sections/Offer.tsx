import { Check, Lock } from 'lucide-react';
import { offer } from '@/content/landing';
import { checkoutPending } from '@/content/site';
import { Button } from '../ui/Button';
import { Logo } from '../ui/Logo';
import { Slogan } from '../ui/Slogan';
import { Sparkle, Asterisk } from '../ui/Symbols';

export function Offer() {
  const items = offer.includes.filter((i) => i.enabled);
  return (
    <section id="oferta" className="section overflow-hidden">
      <Asterisk className="absolute left-[6%] top-24 hidden h-16 w-16 animate-spin-slow text-purple-600/30 lg:block" />
      <Sparkle className="absolute bottom-24 right-[8%] hidden h-12 w-12 animate-float text-warm lg:block" />

      <div className="container-page">
        <div className="reveal mx-auto max-w-[640px] text-center">
          <h2 className="font-display text-[clamp(2.8rem,10vw,5.5rem)] font-bold leading-[0.9] tracking-[-0.045em]">{offer.title}</h2>
          <p className="mt-5 text-lg text-purple/75 sm:text-xl">{offer.sub}</p>
        </div>

        <div className="reveal mx-auto mt-12 max-w-[540px] overflow-hidden rounded-[30px] bg-purple text-cream shadow-[0_50px_90px_-35px_rgba(35,0,63,.75)] ring-1 ring-purple">
          <div className="flex items-center justify-between border-b border-cream/10 bg-purple-800 px-7 py-5">
            <Logo tone="mantequilla" className="h-8 w-auto" />
            <span className="tag bg-butter text-purple">Acceso completo</span>
          </div>
          <div className="p-7 sm:p-9">
            <ul className="grid gap-3.5">
              {items.map((x) => (
                <li key={x.label} className="flex items-start gap-3 font-display text-[17px] font-semibold leading-snug">
                  <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-orange"><Check aria-hidden className="h-3.5 w-3.5" strokeWidth={3} /></span>
                  {x.label}
                </li>
              ))}
            </ul>

            <div className="mt-8 border-t-2 border-dashed border-cream/15 pt-7 text-center">
              {offer.priceLabel && (
                <p className="mb-3 inline-flex rounded-full bg-orange px-3 py-1 font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-purple">{offer.priceLabel}</p>
              )}
              <p className="flex items-baseline justify-center gap-3">
                {offer.regularPrice && (
                  <span className="font-display text-3xl font-bold text-cream/45 line-through decoration-orange decoration-[3px]">
                    <span className="sr-only">Precio regular: </span>{offer.regularPrice}
                  </span>
                )}
                <span className="font-display text-6xl font-bold tracking-[-0.04em] text-butter">
                  <span className="sr-only">Precio de lanzamiento: </span>{offer.price}
                </span>
              </p>
              {offer.priceNote && <p className="mt-2 font-mono text-xs uppercase tracking-[0.1em] text-cream/65">{offer.priceNote}</p>}
              {offer.accessNote && <p className="mt-3 font-display text-[15px] font-semibold text-cream">{offer.accessNote}</p>}
            </div>

            <Button size="xl" className="mt-8 w-full !px-5" />
            <p className="mt-4 flex items-center justify-center gap-2 text-sm text-cream/65">
              <Lock aria-hidden className="h-4 w-4" /> Pago seguro a través de Beacons
            </p>
            {checkoutPending && (
              <p className="mt-3 rounded-xl bg-butter px-3 py-2 text-center font-mono text-[11px] text-purple">
                Falta el link de compra en src/content/site.ts
              </p>
            )}
          </div>
        </div>

        <Slogan className="reveal mt-10 justify-center text-base sm:text-lg" />
      </div>
    </section>
  );
}
