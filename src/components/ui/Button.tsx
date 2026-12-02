import { ArrowRight } from 'lucide-react';
import { site } from '@/content/site';

type Variant = 'fire' | 'butter' | 'ghost' | 'dark';

const styles: Record<Variant, string> = {
  // Morado sobre naranja: contraste 5.1:1 (AA)
  fire: 'bg-aura-fire text-purple shadow-[0_12px_40px_-12px_rgba(249,69,0,.7)] hover:shadow-[0_18px_50px_-12px_rgba(249,69,0,.9)]',
  butter: 'bg-butter text-purple hover:bg-cream',
  ghost: 'border-2 border-purple/20 text-purple hover:border-orange hover:text-orange',
  dark: 'bg-purple text-cream hover:bg-purple-800',
};

type Props = {
  children?: React.ReactNode;
  href?: string;
  variant?: Variant;
  size?: 'md' | 'lg' | 'xl';
  arrow?: boolean;
  className?: string;
  external?: boolean;
};

/** CTA reutilizable. Sin `href` apunta al checkout de Beacons. */
export function Button({ children = site.cta.primary, href = site.checkoutUrl, variant = 'fire', size = 'lg', arrow = true, className = '', external }: Props) {
  const sizes = { md: 'min-h-[44px] px-5 text-[14px]', lg: 'min-h-[54px] px-5 text-[14px] sm:px-7 sm:text-[15px]', xl: 'min-h-[60px] px-5 text-[14px] sm:min-h-[64px] sm:px-9 sm:text-lg' };
  const isExternal = external ?? !href.startsWith('#');
  return (
    <a
      href={href}
      {...(isExternal ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
      className={`group inline-flex items-center justify-center gap-2.5 rounded-full font-display font-bold uppercase tracking-[0.04em] transition-all duration-300 ease-out hover:-translate-y-0.5 active:translate-y-0 ${sizes[size]} ${styles[variant]} ${className}`}
    >
      <span className="text-center sm:whitespace-nowrap">{children}</span>
      {arrow && <ArrowRight aria-hidden className="h-5 w-5 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />}
    </a>
  );
}
