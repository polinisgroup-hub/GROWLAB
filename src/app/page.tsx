import { Navbar } from '@/components/sections/Navbar';
import { Hero } from '@/components/sections/Hero';
import { Problem } from '@/components/sections/Problem';
import { Possibility } from '@/components/sections/Possibility';
import { Pillars } from '@/components/sections/Pillars';
import { Modules } from '@/components/sections/Modules';
import { BuildSystems } from '@/components/sections/BuildSystems';
import { ForWho } from '@/components/sections/ForWho';
import { Difference } from '@/components/sections/Difference';
import { Platform } from '@/components/sections/Platform';
import { LabUpdates } from '@/components/sections/LabUpdates';
import { Includes } from '@/components/sections/Includes';
import { Natasha } from '@/components/sections/Natasha';
import { Testimonials } from '@/components/sections/Testimonials';
import { Offer } from '@/components/sections/Offer';
import { Faq } from '@/components/sections/Faq';
import { FinalCta } from '@/components/sections/FinalCta';
import { Footer } from '@/components/sections/Footer';
import { MobileStickyCta } from '@/components/sections/MobileStickyCta';
import { RevealRoot } from '@/components/ui/Reveal';

export default function Home() {
  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[60] focus:rounded-full focus:bg-butter focus:px-4 focus:py-2 focus:text-purple">
        Saltar al contenido
      </a>
      <Navbar />
      <main id="main">
        <Hero />
        <Problem />
        <Possibility />
        <Pillars />
        <Modules />
        <BuildSystems />
        <ForWho />
        <Difference />
        <Platform />
        <LabUpdates />
        <Includes />
        <Natasha />
        <Testimonials />
        <Offer />
        <Faq />
        <FinalCta />
      </main>
      <Footer />
      <MobileStickyCta />
      <RevealRoot />
    </>
  );
}
