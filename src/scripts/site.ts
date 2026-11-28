/**
 * Comportamiento del sitio: menú móvil, tema, idioma, apariciones y galería.
 * Se vuelve a inicializar en cada página porque la navegación es suave
 * (las páginas se cambian sin recargar todo el sitio).
 */

/** Se renueva en cada página para no acumular escuchas en `document`. */
let pageAbort = new AbortController();

const reduceMotion = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function store(key: string, value: string) {
  try { localStorage.setItem(key, value); } catch { /* modo privado: se ignora */ }
}

/* ---------- Menú móvil ---------- */
function initMenu() {
  const toggle = document.querySelector<HTMLButtonElement>('[data-menu-toggle]');
  const nav = document.getElementById('site-nav');
  if (!toggle || !nav) return;

  const setOpen = (open: boolean, returnFocus = false) => {
    toggle.setAttribute('aria-expanded', String(open));
    nav.dataset.open = String(open);
    document.documentElement.classList.toggle('menu-open', open);
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) nav.querySelector<HTMLElement>('a')?.focus({ preventScroll: true });
    else if (returnFocus) toggle.focus();
  };

  toggle.addEventListener('click', () => setOpen(toggle.getAttribute('aria-expanded') !== 'true'));
  nav.addEventListener('click', (e) => {
    if ((e.target as HTMLElement).closest('a')) setOpen(false);
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') setOpen(false, true);
  }, { signal: pageAbort.signal });
  // Si se agranda la ventana con el menú abierto, se cierra.
  window.matchMedia('(min-width: 1041px)').addEventListener('change', (e) => {
    if (e.matches) setOpen(false);
  }, { signal: pageAbort.signal });
  // Al cambiar de página, el menú y el bloqueo del scroll se reinician.
  setOpen(false);
}

/* ---------- Tema claro / oscuro ---------- */
function initTheme() {
  const button = document.querySelector<HTMLButtonElement>('[data-theme-toggle]');
  if (!button) return;
  const root = document.documentElement;

  const label = () => {
    const dark = root.dataset.theme === 'dark';
    button.setAttribute('aria-label', (dark ? button.dataset.labelLight : button.dataset.labelDark) || '');
    button.setAttribute('aria-pressed', String(dark));
  };
  label();

  button.addEventListener('click', () => {
    const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
    const apply = () => {
      root.dataset.theme = next;
      store('fd-theme', next);
      label();
    };

    const doc = document as Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void>; finished: Promise<void> } };
    if (!doc.startViewTransition || reduceMotion()) { apply(); return; }

    // Revelado circular desde el botón.
    const r = button.getBoundingClientRect();
    const x = r.left + r.width / 2;
    const y = r.top + r.height / 2;
    const radius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y));
    root.classList.add('theme-switching');
    const vt = doc.startViewTransition(apply);
    vt.ready.then(() => {
      root.animate(
        { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
        { duration: 520, easing: 'cubic-bezier(0.16, 1, 0.3, 1)', pseudoElement: '::view-transition-new(root)' },
      );
    }).catch(() => {});
    vt.finished.finally(() => root.classList.remove('theme-switching'));
  });
}

/* ---------- Idioma ---------- */
function initLang() {
  store('fd-lang', document.documentElement.lang === 'en' ? 'en' : 'es');
  document.querySelectorAll<HTMLAnchorElement>('[data-lang-switch]').forEach((a) => {
    a.addEventListener('click', () => store('fd-lang', a.dataset.langSwitch || 'es'));
  });
}

/* ---------- Apariciones al desplazarse ---------- */
let observer: IntersectionObserver | undefined;
function initReveal() {
  observer?.disconnect();
  const items = document.querySelectorAll<HTMLElement>('[data-reveal]');
  if (!('IntersectionObserver' in window) || reduceMotion()) {
    items.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer?.unobserve(entry.target);
      }
    }
  }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
  items.forEach((el) => observer!.observe(el));
}

/* ---------- Borde del encabezado al desplazarse ---------- */
function onScroll() {
  document.documentElement.classList.toggle('scrolled', window.scrollY > 8);
}

/* ---------- Copiar correo ---------- */
function initCopy() {
  document.querySelectorAll<HTMLButtonElement>('[data-copy]').forEach((btn) => {
    btn.addEventListener('click', async () => {
      const text = btn.dataset.copy || '';
      try {
        await navigator.clipboard.writeText(text);
      } catch {
        return; // sin permiso: el enlace de correo sigue funcionando
      }
      const label = btn.querySelector('[data-copy-label]');
      const original = label?.textContent;
      btn.classList.add('is-copied');
      if (label) label.textContent = btn.dataset.copiedLabel || '✓';
      setTimeout(() => {
        btn.classList.remove('is-copied');
        if (label && original) label.textContent = original;
      }, 1800);
    });
  });
}

/* ---------- Galería con ampliación ---------- */
function initGallery() {
  const dialog = document.querySelector<HTMLDialogElement>('[data-lightbox]');
  if (!dialog) return;
  const img = dialog.querySelector('img')!;
  const caption = dialog.querySelector('figcaption')!;
  document.querySelectorAll<HTMLButtonElement>('[data-zoom]').forEach((btn) => {
    btn.addEventListener('click', () => {
      img.src = btn.dataset.zoom || '';
      img.alt = btn.dataset.alt || '';
      caption.textContent = btn.dataset.alt || '';
      dialog.showModal();
    });
  });
  dialog.addEventListener('click', (e) => {
    if (e.target === dialog || (e.target as HTMLElement).closest('[data-close]')) dialog.close();
  });
}

function init() {
  pageAbort.abort();
  pageAbort = new AbortController();
  initMenu();
  initTheme();
  initLang();
  initReveal();
  initCopy();
  initGallery();
  onScroll();
}

document.addEventListener('astro:page-load', init);
window.addEventListener('scroll', onScroll, { passive: true });
