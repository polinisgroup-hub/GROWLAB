/**
 * TESTIMONIOS
 * ------------------------------------------------------------------
 * Reemplaza los placeholders por testimonios reales.
 * - photo:   ruta en /public (ej. '/testimonios/maria.jpg'). Si falta, se muestra la inicial.
 * - result:  resultado concreto en pocas palabras (sin inventar cifras de ingresos).
 * - tag:     etiqueta opcional del programa (ej. 'Grow Lab', 'Taller Canva + Claude').
 * Mientras `placeholder` sea true, la tarjeta muestra el aviso "Ejemplo".
 */
export type Testimonial = {
  name: string;
  role?: string;
  result?: string;
  quote: string;
  photo?: string;
  tag?: string;
  placeholder?: boolean;
};

export const testimonials: Testimonial[] = [
  {
    name: '[NOMBRE]',
    role: '[A QUÉ SE DEDICA]',
    result: '[RESULTADO]',
    quote: 'Antes tardaba horas creando contenido y ahora tengo un sistema mucho más claro.',
    tag: 'Grow Lab',
    placeholder: true,
  },
  {
    name: '[NOMBRE]',
    role: '[A QUÉ SE DEDICA]',
    result: '[RESULTADO]',
    quote: 'Por primera vez siento que estoy utilizando la IA para algo más que hacer preguntas.',
    tag: 'Grow Lab',
    placeholder: true,
  },
  {
    name: '[NOMBRE]',
    role: '[A QUÉ SE DEDICA]',
    result: '[RESULTADO]',
    quote: 'Pude organizar mis ideas y convertirlas en un producto digital.',
    tag: 'Grow Lab',
    placeholder: true,
  },
];
