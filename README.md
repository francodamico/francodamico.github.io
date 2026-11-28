<div align="center">

# Franco Damico — Portafolio profesional

**Analista de Sistemas en formación · Soporte técnico · Desarrollo de software**

[**francodamico.github.io**](https://francodamico.github.io) · [LinkedIn](https://www.linkedin.com/in/franco-damico-076834266/) · [fabiandamico1999@gmail.com](mailto:fabiandamico1999@gmail.com)

</div>

---

Sitio personal donde presento mi formación, mi experiencia y mis proyectos: los trabajos de la carrera de Analista de Sistemas (ISIV), mis prácticas de mesa de ayuda en la UTN y mis proyectos propios.

## Qué incluye

- **Español e inglés**, con dirección propia para cada página y para cada idioma.
- **Modo claro y oscuro**, que respeta la preferencia del sistema operativo.
- **Estudios de caso** de cada proyecto: problema, solución, funcionamiento, tecnologías y estado.
- **Demo ejecutable en el navegador**: el gestor de tareas en Python corre con [Pyodide](https://pyodide.org), sin instalar nada.
- **Currículum en PDF** generado automáticamente a partir del mismo contenido del sitio, en español y en inglés.
- **Accesibilidad**: navegación por teclado, contraste adecuado y respeto por la preferencia de movimiento reducido.

## Tecnologías

| Área | Herramientas |
| --- | --- |
| Sitio | [Astro](https://astro.build) (sitio estático), TypeScript, CSS propio |
| Tipografía | Fraunces, Inter y JetBrains Mono (autoalojadas) |
| CV en PDF | Playwright + Chrome, a partir de la página del currículum |
| Publicación | GitHub Actions → GitHub Pages |

## Estructura

```
src/
  data/        contenido del sitio (formación, cursos, experiencia, proyectos)
  views/       diseño de cada página
  components/  piezas reutilizables (monograma FD, tarjetas, galería, demo de Python)
  i18n/        idiomas y direcciones de cada página
  styles/      paleta, tipografía y animaciones
public/        favicon, imagen para redes y archivos de las demos
scripts/       generación del CV en PDF y control de contenido pendiente
```

## Ejecutarlo localmente

```bash
npm install
npm run dev      # http://localhost:4321
npm run build    # compila en dist/
```

Cada cambio que llega a la rama `main` se publica automáticamente.

---

<sub>Diseño y desarrollo: Franco Damico, con asistencia de inteligencia artificial.</sub>
