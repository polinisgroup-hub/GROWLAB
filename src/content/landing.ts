/**
 * CONTENIDO DE LA LANDING
 * ------------------------------------------------------------------
 * Edita textos y listas aquí. Los componentes solo leen estos datos.
 */

// ── 01 · HERO
export const hero = {
  eyebrow: 'Grow Lab · by Natasha Polini',
  title: 'Deja de hacerlo todo sola.',
  sub: 'Aprende a utilizar Claude como parte de tu equipo para crear, organizar, vender y automatizar tu negocio de una manera mucho más inteligente.',
  secondaryCta: { label: 'Mira todo lo que incluye', href: '#aprender' },
};

// ── 02 · PROBLEMA
export const problem = {
  eyebrow: '¿Te pasa esto?',
  title: ['Tu negocio crece…', 'pero también crece tu lista de cosas por hacer.'],
  thoughts: [
    '¿Qué publico hoy?',
    'Tengo que editar este Reel.',
    'Después mando el email.',
    'Tengo que responder mensajes.',
    'Quiero crear ese producto digital.',
    'Necesito organizar mi semana.',
    'Algún día voy a automatizar esto…',
  ],
  punch: ['No necesitas trabajar más.', 'Necesitas aprender a trabajar diferente.'],
  text: 'Grow Lab te enseña a utilizar Claude y herramientas digitales para convertir tareas que hoy haces manualmente en procesos mucho más simples.',
};

// ── 03 · TODO LO QUE HAY DENTRO DEL LAB
// `icon`: nombre registrado en components/ui/Icon.tsx · `route`: aprende | crea | automatiza | crece
export const lab = {
  eyebrow: 'Todo lo que hay dentro del Lab 🧪',
  title: 'No vienes solamente a aprender Claude.',
  sub: 'Vienes a construir una forma más inteligente de crear, organizar y hacer crecer tu negocio.',
  small: 'Aprende a utilizar la inteligencia artificial como parte de tu equipo y convierte tareas que hoy haces manualmente en sistemas mucho más simples.',

  // Bloque 1 — resultados
  achieveTitle: 'Imagina poder hacer todo esto…',
  achievements: [
    'Tener tu semana y calendario organizados.',
    'Convertir Claude en parte de tu equipo.',
    'Saber qué contenido crear sin quedarte en blanco.',
    'Crear Reels, carruseles, Stories y guiones más rápido.',
    'Llegar a CapCut sabiendo exactamente cómo editar tu video.',
    'Crear diseños profesionales con Claude + Canva.',
    'Auditar tu Instagram y saber qué mejorar.',
    'Tener emails y secuencias listas para enviar.',
    'Crear conversaciones de venta para WhatsApp.',
    'Automatizar mensajes y seguimientos con ManyChat.',
    'Convertir tu Beacons en una página más estratégica.',
    'Crear productos digitales desde una idea.',
    'Delegarle tareas repetitivas a Claude.',
    'Automatizar partes de tu negocio.',
    'Organizar mejor tus ventas y seguimientos.',
  ],
  achievePunch: ['Menos tiempo pensando cómo hacerlo.', 'Más tiempo ejecutando.'],

  // Bloque 2 — clases (agrega o quita objetos y la numeración se ajusta sola)
  routeTitle: 'Tu ruta dentro de Grow Lab',
  classes: [
    { icon: 'calendar', route: 'aprende', title: 'Organiza tu calendario con Claude', text: 'Planifica tu semana, prioridades y tareas.' },
    { icon: 'users', route: 'aprende', title: 'Convierte Claude en tu equipo', text: 'Enséñale tu negocio y aprende a delegarle funciones.' },
    { icon: 'sparkles', route: 'crea', title: 'Crea contenido más rápido', text: 'Ideas, hooks, Reels, carruseles, Stories y planificación.' },
    { icon: 'video', route: 'crea', title: 'Edita tus videos con Claude', text: 'Guiones, tomas, B-roll y plan de edición para CapCut.' },
    { icon: 'palette', route: 'crea', title: 'Diseña en minutos con Claude + Canva', text: 'Posts, carruseles, presentaciones, guías y recursos digitales.' },
    { icon: 'search', route: 'crea', title: 'Audita tu Instagram', text: 'Analiza tu perfil y crea un plan de mejora.' },
    { icon: 'mail', route: 'automatiza', title: 'Automatiza tus emails', text: 'Crea newsletters, secuencias, promociones y follow-ups.' },
    { icon: 'link', route: 'automatiza', title: 'Haz que tu Beacons venda mejor', text: 'Organiza tu página, ofertas, productos y llamadas a la acción.' },
    { icon: 'message', route: 'automatiza', title: 'Vende por WhatsApp con Claude', text: 'Crea respuestas, seguimientos y conversaciones de venta.' },
    { icon: 'bot', route: 'automatiza', title: 'Automatiza tus mensajes con ManyChat', text: 'Crea automatizaciones para comentarios, DMs, leads y ventas.' },
    { icon: 'book', route: 'crea', title: 'Crea productos digitales', text: 'Convierte tus conocimientos e ideas en productos que puedas vender.' },
    { icon: 'listChecks', route: 'automatiza', title: 'Dale tareas a Claude', text: 'Aprende a delegarle tareas y procesos de tu negocio.' },
    { icon: 'repeat', route: 'automatiza', title: 'Automatiza tareas repetitivas', text: 'Convierte actividades frecuentes en sistemas que te ahorren tiempo.' },
    { icon: 'trending', route: 'crece', title: 'Mejora tus ventas con Claude', text: 'Crea ofertas, follow-ups, respuestas a objeciones y estrategias de conversión.' },
    { icon: 'briefcase', route: 'crea', title: 'Crea tu portafolio con Claude', text: 'Muestra tu trabajo en un portafolio profesional que te ayude a conseguir clientes.' },
    { icon: 'wallet', route: 'crece', title: 'Cuánto cobrar como Community Manager', text: 'Define tus precios, paquetes y propuestas para cobrar con seguridad.' },
  ],
  routeMore: 'Y nuevas clases se van agregando a Grow Lab.',

  // Bloque 3 — así se ve por dentro (tarjetas de bolsillo; el contenido de cada tarjeta está en components/ui/pocket-assistant-cards.tsx)
  insideTitle: ['Pídelo.', 'Claude lo prepara.', 'Tú decides.'],
  insideSub: 'Así se ve el trabajo que vas a aprender a delegar: contenido, automatizaciones y copy listos para usar en tu negocio.',
  insideHint: 'Saca una tarjeta del bolsillo ↑',

  // Bloque 4 — entregables
  takeawayTitle: ['No terminas con más información.', 'Terminas con cosas hechas.'],
  takeawayIntro: 'Al finalizar las diferentes clases podrás haber construido:',
  takeaways: [
    'Tu contexto de negocio para Claude',
    'Tu sistema de organización semanal',
    'Tu calendario de contenido',
    'Tus guiones de Reels',
    'Tu plan de edición',
    'Tu sistema visual',
    'Tu auditoría de Instagram',
    'Tus secuencias de email',
    'Tu estrategia de Beacons',
    'Tus conversaciones de WhatsApp',
    'Tus automatizaciones de ManyChat',
    'Tu producto digital',
    'Tus tareas delegadas',
    'Tus procesos automatizados',
    'Tu sistema de ventas',
  ],

  // Bloque 5 — por dónde empezar
  startTitle: 'Empieza por lo que tu negocio necesita hoy.',
  startCopy: [
    'No necesitas implementar todas las herramientas al mismo tiempo.',
    'Puedes entrar a Grow Lab, identificar qué área de tu negocio necesita más ayuda y comenzar por ahí.',
  ],
  startPaths: [
    { q: '¿Necesitas contenido?', a: 'Empieza por contenido.' },
    { q: '¿Pierdes demasiado tiempo organizándote?', a: 'Empieza por Claude + Calendar.' },
    { q: '¿Tienes audiencia pero no estás vendiendo?', a: 'Empieza por ventas, WhatsApp y automatizaciones.' },
    { q: '¿Quieres crear una nueva fuente de ingresos?', a: 'Empieza por productos digitales.' },
  ],
  startPunch: 'Grow Lab crece contigo.',

  // Cierre de la sección
  bandTitle: ['Tu negocio no necesita más caos.', 'Necesita sistemas.'],
} as const;

export const routeLabels = {
  aprende: { label: 'Aprende', chip: 'bg-lavender' },
  crea: { label: 'Crea', chip: 'bg-butter' },
  automatiza: { label: 'Automatiza', chip: 'bg-warm' },
  crece: { label: 'Crece', chip: 'bg-orange' },
} as const;

// ── 04 · PARA QUIÉN ES
export const forYou = {
  title: 'Grow Lab es para ti si…',
  items: [
    'Tienes una marca personal.',
    'Creas contenido.',
    'Tienes un negocio o vendes servicios.',
    'Eres freelancer, mentora o creadora.',
    'Quieres crear productos digitales.',
    'Sientes que haces demasiadas cosas manualmente.',
    'Quieres utilizar IA pero no sabes cómo integrarla realmente.',
    'Ya utilizas Claude o ChatGPT, pero sientes que podrías sacarle muchísimo más provecho.',
    'Quieres ahorrar tiempo sin perder tu personalidad ni el control de tu negocio.',
  ],
  punch: 'No necesitas ser experta en tecnología.',
  punchSub: 'Solo necesitas estar dispuesta a aprender una forma más inteligente de trabajar.',
};

// ── 05 · NATASHA
export const founder = {
  /** Ruta de la foto en /public, ej. '/natasha.jpg'. Mientras sea null se muestra el marco con la mascota. */
  photo: '/brand/natasha.webp' as string | null,
  /** Texto alternativo de la foto */
  photoAlt: 'Natasha Polini, creadora de Grow Lab',
  eyebrow: 'Detrás de Grow Lab',
  title: 'Hola, soy Natasha',
  paragraphs: [
    'Soy Natasha Polini, creadora digital y fundadora de Grow Lab.',
    'Durante los últimos años he construido mi negocio utilizando redes sociales, marketing, contenido, productos digitales y herramientas que me permiten trabajar cada vez de una manera más inteligente.',
    'Soy de esas personas que descubre una herramienta nueva y quiere probar absolutamente todo lo que puede hacer con ella.',
    'Pero Grow Lab no nació para enseñarte cada botón nuevo que aparece. Nació para responder una pregunta mucho más importante:',
  ],
  question: '“¿Cómo puedo utilizar esto realmente dentro de mi negocio?”',
  steps: ['Yo pruebo.', 'Lo adapto.', 'Lo simplifico.', 'Y te enseño cómo implementarlo.'],
  closing: ['No quiero que dependas de una herramienta.', 'Quiero que aprendas a utilizar la tecnología a tu favor.'],
};

// ── 06 · TESTIMONIOS → ver content/testimonials.ts
export const testimonialsHeading = {
  eyebrow: 'Resultados reales',
  title: 'Mujeres que dejaron de solo aprender y empezaron a implementar.',
};

// ── 07 · OFERTA
export const offer = {
  title: 'Entra a Grow Lab.',
  sub: 'Aprende a crear un negocio más organizado, creativo y automatizado utilizando Claude como parte de tu equipo.',
  includes: [
    { label: 'Acceso a todas las clases actuales', enabled: true },
    { label: 'Nuevas clases y actualizaciones', enabled: true },
    { label: 'Prompts listos para adaptar', enabled: true },
    { label: 'Recursos y plantillas', enabled: true },
    { label: 'Clases prácticas', enabled: true },
    { label: 'Sistemas para aplicar directamente en tu negocio', enabled: true },
    // Cambia `enabled` a true y edita el texto cuando estén confirmados:
    { label: '[COMUNIDAD — SI APLICA]', enabled: false },
    { label: '[CLASES EN VIVO — SI APLICA]', enabled: false },
  ],
  price: '$97',
  /** Precio regular, se muestra tachado. Déjalo en '' para ocultarlo. */
  regularPrice: '$147',
  /** Etiqueta sobre el precio. */
  priceLabel: 'Precio de lanzamiento',
  /** Ej. 'Pago único', 'Mensual', 'Anual'. Déjalo en '' para ocultarlo. */
  priceNote: 'USD · Pago único',
  /** Detalle del acceso bajo el precio. Déjalo en '' para ocultarlo. */
  accessNote: '1 año de acceso · Sin mensualidades',
};

// ── 08 · CIERRE
export const closing = {
  title: 'No necesitas hacerlo todo sola.',
  sub: 'Empieza a construir una manera más inteligente de trabajar.',
};
