'use client';
import { useEffect, useState } from 'react';
import { ArrowUp, FileText } from 'lucide-react';
import { claudePrompts } from '@/content/sections';
import { Asterisk } from '../ui/Symbols';

const files = ['marca.md', 'audiencia.md', 'oferta.md', 'tono.md', 'procesos.md'];

/** Mockup de Claude con contexto del negocio. Los pedidos se escriben solos (pausado con reduced-motion). */
export function ClaudeChat() {
  const [idx, setIdx] = useState(0);
  const [typed, setTyped] = useState('');
  const [reduced, setReduced] = useState(false);

  useEffect(() => {
    setReduced(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  }, []);

  useEffect(() => {
    if (reduced) return;
    const full = claudePrompts[idx];
    if (typed.length < full.length) {
      const t = setTimeout(() => setTyped(full.slice(0, typed.length + 1)), 38);
      return () => clearTimeout(t);
    }
    const t = setTimeout(() => { setTyped(''); setIdx((i) => (i + 1) % claudePrompts.length); }, 1800);
    return () => clearTimeout(t);
  }, [typed, idx, reduced]);

  const sent = claudePrompts.slice(0, 3);

  return (
    <div className="relative mx-auto w-full max-w-[560px]">
      <div className="absolute -inset-3 -z-10 rotate-2 rounded-[30px] bg-purple/90" aria-hidden />
      <div className="overflow-hidden rounded-[26px] border-2 border-purple bg-[#FFF8EF] shadow-[0_30px_60px_-30px_rgba(35,0,63,.6)]">
        {/* barra */}
        <div className="flex items-center justify-between border-b-2 border-purple/10 px-5 py-3.5">
          <div className="flex items-center gap-2">
            <span className="grid h-8 w-8 place-items-center rounded-full bg-orange text-purple"><Asterisk className="h-4 w-4" /></span>
            <div className="leading-tight">
              <p className="font-display text-[15px] font-bold">Claude</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.1em] text-purple/55">Proyecto · Mi negocio</p>
            </div>
          </div>
          <span className="tag bg-butter text-purple">Contexto cargado</span>
        </div>

        {/* contexto */}
        <div className="flex gap-2 overflow-x-auto border-b-2 border-purple/10 px-5 py-3 [scrollbar-width:none]">
          {files.map((f) => (
            <span key={f} className="flex shrink-0 items-center gap-1.5 rounded-lg bg-lavender/45 px-2.5 py-1 font-mono text-[11px]">
              <FileText aria-hidden className="h-3.5 w-3.5" /> {f}
            </span>
          ))}
        </div>

        {/* mensajes */}
        <div className="space-y-3 px-5 py-5" aria-label="Ejemplos de pedidos a Claude">
          {sent.map((p, i) => (
            <div key={p} className="flex justify-end">
              <p className={`max-w-[85%] rounded-2xl rounded-br-md bg-purple px-4 py-2.5 text-[15px] text-cream ${i === 0 ? 'opacity-60' : i === 1 ? 'opacity-80' : ''}`}>{p}</p>
            </div>
          ))}
          <div className="flex gap-2">
            <span className="mt-1 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-orange text-purple"><Asterisk className="h-3 w-3" /></span>
            <p className="max-w-[88%] rounded-2xl rounded-tl-md bg-cream px-4 py-2.5 text-[15px] ring-1 ring-purple/10">
              Listo. Usé tu tono, tu oferta y tu calendario de lanzamiento. Aquí tienes la primera versión 👇
            </p>
          </div>
        </div>

        {/* input */}
        <div className="px-4 pb-4">
          <div className="flex items-center gap-3 rounded-2xl border-2 border-purple bg-white px-4 py-3">
            <p className="min-h-[24px] flex-1 text-[15px]" aria-live="off">
              {reduced ? claudePrompts[claudePrompts.length - 1] : typed}
              {!reduced && <span className="ml-0.5 inline-block h-4 w-[2px] translate-y-0.5 animate-pulse-dot bg-orange" />}
            </p>
            <span className="grid h-9 w-9 shrink-0 place-items-center rounded-xl bg-orange text-purple"><ArrowUp aria-hidden className="h-4 w-4" /></span>
          </div>
        </div>
      </div>

      <ul className="sr-only">{claudePrompts.map((p) => <li key={p}>{p}</li>)}</ul>
    </div>
  );
}
