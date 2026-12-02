import { closing } from '@/content/landing';
import { site } from '@/content/site';
import { Button } from '../ui/Button';
import { Logo } from '../ui/Logo';
import { Slogan } from '../ui/Slogan';
import { Sparkle } from '../ui/Symbols';

/** Cierre: fondo claro con brillo ámbar que sube desde abajo. */
export function Closing() {
  return (
    <section id="cierre" className="bg-amber-rise relative overflow-hidden pb-28 pt-24 sm:pb-36 sm:pt-32">
      <Sparkle className="absolute left-[12%] top-24 hidden h-8 w-8 animate-float text-purple-600/40 sm:block" />
      <div className="container-page relative text-center">
        <h2 className="reveal mx-auto max-w-4xl font-display text-[clamp(2.6rem,8.5vw,6rem)] font-bold leading-[0.92] tracking-[-0.045em]">
          No necesitas hacerlo todo <span className="text-orange">sola.</span>
        </h2>
        <p className="reveal mx-auto mt-6 max-w-xl text-xl text-purple/75">{closing.sub}</p>
        <div className="reveal mt-10 flex flex-col items-center gap-6">
          <Button size="xl" variant="dark" className="w-full sm:w-auto">{site.cta.final}</Button>
          <Slogan className="justify-center text-base sm:text-lg" />
          <Logo tone="morado" className="mt-8 h-14 w-auto sm:h-16" />
        </div>
      </div>
    </section>
  );
}
