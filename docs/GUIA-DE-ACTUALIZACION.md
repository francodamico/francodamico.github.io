# Guía de actualización del portafolio

Sitio estático en **español e inglés**, con modo claro y oscuro, publicado **gratis** en **GitHub Pages**.
Hecho con [Astro](https://astro.build): genera páginas HTML reales, rápidas y con dirección propia
(por ejemplo `/es/proyectos/vertical-dungeon/`), que se pueden compartir por separado.

---

## 1. Publicarlo por primera vez (paso a paso)

### Lo que necesitás instalar una sola vez
1. **Git**: https://git-scm.com/download/win (siguiente, siguiente, finalizar).
2. **Node.js 22 LTS**: https://nodejs.org (versión LTS).
3. **Visual Studio Code** (recomendado) para editar los archivos.

### Crear el repositorio en GitHub
1. Entrá a https://github.com y creá tu cuenta (si no la tenés).
   > 📌 ANOTAR: **usuario y contraseña de GitHub**, y activá la verificación en dos pasos.
   > Tu usuario va a formar parte de la dirección del portafolio, así que elegí uno profesional
   > (por ejemplo `francodamico`). Si lo perdés, perdés el acceso al sitio y a tus repositorios.
2. Botón **New repository**.
3. Nombre del repositorio — elegí una de estas dos opciones:
   - **`TU-USUARIO.github.io`** → el portafolio queda en `https://TU-USUARIO.github.io` (la más profesional, recomendada).
   - Cualquier otro nombre, por ejemplo `portafolio` → queda en `https://TU-USUARIO.github.io/portafolio/`.
4. Marcalo como **Public** (GitHub Pages gratis requiere repositorio público) y **no** agregues README.

> El código de Vertical Dungeon y Filevo **no está en este repositorio**: este solo tiene el portafolio.
> Esos proyectos van en repositorios **privados** aparte.

### Subir los archivos
Descomprimí el zip, abrí una terminal **dentro de la carpeta** y ejecutá:

```bash
git init
git add .
git commit -m "Primera versión del portafolio"
git branch -M main
git remote add origin https://github.com/TU-USUARIO/TU-REPOSITORIO.git
git push -u origin main
```

### Activar GitHub Pages
1. En el repositorio: **Settings → Pages**.
2. En **Source** elegí **GitHub Actions**.
3. Andá a la pestaña **Actions**: vas a ver "Publicar portafolio" trabajando. En 1–2 minutos queda en verde ✔.
4. La dirección aparece en **Settings → Pages**.
   > 📌 ANOTAR: **la dirección pública del portafolio**. Es la que va en tu CV, LinkedIn y postulaciones.

Desde ahí, **cada vez que subas un cambio** (`git push`) el sitio se actualiza solo. El PDF del CV es el archivo `public/Franco-Damico.pdf`: para cambiarlo, reemplazá ese archivo.

---

## 2. Cómo actualizar el contenido

Todo tu contenido está en la carpeta **`src/data/`**. No hace falta tocar el diseño.

| Querés cambiar…                       | Archivo                    |
| ------------------------------------- | -------------------------- |
| Correo, LinkedIn, GitHub, disponibilidad | `src/data/site.ts`       |
| Carrera, cursos, trabajos prácticos   | `src/data/education.ts`    |
| Experiencia laboral                   | `src/data/experience.ts`   |
| Conocimientos técnicos                | `src/data/skills.ts`       |
| Proyectos (Vertical Dungeon, Filevo)  | `src/data/projects.ts`     |
| Textos de "Sobre mí"                  | `src/views/About.astro`    |

Cada texto tiene su versión en español (`es`) y en inglés (`en`). **Cambiá siempre los dos.**

### Ver los cambios en tu computadora antes de publicarlos
```bash
npm install      # solo la primera vez
npm run dev      # abre el sitio en http://localhost:4321
```

### Publicar los cambios
```bash
git add .
git commit -m "Actualizo cursos"
git push
```

### Agregar capturas o videos a un proyecto
1. Guardá las imágenes en `public/proyectos/vertical-dungeon/` (formato `.webp` o `.png`, máximo ~1600 px de ancho).
2. En `src/data/projects.ts`, dentro de `media`, agregá:
   ```ts
   { type: 'image', src: 'proyectos/vertical-dungeon/mundo-1.webp',
     alt: { es: 'Mundo 1 del juego', en: 'World 1 of the game' }, width: 1600, height: 900 },
   ```
   Para un video: `type: 'video'` y un archivo `.mp4` corto (menos de 20 MB).
3. La galería aparece sola, con ampliación al hacer clic.

### Cuando Vertical Dungeon salga en Google Play
En `src/data/projects.ts`, borrá las `//` de la línea `link:` y pegá el enlace real. Cambiá `stage: 3` por `stage: 4` y el `status`.

### Sumar un curso, un trabajo práctico o un proyecto
Copiá un bloque completo existente, pegalo y cambiá los datos. Cada trabajo práctico y cada proyecto genera **su propia página** automáticamente.

---

## 3. Contenido pendiente

Al ejecutar `npm run build` se listan todos los datos marcados con `// PENDIENTE`.

## 4. Comandos

| Comando           | Qué hace                                             |
| ----------------- | ---------------------------------------------------- |
| `npm run dev`     | Sitio local con recarga automática                   |
| `npm run build`   | Revisa tipos, compila en `dist/` y lista pendientes  |
| `npm run cv`      | Genera los PDF del CV (requiere Google Chrome)       |
| `npm run preview` | Muestra la versión compilada                         |

## 5. Estructura

```
src/
  data/        ← tu contenido (lo único que vas a editar seguido)
  views/       ← diseño de cada página
  components/  ← piezas reutilizables (monograma FD, tarjetas, galería…)
  i18n/        ← idiomas y direcciones de cada página
  styles/      ← paleta, tipografía y animaciones
  scripts/     ← menú, tema, idioma, apariciones
public/        ← favicon, imagen para redes, capturas
scripts/       ← generación del CV en PDF y aviso de pendientes
.github/       ← publicación automática en GitHub Pages
```
