import { labUpdates, labStatusLabel, type LabStatus } from '@/content/lab-updates';
import { SectionHeading } from '../ui/SectionHeading';

const statusDot: Record<LabStatus, string> = {
  disponible: 'bg-butter',
  'en-pruebas': 'bg-warm animate-pulse-dot',
  proximamente: 'bg-lavender',
};

/** Componente mensual: se actualiza editando src/content/lab-updates.ts */
export function LabUpdates() {
  if (!labUpdates.items.length) return null;
  return (
    <section id="nuevo-en-el-lab" className="section bg-purple">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading eyebrow="Nuevo en el Lab 🧪" title="Lo nuevo que estamos probando este mes." />
          <p className="reveal font-mono text-sm text-cream/60">Edición · {labUpdates.month}</p>
        </div>

        <ul className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {labUpdates.items.map((it, i) => (
            <li key={it.title + i} className={`reveal ${i === 0 ? 'sm:col-span-2 lg:col-span-1' : ''}`} style={{ ['--d' as string]: `${i * 70}ms` }}>
             <div className="flex h-full flex-col rounded-[22px] border border-cream/10 bg-purple-800/70 p-5 transition-transform duration-300 hover:-translate-y-1">
              <span className="font-mono text-[11px] font-bold tracking-[0.12em] text-butter">{it.type}</span>
              <h3 className="mt-3 font-display text-xl font-bold leading-tight">{it.title}</h3>
              {it.description && <p className="mt-2 text-[15px] text-cream/70">{it.description}</p>}
              <p className="mt-auto flex items-center gap-2 pt-5 text-sm text-cream/80">
                <span aria-hidden className={`h-2.5 w-2.5 rounded-full ${statusDot[it.status]}`} />
                {labStatusLabel[it.status]}
              </p>
             </div>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
