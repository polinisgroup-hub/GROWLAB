/**
 * CONFIGURACIÓN GENERAL DE LA LANDING
 * ------------------------------------------------------------------
 * Aquí cambias precio, forma de pago, link de checkout y textos de CTA.
 * Todo lo que está entre [CORCHETES] es un placeholder pendiente.
 */

export const site = {
  name: 'Grow Lab',
  creator: 'Natasha Polini',
  slogan: ['Aprende.', 'Crea.', 'Automatiza.', 'Crece.'],
  sloganText: 'Aprende. Crea. Automatiza. Crece.',
  description:
    'Aprende a utilizar Claude como parte de tu equipo para crear, organizar, vender y automatizar tu negocio de una manera mucho más inteligente.',

  /** Link de compra en Beacons. Todos los CTAs de compra apuntan aquí. */
  checkoutUrl: '[BEACONS_CHECKOUT_URL]',

  offer: {
    price: '[PRECIO]',
    /** Ej: "Pago único", "Mensual", "Anual" */
    paymentType: '[PAGO ÚNICO / MENSUAL / ANUAL]',
    /** Nota corta opcional bajo el precio (déjala en '' para ocultarla) */
    note: '',
  },

  cta: {
    primary: 'Quiero entrar a Grow Lab',
    nav: 'Entrar a Grow Lab',
    final: 'Entrar a Grow Lab',
  },
};

export const nav = [
  { label: 'Inicio', href: '#inicio' },
  { label: 'Qué aprenderás', href: '#pilares' },
  { label: 'Clases', href: '#clases' },
  { label: 'Cómo funciona', href: '#como-funciona' },
  { label: 'FAQ', href: '#faq' },
];

/** true si el link de checkout todavía es un placeholder */
export const checkoutPending = site.checkoutUrl.startsWith('[');
