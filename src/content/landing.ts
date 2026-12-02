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

// ── 03 · QUÉ VAS A APRENDER (máx. 12)
// `icon` es el nombre de un ícono de lucide-react registrado en components/ui/Icon.tsx
export const learn = {
  title: 'Todo lo que puedes hacer con Claude dentro de tu negocio.',
  items: [
    { icon: 'calendar', title: 'Organiza tu calendario con Claude', text: 'Planifica tu semana, prioridades y agenda.' },
    { icon: 'users', title: 'Convierte Claude en tu equipo', text: 'Enséñale tu negocio y aprende a delegarle tareas.' },
    { icon: 'sparkles', title: 'Crea contenido más rápido', text: 'Ideas, guiones, Reels, carruseles, Stories y planificación.' },
    { icon: 'video', title: 'Edita tus videos con Claude', text: 'Guiones, tomas, B-roll y plan de edición para CapCut.' },
    { icon: 'palette', title: 'Diseña en minutos con Claude + Canva', text: 'Contenido, presentaciones, carruseles y productos visuales.' },
    { icon: 'search', title: 'Audita tu Instagram', text: 'Detecta qué mejorar y crea un plan de acción.' },
    { icon: 'mail', title: 'Automatiza tus emails', text: 'Crea emails, secuencias, newsletters y ventas.' },
    { icon: 'link', title: 'Haz que tu Beacons venda mejor', text: 'Convierte tu link en bio en una página estratégica.' },
    { icon: 'message', title: 'Vende por WhatsApp con Claude', text: 'Crea mensajes, follow-ups y respuestas a objeciones.' },
    { icon: 'bot', title: 'Automatiza tus mensajes con ManyChat', text: 'Crea flujos para comentarios, DMs y seguimiento.' },
    { icon: 'book', title: 'Crea productos digitales', text: 'De una idea a un producto listo para vender.' },
    { icon: 'repeat', title: 'Automatiza tareas repetitivas', text: 'Delega y sistematiza procesos de tu negocio.' },
  ],
  more: 'Y nuevas clases se van agregando a Grow Lab.',
  moreSmall: 'Porque las herramientas cambian. Grow Lab también evoluciona.',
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
  photo: null as string | null,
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
  price: '[PRECIO]',
  /** Ej. 'Pago único', 'Mensual', 'Anual'. Déjalo en '' para ocultarlo. */
  priceNote: '[PAGO ÚNICO / MENSUAL / ANUAL]',
};

// ── 08 · CIERRE
export const closing = {
  title: 'No necesitas hacerlo todo sola.',
  sub: 'Empieza a construir una manera más inteligente de trabajar.',
};
