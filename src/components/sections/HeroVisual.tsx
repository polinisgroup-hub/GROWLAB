import { Check, ArrowRight } from 'lucide-react';
import { Entrepreneur } from '../ui/Entrepreneur';
import { Asterisk, Sparkle } from '../ui/Symbols';

/**
 * Visual del hero: la emprendedora al centro y 4 tarjetas que representan
 * Claude · contenido/Canva · automatización · negocio organizado.
 */
export function HeroVisual() {
  const card = 'absolute rounded-2xl border border-purple/10 bg-white text-purple shadow-[0_24px_50px_-24px_rgba(35,0,63,.45)]';
  return (
    <div className="reveal relative mx-auto aspect-square w-full max-w-[540px]" style={{ ['--d' as string]: '150ms' }} aria-hidden>
      <div className="absolute inset-[8%] rounded-full border-2 border-dashed border-purple/15" />
      <Asterisk className="absolute right-[4%] top-[42%] h-6 w-6 animate-spin-slow text-purple-600/60" />
      <Sparkle className="absolute bottom-[4%] left-[44%] h-6 w-6 animate-float text-warm" />

      {/* centro */}
      <div className="grain absolute left-1/2 top-1/2 h-[52%] w-[52%] -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-full bg-aura-butter shadow-[0_30px_80px_-20px_rgba(255,157,33,.6)] ring-8 ring-white/70">
        <Entrepreneur className="absolute inset-x-0 bottom-0 h-[92%] w-full" />
      </div>

      {/* Claude */}
      <div className={`${card} left-0 top-[4%] w-[52%] animate-float p-3 sm:p-4`} style={{ animationDelay: '0s' }}>
        <div className="flex items-center gap-2">
          <span className="grid h-6 w-6 place-items-center rounded-full bg-orange"><Asterisk className="h-3.5 w-3.5 text-purple" /></span>
          <span className="font-display text-[12px] font-bold sm:text-sm">Claude</span>
        </div>
        <p className="mt-2 rounded-xl rounded-tl-sm bg-purple px-3 py-2 text-[11px] leading-snug text-cream sm:text-[13px]">Organízame esta semana.</p>
      </div>

      {/* Contenido / Canva */}
      <div className={`${card} right-0 top-[10%] w-[40%] -rotate-3 animate-float p-2.5 sm:p-3`} style={{ animationDelay: '1.2s' }}>
        <div className="grid grid-cols-3 gap-1">
          <span className="aspect-[4/5] rounded-md bg-aura-fire" />
          <span className="aspect-[4/5] rounded-md bg-lavender" />
          <span className="aspect-[4/5] rounded-md bg-butter" />
        </div>
        <p className="mt-2 font-mono text-[9px] font-bold uppercase tracking-[0.1em] sm:text-[10px]">Carrusel listo ✓</p>
      </div>

      {/* Automatización */}
      <div className={`${card} bottom-[12%] left-0 w-[46%] rotate-2 animate-float p-3`} style={{ animationDelay: '2.1s' }}>
        <p className="font-mono text-[9px] font-bold uppercase tracking-[0.1em] text-purple/60 sm:text-[10px]">Automatización</p>
        <p className="mt-1.5 flex flex-wrap items-center gap-1 text-[11px] font-semibold sm:text-[12px]">
          Comentario <ArrowRight className="h-3 w-3" /> DM <ArrowRight className="h-3 w-3" /> Oferta
        </p>
        <span className="mt-2 inline-flex items-center gap-1.5 rounded-full bg-butter px-2 py-0.5 text-[10px] font-bold">
          <span className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-orange" /> Activa
        </span>
      </div>

      {/* Negocio organizado */}
      <div className={`${card} bottom-[2%] right-[2%] w-[44%] animate-float p-3`} style={{ animationDelay: '0.6s' }}>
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
  );
}
