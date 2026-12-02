import { Check } from 'lucide-react';
import { buildSystems } from '@/content/sections';
import { SectionHeading } from '../ui/SectionHeading';
import { Flower } from '../ui/Logo';

export function BuildSystems() {
  const half = Math.ceil(buildSystems.length / 2);
  const cols = [buildSystems.slice(0, half), buildSystems.slice(half)];
  return (
    <section id="sistemas" className="section grain overflow-hidden bg-aura-dark">
      <div className="container-page">
        <SectionHeading
          align="center"
          eyebrow="Todo lo que vas a construir"
          title={<>No terminas con más información. <span className="text-butter">Terminas con sistemas.</span></>}
        />

        <div className="mt-14 grid items-center gap-8 lg:grid-cols-[1fr_300px_1fr] lg:gap-6">
          <div className="reveal order-1 mx-auto w-48 lg:order-none lg:col-start-2 lg:row-start-1 lg:w-full">
            <div className="relative">
              <div aria-hidden className="absolute inset-0 animate-spin-slow rounded-full border border-dashed border-cream/25" />
              <Flower g="crema" className="relative mx-auto w-[78%] animate-float drop-shadow-[0_20px_40px_rgba(35,0,63,.5)]" alt="Isotipo flor de Grow Lab" />
            </div>
            <p className="mt-4 text-center font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-cream/80">Tu negocio con sistemas</p>
          </div>

          {cols.map((col, ci) => (
            <ul key={ci} className={`order-2 grid gap-2.5 lg:row-start-1 ${ci === 0 ? 'lg:col-start-1' : 'lg:col-start-3'}`}>
              {col.map((s, i) => (
                <li
                  key={s}
                  className={`reveal flex items-center gap-3 rounded-full border border-cream/15 bg-purple/55 py-2.5 pl-2.5 pr-5 backdrop-blur-md ${ci === 0 ? 'lg:flex-row-reverse lg:pl-5 lg:pr-2.5 lg:text-right' : ''}`}
                  style={{ ['--d' as string]: `${i * 60}ms` }}
                >
                  <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-butter text-purple">
                    <Check aria-hidden className="h-4 w-4" strokeWidth={3} />
                  </span>
                  <span className="font-display text-[15px] font-semibold sm:text-base">{s}</span>
                </li>
              ))}
            </ul>
          ))}
        </div>
      </div>
    </section>
  );
}
