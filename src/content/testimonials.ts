/**
 * TESTIMONIOS — mensajes reales de alumnas del taller
 * ------------------------------------------------------------------
 * Cada testimonio se dibuja como un mensaje de WhatsApp dentro de una tarjeta blanca
 * (texto nítido, sin capturas, sin logos y sin números de teléfono).
 * Para agregar uno: añade un objeto al array. El orden se reparte solo en las columnas.
 */

export type Testimonial = {
  name?: string;
  /** color del nombre, como en los grupos de WhatsApp */
  color?: string;
  /** mensaje al que responde (opcional) */
  replyTo?: { author: string; text: string };
  text: string;
  time?: string;
  reaction?: string;
};

export const testimonialsSection = {
  eyebrow: 'Testimonios',
  title: 'Ellas ya comenzaron a transformar su forma de crear.',
  subtitle: 'Mensajes reales de alumnas del taller.',
};

const PREGUNTA = { author: 'Tú', text: 'Y queremos leerlas 👀👇🏻 ¿Qué les pareció el taller? ¿Qué fue lo que más les…' };

export const testimonials: Testimonial[] = [
  {
    name: '~ Albani Barrios', color: '#C2185B', replyTo: PREGUNTA, time: '9:31 AM',
    text: 'Que no se guardaron nadaaa!! 🥹 De verdad nos enseñaron todo paso a paso y aprendí muchísimo, era lo que estaba necesitando para escalar mi contenido y que se vea más profesional 😍 En lo particular siempre me ha encantado el diseño y todo lo que implique, así que yo quedé fascinada 🤩🤩. Gracias por todo!! 💕💕',
  },
  {
    name: 'Anny Patricia', color: '#C2185B', time: '6:01 p. m.', reaction: '💜',
    text: 'A mí me ha dado todo, la verdad que es una inversión que no vale todo lo que aprendemos y podemos generar con él 💜',
  },
  {
    name: '~ Cima Financial Legacy', color: '#AD1457', time: '10:27 PM',
    text: 'Muy feliz 😊💞 tuve un par de derrames cerebrales el año pasado 😔 y me estoy recuperando, estoy mejor, pero no puedo manejar todavía. Así que la oportunidad de poder generar ingresos desde casa solo con mi creatividad me salvará mi vida económica en este momento 🥹🥹🙏🏻 Ansiosa porque llegue el viernes y aprender a monetizar lo aprendido. GRACIAS!!! 🥹🙏🏻💞',
  },
  {
    name: '~ Jeniffer', color: '#D81B60', time: '10:43 AM',
    replyTo: { author: 'Tú', text: 'Holaaa holaaa! GRACIAS por acompañarnos ayer y llegar hasta el final del taller! 🤍🥳✨' },
    text: 'Súper agradecida con ustedes por su profesionalismo, su dedicación y sobre todo por su tiempo invertido en la clase de ayer. Realmente aprendí muchísimo y definitivamente será un antes y un después de esa clase tan productiva. Mil gracias chicas 🙏🏻❤️🌷',
  },
  {
    name: '~ Kiarelys', color: '#6A1B9A', time: '12:46 AM',
    text: 'Estoy muy feliz con este taller, me ha llenado de inspo tras sentirme estancada mucho tiempo sin encontrar nada que me motivara y pusiera mi creatividad a volar. Hoy he aplicado lo aprendido en la clase 1 y 2, en el grupo de apoyo que tenemos con Adriana creo que las he vuelto loca mostrándoles todo lo que he creado gracias a Linda y Natty. En un ratito les muestro a ustedes. Este taller lo tome pensando en cómo ayudar a crecer el negocio de mi padre y en cómo formar el mío propio; los ejemplos que les mostraré serán publicados en unos días en una página real. De verdad les agradezco tanto por darnos de su conocimiento y su tiempo en estos tres días ❤️',
  },
  {
    name: 'Mary (Ecuador)', color: '#00796B', time: '6:05 p. m.', reaction: '💜',
    text: 'Me ha ayudado a ahorrar tiempo a la hora de crear y la confianza de que todo queda profesional, casi perfecto. Y saber que aún hay mucho por aprender me vuela la cabeza 🤯 y genera motivación y expectativas para no parar 🔥🔥🔥',
  },
  {
    name: 'Diana Moreno Rojas', color: '#2E7D32', time: '9:53 PM', reaction: '❤️',
    text: 'Chicas, gracias. ¡Amé esta experiencia! Súper feliz de haberlas encontrado y unirme a esta comunidad tan bella ❤️❤️ Emocionadísima por poner en práctica todos los conocimientos de hoy y seguir aprendiendo con ustedes 🤓❤️🙏🏼',
  },
  {
    name: '~ Sylvia', color: '#7B1FA2', time: '10:27 PM',
    text: 'Chicas, súper agradecida con estas clases, estuvieron súper. Yo quedé fascinada con todo lo que podemos crear en esta plataforma y súper agradecida con ustedes por brindarnos sus conocimientos; han despertado en mí estas ganas de aprender más y más acerca de Canva. Mil gracias y esperando con ansias la clase del viernes. Un abrazo, chicas, y que Dios las bendiga ❤️❤️',
  },
  {
    name: '~ Avila', color: '#C62828', time: '7:15 a. m.', reaction: '💜❤️ 3',
    text: 'Buen día chicas… agradecida totalmente con ustedes por su paciencia y ganas de enseñarnos, es mucha información la que estamos recibiendo; espero poder poner en práctica todo lo que aún estoy tratando de asimilar… Mil bendiciones y mil gracias por ayudarnos a entender cómo sacarle el máximo provecho a la aplicación… ¡Mil bendiciones! ☺️',
  },
  {
    name: 'Ruddy Molina', color: '#AD1457', time: '11:14 a. m.',
    text: '¡Hola a todas! Linda y Nathy, ¡qué clase tan espectacular nos regalaron ayer! Mil gracias por su tiempo, su energía y por enseñarnos a transformar nuestras ideas en diseños profesionales con tanta claridad y pasión. ¡Nos dejan súper motivadas para seguir creando! ✨🎨\nDios les pague 🙏🏻✨',
  },
  {
    name: 'Cherli Peralta', color: '#A0522D', replyTo: PREGUNTA, time: '11:25 AM', reaction: '❤️ 2',
    text: 'Quiero darles las gracias porque en realidad sacan todo lo que tienen en su corazón ❤️ y en su conocimiento, y lo más valioso es el tiempo que nos dan. ¡Eso vale oro 💌, vale mucho más de lo que pagamos! Dios las bendiga enormemente, hermosas mentoras 💌',
  },
  {
    name: '~ Neslie', color: '#2E7D32', time: '11:36 PM',
    text: 'Me encantó mucho el taller. Honestamente estoy sorprendida y muy contenta por cómo explicaron todo. Sí que nos dieron mucha información y muy agradecida por enseñarnos todo lo que aprendimos. Tenía miedo de comprarlo, pero definitivamente recomendaría este curso a otras personas. ¡Muchas gracias por todo! 🥹💜',
  },
  {
    name: '~ Yurianny Alfonzo', color: '#6A1B9A', time: '4:24 PM',
    text: 'Linda, quiero darte las gracias por todo ese conocimiento que nos diste: al fin logré crear mi branding 😍 Por acá les muestro una fotico.',
  },
  {
    name: '~ Franquicia IA', color: '#5D4037', time: '9:33 AM',
    text: '¡Estuvo súper todo! Realmente aprendí muchísimo y sintiendo que me ponía al día con la nueva tecnología 😅 Pues hice un curso de Operadora de computadora, imagínense, en 2003. Ahora todo está más avanzado, pero refresqué muchos principios que había aprendido antes y que también se usan en esta app… Me encantó 💞',
  },
  {
    name: '~ jennyrodriguez', color: '#BF360C', replyTo: PREGUNTA, time: '10:40 AM',
    text: 'Buenos días chicas, Linda y Natasha, gracias infinitas por dedicarnos tiempo valioso. Aunque no pude ver toda la clase, estoy esperando la grabación para repetirla, pero lo que vi realmente fue excelente. Millón gracias 🙏🏽🫶🏽🌹',
  },
  {
    time: '11:04 a. m.', reaction: '❤️',
    text: 'Fue un taller muy amplio porque es bien clara la información. Tenía muchas dudas sobre mi marca y sobre el producto digital. Fue una clase bella, ¡a mí me encantó!',
  },
  {
    name: '~ Maria', color: '#1565C0', time: '8:06 AM',
    text: 'Yo estoy agradecida con ustedes. Cuando haya aplicado estos conocimientos se los haré saber. Sin el mundo digital hoy en día… los de 60 y más tenemos que actualizarnos, si no nos quedamos atrás. Mis más sinceras bendiciones, niñas bellas y jóvenes, que sigan creciendo en este mundo digital. Fue un placer.',
  },
  {
    name: '~ aranza valero', color: '#5E35B1', time: '10:33 AM',
    text: 'Hola, buenos días chicas, muy contenta con el taller. Soy nueva en Next y no tengo mayor conocimiento, pero aprendí muchas cosas; solo es poner en práctica. Muy agradecida, Dios las bendiga grandemente, hermosas 😊',
  },
  {
    name: 'Pierina', color: '#2E7D32', reaction: '❤️',
    text: 'Me pareció un taller muy nutrido y con información necesaria para saber mejor el manejo de Claude junto a Canva. Me gustó aprender algo nuevo, definitivamente cumplió mis expectativas.',
  },
  {
    time: '', text: 'La clase estuvo top, ¡te la volaste! 🫶🏼❤️',
  },
  {
    color: '#00838F', time: '10:32 AM',
    text: 'Buenos días. Yo desde tempranito retomando la primera clase y haciendo cada una de las tareas encomendadas… y practicando en un diseño de marca de una familiar que recién está emprendiendo 🥰🥰',
  },
  {
    name: '~ Digitalbyyemilmarketing', color: '#00796B', time: '12:01 AM',
    text: 'Muchísimas gracias por las clases, aprendí muchísimo. Muchas técnicas que ni sabía que se podían hacer. Muchas felicidades chicas, me encantó 💞',
  },
  {
    name: '~ Maredith Sanz', color: '#2E7D32', time: '10:35 PM',
    text: 'Excelente taller chicas, las felicito. Muchas gracias por compartir estos métodos de aprendizaje. También muy agradecida porque ya puedo por lo menos las herramientas de Canva, cosas que no sabía. Estaba en cero nada.',
  },
  {
    name: 'Jeny', color: '#C62828', time: '11:22 AM', reaction: '❤️',
    text: 'Buenos días a todos. Mil gracias por toda la entrega y apoyo… Aunque no pude estar activa en la clase por mi trabajo, fue súper productiva…',
  },
];
