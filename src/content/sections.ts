/**
 * TEXTOS Y LISTAS REUTILIZABLES DE LA LANDING
 * Edita aquí sin tocar componentes.
 */

export const heroChips = ['IA', 'Contenido', 'Canva', 'Automatización', 'Ventas', 'Productos digitales', 'Organización'];

/** Nodos del ecosistema del hero (alrededor de la emprendedora) */
export const heroEcosystem = [
  { label: 'Claude', icon: 'sparkles' },
  { label: 'Canva', icon: 'palette' },
  { label: 'Instagram', icon: 'instagram' },
  { label: 'Calendario', icon: 'calendar' },
  { label: 'Email', icon: 'mail' },
  { label: 'WhatsApp', icon: 'message' },
  { label: 'ManyChat', icon: 'bot' },
  { label: 'Beacons', icon: 'link' },
  { label: 'Productos digitales', icon: 'book' },
] as const;

export const problemThoughts = [
  '¿Qué publico hoy?',
  'Tengo que editar este Reel.',
  'Después mando el email.',
  'Se me olvidó hacer seguimiento.',
  'Tengo que organizar mi semana.',
  'Necesito crear el carrusel.',
  'Quiero actualizar mi Beacons.',
  'Todavía tengo que responder WhatsApp.',
  'Quiero sacar ese producto digital.',
  'Algún día voy a automatizar esto…',
];

export const claudeKnows = [
  'tu marca',
  'tu audiencia',
  'tu tono',
  'tus productos',
  'tus servicios',
  'tus procesos',
  'tus objetivos',
  'tu contenido',
  'tu manera de trabajar',
];

export const claudePrompts = [
  'Organízame esta semana.',
  'Dame mi calendario de contenido.',
  'Audita este Instagram.',
  'Convierte esto en un Reel.',
  'Prepárame estos emails.',
  'Organiza este lanzamiento.',
  'Crea la estructura de este producto.',
  'Ayúdame con este prospecto.',
  'Esta tarea la hago todas las semanas. ¿Cómo la sistematizamos?',
];

export const pillars = [
  {
    word: 'Aprende.',
    icon: 'bulb',
    text: 'Entiende las herramientas y descubre cómo utilizarlas realmente dentro de tu negocio.',
  },
  {
    word: 'Crea.',
    icon: 'pencil',
    text: 'Convierte tus ideas en contenido, videos, diseños, productos y activos digitales.',
  },
  {
    word: 'Automatiza.',
    icon: 'cursor',
    text: 'Deja de repetir manualmente tareas que pueden convertirse en sistemas.',
  },
  {
    word: 'Crece.',
    icon: 'flower',
    text: 'Usa el tiempo y los sistemas que construiste para mejorar tu contenido, tus ventas y tu negocio.',
  },
] as const;

export const buildSystems = [
  'Tu asistente en Claude',
  'Tu calendario organizado',
  'Tu sistema de contenido',
  'Tu sistema de edición',
  'Tu sistema visual',
  'Tu auditoría de Instagram',
  'Tu sistema de emails',
  'Tu Beacons optimizado',
  'Tus mensajes de WhatsApp',
  'Tus automatizaciones de ManyChat',
  'Tu producto digital',
  'Tus tareas delegadas',
  'Tu proceso de ventas',
  'Tu planificación de negocio',
];

export const forWho = [
  'Tienes una marca personal',
  'Tienes un negocio',
  'Vendes servicios',
  'Creas contenido',
  'Vendes productos',
  'Eres freelancer',
  'Eres mentora',
  'Eres creadora',
  'Eres profesional',
  'Trabajas sola o tienes un equipo pequeño',
  'Tienes demasiadas tareas',
  'Sabes que la IA puede ayudarte',
  'Pero todavía no sabes cómo integrarla realmente',
];

export const differences = [
  { no: 'Aprendí Claude.', yes: 'Tengo un asistente que conoce mi negocio.' },
  { no: 'Aprendí Canva.', yes: 'Puedo crear diseños alineados con mi marca.' },
  { no: 'Aprendí ManyChat.', yes: 'Tengo conversaciones automatizadas.' },
  { no: 'Aprendí productos digitales.', yes: 'Convertí mi conocimiento en algo que puedo vender.' },
];

export const labLoop = ['Aprendemos.', 'Probamos.', 'Creamos.', 'Ajustamos.', 'Automatizamos.', 'Crecemos.'];

export const platformGrows = [
  'Nuevas clases',
  'Nuevas herramientas',
  'Nuevas funciones de Claude',
  'Nuevas automatizaciones',
  'Nuevos workflows',
  'Nuevas estrategias',
  'Nuevas formas de crear y vender',
];

/**
 * QUÉ INCLUYE
 * `confirmed: false` = no se muestra en la página.
 * Cambia a `true` cuando confirmes comunidad, clases en vivo o sesiones mensuales.
 */
export const includes = [
  { label: 'Biblioteca de clases', confirmed: true },
  { label: 'Clases paso a paso', confirmed: true },
  { label: 'Prompts listos para adaptar', confirmed: true },
  { label: 'Plantillas', confirmed: true },
  { label: 'Workflows', confirmed: true },
  { label: 'Recursos', confirmed: true },
  { label: 'Ejemplos', confirmed: true },
  { label: 'Actualizaciones', confirmed: true },
  { label: 'Nuevas clases', confirmed: true },
  { label: 'Clases prácticas', confirmed: true },
  { label: 'Comunidad', confirmed: false },
  { label: 'Clases en vivo', confirmed: false },
  { label: 'Sesiones mensuales', confirmed: false },
  { label: 'Grabaciones', confirmed: false },
];

export const offerIncludes = [
  'Todas las clases disponibles',
  'Recursos',
  'Prompts',
  'Sistemas',
  'Actualizaciones',
  'Nuevo contenido',
];

export const natasha = {
  /** Ruta de la foto en /public (ej. '/natasha.jpg'). Si es null se muestra el marco de marca. */
  photo: null as string | null,
  instagram: '', // ej. 'https://instagram.com/...'
  paragraphs: [
    'Soy Natasha Polini, creadora digital y fundadora de Grow Lab.',
    'Durante los últimos años he construido mi negocio utilizando redes sociales, marketing, contenido, productos digitales y herramientas que me permiten trabajar de una manera cada vez más inteligente.',
    'Soy de esas personas que cuando descubre una herramienta nueva quiere probar absolutamente todo lo que puede hacer con ella.',
    'Pero Grow Lab no nace para enseñarte cada botón nuevo que aparece. Nace para responder una pregunta mucho más importante:',
  ],
  question: '“¿Cómo puedo usar esto dentro de mi negocio?”',
  closing: ['Yo pruebo.', 'Lo adapto.', 'Lo simplifico.', 'Y te enseño a implementarlo.'],
};
