import type { Metadata, Viewport } from 'next';
import '@fontsource/space-grotesk/500.css';
import '@fontsource/space-grotesk/600.css';
import '@fontsource/space-grotesk/700.css';
import '@fontsource/dm-sans/400.css';
import '@fontsource/dm-sans/500.css';
import '@fontsource/dm-sans/700.css';
import '@fontsource/caveat/600.css';
import '@fontsource/space-mono/400.css';
import '@fontsource/space-mono/700.css';
import './globals.css';
import { site } from '@/content/site';

export const metadata: Metadata = {
  title: `Grow Lab · Deja de hacerlo todo sola · by ${site.creator}`,
  description: site.description,
  openGraph: {
    title: 'Grow Lab · Deja de hacerlo todo sola',
    description: site.description,
    type: 'website',
    locale: 'es_ES',
  },
};

export const viewport: Viewport = { themeColor: '#FFF9F2', width: 'device-width', initialScale: 1 };

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es" suppressHydrationWarning>
      <head>
        {/* si ya vio la pantalla de carga en esta sesión, no se vuelve a mostrar */}
        <script dangerouslySetInnerHTML={{ __html: "try{if(sessionStorage.getItem('gl-seen'))document.documentElement.classList.add('gl-seen')}catch(e){}" }} />
      </head>
      <body>
        <div className="glow-bg" aria-hidden><span className="g1" /><span className="g2" /><span className="g3" /><span className="g4" /><span className="g5" /></div>
        {children}
      </body>
    </html>
  );
}
