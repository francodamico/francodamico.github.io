/**
 * CONOCIMIENTOS TÉCNICOS
 * ------------------------------------------------------------
 * `level` describe cómo usaste cada área, sin porcentajes inventados:
 *   'applied'  → lo usaste en trabajos o proyectos reales
 *   'learning' → lo estás aprendiendo ahora
 * Cuando termines de practicar un área, cambiá 'learning' por 'applied'.
 */
import type { L, LL } from '../i18n';

export type SkillLevel = 'applied' | 'learning';

export type SkillGroup = {
  id: string;
  /** Sigla corta que aparece en el cuadrado de la tarjeta. */
  mark: string;
  name: L;
  level: SkillLevel;
  items: LL;
  /** Dónde se puede comprobar (texto breve). */
  evidence?: L;
};

export const skillGroups: SkillGroup[] = [
  {
    id: 'programming',
    mark: 'Py',
    name: { es: 'Programación', en: 'Programming' },
    level: 'applied',
    items: {
      es: ['Python', 'Visual Basic .NET', 'Windows Forms', 'Lógica y algoritmos', 'Programación modular', 'Validación de datos y manejo de errores'],
      en: ['Python', 'Visual Basic .NET', 'Windows Forms', 'Logic and algorithms', 'Modular programming', 'Input validation and error handling'],
    },
    evidence: { es: 'Gestor de tareas, LavaFácil Express y Biblioteca (trabajos de la carrera).', en: 'Task manager, LavaFácil Express and Library (degree coursework).' },
  },
  {
    id: 'databases',
    mark: 'SQL',
    name: { es: 'Bases de datos', en: 'Databases' },
    level: 'applied',
    items: {
      es: ['SQL', 'SQLite', 'Modelado relacional', 'Claves foráneas y restricciones', 'Consultas parametrizadas', 'Firebase (Firestore)'],
      en: ['SQL', 'SQLite', 'Relational modeling', 'Foreign keys and constraints', 'Parameterized queries', 'Firebase (Firestore)'],
    },
    evidence: { es: 'Bases de Datos I y II (ISIV), Fundamentos de Bases de Datos (Platzi) y el sistema de Biblioteca.', en: 'Databases I and II (ISIV), Database Fundamentals (Platzi) and the Library system.' },
  },
  {
    id: 'support',
    mark: 'N1',
    name: { es: 'Soporte técnico', en: 'IT support' },
    level: 'applied',
    items: {
      es: ['Mesa de ayuda Nivel 1', 'Gestión de tickets', 'Diagnóstico inicial', 'Derivación a Nivel 2', 'Seguimiento y cierre', 'Windows', 'Terminal (CMD)'],
      en: ['Tier 1 service desk', 'Ticket management', 'Initial diagnosis', 'Escalation to Tier 2', 'Follow-up and closure', 'Windows', 'Command Prompt (CMD)'],
    },
    evidence: { es: 'Prácticas con casos simulados en el curso de Help Desk de la UTN.', en: 'Simulated-case practice in the UTN Help Desk course.' },
  },
  {
    id: 'web',
    mark: 'Web',
    name: { es: 'Desarrollo web', en: 'Web development' },
    level: 'applied',
    items: {
      es: ['HTML5', 'CSS3', 'JavaScript (DOM y asincronismo)', 'WordPress', 'WooCommerce', 'Publicación web'],
      en: ['HTML5', 'CSS3', 'JavaScript (DOM and async)', 'WordPress', 'WooCommerce', 'Web publishing'],
    },
    evidence: { es: 'Ruta de Desarrollo Web de Platzi, curso de WordPress y proyectos propios.', en: 'Platzi Web Development path, WordPress course and personal projects.' },
  },
  {
    id: 'testing',
    mark: 'QA',
    name: { es: 'Testing y calidad', en: 'Testing & quality' },
    level: 'applied',
    items: {
      es: ['Pruebas funcionales', 'Detección y reproducción de errores', 'Verificación de correcciones', 'Casos límite', 'Entornos separados de prueba y producción'],
      en: ['Functional testing', 'Bug detection and reproduction', 'Fix verification', 'Edge cases', 'Separate test and production environments'],
    },
    evidence: { es: 'Pruebas de Tower of the Last Rune y Filevo durante su desarrollo.', en: 'Testing Tower of the Last Rune and Filevo throughout development.' },
  },
  {
    id: 'git',
    mark: 'Git',
    name: { es: 'Control de versiones', en: 'Version control' },
    level: 'learning', // Cambiá a 'applied' cuando termines tu formación en Git
    items: {
      es: ['Git', 'GitHub', 'Repositorios públicos y privados', 'GitHub Pages', 'Claves SSH'],
      en: ['Git', 'GitHub', 'Public and private repositories', 'GitHub Pages', 'SSH keys'],
    },
    evidence: { es: 'Este portafolio y los repositorios de los proyectos están en GitHub.', en: 'This portfolio and the project repositories live on GitHub.' },
  },
  {
    id: 'systems',
    mark: 'OS',
    name: { es: 'Sistemas y productividad', en: 'Systems & productivity' },
    level: 'applied',
    items: {
      es: ['Windows', 'Linux', 'macOS', 'Configuración de entornos de desarrollo', 'Excel avanzado (análisis de datos)', 'Word avanzado', 'Google Workspace'],
      en: ['Windows', 'Linux', 'macOS', 'Development environment setup', 'Advanced Excel (data analysis)', 'Advanced Word', 'Google Workspace'],
    },
  },
  {
    id: 'ai',
    mark: 'IA',
    name: { es: 'Herramientas de IA', en: 'AI tools' },
    level: 'applied',
    items: { es: ['Claude', 'ChatGPT', 'Gemini'], en: ['Claude', 'ChatGPT', 'Gemini'] },
    evidence: {
      es: 'Manejo de IA generativa como herramienta de trabajo: búsqueda de información, documentación y agilización de tareas.',
      en: 'Generative AI as a working tool: research, documentation and speeding up everyday tasks.',
    },
  },
];

export const levelLabel: Record<SkillLevel, L> = {
  applied: { es: 'Aplicado en proyectos', en: 'Applied in projects' },
  learning: { es: 'En formación', en: 'Currently learning' },
};
