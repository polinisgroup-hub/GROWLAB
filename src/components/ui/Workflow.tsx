import { ArrowRight, ArrowDown } from 'lucide-react';
import type { Workflow as W } from '@/content/modules';

/** Flujo de pasos: horizontal en desktop, vertical en móvil. */
export function Workflow({ wf, accent = 'bg-butter' }: { wf: W; accent?: string }) {
  return (
    <figure className="rounded-2xl border border-cream/10 bg-purple-950/50 p-4 sm:p-5">
      {wf.title && <figcaption className="mb-3 font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-cream/60">{wf.title}</figcaption>}
      <ol className="flex flex-col items-stretch gap-1.5 sm:flex-row sm:flex-wrap sm:items-center sm:gap-2">
        {wf.steps.map((s, i) => (
          <li key={s} className="flex flex-col items-center gap-1.5 sm:flex-row sm:gap-2">
            <span className={`w-full rounded-xl px-3.5 py-2 text-center font-display text-sm font-bold uppercase tracking-[0.02em] sm:w-auto ${i === wf.steps.length - 1 ? `${accent} text-purple` : 'bg-cream/10 text-cream'}`}>
              {s}
            </span>
            {i < wf.steps.length - 1 && (
              <>
                <ArrowDown aria-hidden className="h-4 w-4 text-cream/40 sm:hidden" />
                <ArrowRight aria-hidden className="hidden h-4 w-4 text-cream/40 sm:block" />
              </>
            )}
          </li>
        ))}
      </ol>
      {wf.caption && <p className="mt-3 text-sm text-cream/70">{wf.caption}</p>}
    </figure>
  );
}
