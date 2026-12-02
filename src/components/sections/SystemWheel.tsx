'use client';
import { useCallback, useEffect, useRef, useState } from 'react';
import OrbitalImageWheel from '@/components/ui/orbital-image-wheel';
import { systemItems } from '@/content/system';
import { Asterisk } from '../ui/Symbols';

const ITEM = 80; // tamaño de cada logo (igual que en el componente)

const norm = (a: number) => ((a % 360) + 360) % 360;
const dist = (a: number) => { const d = norm(a); return Math.min(d, 360 - d); };

/**
 * Rueda orbital con las herramientas del sistema y Claude en el centro.
 * - El radio se adapta al ancho disponible (móvil ↔ desktop).
 * - Debajo muestra qué haces con la herramienta que está arriba.
 */
export function SystemWheel() {
  const wrap = useRef<HTMLDivElement>(null);
  const [radius, setRadius] = useState(150);
  const [rotation, setRotation] = useState(0);

  useEffect(() => {
    const el = wrap.current;
    if (!el) return;
    const ro = new ResizeObserver(([e]) => {
      const w = e.contentRect.width;
      // radio mínimo para que los logos no se monten según cuántos haya
      const minR = Math.ceil((systemItems.length * (ITEM + 8)) / (2 * Math.PI));
      setRadius(Math.max(minR, Math.min(175, Math.floor((w - ITEM) / 2) - 6)));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  const onRotation = useCallback((r: number) => setRotation(r), []);

  const step = 360 / systemItems.length;
  let active = 0;
  systemItems.forEach((_, i) => { if (dist(i * step + rotation) < dist(active * step + rotation)) active = i; });
  const current = systemItems[active];
  const centerSize = Math.round(radius * 0.95);

  return (
    <div ref={wrap} className="flex w-full flex-col items-center">
      <div className="relative isolate">
        {/* anillo de órbita */}
        <div aria-hidden className="pointer-events-none absolute rounded-full border-2 border-dashed border-purple/15"
          style={{ inset: ITEM / 2 }} />
        {/* centro: Claude */}
        <div aria-hidden className="pointer-events-none absolute left-1/2 top-1/2 flex -translate-x-1/2 -translate-y-1/2 flex-col items-center justify-center rounded-full bg-white/70 text-center shadow-[0_30px_70px_-30px_rgba(35,0,63,.55)] ring-1 ring-purple/10 backdrop-blur-md"
          style={{ width: centerSize, height: centerSize }}>
          <span className="grid h-12 w-12 place-items-center rounded-full bg-orange text-purple sm:h-14 sm:w-14">
            <Asterisk className="h-6 w-6 sm:h-7 sm:w-7" />
          </span>
          <span className="mt-2 font-display text-lg font-bold sm:text-xl">Claude</span>
          <span className="font-mono text-[10px] font-bold uppercase tracking-[0.12em] text-purple/55">tu equipo</span>
        </div>

        <OrbitalImageWheel
          items={systemItems}
          radius={radius}
          autoRotate
          autoRotateSpeed={9}
          snap
          onRotationChange={onRotation}
          className="isolate touch-pan-y [&>button]:bg-white [&>button]:ring-4 [&>button]:ring-white/80"
        />
      </div>

      <div className="mt-6 min-h-[64px] text-center" aria-hidden>
        <p className="font-display text-xl font-bold">{current.label}</p>
        <p className="mt-1 text-[15px] text-purple/70">{current.text}</p>
      </div>
      <p className="mt-2 font-mono text-[10px] uppercase tracking-[0.12em] text-purple/45">Desliza para girar</p>
    </div>
  );
}
