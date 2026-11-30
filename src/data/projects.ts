/**
 * PROYECTOS PROPIOS
 * ------------------------------------------------------------
 * Cada proyecto tiene su propia página (estudio de caso).
 *
 * IMÁGENES Y VIDEOS: guardalos en /public/proyectos/<slug>/ y sumalos en
 * `media`. Recomendado: capturas en formato .webp de no más de 1600 px de ancho.
 * Si `media` está vacío, la galería no se muestra.
 *
 * El código fuente de estos proyectos es PRIVADO: no se publica ningún enlace.
 */
import type { L, LL } from '../i18n';

export type Media =
  | { type: 'image'; src: string; alt: L; width: number; height: number }
  | { type: 'video'; src: string; poster?: string; alt: L; width: number; height: number };

export type Project = {
  slug: string;
  name: string;
  number: string;
  category: L;
  status: L;
  /** Etapa para el indicador visual: 0 idea · 1 desarrollo · 2 pruebas · 3 publicación · 4 publicado */
  stage: 0 | 1 | 2 | 3 | 4;
  studio?: string;
  tagline: L;
  /** 1. Qué idea originó el proyecto */
  origin: L;
  /** 2. Qué solución se desarrolló */
  solution: L;
  /** 3. Cómo funciona */
  howItWorks: LL;
  /** Características implementadas (no futuras). */
  features: LL;
  tech: string[];
  /** Participación en el desarrollo */
  role: LL;
  /** 5. Qué resultados se pueden comprobar */
  results: LL;
  /** Datos de la ficha técnica */
  facts: { label: L; value: L }[];
  media: Media[];
  /** Enlace público (Google Play, sitio). Vacío hasta que exista. */
  link?: { label: L; url: string };
  privacy: L;
};

export const projects: Project[] = [
  {
    slug: 'tower-of-the-last-rune',
    name: 'Tower of the Last Rune',
    number: '01',
    category: { es: 'Videojuego para iPhone y Android', en: 'iPhone & Android game' },
    status: { es: 'En preparación para la App Store', en: 'Preparing for App Store release' },
    stage: 3,
    tagline: {
      es: 'Un arcade vertical de un solo toque: escalar una torre mítica que nadie conquistó, esquivando trampas entre dos paredes.',
      en: 'A one-tap vertical arcade game: climb a mythical tower no one has ever conquered, dodging traps between two walls.',
    },
    origin: {
      es: 'La idea fue crear un juego para celular simple de entender y de jugar: con un toque en la pantalla el personaje cambia de pared, y la dificultad crece de a poco sin volverse imposible. Empezó como un prototipo y fue creciendo hasta convertirse en mi primer videojuego.',
      en: 'The idea was a mobile game that is simple to understand and to play: one tap on the screen switches walls, and difficulty ramps up gradually without becoming impossible. It started as a prototype and grew into my first video game.',
    },
    solution: {
      es: 'Un juego completo con campaña por niveles, modo infinito, campeones desbloqueables, economía interna, cuentas de usuario y guardado en la nube, empaquetado como aplicación nativa para iPhone y Android.',
      en: 'A complete game with a level-based campaign, endless mode, unlockable champions, an in-game economy, user accounts and cloud saves, packaged as a native app for iPhone and Android.',
    },
    howItWorks: {
      es: [
        'El juego está hecho con tecnologías web (HTML5, JavaScript y Canvas 2D) y se empaqueta como aplicación nativa con Capacitor.',
        'Firebase resuelve las cuentas de usuario (Authentication) y el guardado del progreso en la nube (Firestore), con reglas de seguridad.',
        'Hay dos proyectos de Firebase separados —desarrollo y producción— para probar sin poner en riesgo los datos reales.',
        'La versión de iPhone se compila en la nube con Codemagic, a partir de un repositorio privado.',
        'El arte en pixel art se produce con PixelLab y la animación de presentación, con Blender.',
      ],
      en: [
        'The game is built with web technologies (HTML5, JavaScript and Canvas 2D) and packaged as a native app with Capacitor.',
        'Firebase handles user accounts (Authentication) and cloud saves (Firestore), protected by security rules.',
        'Two separate Firebase projects — development and production — allow testing without risking real data.',
        'The iPhone build is compiled in the cloud with Codemagic from a private repository.',
        'Pixel art is produced with PixelLab and the intro animation with Blender.',
      ],
    },
    features: {
      es: ['Campaña por niveles con dificultad progresiva', 'Modo infinito con récords', 'Campeones con animaciones y habilidades propias', 'Tienda, monedas y recompensas', 'Personalización: estelas, marcos y estandartes de perfil', 'Misiones y calendario de recompensas', 'Cuentas de usuario y guardado en la nube', 'Disponible en español, inglés y portugués', 'Publicidad solo voluntaria (videos con recompensa)'],
      en: ['Level-based campaign with progressive difficulty', 'Endless mode with high scores', 'Champions with their own animations and abilities', 'Shop, coins and rewards', 'Customization: trails, frames and profile banners', 'Missions and rewards calendar', 'User accounts and cloud saves', 'Available in Spanish, English and Portuguese', 'Optional ads only (rewarded videos)'],
    },
    tech: ['HTML5', 'JavaScript', 'Canvas 2D', 'Capacitor', 'Firebase', 'Codemagic', 'PixelLab', 'Blender'],
    role: {
      es: ['Idea, diseño del juego y definición de mecánicas', 'Diseño de la progresión y de la economía interna', 'Dirección artística y producción del arte con herramientas de IA', 'Desarrollo iterativo asistido por IA', 'Pruebas funcionales en emulador y dispositivos', 'Detección y corrección de errores', 'Preparación legal y técnica para publicar en las tiendas'],
      en: ['Concept, game design and mechanics', 'Progression and in-game economy design', 'Art direction and art production with AI tools', 'Iterative, AI-assisted development', 'Functional testing on emulator and devices', 'Bug detection and fixing', 'Legal and technical preparation for store release'],
    },
    results: {
      es: ['Juego funcional de punta a punta, probado en emulador y en dispositivos', 'Renovación visual completa en pixel art', 'Cuentas, guardado en la nube y compilación de iPhone en etapa de verificación previa al lanzamiento'],
      en: ['Fully working game, tested on emulator and devices', 'Complete pixel-art visual overhaul', 'Accounts, cloud saves and iPhone build under pre-launch verification'],
    },
    facts: [
      { label: { es: 'Plataformas', en: 'Platforms' }, value: { es: 'iPhone (primero) y Android', en: 'iPhone (first) and Android' } },
      { label: { es: 'Género', en: 'Genre' }, value: { es: 'Arcade vertical de un toque', en: 'One-tap vertical arcade' } },
      { label: { es: 'Idiomas', en: 'Languages' }, value: { es: 'Español, inglés y portugués', en: 'Spanish, English and Portuguese' } },
    ],
    media: [
      { type: 'image', src: 'proyectos/tower-of-the-last-rune/titulo.webp', alt: { es: 'Pantalla de título', en: 'Title screen' }, width: 600, height: 1298 },
      { type: 'image', src: 'proyectos/tower-of-the-last-rune/menu.webp', alt: { es: 'Menú principal con el campeón elegido', en: 'Main menu with the selected champion' }, width: 600, height: 1298 },
      { type: 'image', src: 'proyectos/tower-of-the-last-rune/niveles.webp', alt: { es: 'Mapa de niveles del primer mundo', en: 'Level map of the first world' }, width: 600, height: 1298 },
      { type: 'image', src: 'proyectos/tower-of-the-last-rune/partida.webp', alt: { es: 'Inicio de una partida', en: 'Start of a run' }, width: 600, height: 1298 },
      { type: 'image', src: 'proyectos/tower-of-the-last-rune/tienda.webp', alt: { es: 'Tienda de campeones', en: 'Champion shop' }, width: 600, height: 1298 },
      { type: 'image', src: 'proyectos/tower-of-the-last-rune/inventario.webp', alt: { es: 'Inventario de campeones y aspectos', en: 'Champion and skin inventory' }, width: 600, height: 1298 },
    ],
    // link: { label: { es: 'Descargar en la App Store', en: 'Download on the App Store' }, url: 'https://apps.apple.com/...' },
    privacy: {
      es: 'Proyecto comercial: el código fuente es privado y no existe una versión jugable en la web. Se podrá descargar desde las tiendas oficiales.',
      en: 'Commercial project: the source code is private and there is no playable web version. It will be available from the official stores.',
    },
  },
  {
    slug: 'filevo',
    name: 'Filevo',
    number: '02',
    category: { es: 'Aplicación web de productividad', en: 'Productivity web app' },
    status: { es: 'En desarrollo', en: 'In development' },
    stage: 1,
    tagline: {
      es: 'Herramientas para convertir y trabajar con documentos PDF, Word y Excel de forma simple, desde el navegador.',
      en: 'Tools to convert and work with PDF, Word and Excel documents simply, right from the browser.',
    },
    origin: {
      es: 'Muchas personas necesitan unir, convertir o procesar documentos para la escuela o el trabajo, y las herramientas más conocidas limitan mucho su versión gratuita. Filevo busca ofrecer más funciones gratis, sostenidas con publicidad discreta.',
      en: 'Many people need to merge, convert or process documents for school or work, and the best-known tools heavily limit their free tier. Filevo aims to offer more for free, supported by unobtrusive advertising.',
    },
    solution: {
      es: 'Una aplicación web que reúne herramientas para documentos PDF, Word y Excel. Las tareas livianas se procesan directamente en el navegador del usuario, sin subir archivos; las conversiones pesadas se resuelven en un servidor.',
      en: 'A web app that brings together tools for PDF, Word and Excel documents. Lightweight tasks run directly in the user’s browser, without uploading files; heavy conversions are handled on a server.',
    },
    howItWorks: {
      es: [
        'La interfaz está hecha con Next.js, React, TypeScript y Tailwind CSS.',
        'pdf-lib y PDF.js leen y modifican los PDF en el propio navegador, lo que mejora la privacidad y la velocidad.',
        'Tesseract.js permite reconocer texto en imágenes (OCR).',
        'Para conversiones complejas, un servidor usa LibreOffice y Ghostscript.',
      ],
      en: [
        'The interface is built with Next.js, React, TypeScript and Tailwind CSS.',
        'pdf-lib and PDF.js read and modify PDFs right in the browser, improving privacy and speed.',
        'Tesseract.js recognizes text in images (OCR).',
        'For complex conversions, a server uses LibreOffice and Ghostscript.',
      ],
    },
    features: {
      es: ['Herramientas para PDF, Word y Excel en una misma aplicación', 'Procesamiento local en el navegador para las tareas livianas', 'Reconocimiento de texto en imágenes (OCR)', 'Interfaz preparada para varios idiomas'],
      en: ['PDF, Word and Excel tools in a single app', 'Local, in-browser processing for lightweight tasks', 'Text recognition in images (OCR)', 'Interface ready for multiple languages'],
    },
    tech: ['Next.js', 'React', 'TypeScript', 'Tailwind CSS', 'pdf-lib', 'PDF.js', 'Tesseract.js', 'LibreOffice', 'Ghostscript'],
    role: {
      es: ['Idea y definición del producto', 'Planificación de herramientas y alcance', 'Desarrollo con apoyo de herramientas de IA', 'Pruebas funcionales y detección de errores'],
      en: ['Product idea and definition', 'Tool planning and scope', 'Development supported by AI tools', 'Functional testing and bug detection'],
    },
    results: {
      es: ['Proyecto en desarrollo'],
      en: ['Project in development'],
    },
    facts: [
      { label: { es: 'Plataforma', en: 'Platform' }, value: { es: 'Web', en: 'Web' } },
      { label: { es: 'Tipo', en: 'Type' }, value: { es: 'Herramientas para PDF, Word y Excel', en: 'PDF, Word and Excel tools' } },
      { label: { es: 'Modelo', en: 'Model' }, value: { es: 'Gratuito con publicidad', en: 'Free, ad-supported' } },
    ],
    media: [],
    privacy: {
      es: 'El código fuente es privado. Solo se muestran funciones realmente implementadas.',
      en: 'The source code is private. Only features that are actually implemented are shown.',
    },
  },
];
