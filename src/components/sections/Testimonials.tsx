'use client';
/* eslint-disable @next/next/no-img-element */
import { useRef, useState, useEffect, useCallback } from 'react';
import { ArrowLeft, ArrowRight, Quote } from 'lucide-react';
import { testimonials } from '@/content/testimonials';
import { testimonialsHeading } from '@/content/landing';
import { Eyebrow } from '../ui/Eyebrow';

const bgs = ['bg-white', 'bg-butter', 'bg-lavender'];

/** Carrusel con scroll-snap: se desliza con el dedo en móvil y con flechas en desktop. */
export function Testimonials() {
  const track = useRef<HTMLUListElement>(null);
  const [active, setActive] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);

  const update = useCallback(() => {
    const el = track.current;
    if (!el) return;
    const cards = Array.from(el.children) as HTMLElement[];
    const center = el.scrollLeft + el.clientWidth / 2;
    let best = 0;
    cards.forEach((c, i) => { if (Math.abs(c.offsetLeft + c.offsetWidth / 2 - center) < Math.abs(cards[best].offsetLeft + cards[best].offsetWidth / 2 - center)) best = i; });
    setActive(best);
    setCanPrev(el.scrollLeft > 4);
    setCanNext(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  }, []);

  useEffect(() => { update(); window.addEventListener('resize', update); return () => window.removeEventListener('resize', update); }, [update]);

  const go = (dir: number) => {
    const el = track.current;
    if (!el) return;
    const card = el.children[0] as HTMLElement;
    el.scrollBy({ left: dir * (card.offsetWidth + 16), behavior: 'smooth' });
  };

  if (!testimonials.length) return null;

  return (
    <section id="testimonios" className="section overflow-hidden">
      <div className="container-page">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="reveal max-w-2xl">
            <Eyebrow tone="purple">{testimonialsHeading.eyebrow}</Eyebrow>
            <h2 className="h-section mt-5 text-balance">{testimonialsHeading.title}</h2>
          </div>
          <div className="hidden gap-2 lg:flex">
            <button type="button" onClick={() => go(-1)} disabled={!canPrev} aria-label="Testimonio anterior" className="grid h-12 w-12 place-items-center rounded-full border-2 border-purple transition-colors hover:bg-purple hover:text-cream disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-purple">
              <ArrowLeft className="h-5 w-5" />
            </button>
            <button type="button" onClick={() => go(1)} disabled={!canNext} aria-label="Siguiente testimonio" className="grid h-12 w-12 place-items-center rounded-full border-2 border-purple transition-colors hover:bg-purple hover:text-cream disabled:opacity-30 disabled:hover:bg-transparent disabled:hover:text-purple">
              <ArrowRight className="h-5 w-5" />
            </button>
          </div>
        </div>
      </div>

      <ul
        ref={track}
        onScroll={update}
        aria-label="Testimonios"
        className="mt-12 flex snap-x snap-mandatory gap-4 overflow-x-auto px-4 pb-4 [scrollbar-width:none] sm:px-6 lg:px-[max(2rem,calc((100vw-1200px)/2+2rem))] [&::-webkit-scrollbar]:hidden"
      >
        {testimonials.map((t, i) => (
          <li key={i} className={`relative flex w-[85%] shrink-0 snap-center flex-col rounded-[26px] p-6 shadow-[0_24px_50px_-30px_rgba(35,0,63,.6)] sm:w-[420px] sm:p-8 ${bgs[i % bgs.length]}`}>
            <div className="flex items-center justify-between gap-3">
              {t.tag && <span className="tag bg-purple text-cream">{t.tag}</span>}
              {t.placeholder && <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-purple/50">Ejemplo</span>}
            </div>
            <Quote aria-hidden className="mt-6 h-8 w-8 text-orange" />
            <blockquote className="mt-3 flex-1 font-display text-xl font-semibold leading-snug sm:text-2xl">“{t.quote}”</blockquote>
            {t.result && <p className="mt-6 inline-block self-start rounded-full bg-orange px-3 py-1 text-sm font-bold">{t.result}</p>}
            <figcaption className="mt-6 flex items-center gap-3 border-t-2 border-purple/10 pt-5">
              {t.photo ? (
                <img src={t.photo} alt="" className="h-12 w-12 rounded-full object-cover" loading="lazy" />
              ) : (
                <span aria-hidden className="grid h-12 w-12 place-items-center rounded-full bg-purple font-display text-lg font-bold text-butter">
                  {t.name.replace(/[^A-Za-zÁÉÍÓÚÑáéíóúñ]/g, '').charAt(0) || '★'}
                </span>
              )}
              <span>
                <span className="block font-bold">{t.name}</span>
                {t.role && <span className="text-sm text-purple/65">{t.role}</span>}
              </span>
            </figcaption>
          </li>
        ))}
      </ul>

      <div className="mt-4 flex justify-center gap-2" aria-hidden>
        {testimonials.map((_, i) => (
          <span key={i} className={`h-2 rounded-full transition-all duration-300 ${i === active ? 'w-6 bg-purple' : 'w-2 bg-purple/30'}`} />
        ))}
      </div>
    </section>
  );
}
