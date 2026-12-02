'use client';
import { useId, useState } from 'react';
import { Plus } from 'lucide-react';
import { faqs, faqTitle } from '@/content/faqs';
import { Eyebrow } from '../ui/Eyebrow';

export function Faq() {
  const [open, setOpen] = useState<number | null>(0);
  const base = useId();
  return (
    <section id="faq" className="section">
      <div className="container-page grid gap-10 lg:grid-cols-[0.75fr_1.25fr] lg:gap-16">
        <div className="reveal lg:sticky lg:top-28 lg:self-start">
          <Eyebrow tone="orange">Preguntas frecuentes</Eyebrow>
          <h2 className="h-section mt-5">{faqTitle}</h2>
        </div>
        <ul className="divide-y-2 divide-purple/10 rounded-[26px] bg-white/55 px-5 backdrop-blur-md sm:px-8">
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
                    className="flex w-full items-center justify-between gap-6 py-5 text-left font-display text-lg font-bold transition-colors hover:text-orange sm:text-xl"
                  >
                    {f.q}
                    <span className={`grid h-9 w-9 shrink-0 place-items-center rounded-full border-2 transition-all duration-300 ${isOpen ? 'rotate-45 border-purple bg-purple text-butter' : 'border-purple/25'}`}>
                      <Plus aria-hidden className="h-4 w-4" />
                    </span>
                  </button>
                </h3>
                <div id={id} role="region" className={`grid transition-[grid-template-rows] duration-300 ease-out ${isOpen ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'}`}>
                  <div className="overflow-hidden">
                    <div className="space-y-2 pb-6 pr-12 text-[17px] text-purple/75">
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
