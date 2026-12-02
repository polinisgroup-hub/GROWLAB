import { ChevronDown } from 'lucide-react';
import { hero } from '@/content/landing';
import { Button } from '../ui/Button';
import { Eyebrow } from '../ui/Eyebrow';
import { Slogan } from '../ui/Slogan';
import { Sparkle } from '../ui/Symbols';
import { HeroVisual } from './HeroVisual';

export function Hero() {
  return (
    <section id="inicio" className="relative overflow-hidden pb-20 pt-28 sm:pt-32 lg:pb-28 lg:pt-36">

      <div className="container-page grid items-center gap-14 lg:grid-cols-[1.05fr_1fr] lg:gap-10">
        <div className="reveal flex min-w-0 flex-col items-start">
          <Eyebrow>{hero.eyebrow}</Eyebrow>
          <h1 className="h-display mt-6 text-balance">
            Deja de hacerlo todo{' '}
            <span className="relative inline-block text-orange">
              sola.
              <Sparkle className="absolute -right-6 -top-2 h-5 w-5 text-warm sm:-right-8 sm:h-7 sm:w-7" />
            </span>
          </h1>
          <p className="lead mt-6 max-w-xl text-pretty">{hero.sub}</p>
          <Slogan className="mt-7 text-base sm:text-lg" />

          <div className="mt-9 flex w-full flex-col gap-4 sm:w-auto sm:flex-row sm:items-center">
            <Button size="lg" className="w-full sm:w-auto" />
            <a href={hero.secondaryCta.href} className="group inline-flex min-h-[44px] items-center justify-center gap-2 whitespace-nowrap px-2 font-semibold text-purple/80 transition-colors hover:text-orange">
              {hero.secondaryCta.label}
              <ChevronDown aria-hidden className="h-4 w-4 transition-transform group-hover:translate-y-0.5" />
            </a>
          </div>
        </div>

        <HeroVisual />
      </div>
    </section>
  );
}
