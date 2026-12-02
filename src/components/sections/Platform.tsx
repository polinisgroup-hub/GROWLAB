import { BookOpen, FlaskConical } from 'lucide-react';
import { routes, modules } from '@/content/modules';
import { labUpdates } from '@/content/lab-updates';
import { platformGrows } from '@/content/sections';
import { SectionHeading } from '../ui/SectionHeading';

/** Biblioteca (calculada desde modules.ts) + Nuevo en el Lab (desde lab-updates.ts). */
export function Platform() {
  return (
    <section id="como-funciona" className="section grain overflow-hidden bg-aura-night">
      <div className="container-page">
        <SectionHeading
          eyebrow="Una plataforma que sigue creciendo"
          title={<>Porque la tecnología no se queda quieta. <span className="text-butter">Grow Lab tampoco.</span></>}
          sub="Esta experiencia está diseñada para seguir incorporando lo nuevo que vale la pena, ya probado y explicado para tu negocio."
        />

        <ul className="reveal mt-8 flex flex-wrap gap-2">
          {platformGrows.map((x) => (
            <li key={x} className="rounded-full border border-cream/15 px-3.5 py-1.5 text-sm text-cream/85">+ {x}</li>
          ))}
        </ul>

        <div className="mt-14 grid gap-5 lg:grid-cols-2">
          <article className="reveal rounded-[26px] bg-cream p-7 text-purple sm:p-9">
            <div className="flex items-center justify-between">
              <span className="tag bg-purple text-cream"><BookOpen aria-hidden className="h-3.5 w-3.5" /> Biblioteca Grow Lab</span>
              <span className="font-mono text-xs text-purple/60">Contenido base</span>
            </div>
            <p className="mt-6 font-display text-6xl font-bold tracking-[-0.04em] sm:text-7xl">{modules.length}</p>
            <p className="font-display text-xl font-semibold">módulos en {routes.length} rutas</p>
            <ul className="mt-6 divide-y-2 divide-purple/10">
              {routes.map((r) => {
                const count = modules.filter((m) => m.route === r.id).length;
                return (
                  <li key={r.id} className="flex items-center justify-between py-3">
                    <span className="font-display text-lg font-bold uppercase">
                      <span className="mr-3 font-mono text-xs text-purple/50">{r.number}</span>{r.name}
                    </span>
                    <span className="font-mono text-sm">{count} {count === 1 ? 'módulo' : 'módulos'}</span>
                  </li>
                );
              })}
            </ul>
          </article>

          <article className="reveal relative overflow-hidden rounded-[26px] bg-aura-fire p-7 text-purple sm:p-9" style={{ ['--d' as string]: '120ms' }}>
            <div className="flex items-center justify-between">
              <span className="tag bg-purple text-cream"><FlaskConical aria-hidden className="h-3.5 w-3.5" /> Nuevo en el Lab</span>
              <span className="font-mono text-xs text-purple/70">{labUpdates.month}</span>
            </div>
            <p className="mt-6 font-display text-6xl font-bold tracking-[-0.04em] sm:text-7xl">+{labUpdates.items.length}</p>
            <p className="font-display text-xl font-semibold">novedades este mes</p>
            <p className="mt-6 max-w-sm text-purple/85">Clases, automatizaciones, workflows y recursos nuevos que se suman a tu biblioteca.</p>
            <a href="#nuevo-en-el-lab" className="mt-6 inline-flex min-h-[44px] items-center gap-2 rounded-full bg-purple px-5 font-display text-sm font-bold uppercase tracking-[0.04em] text-cream transition-transform hover:-translate-y-0.5">
              Ver lo nuevo ↓
            </a>
          </article>
        </div>
      </div>
    </section>
  );
}
