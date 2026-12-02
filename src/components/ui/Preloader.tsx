'use client';
import { useEffect, useState } from 'react';
import { LOGO_PATHS, LOGO_VIEWBOX } from './logoPaths';
import { site } from '@/content/site';

/**
 * Pantalla de carga: el logotipo "grow LAB" se dibuja con un trazo y luego se rellena.
 * - La animación es CSS pura (funciona antes de que cargue el JS).
 * - Se oculta cuando la página terminó de cargar (mínimo ~1.3 s para que se vea el trazo).
 * - Solo aparece la primera vez por sesión (las siguientes visitas abren directo).
 * - Si el JS fallara, se oculta sola a los 3.5 s.
 * - Con "reducir movimiento" aparece el logo relleno y se va rápido.
 */
export function Preloader() {
  const [done, setDone] = useState(false);
  const [gone, setGone] = useState(false);

  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const minTime = reduced ? 300 : 1300;
    const start = performance.now();
    const finish = () => {
      const wait = Math.max(0, minTime - (performance.now() - start));
      setTimeout(() => setDone(true), wait);
    };
    if (document.readyState === 'complete') finish();
    else window.addEventListener('load', finish, { once: true });
    const cap = setTimeout(() => setDone(true), 3000);
    return () => { window.removeEventListener('load', finish); clearTimeout(cap); };
  }, []);

  useEffect(() => {
    if (!done) return;
    try { sessionStorage.setItem('gl-seen', '1'); } catch {}
    const t = setTimeout(() => setGone(true), 450);
    return () => clearTimeout(t);
  }, [done]);

  if (gone) return null;

  return (
    <div className={`preloader ${done ? 'is-done' : ''}`} role="status" aria-live="polite" aria-label="Cargando Grow Lab">
      <svg viewBox={LOGO_VIEWBOX} className="preloader-logo" aria-hidden>
        <defs>
          <linearGradient id="pl-stroke" x1="0" x2="1" y1="0" y2="1">
            <stop offset="0" stopColor="#BCACCE" />
            <stop offset=".55" stopColor="#FF9D21" />
            <stop offset="1" stopColor="#F94500" />
          </linearGradient>
        </defs>
        {/* relleno: un solo trazado con evenodd para respetar los huecos de g, o, A, B */}
        <path className="preloader-fill" d={LOGO_PATHS.join('')} fillRule="evenodd" />
        {/* trazos: cada contorno se dibuja por separado */}
        {LOGO_PATHS.map((d, i) => (
          <path key={i} className="preloader-stroke" d={d} pathLength={1} style={{ ['--i' as string]: i }} />
        ))}
      </svg>
      <p className="preloader-slogan" aria-hidden>
        {site.slogan.map((w, i) => (
          <span key={w} style={{ ['--i' as string]: i }}>{w}</span>
        ))}
      </p>
    </div>
  );
}
