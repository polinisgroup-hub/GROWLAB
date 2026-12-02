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
| Textos de todas las secciones, lista de clases, para quién es, bio de Natasha, **precio** y qué incluye la oferta | `src/content/landing.ts` |
| Testimonios (foto, nombre, resultado, texto, etiqueta) | `src/content/testimonials.ts` |
| Preguntas frecuentes | `src/content/faqs.ts` |
| Rueda del sistema (Canva, Instagram, Productos digitales, Beacons, ManyChat, Email) | `src/content/system.ts` + logos en `public/logos/` |

- **Comunidad / clases en vivo:** están en `offer.includes` con `enabled: false`. Cámbialos a `true` cuando estén confirmados.
- **Foto de Natasha:** guárdala en `public/` (ej. `public/natasha.jpg`) y pon `photo: '/natasha.jpg'` en `founder` (`landing.ts`).
- **Logos de la rueda:** los de `public/logos/` son provisionales. Reemplázalos por los oficiales con el mismo nombre de archivo (o cambia `image` en `system.ts`). Formato cuadrado, mínimo 160×160 px.
- **Testimonios reales:** reemplaza los placeholders y quita `placeholder: true`.

## Estructura de la landing (funnel)

1. Hero · 2. Problema · 3. Qué vas a aprender · 4. Para quién es · 5. Natasha · 6. Testimonios · 7. Oferta · 8. FAQ + cierre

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
