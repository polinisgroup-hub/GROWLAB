/**
 * CONFIGURACIÓN GENERAL
 * ------------------------------------------------------------------
 * Precio, forma de pago, link de compra y textos de los botones.
 * Todo lo que está entre [CORCHETES] es un placeholder pendiente.
 */

export const site = {
  name: 'Grow Lab',
  creator: 'Natasha Polini',
  slogan: ['Aprende.', 'Crea.', 'Automatiza.', 'Crece.'],
  sloganText: 'Aprende. Crea. Automatiza. Crece.',
  description:
    'Aprende a utilizar Claude como parte de tu equipo para crear, organizar, vender y automatizar tu negocio de una manera mucho más inteligente.',

  /** Link de compra (Beacons). Todos los botones de compra apuntan aquí. */
  checkoutUrl: 'https://shop.beacons.ai/napolinip/24b27c24-aad6-4f57-94e4-91d272224093',

  cta: {
    primary: 'Quiero entrar a Grow Lab',
    nav: 'Entrar a Grow Lab',
    final: 'Entrar a Grow Lab',
  },
};

export const nav = [
  { label: 'Qué aprenderás', href: '#aprender' },
  { label: 'Para quién es', href: '#para-ti' },
  { label: 'Natasha', href: '#natasha' },
  { label: 'Preguntas', href: '#faq' },
];

/** true mientras el link de compra siga siendo un placeholder */
export const checkoutPending = site.checkoutUrl.startsWith('[');
