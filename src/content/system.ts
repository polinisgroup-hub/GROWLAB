/**
 * SISTEMA GROW LAB — rueda orbital de herramientas (sección "Qué vas a aprender").
 * ------------------------------------------------------------------
 * Logos: archivos en /public/logos/. Los actuales son PROVISIONALES:
 * reemplázalos por los oficiales con el mismo nombre, o cambia `image`.
 * Formato recomendado: cuadrado (mín. 160×160), PNG/SVG/WebP. Se recortan en círculo.
 */
import type { OrbitalImageWheelItem } from '@/components/ui/orbital-image-wheel';

export type SystemItem = OrbitalImageWheelItem & { text: string };

export const systemTitle = 'Claude en el centro. Tus herramientas alrededor.';

export const systemItems: SystemItem[] = [
  { id: 'canva', label: 'Canva', alt: 'Logo de Canva', image: '/logos/canva.svg', text: 'Diseños con tu marca, en minutos.' },
  { id: 'instagram', label: 'Instagram', alt: 'Logo de Instagram', image: '/logos/instagram.svg', text: 'Contenido con estrategia y un plan de mejora.' },
  { id: 'productos', label: 'Productos digitales', alt: 'Productos digitales', image: '/logos/productos-digitales.svg', text: 'De una idea a algo que puedes vender.' },
  { id: 'beacons', label: 'Beacons', alt: 'Logo de Beacons', image: '/logos/beacons.svg', text: 'Tu link en bio convertido en una página que vende.' },
  { id: 'manychat', label: 'ManyChat', alt: 'Logo de ManyChat', image: '/logos/manychat.svg', text: 'Comentarios y DMs que se responden solos.' },
  { id: 'email', label: 'Email', alt: 'Email marketing', image: '/logos/email.svg', text: 'Secuencias y newsletters que trabajan por ti.' },
];
