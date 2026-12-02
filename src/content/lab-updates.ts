/**
 * NUEVO EN EL LAB 🧪 — actualiza este archivo cada mes.
 * ------------------------------------------------------------------
 * - Cambia `month`.
 * - Reemplaza los placeholders de `items` por lo nuevo del mes.
 * - `status`: 'disponible' | 'en-pruebas' | 'proximamente'
 * - `type`: etiqueta en Space Mono (NEW CLASS, AUTOMATION, WORKFLOW, TOOL, RESOURCE…)
 * La sección se renderiza sola; no hace falta tocar el resto de la landing.
 */

export type LabStatus = 'disponible' | 'en-pruebas' | 'proximamente';

export type LabUpdate = {
  type: string;
  title: string;
  description?: string;
  status: LabStatus;
};

export const labUpdates: { month: string; items: LabUpdate[] } = {
  month: '[MES AÑO]',
  items: [
    { type: 'NEW CLASS', title: '[NUEVA CLASE]', description: 'Describe en una frase qué vas a construir.', status: 'proximamente' },
    { type: 'AUTOMATION', title: '[NUEVA AUTOMATIZACIÓN]', description: 'Qué tarea deja de ser manual.', status: 'en-pruebas' },
    { type: 'WORKFLOW', title: '[NUEVO WORKFLOW]', description: 'El paso a paso que estamos probando.', status: 'en-pruebas' },
    { type: 'TOOL', title: '[NUEVA HERRAMIENTA]', description: 'Qué es y para qué te sirve.', status: 'proximamente' },
    { type: 'RESOURCE', title: '[NUEVO RECURSO]', description: 'Plantilla, guía o prompt listo para adaptar.', status: 'proximamente' },
  ],
};

export const labStatusLabel: Record<LabStatus, string> = {
  disponible: 'Disponible',
  'en-pruebas': 'En pruebas',
  proximamente: 'Próximamente',
};
