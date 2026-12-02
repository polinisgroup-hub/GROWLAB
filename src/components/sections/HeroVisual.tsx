'use client';
import { useEffect, useState } from 'react';
import { Check, ArrowRight } from 'lucide-react';
import { FlorMascot } from '../ui/FlorMascot';
import { Asterisk, Sparkle } from '../ui/Symbols';

/**
 * Visual del hero: la florecita (mascota oficial de Grow Lab) al centro mira, una por una,
 * las tarjetas de su alrededor (Claude · contenido/Canva · automatización · semana).
 * La tarjeta que está mirando se ilumina. Con "reducir movimiento" queda quieta.
 */
const LOOKS = [
  { card: 0, x: -1, y: -0.8 }, // arriba izquierda: Claude
  { card: 1, x: 1, y: -0.8 },  // arriba derecha: carrusel
  { card: 3, x: 1, y: 0.9 },   // abajo derecha: tu semana
  { card: 2, x: -1, y: 0.9 },  // abajo izquierda: automatización
];

export function HeroVisual() {
  const [step, setStep] = useState(-1); // -1 = mirando al frente
  const [blink, setBlink] = useState(false);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let i = -1;
    const lookTimer = window.setInterval(() => {
      i = (i + 1) % (LOOKS.length + 1); // una pausa mirando al frente en cada vuelta
      setStep(i === LOOKS.length ? -1 : i);
    }, 1700);
    const blinkTimer = window.setInterval(() => {
      setBlink(true);
      window.setTimeout(() => setBlink(false), 140);
    }, 3900);
    return () => { window.clearInterval(lookTimer); window.clearInterval(blinkTimer); };
  }, []);

  const look = step >= 0 ? LOOKS[step] : { card: -1, x: 0, y: 0 };
  const card = 'absolute rounded-2xl border bg-white text-purple transition-[box-shadow,border-color] duration-500';
  const glow = (i: number) =>
    look.card === i
      ? 'border-orange shadow-[0_0_0_3px_rgba(249,69,0,.25),0_24px_50px_-20px_rgba(249,69,0,.55)]'
      : 'border-purple/10 shadow-[0_24px_50px_-24px_rgba(35,0,63,.45)]';

  return (
    <div className="reveal relative mx-auto aspect-square w-full max-w-[540px]" style={{ ['--d' as string]: '150ms' }}>
      <div aria-hidden className="absolute inset-[8%] rounded-full border-2 border-dashed border-purple/15" />
      <Asterisk className="absolute right-[4%] top-[42%] h-6 w-6 animate-spin-slow text-purple-600/60" />
      <Sparkle className="absolute bottom-[4%] left-[44%] h-6 w-6 animate-float text-warm" />

      {/* centro: mascota oficial */}
      <div className="absolute left-1/2 top-1/2 grid h-[54%] w-[54%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-aura-butter shadow-[0_30px_80px_-20px_rgba(255,157,33,.6)] ring-8 ring-white/70">
        <FlorMascot look={look} blink={blink} className="h-[84%] w-[84%] drop-shadow-[0_14px_18px_rgba(35,0,63,.22)]" />
      </div>

      <div aria-hidden>
        {/* Claude */}
        <div className={`${card} ${glow(0)} left-0 top-[4%] w-[52%] animate-float p-3 sm:p-4`} style={{ animationDelay: '0s' }}>
          <div className="flex items-center gap-2">
            <span className="grid h-6 w-6 place-items-center rounded-full bg-orange"><Asterisk className="h-3.5 w-3.5 text-purple" /></span>
            <span className="font-display text-[12px] font-bold sm:text-sm">Claude</span>
          </div>
          <p className="mt-2 rounded-xl rounded-tl-sm bg-purple px-3 py-2 text-[11px] leading-snug text-cream sm:text-[13px]">Organízame esta semana.</p>
        </div>

        {/* Contenido / Canva */}
        <div className={`${card} ${glow(1)} right-0 top-[10%] w-[40%] -rotate-3 animate-float p-2.5 sm:p-3`} style={{ animationDelay: '1.2s' }}>
          <div className="grid grid-cols-3 gap-1">
            <span className="aspect-[4/5] rounded-md bg-aura-fire" />
            <span className="aspect-[4/5] rounded-md bg-lavender" />
            <span className="aspect-[4/5] rounded-md bg-butter" />
          </div>
          <p className="mt-2 font-mono text-[9px] font-bold uppercase tracking-[0.1em] sm:text-[10px]">Carrusel listo ✓</p>
        </div>

        {/* Automatización */}
        <div className={`${card} ${glow(2)} bottom-[12%] left-0 w-[46%] rotate-2 animate-float p-3`} style={{ animationDelay: '2.1s' }}>
          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-purple/60 sm:text-[10px]">Automatización</p>
          <p className="mt-1.5 flex flex-wrap items-center gap-1 text-[11px] font-semibold sm:text-[12px]">
            Comentario <ArrowRight className="h-3 w-3" /> DM <ArrowRight className="h-3 w-3" /> Oferta
          </p>
          <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-butter px-2 py-0.5 text-[10px] font-bold">
            <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-orange" /> Activa
          </span>
        </div>

        {/* Tu semana */}
        <div className={`${card} ${glow(3)} bottom-[2%] right-[2%] w-[44%] animate-float p-3`} style={{ animationDelay: '0.6s' }}>
          <p className="font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-purple/60 sm:text-[10px]">Tu semana</p>
          <ul className="mt-1.5 space-y-1 text-[11px] font-semibold sm:text-[12px]">
            {['Contenido', 'Emails', 'Seguimientos'].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <span className="grid h-4 w-4 place-items-center rounded-full bg-orange"><Check className="h-2.5 w-2.5 text-purple" strokeWidth={4} /></span>
                {t}
              </li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}
