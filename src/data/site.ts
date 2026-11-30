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
    es: ['Soporte informático', 'Desarrollo de software', 'Análisis de sistemas'],
    en: ['IT support', 'Software development', 'Systems analysis'],
  } satisfies LL,

  summary: {
    es: 'Estudiante de Técnico Superior en Análisis de Sistemas, con el segundo año finalizado y formación en programación, bases de datos y lógica de sistemas. Además, completé el curso de Help Desk —soporte técnico de Nivel 1— en la Universidad Tecnológica Nacional.',
    en: 'Systems Analysis student who has completed the second year, trained in programming, databases and systems logic. I also completed the Help Desk course — Tier 1 IT support — at the National Technological University (UTN).',
  } satisfies L,

  location: {
    es: 'Capitán Sarmiento, Buenos Aires, Argentina',
    en: 'Capitán Sarmiento, Buenos Aires, Argentina',
  } satisfies L,

  /** Perfil del currículum (web, PDF y Word): presenta, no pide. */
  cvProfile: {
    es: 'Estudiante de Técnico Superior en Análisis de Sistemas (ISIV), con el 2.º año finalizado y un promedio general de 8,40, y con el curso de Help Desk de la UTN completo. Formación en programación (Python y Visual Basic .NET), bases de datos y soporte técnico de Nivel 1. Desarrollo proyectos propios de principio a fin —un videojuego para iPhone y Android y una aplicación web— con foco en probar, encontrar errores y dejarlos resueltos. Más de 10 años como encargado de comercio, coordinando un equipo y atendiendo clientes a diario.',
    en: 'Higher Technical Degree in Systems Analysis student (ISIV), with my 2nd year completed and an overall GPA of 8.40, and the UTN Help Desk course completed. Trained in programming (Python and Visual Basic .NET), databases and Tier 1 IT support. I build my own projects end to end — a game for iPhone and Android and a web app — with a focus on testing, finding bugs and fixing them. Over 10 years as a store supervisor, leading a team and serving customers every day.',
  } satisfies L,
  /** Disponibilidad horaria (Inicio). */
  availability: {
    es: 'Jornada completa',
    en: 'Full-time',
  } satisfies L,

  /** Disponibilidad para empezar (Sobre mí y Contacto). */
  availableFrom: {
    es: 'Inmediata',
    en: 'Immediate',
  } satisfies L,

  /** Frase de Contacto. */
  interest: {
    es: 'Me interesa aplicar y seguir desarrollando mis conocimientos en el área de IT.',
    en: 'I want to apply and keep growing my knowledge in the IT field.',
  } satisfies L,

  /** Puestos que busca. Se muestran en Inicio y en Contacto. */
  lookingFor: {
    es: ['Help Desk / Soporte técnico Nivel 1', 'Desarrollo de software junior', 'Testing y QA manual'],
    en: ['Help Desk / Tier 1 IT support', 'Junior software development', 'Manual testing & QA'],
  } satisfies LL,

  languagesSpoken: {
    es: ['Español: nativo', 'Inglés: básico'],
    en: ['Spanish: native', 'English: basic'],
  } satisfies LL,

  email: 'fabiandamico1999@gmail.com',

  /** Aparece en el CV y en Contacto (WhatsApp). */
  phone: '+54 9 2474 40-9524',
  whatsapp: 'https://wa.me/5492474409524',

  /** Pegá la dirección completa entre las comillas, por ejemplo 'https://www.linkedin.com/in/tu-usuario/'. */
  linkedin: 'https://www.linkedin.com/in/franco-damico-076834266/' as string,

  /** Por ejemplo 'https://github.com/tu-usuario'. */
  github: 'https://github.com/francodamico' as string,
} as const;
