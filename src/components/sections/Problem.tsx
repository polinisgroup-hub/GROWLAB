import { problem } from '@/content/landing';
import { Eyebrow } from '../ui/Eyebrow';
import { Button } from '../ui/Button';

const notes = [
  'bg-butter -rotate-2',
  'bg-lavender rotate-1',
  'bg-white ring-1 ring-purple/10 -rotate-1',
  'bg-warm rotate-2',
  'bg-butter rotate-1',
  'bg-lavender -rotate-2',
  'bg-purple text-cream rotate-1',
];

export function Problem() {
  return (
    <section id="problema" className="section overflow-hidden">
      <div className="container-page">
        <div className="reveal max-w-3xl">
          <Eyebrow tone="orange">{problem.eyebrow}</Eyebrow>
          <h2 className="h-section mt-5 text-balance">
            {problem.title[0]} <span className="text-purple/50">{problem.title[1]}</span>
          </h2>
        </div>

        <ul className="mt-12 flex flex-wrap gap-3 sm:gap-4" aria-label="Lo que piensas cada día">
          {problem.thoughts.map((t, i) => (
            <li key={t} className="reveal" style={{ ['--d' as string]: `${i * 70}ms` }}>
              <p className={`rounded-2xl px-5 py-4 font-display text-lg font-semibold shadow-[0_14px_30px_-18px_rgba(35,0,63,.55)] transition-transform duration-300 hover:rotate-0 hover:scale-105 sm:text-xl ${notes[i % notes.length]}`}>
                “{t}”
              </p>
            </li>
          ))}
        </ul>

        <div className="reveal mt-16 grid gap-8 rounded-[30px] bg-purple p-7 text-cream sm:p-10 lg:grid-cols-[1.2fr_1fr] lg:items-center lg:p-14">
          <div>
            <p className="font-display text-[clamp(1.9rem,4.5vw,3.25rem)] font-bold leading-[1.02] tracking-[-0.03em]">
              {problem.punch[0]}
              <br />
              <span className="text-butter">{problem.punch[1]}</span>
            </p>
          </div>
          <div>
            <p className="text-lg leading-relaxed text-cream/80">{problem.text}</p>
            <Button className="mt-6 w-full sm:w-auto" />
          </div>
        </div>
      </div>
    </section>
  );
}
