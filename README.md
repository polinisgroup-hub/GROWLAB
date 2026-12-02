# GrowLab — Web 3D

Landing page 3D de una sola página (sin build) para GrowLab, laboratorio de crecimiento.

- **3D:** Three.js r160 (incluido en `vendor/`, sin CDN). 12.000 partículas (4.500 en móvil) que, al hacer scroll, se transforman entre 5 formas: núcleo → caos → espiral de crecimiento → gráfico de barras → planta.
- **Diseño:** generado con el skill `ui-ux-pro-max` (patrón *Scroll-Triggered Storytelling*, estilo Dark Mode + 3D, tipografía Space Grotesk / DM Sans).
- **Accesibilidad y rendimiento:** respeta `prefers-reduced-motion`, fallback estático sin WebGL, pausa cuando la pestaña está oculta, píxel-ratio limitado en móvil.

## Ver en local

```bash
python3 -m http.server 8000
```

Abre http://localhost:8000

## Skills instalados (`.claude/skills/`)

Desde [nextlevelbuilder/ui-ux-pro-max-skill](https://github.com/nextlevelbuilder/ui-ux-pro-max-skill): `ui-ux-pro-max`, `design-system`, `design`, `brand`, `ui-styling`, `banner-design`, `slides`.
