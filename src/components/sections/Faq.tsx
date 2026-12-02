'use client';
import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import { faqs } from '@/content/faqs';
import { SectionHeading } from '../ui/SectionHeading';

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  return (
    <section id="faq" className="section bg-purple">
      <div className="container-page grid gap-12 lg:grid-cols-[0.8fr_1.2fr]">
        <div className="lg:sticky lg:top-28 lg:self-start">
          <SectionHeading eyebrow="Preguntas frecuentes" title="Lo que seguramente te estás preguntando." />
        </div>
        <ul className="divide-y divide-cream/10 border-y border-cream/10">
          {faqs.map((f, i) => {
            const isOpen = open === i;
            const id = `${base}-${i}`;
            return (
              <li key={f.q}>
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={id}
                    onClick={() => setOpen(isOpen ? null : i)}
                    className="flex w-full items-center justify-between gap-6 py-6 text-left font-display text-lg font-semibold transition-colors hover:text-butter sm:text-xl"
                  >
                    {f.q}
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border transition-all duration-300 ${isOpen ? 'rotate-45 border-butter bg-butter text-purple' : 'border-cream/25'}`}>
                      <Plus aria-hidden className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <div id={id} role="region" className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden">
                    <div className="space-y-2 pb-6 pr-12 text-cream/75">
                      {f.a.map((p) => <p key={p}>{p}</p>)}
                    </div>
                  </div>
                </div>
              </li>
            );
          })}
        </ul>
      </div>
    </section>
  );
}
