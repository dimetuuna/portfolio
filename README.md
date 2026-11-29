# Portafolio editorial — Pablo Bermejo

Portafolio personal bilingüe (EN/ES) construido con Next.js 16, React 19, Tailwind CSS v4 y animaciones CSS. Composición editorial a pantalla completa: hero con nombre y retrato animado, trabajo seleccionado, experiencia/formación, herramientas y cierre de contacto.

## Requisitos

- Node.js 20.9 o superior.
- npm.

## Desarrollo

```bash
npm install
npm run dev
```

Abre [http://localhost:3000](http://localhost:3000). La raíz redirige a `/en`.

## Scripts

```bash
npm run dev        # servidor de desarrollo
npm run build      # build de producción
npm run start      # servir el build
npm run lint       # ESLint
npm run typecheck  # TypeScript
npm test           # tests unitarios (Vitest)
npm run test:e2e   # tests end-to-end (Playwright)
```

La primera vez, instala el navegador de Playwright:

```bash
npx playwright install chromium
```

## Contenido

Todo el contenido vive en `content/`:

| Archivo | Qué contiene |
|---|---|
| `content/site.ts` | Nombre, email, ubicación, URL, GitHub y enlaces. |
| `content/dictionaries/en.ts` | Copy en inglés. |
| `content/dictionaries/es.ts` | Copy en español. |
| `content/projects.ts` | 6 proyectos, resúmenes, servicios, contexto, herramientas, covers y enlaces a demo/repo. |
| `content/experience.ts` | Experiencia profesional y formación (CV). |
| `content/stack.ts` | Lenguajes, frameworks, herramientas, testing e idiomas hablados. |

El contenido es real, basado en el CV y en los repositorios públicos de `github.com/dimetuuna`. Los covers son capturas de las demos desplegadas en Vercel/Netlify. La URL pública se configura con `NEXT_PUBLIC_SITE_URL`; el workflow de GitHub Pages la establece automáticamente.

### Cambiar el nombre y la identidad

1. Edita `content/site.ts` (`firstName`, `lastName`, `displayName`, `fullName`, `email`, `location`, `url`, `github`, `socials`).
2. Actualiza `content/dictionaries/*` (rol, tagline, meta título/descripción, copy de contacto).
3. Sustituye `public/videos/portrait.mp4` por tu retrato animado (cuadrado, sin audio; el hero lo reproduce en bucle y lo pausa con `prefers-reduced-motion`). El antiguo `public/images/portrait.webp` se conserva como respaldo estático.
4. Cambia `app/icon.svg` y el texto de la OG en `app/[locale]/opengraph-image.tsx` si quieres una imagen social propia.

### Añadir o cambiar un proyecto

1. Añade una entrada en `content/projects.ts` con un `slug` único.
2. Coloca el cover en `public/images/work/{slug}.webp` (1600×1000).
3. Añade `summary` y `services` en EN y ES, más `liveUrl` (demo) y `repoUrl` (GitHub).
4. Si falta la imagen, se muestra un artwork de respaldo; no se rompe el layout.

## Idiomas

- Rutas estáticas `/{locale}` y `/{locale}/work/{slug}` con `en` y `es`.
- El selector EN/ES conserva la ruta y el hash.
- `<html lang>` se actualiza por locale y la metadata incluye `hreflang`.
- Los diccionarios se validan por forma en `content/content.test.ts`.

## Movimiento y accesibilidad

- Todas las animaciones usan `transform`, `opacity` o `clip-path`.
- `prefers-reduced-motion` se respeta con un hook propio (`lib/useReducedMotion.ts`) y `@media (prefers-reduced-motion: reduce)`.
- El contenido es visible con JavaScript desactivado (los wrappers animados se resetean con `<noscript>`).
- Foco visible, skip link, menú móvil con focus trap, acordeón con `aria-expanded` y filtros con `aria-pressed`.
- Axe se ejecuta en `/en`, `/es` y un detalle de proyecto.

## SEO

- `app/sitemap.ts` genera home y detalles en ambos idiomas.
- `app/robots.ts` apunta al sitemap.
- Open Graph por locale en `app/[locale]/opengraph-image.tsx`.
- JSON-LD `ProfilePage` + `Person` en el layout.

## Deploy

El sitio se publica en GitHub Pages mediante `.github/workflows/deploy-pages.yml` al hacer push a `master`. El workflow ejecuta lint, typecheck, tests y una exportación estática de Next.js.

Dominio del repositorio `dimetuuna/portfolio`:

**https://dimetuuna.github.io/portfolio/**

Para activar el despliegue, GitHub Pages debe usar **GitHub Actions** como fuente. No hay variables de entorno obligatorias fuera del workflow.

## Checklist de contenido

Antes de publicar, revisa `docs/content-checklist.md`.

## Nota legal

El diseño se inspira en un shot público de Dribbble, pero el código, el contenido, el retrato y los covers son propios o suministrados por Pablo Bermejo. No se reutilizan el nombre, la foto ni los casos de estudio del autor de la referencia.
