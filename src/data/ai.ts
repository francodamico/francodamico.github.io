/**
 * INTELIGENCIA ARTIFICIAL APLICADA
 */
import type { L, LL } from '../i18n';

export const aiTools = ['ChatGPT', 'Claude', 'Gemini'];

export const aiIntro: L = {
  es: 'Uso herramientas de inteligencia artificial generativa como apoyo de trabajo: para entender problemas, planificar, desarrollar con asistencia, probar y documentar. La herramienta propone; yo defino el objetivo, reviso cada resultado y decido qué se usa.',
  en: 'I use generative AI tools as a working aid: to understand problems, plan, build with assistance, test and document. The tool suggests; I set the goal, review every result and decide what gets used.',
};

export const aiCompetencies: LL = {
  es: [
    'Formulación de instrucciones precisas y con contexto (prompt engineering)',
    'Análisis y resolución de problemas',
    'Desarrollo de software asistido',
    'Testing y detección de errores',
    'Evaluación crítica de los resultados',
    'Planificación de proyectos',
    'Documentación técnica',
    'Elección de la herramienta adecuada según la tarea',
  ],
  en: [
    'Writing precise, context-rich instructions (prompt engineering)',
    'Problem analysis and solving',
    'AI-assisted software development',
    'Testing and bug detection',
    'Critical evaluation of results',
    'Project planning',
    'Technical documentation',
    'Choosing the right tool for each task',
  ],
};

/** Método de trabajo, en pasos. */
export const aiMethod: { title: L; text: L }[] = [
  {
    title: { es: 'Definir el problema', en: 'Define the problem' },
    text: { es: 'Antes de pedir nada, escribo qué quiero lograr, para quién y con qué límites.', en: 'Before asking for anything, I write down what I want to achieve, for whom and within which limits.' },
  },
  {
    title: { es: 'Dar contexto preciso', en: 'Give precise context' },
    text: { es: 'Comparto la información necesaria —requisitos, errores, capturas— y nada que sea privado o sensible.', en: 'I share what is needed — requirements, errors, screenshots — and nothing private or sensitive.' },
  },
  {
    title: { es: 'Evaluar con criterio', en: 'Evaluate critically' },
    text: { es: 'Reviso cada propuesta, comparo alternativas y pido explicaciones hasta entender qué hace y por qué.', en: 'I review every suggestion, compare alternatives and ask for explanations until I understand what it does and why.' },
  },
  {
    title: { es: 'Probar de verdad', en: 'Test for real' },
    text: { es: 'Nada se da por bueno sin probarlo: reproduzco errores, verifico correcciones y busco casos límite.', en: 'Nothing is accepted until tested: I reproduce bugs, verify fixes and look for edge cases.' },
  },
  {
    title: { es: 'Documentar', en: 'Document' },
    text: { es: 'Dejo registrado qué se hizo y qué falta, para poder retomar y mejorar.', en: 'I record what was done and what is left, so the work can be picked up and improved.' },
  },
];

/** Dónde se puede ver aplicado. */
export const aiInPractice: { project: string; text: L }[] = [
  {
    project: 'tower-of-the-last-rune',
    text: {
      es: 'Definí las mecánicas, la progresión y la economía del juego; desarrollé con asistencia de IA, produje el arte con herramientas generativas y probé cada versión para encontrar y corregir errores. Usé un segundo asistente como revisor crítico de cada etapa.',
      en: 'I defined the game’s mechanics, progression and economy; built it with AI assistance, produced the art with generative tools and tested every version to find and fix bugs. A second assistant acted as a critical reviewer at every stage.',
    },
  },
  {
    project: 'filevo',
    text: {
      es: 'Usé dos asistentes distintos con roles separados: uno para desarrollar y otro como revisor crítico de seguridad, errores y alcance.',
      en: 'I used two different assistants with separate roles: one for development and another as a critical reviewer of security, bugs and scope.',
    },
  },
];
