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
| Precio, forma de pago, **link de checkout de Beacons**, textos de CTA | `src/content/site.ts` |
| Rutas y módulos (agregar una clase nueva) | `src/content/modules.ts` |
| **Nuevo en el Lab** (se actualiza cada mes) | `src/content/lab-updates.ts` |
| Preguntas frecuentes | `src/content/faqs.ts` |
| Testimonios (la sección aparece sola cuando hay al menos uno) | `src/content/testimonials.ts` |
| Problema, pilares, sistemas, para quién es, qué incluye, bio de Natasha | `src/content/sections.ts` |

### Agregar una clase nueva
Añade un objeto al array `modules` con su `route` (`aprende`, `crea`, `automatiza` o `crece`). La numeración, el color de la ruta, el contador de la biblioteca y el acordeón se generan solos. Usa `isNew: true` para mostrar la etiqueta NEW CLASS.

### Qué incluye: comunidad, clases en vivo, sesiones y grabaciones
Están en `includes` (`src/content/sections.ts`) con `confirmed: false`, así que no se muestran. Cámbialos a `true` cuando estén confirmados.

### Foto de Natasha
Guarda la foto en `public/` (ej. `public/natasha.jpg`) y pon `photo: '/natasha.jpg'` en `natasha` (`src/content/sections.ts`). Mientras sea `null` se muestra un marco con la mascota.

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
