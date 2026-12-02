import { Check } from 'lucide-react';
import { forWho } from '@/content/sections';
import { Eyebrow } from '../ui/Eyebrow';
import { Mascot } from '../ui/Logo';

export function ForWho() {
  return (
    <section id="para-quien" className="section grain overflow-hidden bg-aura-butter text-purple">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.4fr] lg:gap-16">
        <div className="reveal lg:sticky lg:top-28 lg:self-start">
          <Eyebrow tone="orange">Para quién es</Eyebrow>
          <h2 className="h-section mt-5 text-balance">Grow Lab es para ti si…</h2>
          <Mascot className="mt-10 hidden w-56 lg:block" />
        </div>

        <div>
          <ul className="grid gap-x-8 sm:grid-cols-2">
            {forWho.map((x, i) => (
              <li key={x} className="reveal flex items-start gap-3 border-b-2 border-purple/10 py-4" style={{ ['--d' as string]: `${(i % 2) * 80}ms` }}>
                <Check aria-hidden className="mt-1 h-5 w-5 shrink-0 text-orange" strokeWidth={3} />
                <span className="font-display text-lg font-semibold leading-snug">{x}</span>
              </li>
            ))}
          </ul>

          <div className="reveal mt-12 rounded-[26px] bg-purple p-7 text-cream sm:p-9">
            <p className="font-display text-2xl font-bold leading-tight sm:text-3xl">No necesitas ser experta en tecnología.</p>
            <p className="mt-3 text-lg text-cream/80">Necesitas estar dispuesta a aprender una nueva manera de trabajar.</p>
          </div>
        </div>
      </div>
    </section>
  );
}
