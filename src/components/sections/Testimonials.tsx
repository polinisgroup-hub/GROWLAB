/* eslint-disable @next/next/no-img-element */
import { testimonials } from '@/content/testimonials';
import { SectionHeading } from '../ui/SectionHeading';

/** Preparado para cuando haya testimonios: si la lista está vacía, no se muestra nada. */
export function Testimonials() {
  if (!testimonials.length) return null;
  const bgs = ['bg-butter', 'bg-lavender', 'bg-cream'];
  return (
    <section id="testimonios" className="section bg-purple">
      <div className="container-page">
        <SectionHeading eyebrow="Lo que dicen en el Lab" title="Sistemas funcionando de verdad." />
        <ul className="mt-12 columns-1 gap-4 sm:columns-2 lg:columns-3">
          {testimonials.map((t, i) => (
            <li key={t.name + i} className={`reveal mb-4 break-inside-avoid rounded-[22px] p-6 text-purple ${bgs[i % bgs.length]}`}>
              {t.result && <p className="tag mb-4 bg-purple text-cream">{t.result}</p>}
              <blockquote className="font-display text-lg font-semibold leading-snug">“{t.quote}”</blockquote>
              <figcaption className="mt-5 flex items-center gap-3">
                {t.avatar && <img src={t.avatar} alt="" className="h-10 w-10 rounded-full object-cover" loading="lazy" />}
                <span>
                  <span className="block font-bold">{t.name}</span>
                  {t.role && <span className="text-sm opacity-70">{t.role}</span>}
                </span>
              </figcaption>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
