/** PREGUNTAS FRECUENTES — agrega o edita objetos y el acordeón se actualiza solo. */
export type Faq = { q: string; a: string[] };

export const faqTitle = 'Antes de entrar…';

export const faqs: Faq[] = [
  { q: '¿Necesito saber usar Claude?', a: ['No. Puedes comenzar aunque todavía estés aprendiendo a utilizarlo.'] },
  {
    q: '¿Esto es solamente para creadoras de contenido?',
    a: ['No. Grow Lab también está pensado para marcas personales, prestadoras de servicios, freelancers y pequeños negocios.'],
  },
  {
    q: '¿Necesito tener un negocio?',
    a: ['Es recomendable tener una marca, habilidad, servicio, producto o idea que quieras desarrollar.'],
  },
  {
    q: '¿Necesito pagar Claude?',
    a: ['Algunas funciones avanzadas pueden depender del plan que tengas, pero muchas de las estrategias se pueden implementar desde niveles básicos.'],
  },
  { q: '¿Necesito Canva?', a: ['Para las clases relacionadas con diseño, sí utilizaremos Canva.'] },
  {
    q: '¿Necesito ManyChat o Beacons?',
    a: ['Solamente si quieres implementar específicamente esos sistemas.', 'No necesitas todas las herramientas para aprovechar Grow Lab.'],
  },
  {
    q: '¿Grow Lab se va a actualizar?',
    a: [
      'Sí.',
      'Grow Lab está pensado como un espacio vivo que irá incorporando nuevas clases y formas de utilizar Claude y otras herramientas digitales dentro de un negocio.',
    ],
  },
  { q: '¿Es un curso de prompts?', a: ['No.', 'Los prompts son herramientas. Grow Lab te enseña qué hacer con ellas.'] },
];
