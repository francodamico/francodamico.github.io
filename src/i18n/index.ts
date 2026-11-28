/**
 * Sistema de idiomas y rutas.
 *
 * Cada página tiene una "clave" (por ejemplo `about`) y una dirección en cada
 * idioma (por ejemplo `/es/sobre-mi/` y `/en/about/`). Así el selector de idioma
 * siempre lleva a la misma página en el otro idioma.
 */
import { projects } from '../data/projects';
import { coursework } from '../data/education';

export const languages = ['es', 'en'] as const;
export type Lang = (typeof languages)[number];
export const defaultLang: Lang = 'es';

/** Texto en los dos idiomas. */
export type L = { es: string; en: string };
/** Lista de textos en los dos idiomas. */
export type LL = { es: string[]; en: string[] };

export const t = (text: L, lang: Lang): string => text[lang];
export const tl = (list: LL, lang: Lang): string[] => list[lang];

type Slugs = { es: string; en: string };

const staticRoutes = {
  home: { es: '', en: '' },
  about: { es: 'sobre-mi', en: 'about' },
  education: { es: 'formacion', en: 'education' },
  experience: { es: 'experiencia', en: 'experience' },
  skills: { es: 'conocimientos', en: 'skills' },
  ai: { es: 'conocimientos/inteligencia-artificial', en: 'skills/applied-ai' },
  projects: { es: 'proyectos', en: 'projects' },
  contact: { es: 'contacto', en: 'contact' },
  cv: { es: 'curriculum', en: 'resume' },
} satisfies Record<string, Slugs>;

export type StaticKey = keyof typeof staticRoutes;
export type RouteKey = StaticKey | `project:${string}` | `work:${string}`;

export function slugFor(key: RouteKey): Slugs {
  if (key.startsWith('project:')) {
    const slug = key.slice('project:'.length);
    return { es: `proyectos/${slug}`, en: `projects/${slug}` };
  }
  if (key.startsWith('work:')) {
    const slug = key.slice('work:'.length);
    return { es: `formacion/trabajos/${slug}`, en: `education/coursework/${slug}` };
  }
  const route = staticRoutes[key as StaticKey];
  if (!route) throw new Error(`Ruta desconocida: ${key}`);
  return route;
}

/** Todas las páginas del sitio, para generarlas en los dos idiomas. */
export function allRouteKeys(): RouteKey[] {
  return [
    ...(Object.keys(staticRoutes) as StaticKey[]),
    ...projects.map((p) => `project:${p.slug}` as const),
    ...coursework.map((w) => `work:${w.slug}` as const),
  ];
}

const base = import.meta.env.BASE_URL.replace(/\/?$/, '/');

/** Dirección de una página en un idioma, respetando la base de GitHub Pages. */
export function href(key: RouteKey, lang: Lang, hash?: string): string {
  const slug = slugFor(key)[lang];
  const path = `${base}${lang}/${slug ? `${slug}/` : ''}`;
  return hash ? `${path}#${hash}` : path;
}

/** Dirección de un archivo de /public (imágenes, PDF, favicon). */
export function asset(path: string): string {
  return `${base}${path.replace(/^\//, '')}`;
}

export const otherLang = (lang: Lang): Lang => (lang === 'es' ? 'en' : 'es');
