'use client';
import dynamic from 'next/dynamic';
import { useEffect, useRef, useState } from 'react';

/**
 * Carga las tarjetas de bolsillo (y su librería de animación, framer-motion)
 * solo cuando la persona se acerca a esa parte de la página.
 * Así el JavaScript inicial es mucho más liviano.
 */
const PocketAssistantCards = dynamic(() => import('@/components/ui/pocket-assistant-cards'), {
  ssr: false,
  loading: () => <div className="h-[500px] md:h-[440px]" aria-hidden />,
});

export function LazyPocketCards() {
  const ref = useRef<HTMLDivElement>(null);
  const [show, setShow] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el || !('IntersectionObserver' in window)) { setShow(true); return; }
    const io = new IntersectionObserver(([e]) => { if (e.isIntersecting) { setShow(true); io.disconnect(); } }, { rootMargin: '700px 0px' });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <div ref={ref} className="max-md:-mx-4 max-md:w-[calc(100%+2rem)] sm:max-md:-mx-6 sm:max-md:w-[calc(100%+3rem)]">
      {show ? <PocketAssistantCards autoPeek className="!max-w-[960px] !py-0" /> : <div className="h-[500px] md:h-[440px]" aria-hidden />}
    </div>
  );
}
