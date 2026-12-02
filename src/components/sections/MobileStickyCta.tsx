'use client';
import { useEffect, useRef, useState } from 'react';
import { site } from '@/content/site';
import { Button } from '../ui/Button';

/** CTA fijo en móvil: aparece tras el hero y se oculta cuando la oferta o el cierre están en pantalla. */
export function MobileStickyCta() {
  const [show, setShow] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => { ref.current?.toggleAttribute('inert', !show); }, [show]);
  useEffect(() => {
    const hero = document.getElementById('inicio');
    const hide = ['oferta', 'cierre'].map((id) => document.getElementById(id)).filter(Boolean) as HTMLElement[];
    const visible = new Set<string>();
    let pastHero = false;
    const update = () => setShow(pastHero && visible.size === 0);
    const io = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.target === hero) pastHero = !e.isIntersecting && e.boundingClientRect.top < 0;
        else if (e.isIntersecting) visible.add(e.target.id); else visible.delete(e.target.id);
      });
      update();
    });
    if (hero) io.observe(hero);
    hide.forEach((h) => io.observe(h));
    return () => io.disconnect();
  }, []);

  return (
    <div
      aria-hidden={!show}
      ref={ref}
      className={`fixed inset-x-0 bottom-0 z-40 border-t border-purple/10 bg-[#FFF9F2]/85 px-4 pb-[max(12px,env(safe-area-inset-bottom))] pt-3 backdrop-blur-xl transition-transform duration-300 lg:hidden ${show ? 'translate-y-0' : 'translate-y-full'}`}
    >
      <Button size="lg" className="w-full">{site.cta.primary}</Button>
    </div>
  );
}
