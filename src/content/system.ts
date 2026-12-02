/**
 * SISTEMA GROW LAB — rueda orbital de herramientas (sección "Qué vas a aprender").
 * ------------------------------------------------------------------
 * Logos en /public/logos/. Formato cuadrado (mín. 160×160), se recortan en círculo.
 * Oficiales: canva, instagram, facebook, meta, whatsapp, chatgpt, beacons, manychat, google-calendar (.webp) · claude.webp va en el centro
 * PROVISIONALES (reemplazar): productos-digitales, email (.svg)
 */
import type { OrbitalImageWheelItem } from '@/components/ui/orbital-image-wheel';

export type SystemItem = OrbitalImageWheelItem & { text: string };

export const systemTitle = 'Claude en el centro. Tus herramientas alrededor.';

export const systemItems: SystemItem[] = [
  { id: 'canva', label: 'Canva', alt: 'Logo de Canva', image: '/logos/canva.webp', text: 'Diseños con tu marca, en minutos.' },
  { id: 'instagram', label: 'Instagram', alt: 'Logo de Instagram', image: '/logos/instagram.webp', text: 'Contenido con estrategia y un plan de mejora.' },
  { id: 'productos', label: 'Productos digitales', alt: 'Productos digitales', image: '/logos/productos-digitales.svg', text: 'De una idea a algo que puedes vender.' },
  { id: 'calendar', label: 'Google Calendar', alt: 'Logo de Google Calendar', image: '/logos/google-calendar.webp', text: 'Tu semana organizada: prioridades, agenda y bloques de trabajo.' },
  { id: 'whatsapp', label: 'WhatsApp', alt: 'Logo de WhatsApp', image: '/logos/whatsapp.webp', text: 'Mensajes, follow-ups y respuestas a objeciones.' },
  { id: 'beacons', label: 'Beacons', alt: 'Logo de Beacons', image: '/logos/beacons.webp', text: 'Tu link en bio convertido en una página que vende.' },
  { id: 'facebook', label: 'Facebook', alt: 'Logo de Facebook', image: '/logos/facebook.webp', text: 'Tu contenido, aprovechado también en Facebook.' },
  { id: 'manychat', label: 'ManyChat', alt: 'Logo de ManyChat', image: '/logos/manychat.webp', text: 'Comentarios y DMs que se responden solos.' },
  { id: 'meta', label: 'Meta', alt: 'Logo de Meta', image: '/logos/meta.webp', text: 'Instagram, Facebook y WhatsApp trabajando juntos.' },
  { id: 'chatgpt', label: 'ChatGPT', alt: 'Logo de ChatGPT', image: '/logos/chatgpt.webp', text: 'Si ya lo usas, aprende a sacarle más provecho junto a Claude.' },
  { id: 'email', label: 'Email', alt: 'Email marketing', image: '/logos/email.svg', text: 'Secuencias y newsletters que trabajan por ti.' },
];
