import { Check, ArrowRight, ArrowDown, FileText } from 'lucide-react';
import { lab, routeLabels } from '@/content/landing';
import { systemTitle } from '@/content/system';
import { Eyebrow } from '../ui/Eyebrow';
import { Icon } from '../ui/Icon';
import { Button } from '../ui/Button';
import { Slogan } from '../ui/Slogan';
import { Mascot, Flower } from '../ui/Logo';
import { Sparkle } from '../ui/Symbols';
import { SystemWheel } from './SystemWheel';
import { LazyPocketCards } from './LazyPocketCards';
import { ShowMore } from '../ui/ShowMore';

/** Colores de la paleta oficial que rotan en píldoras y carpetas */
const pill = ['bg-white', 'bg-butter', 'bg-lavender/70', 'bg-cream', 'bg-warm/80'];
const folder = [
  { body: 'bg-lavender', tab: 'bg-[#a996bf]' },
  { body: 'bg-butter', tab: 'bg-[#f5d77f]' },
  { body: 'bg-warm', tab: 'bg-[#f08a10]' },
  { body: 'bg-cream', tab: 'bg-[#f3dcc0]' },
  { body: 'bg-orange', tab: 'bg-[#d93c00]' },
];

/**
 * TODO LO QUE HAY DENTRO DEL LAB
 * Encabezado + rueda · 1 Resultados · 2 Ruta de clases · 3 Así se ve por dentro · 4 Entregables · 5 Por dónde empezar · Franja de cierre
 * Todo el contenido vive en `lab` (src/content/landing.ts).
 */
export function Lab() {
  return (
    <section id="aprender" className="section overflow-hidden">
      <div className="container-page">
        {/* ── Encabezado ───────────────────────────── */}
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-10">
          <div className="reveal min-w-0">
            <Eyebrow>{lab.eyebrow}</Eyebrow>
            <h2 className="h-section mt-5 text-balance">
              No vienes solamente a aprender <span className="text-orange">Claude.</span>
            </h2>
            <p className="mt-5 font-display text-xl font-semibold leading-snug sm:text-2xl">{lab.sub}</p>
            <p className="mt-4 max-w-lg text-[15px] leading-relaxed text-purple/65">{lab.small}</p>
            <p className="mt-6 font-hand text-2xl text-purple/70">{systemTitle}</p>
          </div>
          <div className="reveal min-w-0" style={{ ['--d' as string]: '120ms' }}>
            <SystemWheel />
          </div>
        </div>

        {/* ── 1 · Lo que vas a lograr ─────────────── */}
        <div className="mt-16 sm:mt-28 lg:mt-32">
          <BlockLabel n="01" text="Lo que vas a lograr" />
          <h3 className="reveal mt-4 font-display text-[clamp(2rem,5.5vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.035em]">
            {lab.achieveTitle}
          </h3>
          <ShowMore limit={6} label={`Ver los ${lab.achievements.length} logros`} className="mt-10 flex flex-wrap gap-2.5 sm:gap-3">
            {lab.achievements.map((a, i) => (
              <li key={a} className="reveal" style={{ ['--d' as string]: `${(i % 5) * 50}ms` }}>
                <p className={`flex items-start gap-2.5 rounded-2xl px-4 py-3 font-display text-[16px] font-semibold leading-snug shadow-[0_14px_30px_-22px_rgba(35,0,63,.6)] ring-1 ring-purple/10 transition-transform duration-300 hover:-translate-y-0.5 sm:text-[17px] ${pill[i % pill.length]}`}>
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-purple text-butter">
                    <Check aria-hidden className="h-3 w-3" strokeWidth={3.5} />
                  </span>
                  {a}
                </p>
              </li>
            ))}
          </ShowMore>

          <div className="reveal mt-12 flex flex-col items-start gap-6 sm:flex-row sm:items-center">
            <Mascot className="w-28 shrink-0 sm:w-32" alt="" />
            <p className="font-display text-[clamp(1.7rem,4vw,2.75rem)] font-bold leading-[1.05] tracking-[-0.03em]">
              {lab.achievePunch[0]}
              <br />
              <span className="marker">{lab.achievePunch[1]}</span>
            </p>
          </div>
        </div>

        {/* ── 2 · Tu ruta ──────────────────────────── */}
        <div className="mt-16 sm:mt-28 lg:mt-32">
          <BlockLabel n="02" text="Qué vas a aprender" />
          <div className="mt-4 flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
            <h3 className="reveal font-display text-[clamp(2rem,5.5vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.035em]">
              {lab.routeTitle}
            </h3>
            <ul className="reveal flex flex-wrap gap-2" aria-label="Rutas">
              {Object.values(routeLabels).map((r) => (
                <li key={r.label} className={`rounded-full px-3 py-1 font-display text-sm font-bold text-purple ${r.chip}`}>{r.label}</li>
              ))}
            </ul>
          </div>

          <ShowMore as="ol" limit={6} label={`Ver las ${lab.classes.length} clases`} className="mt-10 grid gap-x-10 border-t-2 border-purple/10 md:grid-cols-2">
            {lab.classes.map((c, i) => {
              const r = routeLabels[c.route];
              return (
                <li key={c.title} className="reveal border-b-2 border-purple/10" style={{ ['--d' as string]: `${(i % 2) * 60}ms` }}>
                  <div className="group flex items-start gap-3 py-4 sm:gap-5 sm:py-5">
                    <span className="w-7 shrink-0 pt-1 font-mono text-xs font-bold text-purple/40 sm:w-9 sm:text-sm">{String(i + 1).padStart(2, '0')}</span>
                    <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-purple transition-transform duration-300 group-hover:-rotate-6 ${r.chip}`}>
                      <Icon name={c.icon} />
                    </span>
                    <div className="min-w-0">
                      <h4 className="font-display text-lg font-bold leading-tight tracking-[-0.02em] sm:text-[22px]">{c.title}</h4>
                      <p className="mt-1 text-[15px] leading-snug text-purple/65">{c.text}</p>
                    </div>
                  </div>
                </li>
              );
            })}
          </ShowMore>
          <p className="reveal mt-6 font-display text-lg font-bold text-orange">+ {lab.routeMore}</p>
        </div>

        {/* ── 3 · Así se ve por dentro ─────────────── */}
        <div className="mt-16 sm:mt-28 lg:mt-32">
          <BlockLabel n="03" text="Así se ve por dentro" />
          <div className="mt-4 grid gap-6 lg:grid-cols-[1.1fr_1fr] lg:items-end">
            <h3 className="reveal font-display text-[clamp(2rem,5.5vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.035em]">
              {lab.insideTitle[0]} {lab.insideTitle[1]} <span className="text-orange">{lab.insideTitle[2]}</span>
            </h3>
            <p className="reveal text-lg leading-relaxed text-purple/70">{lab.insideSub}</p>
          </div>
          <p className="reveal mt-6 text-center font-hand text-2xl text-orange md:text-left">
            <span className="md:hidden">Desliza para ver los 3 bolsillos →</span>
            <span className="hidden md:inline">{lab.insideHint}</span>
          </p>
          {/* margen superior: las tarjetas suben al sacarlas del bolsillo */}
          <div className="md:pt-10">
            <LazyPocketCards />
          </div>
        </div>

        {/* ── 4 · Lo que te llevas ─────────────────── */}
        <div className="mt-16 sm:mt-28 lg:mt-32">
          <BlockLabel n="04" text="Lo que te llevas" />
          <h3 className="reveal mt-4 font-display text-[clamp(2rem,5.5vw,3.5rem)] font-bold leading-[1.02] tracking-[-0.035em]">
            {lab.takeawayTitle[0]}
            <br />
            <span className="text-orange">{lab.takeawayTitle[1]}</span>
          </h3>
          <p className="reveal mt-4 text-lg text-purple/70">{lab.takeawayIntro}</p>

          {/* ventana tipo escritorio */}
          <div className="reveal mt-10 overflow-hidden rounded-[26px] bg-white/80 shadow-[0_40px_80px_-40px_rgba(35,0,63,.55)] ring-1 ring-purple/10">
            <div className="flex items-center gap-3 border-b border-purple/10 bg-white/70 px-5 py-3">
              <span className="flex gap-1.5" aria-hidden>
                <span className="h-3 w-3 rounded-full bg-orange" />
                <span className="h-3 w-3 rounded-full bg-warm" />
                <span className="h-3 w-3 rounded-full bg-lavender" />
              </span>
              <span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-purple/55">Mi negocio · Grow Lab</span>
              <span className="ml-auto hidden font-mono text-[11px] text-purple/45 sm:inline">{lab.takeaways.length} carpetas</span>
            </div>
            <ul className="grid grid-cols-3 gap-x-2 gap-y-5 p-4 sm:gap-x-3 sm:gap-y-7 sm:p-8 lg:grid-cols-5">
              {lab.takeaways.map((t, i) => {
                const f = folder[i % folder.length];
                return (
                  <li key={t} className="group flex flex-col items-center text-center">
                    {/* carpeta */}
                    <div aria-hidden className="relative h-[56px] w-[74px] transition-transform duration-300 group-hover:-translate-y-1 sm:h-[78px] sm:w-[104px]">
                      <span className={`absolute left-0 top-0 h-4 w-[44%] rounded-t-lg ${f.tab}`} />
                      <span className="absolute inset-x-2 top-2.5 h-8 rounded-md bg-white shadow-sm sm:h-10">
                        <FileText className="ml-auto mr-1.5 mt-1 h-3.5 w-3.5 text-purple/30" />
                      </span>
                      <span className={`absolute inset-x-0 bottom-0 top-3 rounded-lg rounded-tl-none shadow-[0_10px_20px_-12px_rgba(35,0,63,.6)] ${f.body}`} />
                      <span className="absolute bottom-1.5 right-2 grid h-5 w-5 place-items-center rounded-full bg-purple text-butter">
                        <Check className="h-3 w-3" strokeWidth={3.5} />
                      </span>
                    </div>
                    <span className="mt-2 max-w-[150px] text-[11.5px] font-semibold leading-snug sm:mt-3 sm:text-sm">{t}</span>
                  </li>
                );
              })}
            </ul>
          </div>
        </div>

        {/* ── 5 · Por dónde empezar ───────────────── */}
        <div className="mt-24 grid gap-10 sm:mt-32 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
          <div className="reveal">
            <BlockLabel n="05" text="No tienes que hacerlo todo de golpe" />
            <h3 className="mt-4 font-display text-[clamp(2rem,5vw,3.25rem)] font-bold leading-[1.02] tracking-[-0.035em]">{lab.startTitle}</h3>
            <div className="mt-5 space-y-3 text-lg leading-relaxed text-purple/75">
              {lab.startCopy.map((p) => <p key={p}>{p}</p>)}
            </div>
            <div className="mt-8 hidden items-center gap-4 lg:flex">
              <Flower g="morado" className="w-20" />
              <p className="font-hand text-3xl text-orange">{lab.startPunch}</p>
            </div>
          </div>

          <ul className="flex flex-col gap-3">
            {lab.startPaths.map((p, i) => (
              <li key={p.q} className="reveal" style={{ ['--d' as string]: `${i * 80}ms` }}>
                <div className="flex flex-col gap-2 rounded-[22px] bg-white/80 p-4 ring-1 ring-purple/10 sm:flex-row sm:items-center sm:gap-4 sm:p-5">
                  <p className="font-display text-lg font-bold leading-snug sm:flex-1">{p.q}</p>
                  <ArrowDown aria-hidden className="h-5 w-5 text-orange sm:hidden" />
                  <ArrowRight aria-hidden className="hidden h-5 w-5 shrink-0 text-orange sm:block" />
                  <p className={`rounded-2xl px-4 py-2.5 font-display text-[15px] font-bold leading-snug text-purple sm:max-w-[48%] ${['bg-lavender', 'bg-butter', 'bg-warm', 'bg-orange'][i % 4]}`}>
                    {p.a}
                  </p>
                </div>
              </li>
            ))}
            <li className="reveal mt-2 flex items-center gap-3 lg:hidden">
              <Flower g="morado" className="w-14" />
              <p className="font-hand text-3xl text-orange">{lab.startPunch}</p>
            </li>
          </ul>
        </div>

        {/* ── Franja de cierre ─────────────────────── */}
        <div className="reveal grain relative mt-16 overflow-hidden rounded-[34px] sm:mt-28 lg:mt-32 bg-purple px-5 py-14 text-center text-cream sm:mt-32 sm:px-12 sm:py-20">
          <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-orange/40 blur-[90px]" />
          <div aria-hidden className="pointer-events-none absolute -bottom-28 -right-20 h-80 w-80 rounded-full bg-lavender/40 blur-[90px]" />
          <Sparkle className="absolute right-[10%] top-10 h-8 w-8 animate-float text-butter" />
          <p className="relative mx-auto max-w-3xl font-display text-[clamp(2.2rem,6.5vw,4.5rem)] font-bold leading-[0.98] tracking-[-0.04em]">
            {lab.bandTitle[0]}
            <br />
            <span className="text-butter">{lab.bandTitle[1]}</span>
          </p>
          <div className="relative mt-10 flex flex-col items-center gap-6">
            <Button size="xl" className="w-full sm:w-auto" />
            <Slogan onDark className="justify-center text-lg sm:text-xl" />
          </div>
        </div>
      </div>
    </section>
  );
}

function BlockLabel({ n, text }: { n: string; text: string }) {
  return (
    <p className="reveal flex items-center gap-3 font-mono text-xs font-bold uppercase tracking-[0.14em] text-purple/55">
      <span className="grid h-7 w-7 place-items-center rounded-full bg-purple text-[11px] text-butter">{n}</span>
      {text}
    </p>
  );
}
