import { learn } from '@/content/landing';
import { Eyebrow } from '../ui/Eyebrow';
import { Icon } from '../ui/Icon';
import { SystemWheel } from './SystemWheel';
import { systemTitle } from '@/content/system';

const chip = ['bg-lavender', 'bg-butter', 'bg-warm', 'bg-orange'];

export function Learn() {
  return (
    <section id="aprender" className="section">
      <div className="container-page">
        <div className="grid items-center gap-12 lg:grid-cols-[1fr_1fr] lg:gap-10">
          <div className="reveal min-w-0">
            <Eyebrow>Qué vas a aprender</Eyebrow>
            <h2 className="h-section mt-5 text-balance">{learn.title}</h2>
            <p className="lead mt-5 max-w-md">{systemTitle}</p>
          </div>
          <div className="reveal min-w-0" style={{ ['--d' as string]: '120ms' }}>
            <SystemWheel />
          </div>
        </div>

        <ul className="mt-12 grid gap-3 sm:grid-cols-2 lg:grid-cols-3 lg:gap-4">
          {learn.items.map((it, i) => (
            <li key={it.title} className="reveal" style={{ ['--d' as string]: `${(i % 3) * 70}ms` }}>
              <div className="group flex h-full items-start gap-4 rounded-[22px] border border-purple/10 bg-white/65 p-5 shadow-[0_18px_40px_-30px_rgba(35,0,63,.5)] backdrop-blur-md transition-all duration-300 hover:-translate-y-0.5 hover:border-purple/25 hover:bg-white/85">
                <span className={`grid h-11 w-11 shrink-0 place-items-center rounded-2xl text-purple transition-transform duration-300 group-hover:-rotate-6 ${chip[i % 4]}`}>
                  <Icon name={it.icon} />
                </span>
                <div>
                  <h3 className="font-display text-lg font-bold leading-snug">{it.title}</h3>
                  <p className="mt-1 text-[15px] leading-snug text-purple/70">{it.text}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>

        <div className="reveal mt-10 flex flex-col items-start gap-2 rounded-[22px] border-2 border-dashed border-purple/20 bg-white/40 px-6 py-5 backdrop-blur sm:flex-row sm:items-center sm:justify-between">
          <p className="font-display text-xl font-bold text-orange">+ {learn.more}</p>
          <p className="font-hand text-2xl text-purple/70">{learn.moreSmall}</p>
        </div>
      </div>
    </section>
  );
}
