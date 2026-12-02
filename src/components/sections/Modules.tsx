import { routes, modules } from '@/content/modules';
import { SectionHeading } from '../ui/SectionHeading';
import { Button } from '../ui/Button';
import { ModuleItem } from './ModuleItem';

/** Renderiza todas las rutas y módulos desde `content/modules.ts`. */
export function Modules() {
  let counter = 0;
  return (
    <section id="clases" className="section bg-purple">
      <div className="container-page">
        <SectionHeading
          eyebrow="Dentro de Grow Lab"
          title={<>No vienes solamente a aprender. <span className="text-butter">Vienes a construir.</span></>}
          sub="Cada clase está pensada para que termines con algo implementado en tu negocio."
        />

        <div className="mt-16 flex flex-col gap-20 sm:mt-20 sm:gap-28">
          {routes.map((route) => {
            const list = modules.filter((m) => m.route === route.id);
            if (!list.length) return null;
            return (
              <div key={route.id} id={`ruta-${route.id}`} className="grid gap-8 lg:grid-cols-[320px_1fr] lg:gap-12">
                <header className="reveal lg:sticky lg:top-28 lg:self-start">
                  <p className="font-mono text-xs font-bold tracking-[0.14em] text-cream/55">RUTA {route.number}</p>
                  <h3 className={`mt-2 font-display text-[clamp(2.75rem,11vw,4.5rem)] lg:text-[2.9rem] xl:text-[3.1rem] font-bold uppercase leading-[0.9] tracking-[-0.04em] ${route.accent.text}`}>
                    {route.name}
                  </h3>
                  <p className="mt-4 max-w-[34ch] text-cream/70">{route.tagline}</p>
                  <p className="mt-4 font-mono text-xs text-cream/50">
                    {list.length} {list.length === 1 ? 'módulo' : 'módulos'}
                  </p>
                </header>

                <ol className="flex flex-col gap-4">
                  {list.map((m) => {
                    counter += 1;
                    return <ModuleItem key={m.id} module={m} number={String(counter).padStart(2, '0')} route={route} />;
                  })}
                </ol>
              </div>
            );
          })}
        </div>

        <div className="reveal mt-20 flex flex-col items-center gap-4 text-center">
          <p className="font-hand text-3xl text-lavender">¿esto también lo puedo hacer con Claude? sí.</p>
          <Button size="xl" />
        </div>
      </div>
    </section>
  );
}
