import { nav, site } from '@/content/site';
import { Logo } from '../ui/Logo';

export function Footer() {
  return (
    <footer className="border-t border-cream/10 bg-purple-950 pb-28 pt-12 lg:pb-12">
      <div className="container-page flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
        <div>
          <Logo tone="crema" className="h-9 w-auto" />
          <p className="mt-3 font-mono text-xs uppercase tracking-[0.14em] text-cream/60">{site.sloganText}</p>
        </div>
        <nav aria-label="Pie de página">
          <ul className="flex flex-wrap gap-x-6 gap-y-2 text-sm text-cream/70">
            {nav.map((l) => <li key={l.href}><a className="hover:text-butter" href={l.href}>{l.label}</a></li>)}
          </ul>
        </nav>
        <p className="text-sm text-cream/55">© {new Date().getFullYear()} Grow Lab · by {site.creator}</p>
      </div>
    </footer>
  );
}
