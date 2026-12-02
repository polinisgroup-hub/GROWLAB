import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { Problem } from '@/components/sections/Problem';
import { Lab } from '@/components/sections/Lab';
import { ForYou } from '@/components/sections/ForYou';
import { Founder } from '@/components/sections/Founder';
import { Testimonials } from '@/components/sections/Testimonials';
import { Offer } from '@/components/sections/Offer';
import { Faq } from '@/components/sections/Faq';
import { Closing } from '@/components/sections/Closing';
import { Footer } from '@/components/sections/Footer';
import { MobileStickyCta } from '@/components/sections/MobileStickyCta';
import { RevealRoot } from '@/components/ui/Reveal';
import { Preloader } from '@/components/ui/Preloader';

/**
 * Funnel: Qué es → Qué me ayuda a hacer → Es para mí → Quién es Natasha → Resultados → Precio → Comprar.
 */
export default function Home() {
  return (
    <>
      <Preloader />
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-butter focus:px-4 focus:py-2 focus:text-purple">
        Saltar al contenido
      </a>
      <Navbar />
      <main id="main">
        <Hero />          {/* 01 */}
        <Problem />       {/* 02 */}
        <Lab />           {/* 03 · Todo lo que hay dentro del Lab */}
        <ForYou />        {/* 04 */}
        <Founder />       {/* 05 */}
        <Testimonials />  {/* 06 */}
        <Offer />         {/* 07 */}
        <Faq />           {/* 08 */}
        <Closing />
      </main>
      <Footer />
      <MobileStickyCta />
      <RevealRoot />
    </>
  );
}
