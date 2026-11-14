# Portafolio editorial — Spec de diseño

**Fecha:** 2026-11-14
**Referencia:** https://dribbble.com/shots/26995447-Personal-Portfolio-Website-Animations
**Autor de la referencia:** Dymas Alfin (Mikan Team)
**Estado:** Aprobado para planificación

---

## 1. Evidencia analizada

El shot es un video de **21,57 s, 1566×1080, 60 fps** (1.294 frames). Se descargaron el MP4 y el poster y se extrajeron 12 frames representativos. El video muestra un recorrido continuo por:

1. Apertura del sitio dentro de un marco tipo ventana, sobre un fondo de nubes.
2. Hero con el nombre gigante, retrato y datos de contacto.
3. Trabajo seleccionado con filtros y tarjetas de proyecto.
4. Vista de detalle de un proyecto.
5. Servicios en acordeón.
6. Experiencia sobre una sección oscura a sangre.
7. Cierre de contacto con nubes visibles y CTA.

### Paleta publicada por el autor

| Hex | Uso observado |
|---|---|
| `#FDFDFD` | Fondo del sitio / papel |
| `#707070` | Texto secundario |
| `#0A0909` | Tinta / texto principal |
| `#5E3A30` | Acento marrón oscuro (artwork de proyectos) |
| `#CEB3A6` | Acento arena (artwork de proyectos) |
| `#9C6455` | Acento terracota (artwork de proyectos) |

El sitio es monocromo; los tres marrones aparecen en las imágenes de caso de estudio, no en la interfaz.

### Medidas observadas (normalizadas a 1044 px de ancho de frame)

- Marco: 84 px de margen lateral, esquinas ~16 px, borde 1 px, sombra amplia.
- Contenido: ~876 px de ancho, padding lateral ~64 px.
- Nav: píldora de estado a la izquierda, 4 enlaces centrados, CTA negro a la derecha.
- Hero: nombre ~170 px, outline en la primera palabra y sólido en la segunda; retrato centrado que tapa parte de las letras.
- Trabajo: fantasma tipográfico "PORTFOLIO" detrás de `/SELECTED WORK`; grid de 2 columnas.
- Servicios: filas con borde inferior; la fila abierta se convierte en panel gris con un abanico de 3 mockups.
- Experiencia: bloque oscuro a sangre, filas empresa/rol/fechas.
- Contacto: fondo de nubes, titular centrado, CTA negro.

---

## 2. Objetivo

Construir un portafolio personal **one-page** (con detalle de proyecto) que replique la composición, jerarquía, tipografía y lenguaje de movimiento del shot, con contenido propio y calidad de producción:

- Next.js 16 (App Router) + React 19 + TypeScript.
- Tailwind CSS v4 + variables de diseño.
- Motion 14 para animaciones.
- Bilingüe EN/ES con rutas estáticas.
- Deploy en Vercel.

### No objetivos

- CMS o base de datos. El contenido vive en archivos TypeScript tipados.
- Blog, autenticación, formulario con backend. El contacto es `mailto:`.
- Copiar el nombre, retrato, casos de estudio o marca personal del autor de la referencia.

---

## 3. Audiencia y principios

**Audiencia:** reclutadores de producto, clientes freelance y leads de diseño.

**Principios:**

1. **Claridad antes que espectáculo.** La animación acompaña la lectura; nunca la bloquea.
2. **Jerarquía tipográfica editorial.** Titulares grandes, mucho aire, pocas cajas.
3. **Trabajo primero.** El scroll lleva del nombre a los proyectos en menos de dos pantallas.
4. **Confianza.** Disponibilidad, experiencia y contacto visibles sin buscar.
5. **Rendimiento.** El sitio debe sentirse inmediato incluso con nubes y transiciones.

---

## 4. Arquitectura de información

```
/                       → redirect 307 a /en
/[locale]               → Home one-page
  #work
  #service
  #experience
  #contact
/[locale]/work/[slug]   → Detalle de proyecto
```

Idiomas: `en` (por defecto) y `es`. Todas las rutas se generan estáticamente.

### Home

1. **Nav** — estado de disponibilidad, Work/Service/Experience/Contact con contadores, selector EN/ES, CTA "Let's Talk".
2. **Hero** — nombre outline+sólido, retrato, rol, tagline, CTA, 4 redes.
3. **Selected Work** — fantasma "PORTFOLIO", filtros All/Real/Exploration, 4 tarjetas, "View All Work".
4. **Service** — acordeón de 3 servicios; el primero abierto por defecto.
5. **Experience** — bloque oscuro con 4 roles y fechas.
6. **Contact** — nubes, titular, CTA y footer.

### Detalle de proyecto

- Barra superior con "Back" y píldora de disponibilidad.
- Tags, título, tipo, resumen, "Live Preview" y "Contact Me".
- Meta lateral: Service, Timeline, Tools.
- Cover grande y galería.
- Enlace al siguiente proyecto.
- Selector de idioma.

---

## 5. Sistema de layout

### Marco y scroll

El sitio vive dentro de una tarjeta con esquinas redondeadas sobre un fondo de nubes fijo. El scroll ocurre **dentro** de la tarjeta, no en `window`.

- `100dvh` de alto, padding exterior `16px` móvil, `6vh 6vw` desktop.
- Tarjeta: `max-width: 1440px`, alto completo, `border-radius: 20px`, borde `1px rgba(10,9,9,.10)`, sombra `0 30px 80px -20px rgba(0,0,0,.35)`.
- En móvil: padding `0`, radio `0`, la tarjeta ocupa toda la pantalla.
- Scroll root: `overflow-y: auto`, `overscroll-behavior: contain`, `scroll-behavior: smooth`, scrollbar fina y discreta.
- Contenido: `max-width: 1180px`, padding lateral `20px / 32px / 48px`.
- Secciones: `scroll-margin-top: 96px` para compensar el nav sticky.

### Fondo de nubes

- Base `#D9D8D5`.
- 5–7 blobs radiales con `filter: blur(50–90px)` en capas claras y oscuras.
- Grano sutil (SVG `feTurbulence`) al 4 % de opacidad.
- Deriva lenta de 40–80 s y parallax vertical de ±60 px ligado al scroll.
- Sin JS: se ve una composición estática correcta.

### Responsive

| Breakpoint | Cambios |
|---|---|
| `< 640px` | Marco a sangre; nav compacto; hero apilado; work 1 columna; servicios sin abanico de imágenes grande; experiencia en 2 líneas por fila; contacto centrado. |
| `640–1024px` | Work 2 columnas; hero intermedio; nav completo si cabe. |
| `> 1024px` | Composición completa del shot. |
| `> 1536px` | Tarjeta limitada a 1440 px, nubes ganan protagonismo. |

---

## 6. Tokens de diseño

```css
--color-paper: #FDFDFD;
--color-ink: #0A0909;
--color-muted: #707070;
--color-line: rgba(10, 9, 9, 0.10);
--color-panel: #EFEDEA;
--color-panel-strong: #B4B1AD;
--color-night: #171614;
--color-night-muted: #A7A5A1;
--color-accent-clay: #9C6455;
--color-accent-sand: #CEB3A6;
--color-accent-cocoa: #5E3A30;
--color-status: #35C759;

--radius-card: 20px;
--radius-control: 999px;
--shadow-float: 0 18px 40px -18px rgba(0, 0, 0, 0.35);
--shadow-card: 0 30px 80px -20px rgba(0, 0, 0, 0.35);
--ease-out: cubic-bezier(0.22, 1, 0.36, 1);
--ease-in-out: cubic-bezier(0.65, 0, 0.35, 1);
```

Reglas:

- Sin gradientes en la interfaz salvo el fondo de nubes y los placeholders de artwork.
- Bordes de 1 px; sombras solo en elementos flotantes (marco, píldoras, CTA).
- Radios: tarjetas 8 px, controles y píldoras 999 px, paneles 12 px.

---

## 7. Tipografía

- **Display:** Inter Tight, pesos 500/700/800. Titulares en mayúsculas y `letter-spacing: -0.055em`.
- **Texto:** Inter, pesos 400/500/600.
- Escala fluida:

| Rol | Tamaño | Notas |
|---|---|---|
| Nombre hero | `clamp(3.5rem, 12vw, 10.5rem)` | Outline 1.5 px en la primera palabra |
| Titular de contacto | `clamp(3rem, 7vw, 6.5rem)` | Mayúsculas, tracking cerrado |
| Título de sección | `clamp(2.25rem, 5vw, 4rem)` | Prefijo `/` en gris |
| Fantasma | `14vw` | Opacidad 4 %, `aria-hidden` |
| Título de proyecto | `clamp(1.25rem, 2.2vw, 1.75rem)` | Peso 500 |
| Cuerpo | `14–16px` / `1.6` | Máx. 62 ch |
| Eyebrow | `11px` | Mayúsculas, tracking `0.12em` |

El nombre del hero se compone en dos palabras: la primera con `-webkit-text-stroke` y relleno transparente; la segunda sólida. En navegadores sin soporte, ambas se ven sólidas (fallback aceptable).

---

## 8. Inventario de componentes

### Layout

- `CloudBackdrop` — capas de nubes + grano, `aria-hidden`.
- `SiteFrame` — tarjeta, borde, sombra.
- `ScrollRoot` — contenedor de scroll + contexto con su `ref`.
- `Nav` — sticky, blur al scrollear, contadores, CTA.
- `NavLinks` — anclas con contador `[NN]`.
- `MobileMenu` — overlay, focus trap, Escape.
- `LocaleSwitch` — EN/ES preservando ruta y hash.
- `StatusPill` — punto verde + texto.
- `ArrowButton` — variantes dark/light/outline, flecha `↗`.

### Secciones

- `Hero` + `Portrait` (con fallback de monograma).
- `WorkSection` + `WorkFilter` + `ProjectCard`.
- `ProjectDetail` + `ProjectMeta` + `ProjectGallery`.
- `ServicesSection` + `ServiceAccordion`.
- `ExperienceSection`.
- `ContactSection` + `Footer`.

### Primitivas

- `GhostWord` — palabra fantasma con parallax.
- `SectionHeading` — eyebrow + fantasma + título.
- `Reveal` — fade/slide al entrar en viewport.
- `SplitText` — reveal por palabras con `aria-label` completo.
- `Parallax` — wrapper de desplazamiento suave.
- `Magnetic` — atracción sutil del CTA al puntero.

---

## 9. Sistema de movimiento

### Principios

- Solo `transform`, `opacity` y `clip-path`.
- Duraciones: 0.25 s (micro), 0.6–0.9 s (entradas), 1.1–1.3 s (hero).
- Easing principal: `cubic-bezier(0.22, 1, 0.36, 1)`.
- Stagger: 60–80 ms.
- Nada se anima más de una vez por sesión salvo hover, parallax y acordeón.

### Inventario

| Momento | Movimiento |
|---|---|
| Carga | Marco con fade + scale 0.985→1; nav stagger desde `y:-12`; nombre con máscara `inset(0 0 100% 0)` y `y:40`; retrato con máscara desde abajo + scale 1.06→1; columnas fade. |
| Scroll de sección | `Reveal`: `opacity 0→1`, `y 28→0`, `once`, `margin: -15%`. |
| Fantasmas | `translateY` 40→-40 px según progreso de la sección. |
| Nubes | Parallax vertical ±60 px + deriva CSS de 40–80 s. |
| Nav | Al pasar 24 px: fondo `paper/80`, blur 16 px, borde inferior. |
| Tarjeta de trabajo | Imagen `scale 1→1.04`; borde se oscurece; aparece flecha circular. |
| Filtros | `layout` + `AnimatePresence` al cambiar de categoría. |
| Acordeón | Altura automática, contenido fade/slide, flecha rota 45°, solo uno abierto. |
| Detalle de proyecto | Transición de página fade + `y:12`; cover con máscara; meta en stagger. |
| Contacto | Titular con reveal por líneas; botón magnético. |
| Cambio de idioma | Transición de página corta; scroll al top. |

### Reduced motion

- `<MotionConfig reducedMotion="user">` global.
- `Reveal` y `SplitText` renderizan estáticos con `data-motion="static"`.
- Nubes sin deriva ni parallax; hover solo cambia color.
- Los tests e2e emulan `prefers-reduced-motion: reduce` y verifican que todo el contenido es visible.

---

## 10. Modelo de contenido

Todo el contenido es tipado y vive en `content/`. Ningún texto va hardcodeado en componentes.

```ts
export const locales = ['en', 'es'] as const;
export type Locale = (typeof locales)[number];

export type ProjectCategory = 'real' | 'exploration';

export interface Project {
  slug: string;
  title: string;
  year: string;
  category: ProjectCategory;
  tags: string[];                       // etiquetas visibles, p. ej. "Landing Page"
  summary: Record<Locale, string>;
  services: Record<Locale, string[]>;
  timeline: string;
  tools: ToolId[];
  cover: string;                        // ruta pública
  gallery: string[];
  liveUrl?: string;
  accent: 'clay' | 'sand' | 'cocoa' | 'ink';
}

export interface Service {
  id: string;
  title: Record<Locale, string>;
  description: Record<Locale, string>;
  images: string[];
}

export interface ExperienceItem {
  company: string;
  role: Record<Locale, string>;
  start: string;
  end: string | null;                   // null = actual
}

export interface SocialLink {
  label: string;
  href: string;
  icon: 'dribbble' | 'instagram' | 'linkedin' | 'behance';
}
```

### Placeholders iniciales

- Nombre: **Alex Rivera** (ficticio, reemplazable).
- Rol: UI/UX Designer.
- 4 proyectos: 2 reales, 2 exploraciones.
- 3 servicios: UI/UX Design, Web Design & Dev, Branding.
- 4 experiencias.
- Email `hello@alexrivera.design`.
- Redes: Dribbble, Instagram, LinkedIn, Behance (URLs de ejemplo).

Los placeholders deben sustituirse antes de publicar. El contenido de la referencia no se reutiliza.

---

## 11. i18n

- Rutas `/[locale]` con `generateStaticParams`.
- Diccionarios `content/dictionaries/en.ts` y `es.ts` implementando `Dictionary`.
- Tipos compartidos; un test verifica que ambos diccionarios tienen exactamente la misma forma y ninguna cadena vacía.
- `<html lang={locale}>`.
- `alternates.languages` en metadata.
- El selector preserva la ruta actual (`/en/work/x` → `/es/work/x`) y el hash si existe.
- Los nombres propios, marcas y slugs no se traducen.

---

## 12. Accesibilidad (WCAG 2.2 AA)

- Un solo `h1` (nombre). Secciones con `h2`; proyectos con `h3`.
- Skip link al contenido.
- Nav con `aria-label`; menú móvil con `aria-expanded`, `aria-controls`, `role="dialog"`, `aria-modal`, focus trap y Escape.
- Acordeón con botón `aria-expanded` / `aria-controls` y región.
- Filtros con `aria-pressed`.
- Imágenes decorativas con `alt=""`; retrato con alt descriptivo; covers con alt del proyecto.
- Contraste mínimo 4.5:1 para texto; `#707070` sobre `#FDFDFD` cumple.
- Objetivos táctiles ≥ 44×44 px.
- Foco visible de 2 px con offset.
- `prefers-reduced-motion` respetado en CSS y Motion.
- El scroll interno debe ser navegable con teclado (el contenedor recibe foco si hace falta).

---

## 13. Rendimiento

- Imágenes locales en AVIF/WebP, `next/image`, `sizes` correctos.
- Retrato y primera cover con `priority`.
- Dos fuentes con `display: swap`, subsets latin.
- Nubes 100 % CSS (sin imágenes pesadas).
- Motion importado desde `motion/react`; sin librerías de animación extra.
- Objetivo: LCP < 2.5 s en 4G, CLS < 0.1, Lighthouse mobile ≥ 90 en Performance y 100 en A11y/SEO.
- No usar `filter: blur` en elementos que se animen por frame; los blobs son estáticos o usan `transform`.

---

## 14. SEO

- `title` y `description` por idioma.
- Open Graph e imagen OG generada con `ImageResponse`.
- `sitemap.xml` con home y proyectos en ambos idiomas.
- `robots.txt`.
- URLs canónicas y `hreflang` (`en`, `es`, `x-default`).
- Datos estructurados `Person` + `ProfilePage` en JSON-LD.

---

## 15. Assets e información requeridos

El sitio funciona sin estos archivos gracias a los fallbacks, pero para la versión final se necesita:

### Archivos

1. **Retrato** — PNG/WebP con fondo transparente, mínimo 1200×1600, encuadre cabeza y hombros, preferiblemente monocromo. Ruta: `public/images/portrait.webp`.
2. **Covers de proyecto** — 4 imágenes 1600×1000 (AVIF/WebP). Rutas: `public/images/work/{slug}.webp`.
3. **Galería por proyecto** — 2–3 imágenes 1600×1000 opcionales. Rutas: `public/images/work/{slug}-01.webp`, etc.
4. **Imágenes de servicio** — 3 mockups verticales 800×1000 opcionales. Rutas: `public/images/services/{id}-01.webp`, etc.
5. **Favicon / icono** — `app/icon.svg` (se genera un placeholder).
6. **OG image** — se genera por código; opcional reemplazar por una estática.

### Información

1. Nombre completo, rol, tagline (EN/ES), bio corta (EN/ES).
2. Email, ubicación, años de experiencia, disponibilidad.
3. URLs de Dribbble, Instagram, LinkedIn, Behance (o las que apliquen).
4. 4 proyectos: título, categoría, año, tags, resumen EN/ES, servicios EN/ES, timeline, herramientas, URL en vivo, cover y galería.
5. 3 servicios: título y descripción EN/ES, imágenes.
6. 4 experiencias: empresa, rol EN/ES, fecha inicio/fin.
7. Dominio y cuenta de Vercel.
8. Opcional: CV en PDF, Google Analytics/Plausible, imagen OG propia.

---

## 16. Criterios de aceptación

1. La home replica la composición del shot: marco con nubes, nav, hero outline/sólido, work en 2 columnas, servicios en acordeón, experiencia oscura y contacto con nubes.
2. El sitio funciona en `/en` y `/es`, con copy completo y sin textos sin traducir.
3. El detalle de proyecto abre desde cada tarjeta, muestra la metadata correcta y vuelve a `#work`.
4. Todas las animaciones respetan `prefers-reduced-motion`; con reduced motion todo el contenido es visible y usable.
5. No hay scroll horizontal en 320, 390, 768, 1024, 1440 ni 1920 px.
6. El scroll interno funciona con rueda, touch y teclado; el nav sticky no tapa los títulos.
7. Lighthouse mobile: Performance ≥ 90, Accessibility 100, Best Practices ≥ 95, SEO 100.
8. `npm run build`, `npm run typecheck`, `npm run lint`, `npm test` y `npm run test:e2e` pasan.
9. Sin imágenes rotas cuando faltan assets: retrato, covers y servicios muestran fallbacks intencionados.
10. Un slug o locale inválido muestra un 404 dentro del marco, sin errores de hidratación.

---

## 17. Riesgos y decisiones

| Riesgo | Mitigación |
|---|---|
| El scroll interno se siente raro en móvil | `100dvh`, `overscroll-behavior: contain`, probar en iOS Safari; si falla, fallback a scroll de ventana con marco fijo. |
| Las nubes CSS no alcanzan el realismo del shot | Capas + grano + blur; si no convence, sustituir por una imagen 2560×1440 optimizada (~80 KB). |
| Motion + SSR muestra contenido invisible sin JS | `initial={false}` en above-the-fold y reveals con `whileInView`; test sin JS. |
| Textos ES más largos rompen el layout | `text-balance`, `break-words`, pruebas a 320 px con el diccionario ES. |
| Copiar la identidad del autor | Placeholders ficticios y assets originales; no reutilizar foto, nombre ni casos. |

---

## 18. Fuera de alcance (v1)

- CMS, blog, formulario con backend, analítica avanzada, modo oscuro, más de dos idiomas, animaciones 3D/WebGL.
