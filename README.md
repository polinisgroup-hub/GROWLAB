# Grow Lab · Landing page

**Aprende. Crea. Automatiza. Crece.** by Natasha Polini

Next.js 14 (App Router) + Tailwind CSS + TypeScript. Se exporta como sitio estático (carpeta `out/`), así que se puede subir a Netlify, Vercel, Hostinger o cualquier hosting.

## Comandos

```bash
npm install
npm run dev      # desarrollo en http://localhost:3000
npm run build    # genera el sitio estático en /out
```

## Dónde se edita cada cosa (sin tocar el diseño)

| Qué quieres cambiar | Archivo |
|---|---|
| **Link de compra (Beacons)** y textos de los botones | `src/content/site.ts` |
| Textos de todas las secciones, **Todo lo que hay dentro del Lab** (logros, clases, carpetas, por dónde empezar), para quién es, bio de Natasha, **precio** y qué incluye la oferta | `src/content/landing.ts` |
| Testimonios: muro de capturas (en `public/testimonios/`) y burbujas de WhatsApp con el texto original | `src/content/testimonials.ts` |
| Preguntas frecuentes | `src/content/faqs.ts` |
| Tarjetas de bolsillo "Así se ve por dentro" (ejemplos de lo que Claude prepara) | arrays `CONTENT_DECK`, `FLOW_DECK` y `COPY_DECK` en `src/components/ui/pocket-assistant-cards.tsx` |
| Rueda del sistema (Canva, Instagram, Productos digitales, Beacons, ManyChat, Email) | `src/content/system.ts` + logos en `public/logos/` |

- **Comunidad / clases en vivo:** están en `offer.includes` con `enabled: false`. Cámbialos a `true` cuando estén confirmados.
- **Foto de Natasha:** está en `public/brand/natasha.webp`. Para cambiarla, reemplaza ese archivo (mismo nombre) o cambia `photo` en `founder` (`landing.ts`).
- **Precio:** `price`, `regularPrice` (tachado), `priceNote` y `accessNote` en `offer` (`landing.ts`).
- **Logos de la rueda:** en `public/logos/` (WebP 400×400). Para cambiar uno, reemplaza el archivo con el mismo nombre o cambia `image` en `system.ts`. `claude.webp` es el logo del centro.

## Estructura de la landing (funnel)

1. Hero · 2. Problema · 3. Todo lo que hay dentro del Lab (rueda + logros + ruta de clases + así se ve por dentro + lo que te llevas + por dónde empezar) · 4. Para quién es · 5. Natasha · 6. Testimonios · 7. Oferta · 8. FAQ + cierre

Incluye pantalla de carga con el trazado del logo (`src/components/ui/Preloader.tsx`) y fondo glow global en los colores de marca (`.glow-bg` en `globals.css`).

## Branding

Todo sale del **Manual de Marca Grow Lab v2.2** (Drive):

- Colores: morado `#23003F`, lavanda `#BCACCE`, naranja `#F94500`, mantequilla `#FFE7A0`, crema `#FFEED9`, naranja cálido `#FF9D21` (en `tailwind.config.ts`)
- Tipografías: Space Grotesk, DM Sans, Caveat y Space Mono (alojadas localmente vía `@fontsource`)
- Degradados Aura y capa de grano oficiales (en `src/app/globals.css`)
- Logo, isotipo flor y mascota en `public/brand/`, extraídos del manual. El logo solo cambia de color (crema/mantequilla sobre fondos oscuros), como indica el manual.

## Estructura

```
src/
  app/            layout, page, estilos globales, favicon
  content/        TODO el contenido editable
  components/
    ui/           Button, Eyebrow, Logo, Symbols, Workflow, Reveal…
    sections/     una sección por archivo (Hero, Problem, Modules, Offer, Faq…)
public/brand/     assets oficiales optimizados en WebP
.claude/skills/   skills ui-ux-pro-max instalados
```
