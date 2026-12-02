'use client';
import { useEffect, useState } from 'react';
import { Menu, X } from 'lucide-react';
import { nav, site } from '@/content/site';
import { Logo } from '../ui/Logo';
import { Button } from '../ui/Button';

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const on = () => setScrolled(window.scrollY > 24);
    on();
    window.addEventListener('scroll', on, { passive: true });
    return () => window.removeEventListener('scroll', on);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled || open ? 'border-b border-purple/10 bg-[#FFF9F2]/80 backdrop-blur-xl' : 'bg-transparent'
      }`}
    >
      <div className="container-page flex h-[68px] items-center justify-between gap-4 lg:h-[76px]">
        <a href="#inicio" aria-label="Grow Lab, ir al inicio" className="shrink-0">
          <Logo tone="morado" className="h-8 w-auto lg:h-9" />
        </a>

        <nav aria-label="Principal" className="hidden lg:block">
          <ul className="flex items-center gap-8">
            {nav.map((l) => (
              <li key={l.href}>
                <a href={l.href} className="text-[15px] font-medium text-purple/75 transition-colors hover:text-orange">
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="flex items-center gap-2">
          <Button size="md" arrow={false} className="!px-4 text-[12px] sm:!px-5 sm:text-[13px]">
            <span className="sm:hidden">Entrar</span>
            <span className="hidden sm:inline">{site.cta.nav}</span>
          </Button>
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-full border-2 border-purple/15 lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? 'Cerrar menú' : 'Abrir menú'}
            onClick={() => setOpen((v) => !v)}
          >
            {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div id="mobile-menu" hidden={!open} className="h-[calc(100dvh-68px)] border-t border-purple/10 bg-[#FFF9F2] lg:hidden">
        <nav aria-label="Móvil" className="container-page flex h-full flex-col justify-between py-8">
          <ul className="flex flex-col gap-1">
            {nav.map((l, i) => (
              <li key={l.href}>
                <a
                  href={l.href}
                  onClick={() => setOpen(false)}
                  className="flex items-baseline gap-4 border-b border-purple/10 py-4 font-display text-3xl font-bold"
                >
                  <span className="font-mono text-xs text-orange">0{i + 1}</span>
                  {l.label}
                </a>
              </li>
            ))}
          </ul>
          <p className="font-mono text-xs uppercase tracking-[0.14em] text-purple/60">{site.sloganText}</p>
        </nav>
      </div>
    </header>
  );
}
