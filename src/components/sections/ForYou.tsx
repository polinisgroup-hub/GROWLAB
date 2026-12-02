import { Check } from 'lucide-react';
import { forYou } from '@/content/landing';
import { Eyebrow } from '../ui/Eyebrow';
import { Mascot } from '../ui/Logo';

export function ForYou() {
  return (
    <section id="para-ti" className="section overflow-hidden">
      <div className="container-page grid gap-12 lg:grid-cols-[1fr_1.35fr] lg:gap-16">
        <div className="reveal lg:sticky lg:top-28 lg:self-start">
          <Eyebrow tone="orange">Para quién es</Eyebrow>
          <h2 className="h-section mt-5 text-balance">{forYou.title}</h2>
          <Mascot className="mt-10 hidden w-52 lg:block" />
        </div>

        <div>
          <ul>
            {forYou.items.map((x, i) => (
              <li key={x} className="reveal flex items-start gap-4 border-b-2 border-purple/10 py-4" style={{ ['--d' as string]: `${i * 40}ms` }}>
                <span className="mt-0.5 grid h-7 w-7 shrink-0 place-items-center rounded-full bg-purple text-butter">
                  <Check aria-hidden className="h-4 w-4" strokeWidth={3} />
                </span>
                <span className="font-display text-lg font-semibold leading-snug sm:text-xl">{x}</span>
              </li>
            ))}
          </ul>

          <div className="reveal mt-10 rounded-[26px] bg-purple p-7 text-cream sm:p-9">
            <p className="font-display text-2xl font-bold leading-tight sm:text-3xl">{forYou.punch}</p>
            <p className="mt-3 text-lg text-cream/80">{forYou.punchSub}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
