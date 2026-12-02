import { ChevronDown } from 'lucide-react';
import { site } from '@/content/site';
import { heroChips, heroEcosystem } from '@/content/sections';
import { Button } from '../ui/Button';
import { Eyebrow } from '../ui/Eyebrow';
import { Icon } from '../ui/Icon';
import { Sparkle, Asterisk, HandArrow } from '../ui/Symbols';
import { Entrepreneur } from '../ui/Entrepreneur';

const sloganColors = ['text-lavender', 'text-butter', 'text-warm', 'text-orange'];

export function Hero() {
  return (
    <section id="inicio" className="grain relative overflow-hidden bg-aura-night pb-20 pt-28 sm:pt-32 lg:pb-28 lg:pt-36">
      {/* halos de color */}
      <div aria-hidden className="pointer-events-none absolute -right-40 -top-40 h-[520px] w-[520px] rounded-full bg-orange/25 blur-[120px]" />
      <div aria-hidden className="pointer-events-none absolute -bottom-40 -left-32 h-[480px] w-[480px] rounded-full bg-purple-600/50 blur-[120px]" />

      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div className="reveal flex min-w-0 flex-col items-start">
          <Eyebrow>Grow Lab · by {site.creator}</Eyebrow>

          <h1 className="h-display mt-6 text-balance">
            Deja de hacerlo todo <span className="relative inline-block text-butter">sola.<Sparkle className="absolute -right-6 -top-2 h-5 w-5 text-orange sm:-right-8 sm:h-7 sm:w-7" /></span>
          </h1>

          <p className="lead mt-6 max-w-xl text-pretty">
            Aprende a utilizar <strong className="font-semibold text-cream">Claude como parte de tu equipo</strong> para crear, organizar, vender y automatizar tu negocio de una manera mucho más inteligente.
          </p>

          <p className="mt-6 flex flex-wrap gap-x-3 gap-y-1 font-display text-xl font-bold sm:text-2xl" aria-label={site.sloganText}>
            {site.slogan.map((w, i) => (
              <span key={w} className={sloganColors[i]}>{w}</span>
            ))}
          </p>

          <div className="mt-9 flex w-full flex-col gap-4 sm:w-auto sm:flex-row sm:items-center">
            <Button size="lg" className="w-full sm:w-auto" />
            <a href="#clases" className="group inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap px-2 font-medium text-cream/80 transition-colors hover:text-butter">
              Mira todo lo que vas a aprender
              <ChevronDown aria-hidden className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-2" aria-label="Temas">
            {heroChips.map((c) => (
              <li key={c} className="rounded-full border border-cream/15 bg-cream/[0.06] px-3.5 py-1.5 text-[13px] text-cream/85 backdrop-blur">
                {c}
              </li>
            ))}
          </ul>
        </div>

        <HeroEcosystem />
      </div>
    </section>
  );
}

/** Composición tipo ecosistema: la emprendedora al centro y su negocio conectándose alrededor. */
function HeroEcosystem() {
  const n = heroEcosystem.length;
  return (
    <div className="reveal relative mx-auto aspect-square w-full max-w-[560px]" style={{ ['--d' as string]: '150ms' }}>
      {/* órbitas */}
      <div aria-hidden className="absolute inset-[6%] rounded-full border border-dashed border-cream/15" />
      <div aria-hidden className="absolute inset-[22%] rounded-full border border-cream/10" />
      <Asterisk className="absolute left-[8%] top-[10%] h-6 w-6 animate-spin-slow text-lavender/70" />
      <Sparkle className="absolute bottom-[12%] right-[6%] h-6 w-6 animate-float text-butter" />

      {/* líneas de conexión */}
      <svg aria-hidden viewBox="0 0 100 100" className="absolute inset-0 h-full w-full">
        {heroEcosystem.map((_, i) => {
          const a = (i / n) * Math.PI * 2 - Math.PI / 2;
          return (
            <line key={i} x1="50" y1="50" x2={50 + Math.cos(a) * 40} y2={50 + Math.sin(a) * 40}
              stroke="#FFEED9" strokeOpacity=".16" strokeWidth=".3" strokeDasharray="1 1.4" />
          );
        })}
      </svg>

      {/* centro */}
      <div className="absolute left-1/2 top-1/2 h-[44%] w-[44%] -translate-x-1/2 -translate-y-1/2">
        <div className="grain relative h-full w-full overflow-hidden rounded-full bg-aura-cream shadow-[0_0_80px_-10px_rgba(255,157,33,.55)] ring-4 ring-cream/10">
          <Entrepreneur className="absolute inset-x-0 bottom-0 h-[92%] w-full" />
        </div>
        <span className="absolute -bottom-3 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-full bg-butter px-3 py-1 font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-purple sm:text-[11px]">
          Tú + tu negocio
        </span>
      </div>

      {/* nodos */}
      <ul aria-label="Partes de tu negocio que se conectan">
        {heroEcosystem.map((node, i) => {
          const a = (i / n) * Math.PI * 2 - Math.PI / 2;
          const x = 50 + Math.cos(a) * 40;
          const y = 50 + Math.sin(a) * 40;
          const isClaude = node.label === 'Claude';
          return (
            <li key={node.label} className="absolute -translate-x-1/2 -translate-y-1/2" style={{ left: `${x}%`, top: `${y}%` }}>
              <span
                className={`flex items-center gap-1.5 whitespace-nowrap rounded-full border px-2.5 py-1.5 text-[11px] font-medium shadow-lg backdrop-blur-md transition-transform duration-300 hover:scale-105 sm:gap-2 sm:px-3.5 sm:py-2 sm:text-[13px] ${
                  isClaude ? 'border-orange bg-orange text-purple' : 'border-cream/15 bg-purple-800/80 text-cream'
                }`}
              >
                <Icon name={node.icon} className="h-3.5 w-3.5 sm:h-4 sm:w-4" />
                {node.label === 'Productos digitales' ? (<><span className="sm:hidden">Productos</span><span className="hidden sm:inline">{node.label}</span></>) : node.label}
              </span>
            </li>
          );
        })}
      </ul>

      <p aria-hidden className="absolute -bottom-2 right-0 hidden rotate-[-4deg] font-hand text-2xl text-butter sm:block">
        todo conectado, por fin
        <HandArrow className="absolute -left-14 -top-6 h-10 w-14 -scale-x-100 rotate-180 text-butter" />
      </p>
    </div>
  );
}
