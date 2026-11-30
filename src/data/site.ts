/**
 * DATOS GENERALES DEL PORTAFOLIO
 * ------------------------------------------------------------
 * Este es el archivo principal para actualizar tus datos de contacto.
 * Las líneas marcadas con la palabra PENDIENTE son datos que todavía faltan.
 * Al compilar (npm run build) se listan automáticamente para que no se olviden.
 */
import type { L, LL } from '../i18n';

export const site = {
  name: 'Franco Damico',
  initials: 'FD',

  role: {
    es: 'Analista de Sistemas en formación',
    en: 'Systems Analyst student',
  } satisfies L,

  focus: {
    es: ['Soporte informático', 'Desarrollo de software', 'Testing y calidad'],
    en: ['IT support', 'Software development', 'Testing & quality'],
  } satisfies LL,

  summary: {
    es: 'Estudiante de 2.º año de Técnico Superior en Análisis de Sistemas, con formación en programación, bases de datos y soporte técnico. Desarrollo proyectos propios desde cero —un videojuego para iPhone y Android, una aplicación web y sistemas de gestión— con foco en que las cosas funcionen bien: pruebo, encuentro errores y los dejo resueltos.',
    en: '2nd-year Systems Analysis student with training in programming, databases and IT support. I build my own projects from scratch — a game for iPhone and Android, a web app and management systems — with a focus on getting things right: I test, find bugs and fix them properly.',
  } satisfies L,

  location: {
    es: 'Capitán Sarmiento, Buenos Aires, Argentina',
    en: 'Capitán Sarmiento, Buenos Aires, Argentina',
  } satisfies L,

  /** Perfil del currículum (web, PDF y Word): presenta, no pide. */
  cvProfile: {
    es: 'Estudiante de 2.º año de Técnico Superior en Análisis de Sistemas (ISIV), con promedio general de 8,40, y del curso de Help Desk de la UTN. Formación en programación (Python y Visual Basic .NET), bases de datos y soporte técnico de Nivel 1. Desarrollo proyectos propios de principio a fin —un videojuego para iPhone y Android y una aplicación web— con foco en probar, encontrar errores y dejarlos resueltos. Más de 8 años como encargado de comercio, coordinando un equipo y atendiendo clientes a diario.',
    en: '2nd-year Higher Technical Degree in Systems Analysis student (ISIV), with an overall GPA of 8.40, currently taking the UTN Help Desk course. Trained in programming (Python and Visual Basic .NET), databases and Tier 1 IT support. I build my own projects end to end — a game for iPhone and Android and a web app — with a focus on testing, finding bugs and fixing them. Over 8 years as a store supervisor, leading a team and serving customers every day.',
  } satisfies L,
  availability: {
    es: 'Disponible para trabajo remoto, jornada completa',
    en: 'Available for full-time remote work',
  } satisfies L,

  /** Puestos que busca. Se muestran en Inicio y en Contacto. */
  lookingFor: {
    es: ['Help Desk / Soporte técnico Nivel 1', 'Desarrollo de software junior', 'Testing y QA manual'],
    en: ['Help Desk / Tier 1 IT support', 'Junior software development', 'Manual testing & QA'],
  } satisfies LL,

  languagesSpoken: {
    es: ['Español: nativo', 'Inglés: básico (lectura de documentación técnica)'],
    en: ['Spanish: native', 'English: basic (reading technical documentation)'],
  } satisfies LL,

  email: 'fabiandamico1999@gmail.com',

  /** Solo aparece en el CV en PDF, no en las páginas del sitio. */
  phone: '+54 9 2474 40-9524',

  /** Pegá la dirección completa entre las comillas, por ejemplo 'https://www.linkedin.com/in/tu-usuario/'. */
  linkedin: 'https://www.linkedin.com/in/franco-damico-076834266/' as string,

  /** Por ejemplo 'https://github.com/tu-usuario'. */
  github: 'https://github.com/francodamico' as string,
} as const;
