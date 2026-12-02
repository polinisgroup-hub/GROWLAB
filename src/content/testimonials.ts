/**
 * TESTIMONIOS — la sección solo aparece cuando hay al menos uno.
 * Ejemplo:
 * { name: 'María G.', role: 'Coach de bienestar', quote: 'Ahora mi semana se organiza sola…', avatar: '/testimonios/maria.jpg' }
 */
export type Testimonial = {
  name: string;
  role?: string;
  quote: string;
  avatar?: string;
  /** resultado concreto opcional: "Lancé mi primer ebook en 2 semanas" */
  result?: string;
};

export const testimonials: Testimonial[] = [];
