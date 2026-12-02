'use client';
import { useId, useState } from 'react';
import { Check, Plus, Info } from 'lucide-react';
import type { Module, Route } from '@/content/modules';
import { Workflow } from '../ui/Workflow';

export function ModuleItem({ module: m, number, route }: { module: Module; number: string; route: Route }) {
  const [open, setOpen] = useState(false);
  const panelId = useId();
  const hasDetails = m.includes.length > 0 || !!m.groups?.length || !!m.highlight || !!m.examples || !!m.note;

  return (
    <li className="reveal">
     <div className={`group relative overflow-hidden rounded-[22px] border bg-purple-800/60 transition-colors duration-300 ${open ? route.accent.border : 'border-cream/10 hover:border-cream/25'}`}>
      <span aria-hidden className={`absolute inset-y-0 left-0 w-1 ${route.accent.bg} opacity-80`} />
      <div className="p-5 pl-6 sm:p-7 sm:pl-8">
        <div className="flex flex-wrap items-center gap-2">
          <span className={`font-mono text-[11px] font-bold tracking-[0.14em] ${route.accent.text}`}>MÓDULO {number}</span>
          {m.isNew && <span className="tag bg-orange text-purple">New class</span>}
        </div>
        <h4 className="mt-2 font-display text-2xl font-bold leading-tight sm:text-[28px]">{m.title}</h4>
        <p className="mt-2 max-w-2xl text-cream/75">{m.description}</p>

        {m.workflow && <div className="mt-5"><Workflow wf={m.workflow} accent={route.accent.bg} /></div>}

        {m.result && (
          <p className="mt-5 flex items-start gap-3 rounded-2xl bg-cream/[0.06] px-4 py-3">
            <span className={`mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full ${route.accent.bg} text-purple`}><Check aria-hidden className="h-4 w-4" strokeWidth={3} /></span>
            <span><span className="font-mono text-[11px] font-bold uppercase tracking-[0.12em] text-cream/55">Resultado · </span><span className="font-semibold text-cream">{m.result}</span></span>
          </p>
        )}

        {m.message && <p className={`mt-5 font-hand text-[26px] leading-tight ${route.accent.text}`}>{m.message}</p>}

        {hasDetails && (
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-controls={panelId}
            className="mt-5 inline-flex min-h-[44px] items-center gap-2 rounded-full border border-cream/20 px-4 text-sm font-semibold transition-colors hover:border-butter hover:text-butter"
          >
            <Plus aria-hidden className={`h-4 w-4 transition-transform duration-300 ${open ? 'rotate-45' : ''}`} />
            {open ? 'Ocultar detalle' : 'Ver todo lo que incluye'}
          </button>
        )}

        <div id={panelId} hidden={!open} className="mt-6 space-y-6 border-t border-cream/10 pt-6">
          {m.includes.length > 0 && (
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-cream/55">Incluye</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {m.includes.map((x) => (
                  <li key={x} className="rounded-full bg-cream/[0.08] px-3 py-1.5 text-sm text-cream/90">{x}</li>
                ))}
              </ul>
            </div>
          )}

          {m.groups && (
            <div className="grid gap-4 sm:grid-cols-2">
              {m.groups.map((g) => (
                <div key={g.title} className="rounded-2xl border border-cream/10 p-4">
                  <p className={`font-display text-lg font-bold ${route.accent.text}`}>{g.title}</p>
                  <ul className="mt-2 space-y-1.5 text-[15px] text-cream/80">
                    {g.items.map((x) => (
                      <li key={x} className="flex gap-2"><Check aria-hidden className="mt-1 h-4 w-4 shrink-0 text-cream/50" />{x}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          )}

          {m.highlight && (
            <div className={`rounded-2xl ${route.accent.bg} p-5 text-purple`}>
              <p className="font-display text-lg font-bold">{m.highlight.title}</p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {m.highlight.items.map((x) => (
                  <li key={x} className="rounded-full bg-purple px-3.5 py-1.5 text-sm font-semibold text-cream">{x}</li>
                ))}
              </ul>
            </div>
          )}

          {m.examples && (
            <div>
              <p className="font-mono text-[11px] font-bold uppercase tracking-[0.14em] text-cream/55">{m.examples.title}</p>
              <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                {m.examples.items.map((x) => (
                  <li key={x} className="rounded-xl border border-dashed border-cream/20 px-4 py-3 text-[15px]">{x}</li>
                ))}
              </ul>
            </div>
          )}

          {m.note && (
            <p className="flex gap-3 rounded-2xl border border-lavender/40 bg-lavender/10 p-4 text-[15px] text-cream/90">
              <Info aria-hidden className="mt-0.5 h-5 w-5 shrink-0 text-lavender" />
              {m.note}
            </p>
          )}
        </div>
      </div>
     </div>
    </li>
  );
}
