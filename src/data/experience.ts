/**
 * EXPERIENCIA LABORAL
 * ------------------------------------------------------------
 * Ordenada de la más reciente a la más antigua.
 * Para sumar un trabajo nuevo, copiá el bloque completo y ponelo primero.
 * Si `end` queda vacío, se muestra "Actualidad".
 */
import type { L, LL } from '../i18n';

export type Job = {
  role: L;
  company: string;
  place: string;
  start: string;
  end?: string;
  summary: L;
  responsibilities: LL;
  /** Competencias que se pueden trasladar a un puesto de IT. */
  transferable: LL;
};

export const jobs: Job[] = [
  {
    role: { es: 'Encargado', en: 'Store Supervisor' },
    company: 'Autoservicio 5 Hermanos',
    place: 'Capitán Sarmiento, Buenos Aires',
    start: '2016',
    end: '2026',
    summary: {
      es: 'Estuve a cargo de la operación diaria de un supermercado de cercanía y de la coordinación de un equipo de alrededor de seis personas.',
      en: 'I was in charge of the daily operation of a neighborhood supermarket and of coordinating a team of about six people.',
    },
    responsibilities: {
      es: [
        'Supervisión, coordinación diaria y liderazgo del equipo de trabajo',
        'Asignación de tareas y control operativo',
        'Atención y asesoramiento al cliente',
        'Resolución ágil de imprevistos y toma de decisiones',
        'Control de stock, recepción de mercadería y coordinación con proveedores',
        'Tareas administrativas y uso diario del sistema informático de gestión',
      ],
      en: [
        'Supervising, coordinating and leading the team day to day',
        'Task assignment and operational control',
        'Customer service and advice',
        'Quick resolution of unexpected issues and decision-making',
        'Inventory control, goods receiving and supplier coordination',
        'Administrative tasks and daily use of the store’s management software',
      ],
    },
    transferable: {
      es: ['Atención a usuarios con paciencia y claridad', 'Resolución de problemas bajo presión', 'Liderazgo y trabajo en equipo', 'Organización y prioridades', 'Responsabilidad operativa', 'Adaptabilidad'],
      en: ['Patient, clear communication with users', 'Problem solving under pressure', 'Leadership and teamwork', 'Organization and prioritization', 'Operational responsibility', 'Adaptability'],
    },
  },
];
