/** PREGUNTAS FRECUENTES — agrega o edita objetos y el acordeón se actualiza solo. */
export type Faq = { q: string; a: string[] };

export const faqs: Faq[] = [
  {
    q: '¿Necesito experiencia con Claude?',
    a: ['No. Empezamos desde una base sencilla y después avanzamos hacia sistemas más completos.'],
  },
  {
    q: '¿Necesito tener un negocio?',
    a: ['Es recomendable tener al menos una marca, habilidad, servicio, producto o idea que quieras desarrollar.'],
  },
  {
    q: '¿Es solamente para creadoras de contenido?',
    a: ['No. Grow Lab también está pensado para marcas personales, freelancers, profesionales y pequeños negocios.'],
  },
  {
    q: '¿Tengo que utilizar todas las herramientas?',
    a: ['No. Puedes implementar solamente las que tengan sentido para tu negocio.'],
  },
  {
    q: '¿Necesito Canva?',
    a: ['Para las clases específicas de diseño utilizaremos Canva.'],
  },
  {
    q: '¿Necesito ManyChat?',
    a: ['Solo para implementar las automatizaciones enseñadas en ese módulo.'],
  },
  {
    q: '¿Necesito Beacons?',
    a: ['No para aprovechar todo Grow Lab. Beacons se utiliza específicamente dentro del módulo correspondiente.'],
  },
  {
    q: '¿Claude controla directamente mi WhatsApp?',
    a: [
      'No. Claude te ayuda a crear estrategias, respuestas, conversaciones y procesos. La ejecución dentro de WhatsApp dependerá de las herramientas que utilices.',
    ],
  },
  {
    q: '¿Grow Lab se actualiza?',
    a: ['Sí. La idea de Grow Lab es evolucionar junto con las herramientas y añadir nuevas implementaciones, clases y recursos.'],
  },
  {
    q: '¿Esto es un curso de prompts?',
    a: [
      'No.',
      'Los prompts son solamente una parte. El objetivo es aprender a construir sistemas que puedas utilizar dentro de tu negocio.',
    ],
  },
];
