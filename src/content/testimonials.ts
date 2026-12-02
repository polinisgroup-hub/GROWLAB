/**
 * TESTIMONIOS — muro de mensajes reales del Taller Canva + Claude
 * ------------------------------------------------------------------
 * Dos tipos de elemento:
 *  - 'captura': imagen en /public/testimonios/ (capturas de WhatsApp de la landing del taller)
 *  - 'chat':    burbuja de WhatsApp dibujada en la página con el texto original
 *               (se usa para capturas nuevas; no se muestran números de teléfono)
 * Para agregar uno: añade un objeto al array. El orden se reparte solo en las columnas.
 */

export type ChatTestimonial = {
  type: 'chat';
  name?: string;
  /** color del nombre, como en los grupos de WhatsApp */
  color?: string;
  /** mensaje al que responde (opcional) */
  replyTo?: { author: string; text: string };
  text: string;
  time: string;
  reaction?: string;
};

export type ImageTestimonial = {
  type: 'captura';
  src: string;
  alt: string;
  w: number;
  h: number;
};

export type WallItem = ChatTestimonial | ImageTestimonial;

export const testimonialsHeadingSub = 'Mensajes reales de alumnas del Taller Canva + Claude.';

const PREGUNTA = { author: 'Tú', text: 'Y queremos leerlas 👀👇🏻 ¿Qué les pareció el taller? ¿Qué fue lo que más les…' };

export const testimonialWall: WallItem[] = [
  {
    type: 'chat',
    name: '~ Albani Barrios',
    color: '#C2185B',
    replyTo: PREGUNTA,
    text: 'Que no se guardaron nadaaa!! 🥹 De verdad nos enseñaron todo paso a paso y aprendí muchísimo, era lo que estaba necesitando para escalar mi contenido y que se vea más profesional 😍 En lo particular siempre me ha encantado el diseño y todo lo que implique, así que yo quedé fascinada 🤩🤩. Gracias por todo!! 💕💕',
    time: '9:31 AM',
  },
  { type: 'captura', src: '/testimonios/captura-03.webp', w: 403, h: 378, alt: 'Yurianny Alfonzo: “Linda, quiero darte las gracias por todo ese conocimiento que nos diste: al fin logré crear mi branding”, con la foto de su nueva marca.' },
  { type: 'captura', src: '/testimonios/captura-08.webp', w: 431, h: 331, alt: 'Cima Financial Legacy: cuenta que el taller le dio la oportunidad de generar ingresos desde casa con su creatividad y que está ansiosa por aprender a monetizar lo aprendido.' },
  {
    type: 'chat',
    name: '~ Jeniffer',
    color: '#D81B60',
    replyTo: { author: 'Tú', text: 'Holaaa holaaa! GRACIAS por acompañarnos ayer y llegar hasta el final del taller! 🤍🥳✨' },
    text: 'Súper agradecida con ustedes por su profesionalismo, su dedicación y sobre todo por su tiempo invertido en la clase de ayer. Realmente aprendí muchísimo y definitivamente será un antes y un después de esa clase tan productiva. Mil gracias chicas 🙏🏻❤️🌷',
    time: '10:43 AM',
  },
  { type: 'captura', src: '/testimonios/captura-14.webp', w: 347, h: 435, alt: 'Kiarelys: el taller la llenó de inspiración; ya creó contenido para el negocio de su padre y lo publicará en una página real.' },
  { type: 'captura', src: '/testimonios/captura-06.webp', w: 520, h: 924, alt: 'Testimonios de Anny Patricia y Mary (Ecuador): “Me ha ayudado a ahorrar tiempo a la hora de crear y la confianza de que todo queda profesional”.' },
  {
    type: 'chat',
    name: 'Diana Moreno Rojas',
    color: '#2E7D32',
    text: 'Chicas, gracias. ¡Amé esta experiencia! Súper feliz de haberlas encontrado y unirme a esta comunidad tan bella ❤️❤️ Emocionadísima por poner en práctica todos los conocimientos de hoy y seguir aprendiendo con ustedes 🤓❤️🙏🏼',
    time: '9:53 PM',
    reaction: '❤️',
  },
  { type: 'captura', src: '/testimonios/captura-12.webp', w: 463, h: 390, alt: 'Sylvia: súper agradecida y fascinada con todo lo que se puede crear; despertaron sus ganas de aprender más.' },
  { type: 'captura', src: '/testimonios/captura-02.webp', w: 359, h: 406, alt: 'Avila: agradecida por la paciencia y las ganas de enseñar; ya está poniendo en práctica todo lo aprendido.' },
  {
    type: 'chat',
    name: 'Cherli Peralta',
    color: '#A0522D',
    replyTo: PREGUNTA,
    text: 'Quiero darles las gracias porque en realidad sacan todo lo que tienen en su corazón ❤️ y en su conocimiento, y lo más valioso es el tiempo que nos dan. ¡Eso vale oro 💌, vale mucho más de lo que pagamos! Dios las bendiga enormemente, hermosas mentoras 💌',
    time: '11:25 AM',
    reaction: '❤️ 2',
  },
  { type: 'captura', src: '/testimonios/captura-15.webp', w: 409, h: 289, alt: 'Neslie: “Me encantó mucho el taller. Estoy sorprendida por cómo explicaron todo; definitivamente recomendaría este curso”.' },
  { type: 'captura', src: '/testimonios/captura-10.webp', w: 391, h: 313, alt: 'Franquicia IA: aprendió muchísimo y aplicó herramientas nuevas que no conocía.' },
  {
    type: 'chat',
    name: '~ jennyrodriguez',
    color: '#BF360C',
    replyTo: PREGUNTA,
    text: 'Buenos días chicas, Linda y Natasha, gracias infinitas por dedicarnos tiempo valioso. Aunque no pude ver toda la clase, estoy esperando la grabación para repetirla, pero lo que vi realmente fue excelente. Millón gracias 🙏🏽🫶🏽🌹',
    time: '10:40 AM',
  },
  { type: 'captura', src: '/testimonios/captura-16.webp', w: 520, h: 924, alt: 'Testimonios de Jacky, Ruddy Molina y Pierina: “Fue un taller muy amplio, la información es bien clara” y “Me pareció un taller muy nutrido”.' },
  { type: 'captura', src: '/testimonios/captura-13.webp', w: 425, h: 259, alt: 'María: agradecida; cuenta que tiene más de 60 años y que hoy hay que actualizarse para no quedarse atrás.' },
  {
    type: 'chat',
    text: 'La clase estuvo top, ¡te la volaste! 🫶🏼❤️',
    time: '',
  },
  { type: 'captura', src: '/testimonios/captura-01.webp', w: 369, h: 243, alt: 'Aranza Valero: era nueva en el tema y aprendió muchas cosas; solo le queda ponerlas en práctica.' },
  { type: 'captura', src: '/testimonios/captura-05.webp', w: 284, h: 345, alt: 'Alumna que conoció a Linda por TikTok: el taller le quitó la falsa creencia de que estudiar diseño no era para ella.' },
  {
    type: 'chat',
    name: 'Jeny (taller canva)',
    color: '#C62828',
    text: 'Buenos días a todos. Mil gracias por toda la entrega y apoyo… Aunque no pude estar activa en la clase por mi trabajo, fue súper productiva…',
    time: '11:22 AM',
    reaction: '❤️',
  },
  { type: 'captura', src: '/testimonios/captura-07.webp', w: 242, h: 467, alt: 'Alumna retomando la primera clase y haciendo las tareas: un diseño de marca para una familiar que está emprendiendo.' },
  { type: 'captura', src: '/testimonios/captura-09.webp', w: 380, h: 158, alt: 'Digitalbyyemilmarketing: “Muchísimas gracias por las clases, aprendí muchísimo. Muchas técnicas que ni sabía que se podían hacer”.' },
  { type: 'captura', src: '/testimonios/captura-11.webp', w: 340, h: 170, alt: 'Maredith Sanz: “Excelente taller, chicas, las felicito. Muchas gracias por compartir estos métodos de aprendizaje”.' },
];
