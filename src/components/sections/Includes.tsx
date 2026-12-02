import { Check } from 'lucide-react';
import { includes } from '@/content/sections';
import { Button } from '../ui/Button';
import { Eyebrow } from '../ui/Eyebrow';

export function Includes() {
  const list = includes.filter((i) => i.confirmed);
  return (
    <section id="incluye" className="section grain overflow-hidden bg-aura-lavender text-purple">
      <div className="container-page">
        <div className="reveal">
          <Eyebrow tone="purple">Qué incluye</Eyebrow>
          <h2 className="mt-5 font-display text-[clamp(2.8rem,10vw,7rem)] font-bold uppercase leading-[0.88] tracking-[-0.045em]">
            Todo esto<br />está dentro.
          </h2>
        </div>

        <ul className="mt-14 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {list.map((x, i) => (
            <li key={x.label} className="reveal flex items-center gap-4 rounded-2xl bg-cream/70 px-5 py-4 backdrop-blur" style={{ ['--d' as string]: `${(i % 3) * 70}ms` }}>
              <span className="grid h-9 w-9 shrink-0 place-items-center rounded-full bg-purple text-butter">
                <Check aria-hidden className="h-5 w-5" strokeWidth={3} />
              </span>
              <span className="font-display text-lg font-bold">{x.label}</span>
            </li>
          ))}
        </ul>

        <div className="reveal mt-14 flex justify-center">
          <Button size="xl" />
        </div>
      </div>
    </section>
  );
}
