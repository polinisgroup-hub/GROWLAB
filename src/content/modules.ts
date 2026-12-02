/**
 * RUTAS Y MÓDULOS DE GROW LAB
 * ------------------------------------------------------------------
 * Para agregar una clase nueva: añade un objeto a `modules` con el `route`
 * correspondiente. La página la renderiza sola (numeración, colores,
 * workflow, resultado). No hace falta tocar ningún componente.
 *
 * Campos opcionales:
 *  - workflow:   pasos que se muestran como flujo (se apilan en móvil)
 *  - groups:     sub-bloques con título + lista (ej. Módulo 05)
 *  - examples:   ejemplos cortos en formato lista
 *  - highlight:  caja destacada (ej. "1 idea → 1 reel, 1 carrusel…")
 *  - message:    frase en tono manuscrito (Caveat)
 *  - note:       aclaración importante (ej. WhatsApp)
 *  - isNew:      muestra la etiqueta NEW CLASS
 */

export type RouteId = 'aprende' | 'crea' | 'automatiza' | 'crece';

export type Route = {
  id: RouteId;
  number: string;
  name: string;
  tagline: string;
  /** clases de Tailwind del acento de la ruta */
  accent: { text: string; bg: string; border: string };
};

export type Workflow = { title?: string; steps: string[]; caption?: string };

export type Module = {
  id: string;
  route: RouteId;
  title: string;
  description: string;
  includes: string[];
  groups?: { title: string; items: string[] }[];
  workflow?: Workflow;
  extraWorkflow?: Workflow;
  highlight?: { title: string; items: string[] };
  examples?: { title: string; items: string[] };
  note?: string;
  message?: string;
  result?: string;
  isNew?: boolean;
};

export const routes: Route[] = [
  {
    id: 'aprende',
    number: '01',
    name: 'Aprende',
    tagline: 'Claude empieza a conocer tu negocio y tu semana deja de ser un caos.',
    accent: { text: 'text-lavender', bg: 'bg-lavender', border: 'border-lavender' },
  },
  {
    id: 'crea',
    number: '02',
    name: 'Crea',
    tagline: 'Contenido, videos, diseños y productos sin empezar desde una página en blanco.',
    accent: { text: 'text-butter', bg: 'bg-butter', border: 'border-butter' },
  },
  {
    id: 'automatiza',
    number: '03',
    name: 'Automatiza',
    tagline: 'Emails, mensajes y tareas que dejan de depender de que te acuerdes.',
    accent: { text: 'text-warm', bg: 'bg-warm', border: 'border-warm' },
  },
  {
    id: 'crece',
    number: '04',
    name: 'Crece',
    tagline: 'Usa el tiempo que recuperaste para vender mejor y pensar con claridad.',
    accent: { text: 'text-orange', bg: 'bg-orange', border: 'border-orange' },
  },
];

export const modules: Module[] = [
  // ───────────────────────── RUTA 01 — APRENDE
  {
    id: 'claude-equipo',
    route: 'aprende',
    title: 'Convierte Claude en tu equipo',
    description:
      'Dejas de usar Claude solamente como un chat y empiezas a usarlo como parte real de tu negocio.',
    includes: [
      'Cómo darle contexto de tu negocio',
      'Cómo explicarle quién eres',
      'Tu marca',
      'Tu audiencia',
      'Tu oferta',
      'Tu manera de comunicar',
      'Tu forma de trabajar',
      'Cómo crear distintos roles dentro de Claude',
      'Cómo organizar proyectos',
      'Cómo evitar tener que explicarle todo desde cero',
    ],
    result: 'Claude empieza a conocer cómo funciona tu negocio.',
  },
  {
    id: 'calendario',
    route: 'aprende',
    title: 'Organiza tu calendario con Claude',
    description: 'Usa Claude para planificar tu tiempo, tus prioridades y tu semana.',
    includes: [
      'Organización semanal',
      'Prioridades',
      'Agenda',
      'Google Calendar',
      'Bloques de trabajo',
      'Creación de contenido',
      'Reuniones',
      'Tareas',
      'Lanzamientos',
      'Pendientes',
      'Planificación mensual',
    ],
    result: 'Dejas de comenzar la semana preguntándote qué tienes que hacer.',
  },

  // ───────────────────────── RUTA 02 — CREA
  {
    id: 'contenido',
    route: 'crea',
    title: 'Crea contenido más rápido',
    description: 'Convierte Claude en tu apoyo creativo para todo lo que publicas.',
    includes: [
      'Ideas de contenido',
      'Pilares',
      'Planificación',
      'Hooks',
      'Reels',
      'TikTok',
      'Carruseles',
      'Stories',
      'Lives',
      'Captions',
      'CTAs',
      'Storytelling',
      'Contenido educativo',
      'Contenido de venta',
      'Reutilización de contenido',
    ],
    highlight: {
      title: '1 idea se convierte en…',
      items: ['1 Reel', '1 carrusel', '5 Stories', '1 email', 'varias piezas más'],
    },
    result: 'Nunca vuelves a empezar desde una página en blanco.',
  },
  {
    id: 'videos',
    route: 'crea',
    title: 'Edita tus videos con Claude',
    description: 'Usa Claude antes de abrir CapCut: llegas a editar con todo decidido.',
    includes: [
      'Guiones',
      'Estructura de videos',
      'Hooks',
      'Escenas',
      'Tomas',
      'B-roll',
      'Textos en pantalla',
      'Ritmo',
      'Cortes',
      'Subtítulos',
      'Instrucciones de edición',
      'CTAs',
      'Reutilización de videos largos',
      'Convertir Lives y clases en contenido corto',
    ],
    workflow: {
      steps: ['Idea', 'Guion', 'Grabación', 'Edición', 'Publicación'],
      caption: 'Claude ayuda con la dirección. CapCut ejecuta la edición.',
    },
    result: 'Llegas a editar sabiendo exactamente qué hacer.',
  },
  {
    id: 'canva',
    route: 'crea',
    title: 'Diseña en minutos con Claude + Canva',
    description:
      'Lo mejor del taller de Canva + Claude: diseños que se ven como tu marca, no como una plantilla más.',
    includes: [],
    groups: [
      {
        title: 'Tu contexto de marca',
        items: ['Manifiesto', 'Audiencia', 'Personalidad', 'Voz', 'Referencias', 'Branding'],
      },
      {
        title: 'Claude Design',
        items: [
          'Qué es y cómo funciona',
          'Alta Fidelidad',
          'Cómo pedir diseños',
          'Cómo dar contexto y referencias',
          'Estructura y objetivo',
          'Audiencia y tono',
          'Dirección visual',
        ],
      },
      {
        title: 'Claude + Canva',
        items: ['Cómo conectarlos', 'Cómo trabajan juntos', 'Pasar diseños a Canva', 'Personalizar resultados'],
      },
      {
        title: 'Lo que vas a diseñar',
        items: ['Posts', 'Carruseles', 'Presentaciones', 'Guías', 'Ebooks', 'Lead magnets', 'Recursos visuales'],
      },
    ],
    workflow: {
      title: 'La metodología',
      steps: ['Contexto', 'Dirección', 'Claude', 'Canva', 'Resultado'],
    },
    message: 'No queremos que Claude invente tu marca. Queremos que interprete tu marca.',
  },
  {
    id: 'instagram',
    route: 'crea',
    title: 'Audita tu Instagram',
    description: 'Usa Claude para revisar tu perfil con ojo estratégico, no con opiniones al azar.',
    includes: [
      'Bio',
      'Nombre',
      'Propuesta de valor',
      'Posicionamiento',
      'Foto',
      'Contenido',
      'Reels',
      'Carruseles',
      'CTAs',
      'Highlights',
      'Oferta',
      'Consistencia',
      'Oportunidades',
      'Puntos de mejora',
    ],
    highlight: {
      title: 'Ejemplo: plan de mejora de 30 días',
      items: ['Semana 1 · perfil y bio', 'Semana 2 · highlights y oferta', 'Semana 3 · formatos y CTAs', 'Semana 4 · medir y ajustar'],
    },
    result: 'Una auditoría convertida en un plan de acción.',
  },
  {
    id: 'productos',
    route: 'crea',
    title: 'Crea productos digitales',
    description: 'De una idea a algo que puedes vender, paso a paso.',
    includes: [
      'Encontrar una idea',
      'Identificar un problema',
      'Validar',
      'Definir audiencia',
      'Crear la promesa',
      'Naming',
      'Estructura y capítulos',
      'Ejercicios',
      'Contenido',
      'Copy',
      'Branding',
      'Diseño',
      'CTA',
    ],
    groups: [
      {
        title: 'Productos que puedes crear',
        items: ['Ebooks', 'Guías', 'Workbooks', 'Planners', 'Checklists', 'Templates', 'Lead magnets', 'Mini cursos'],
      },
      {
        title: 'Productos interactivos',
        items: ['Quizzes', 'Calculadoras', 'Planners', 'Checklists', 'Mini portales', 'Guías interactivas', 'Experiencias digitales'],
      },
    ],
    workflow: {
      title: 'Del taller Canva + Claude',
      steps: ['Problema', 'Contenido', 'Claude', 'Diseño', 'Canva', 'Producto'],
    },
    result: 'Conviertes lo que sabes en algo que puedes vender.',
  },

  // ───────────────────────── RUTA 03 — AUTOMATIZA
  {
    id: 'emails',
    route: 'automatiza',
    title: 'Automatiza tus emails',
    description: 'Crea con Claude un sistema de email marketing que trabaja aunque tú no estés.',
    includes: [
      'Emails de bienvenida',
      'Newsletters',
      'Emails educativos',
      'Storytelling',
      'Ventas',
      'Lanzamientos',
      'Follow-up',
      'Recuperación',
      'Reactivación',
      'Post compra',
      'Asuntos',
      'CTAs',
      'Secuencias completas',
    ],
    message: 'De “algún día tengo que mandar emails” a tener un sistema.',
  },
  {
    id: 'beacons',
    route: 'automatiza',
    title: 'Haz que tu Beacons venda mejor',
    description: 'No es “hacer un Beacons”. Es convertirlo en una ruta que lleva a la persona a comprar.',
    includes: [
      'Estructura',
      'Encabezado',
      'Propuesta de valor',
      'Botones',
      'Lead magnet',
      'Productos',
      'Servicios',
      'CTA',
      'Testimonios',
      'FAQs',
      'Upsells',
      'Copy',
      'Orden estratégico',
    ],
    result: 'Tu link en bio deja de ser una lista de botones. Se convierte en una página que dirige a la persona.',
  },
  {
    id: 'whatsapp',
    route: 'automatiza',
    title: 'Vende por WhatsApp con Claude',
    description: 'Usa Claude como apoyo para tus conversaciones de venta.',
    includes: [
      'Primer mensaje',
      'Conexión',
      'Identificar la situación',
      'Detectar la necesidad',
      'Identificar el dolor',
      'Seguimiento',
      'Objeciones',
      'FAQs',
      'Mensajes de venta',
      'Mensajes de reactivación',
      'Cierre',
      'Conversaciones personalizadas',
    ],
    note: 'Claude no controla tu WhatsApp. Te ayuda a pensar, estructurar y crear las conversaciones. WhatsApp es el canal donde las ejecutas.',
    result: 'Dejas de preguntarte qué responder.',
  },
  {
    id: 'manychat',
    route: 'automatiza',
    title: 'Automatiza tus mensajes con ManyChat',
    description: 'Claude construye la estrategia y los mensajes. ManyChat los ejecuta.',
    includes: [
      'Estrategia',
      'Mensajes',
      'Preguntas',
      'Ramas',
      'Respuestas',
      'CTAs',
      'Seguimiento',
      'Segmentación',
      'Secuencias',
    ],
    workflow: {
      title: 'Ejemplo de flujo',
      steps: ['Comentario', 'DM', 'Pregunta', 'Identificar necesidad', 'Recurso / oferta', 'Follow-up'],
    },
    groups: [
      {
        title: 'Dónde lo vas a usar',
        items: ['Palabras clave', 'Comentarios', 'Reels', 'Stories', 'Lives', 'Lead magnets', 'Ventas', 'Registro a clases'],
      },
    ],
  },
  {
    id: 'tareas',
    route: 'automatiza',
    title: 'Dale tareas a Claude',
    description: 'Si haces algo constantemente, pregúntate si Claude puede ayudarte. Esta clase es 100% práctica.',
    includes: [
      'Investigaciones',
      'Reportes',
      'Planificaciones',
      'Análisis',
      'Resúmenes',
      'Organización',
      'Preparación de contenido',
      'Revisión de información',
      'Seguimiento de tareas',
      'Procesos repetitivos',
    ],
    highlight: {
      title: 'Cómo le explicas una tarea',
      items: [
        'Qué quiero que hagas',
        'Cómo lo hago yo',
        'Cuándo debe hacerse',
        'Qué resultado espero',
        'Qué debe revisar antes de terminar',
      ],
    },
    result: 'Dejas de explicarle tareas de manera improvisada.',
  },
  {
    id: 'repetitivas',
    route: 'automatiza',
    title: 'Automatiza tareas repetitivas',
    description: 'El paso siguiente: encontrar lo que se repite en tu negocio y convertirlo en sistema.',
    includes: [
      'Tareas diarias',
      'Tareas semanales',
      'Tareas mensuales',
      'Procesos repetidos',
      'Reportes',
      'Planificación',
      'Investigaciones',
      'Revisiones',
      'Recordatorios',
    ],
    workflow: {
      title: 'El framework',
      steps: ['Identifica', 'Explica', 'Delega', 'Revisa', 'Automatiza'],
    },
    examples: {
      title: 'Ejemplos simples',
      items: [
        'Cada lunes: planificación semanal',
        'Cada viernes: resumen del negocio',
        'Cada mes: ideas de contenido',
        'Antes de un lanzamiento: checklist',
      ],
    },
    message: 'No automatices por automatizar. Automatiza lo que te está quitando tiempo.',
  },

  // ───────────────────────── RUTA 04 — CRECE
  {
    id: 'ventas',
    route: 'crece',
    title: 'Mejora tus ventas con Claude',
    description: 'Usa Claude para apoyar todo tu proceso comercial.',
    includes: [
      'Ofertas',
      'Mensajes de venta',
      'Scripts',
      'DMs',
      'Discovery questions',
      'Seguimiento',
      'Objeciones',
      'Propuestas',
      'CTAs',
      'Páginas de venta',
      'Lanzamientos',
      'Stories de conversión',
      'Lives',
      'FAQs',
      'Análisis de conversaciones',
    ],
    result: 'Dejas de improvisar tus ventas todos los días.',
  },
  {
    id: 'planifica',
    route: 'crece',
    title: 'Planifica tu negocio con Claude',
    description: 'Claude no solo para ejecutar. También para pensar estratégicamente.',
    includes: [
      'Objetivos',
      'Prioridades',
      'Planificación mensual',
      'Campañas',
      'Lanzamientos',
      'Promociones',
      'Proyectos',
      'Análisis',
      'Decisiones',
      'Ideas',
      'Oportunidades',
    ],
    message: 'Claude no toma las decisiones por ti. Te ayuda a pensar con más claridad.',
  },
];

/** Número de módulo (01, 02…) calculado según el orden del array */
export const moduleNumber = (id: string) =>
  String(modules.findIndex((m) => m.id === id) + 1).padStart(2, '0');
