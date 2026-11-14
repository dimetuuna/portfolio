# Portafolio editorial estilo Dymas — Plan de implementación

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Construir un portafolio personal bilingüe EN/ES que replique la composición, tipografía y movimiento del shot de referencia, con Next.js 16, Tailwind v4 y Motion 14.

**Architecture:** Next.js App Router con rutas estáticas `/[locale]` y `/[locale]/work/[slug]`. El sitio vive dentro de una tarjeta con scroll interno sobre un fondo de nubes CSS. El contenido es tipado y vive en `content/`; los diccionarios EN/ES se validan por forma. Las animaciones se encapsulan en primitivas (`Reveal`, `SplitText`, `Parallax`) que respetan `prefers-reduced-motion`.

**Tech Stack:** Next.js 16.4.6, React 19.3.1, TypeScript 5.9.3, Tailwind CSS 4.3.5, Motion 14.14.0, Phosphor Icons, Vitest 5, Testing Library, Playwright 1.65, axe-core.

**Spec:** `docs/superpowers/specs/2026-11-14-portafolio-editorial.md`

## Global Constraints

- Node `>=20.9.0`; usar npm.
- Versiones exactas del stack en `package.json` (Task 1). No añadir dependencias sin justificarlo.
- Ningún texto visible hardcodeado en componentes: todo sale de `content/dictionaries/{en,es}.ts` o de `content/*.ts`.
- Todo el sitio se renderiza estáticamente para `en` y `es`; no hay rutas dinámicas en runtime.
- El único contenedor de scroll es `[data-testid="scroll-root"]`; `window` no debe scrollear.
- Todas las animaciones respetan `prefers-reduced-motion`; con reduced motion el contenido es visible y estático.
- WCAG 2.2 AA: foco visible, contraste ≥ 4.5:1, objetivos táctiles ≥ 44×44 px, navegación completa por teclado.
- Sin scroll horizontal en 320, 390, 768, 1024, 1440 y 1920 px.
- Imágenes con `next/image`; los assets faltantes usan fallbacks intencionados, nunca un `<img>` roto.
- No reutilizar el nombre, retrato, casos de estudio ni marca del autor de la referencia.
- Commits pequeños al final de cada task, con el mensaje indicado.

## Review Focus

1. **Assets faltantes** — si no existen `portrait.webp`, covers o imágenes de servicio, el layout debe mostrar placeholders con la misma geometría y no romperse. Tests en Task 8 (retrato), Task 9 (covers) y Task 11 (servicios).
2. **Reduced motion / JS bloqueado** — el contenido nunca debe quedar en `opacity: 0` o recortado. Tests en Task 6 (Reveal/SplitText estáticos) y Task 16 (e2e con `reducedMotion` y `javaScriptEnabled: false`).
3. **Copy ES más largo y nombres largos** — titulares, nav y CTAs no deben desbordar a 320 px. Tests en Task 16 (barrido responsive con `/es`).
4. **Viewport móvil dinámico + scroll interno** — el footer y el CTA de contacto deben ser alcanzables con `100dvh` y barras de navegador móviles. Test en Task 16.
5. **Locale/slug inválido y cambio de idioma en detalle** — 404 dentro del marco y `/en/work/x` → `/es/work/x` sin perder el proyecto. Tests en Task 3 (404), Task 7 (switch) y Task 16 (e2e).

---

### Task 1: Scaffold, tokens y arnés de tests

**Files:**
- Create: `package.json`, `tsconfig.json`, `next.config.ts`, `postcss.config.mjs`, `eslint.config.mjs`, `.gitignore`
- Create: `app/globals.css`, `app/[locale]/layout.tsx`, `app/[locale]/page.tsx`, `app/icon.svg`
- Create: `lib/cn.ts`, `lib/cn.test.ts`
- Create: `vitest.config.mts`, `tests/setup.tsx`, `playwright.config.ts`

**Interfaces:**
- Consumes: nada.
- Produces: `cn(...inputs: ClassValue[]): string`; scripts `dev`, `build`, `lint`, `typecheck`, `test`, `test:e2e`; tokens CSS `--color-paper`, `--color-ink`, `--color-muted`, `--color-line`, `--color-panel`, `--color-night`, `--font-display`, `--font-sans`.

- [ ] **Step 1: Inicializar repo y crear configuración base**

```bash
git init
```

Crear `package.json` exacto:

```json
{
  "name": "portfolio",
  "private": true,
  "version": "1.0.0",
  "engines": { "node": ">=20.9.0" },
  "scripts": {
    "dev": "next dev",
    "build": "next build",
    "start": "next start",
    "lint": "eslint .",
    "typecheck": "tsc --noEmit",
    "test": "vitest run",
    "test:watch": "vitest",
    "test:e2e": "playwright test"
  },
  "dependencies": {
    "@phosphor-icons/react": "2.1.10",
    "clsx": "2.1.1",
    "motion": "14.14.0",
    "next": "16.4.6",
    "react": "19.3.1",
    "react-dom": "19.3.1",
    "tailwind-merge": "3.7.0"
  },
  "devDependencies": {
    "@axe-core/playwright": "4.14.0",
    "@playwright/test": "1.65.1",
    "@tailwindcss/postcss": "4.3.5",
    "@testing-library/jest-dom": "7.0.1",
    "@testing-library/react": "16.3.3",
    "@testing-library/user-event": "14.6.10",
    "@types/node": "26.6.6",
    "@types/react": "19.3.0",
    "@types/react-dom": "19.3.0",
    "@vitejs/plugin-react": "6.3.0",
    "eslint": "9.39.5",
    "eslint-config-next": "16.4.6",
    "jsdom": "31.0.1",
    "tailwindcss": "4.3.5",
    "typescript": "5.9.3",
    "vitest": "5.1.0"
  }
}
```

`next.config.ts`: redirect permanente temporal de `/` a `/en`.

```ts
import type { NextConfig } from 'next';

const nextConfig: NextConfig = {
  async redirects() {
    return [{ source: '/', destination: '/en', permanent: false }];
  },
};

export default nextConfig;
```

`postcss.config.mjs`:

```js
export default { plugins: { '@tailwindcss/postcss': {} } };
```

`tsconfig.json` con `strict: true`, `moduleResolution: "bundler"`, `paths: { "@/*": ["./*"] }`, `plugins: [{ "name": "next" }]`.

`eslint.config.mjs`:

```js
import { defineConfig, globalIgnores } from 'eslint/config';
import nextVitals from 'eslint-config-next/core-web-vitals';
import nextTs from 'eslint-config-next/typescript';

export default defineConfig([
  ...nextVitals,
  ...nextTs,
  globalIgnores(['.next/**', 'node_modules/**', 'playwright-report/**', 'test-results/**']),
]);
```

`.gitignore`: `node_modules`, `.next`, `out`, `coverage`, `playwright-report`, `test-results`, `lighthouse*.html`, `lighthouse*.json`, `.env*`, `.DS_Store`.

- [ ] **Step 2: Instalar dependencias y navegador de Playwright**

```bash
npm install
npx playwright install chromium
```

- [ ] **Step 3: Escribir el test que falla de `cn`**

`lib/cn.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import { cn } from './cn';

describe('cn', () => {
  it('merges conflicting tailwind classes', () => {
    expect(cn('px-2', 'px-4')).toBe('px-4');
  });

  it('keeps non-conflicting conditional classes', () => {
    expect(cn('flex', { 'items-center': true, block: false })).toBe('flex items-center');
  });
});
```

- [ ] **Step 4: Ejecutar el test y verificar que falla**

Run: `npx vitest run lib/cn.test.ts`
Expected: FAIL — `Failed to resolve import "./cn"`.

- [ ] **Step 5: Implementar `lib/cn.ts` y los tokens**

```ts
import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}
```

`app/globals.css`:

```css
@import 'tailwindcss';

@theme {
  --color-paper: #fdfdfd;
  --color-ink: #0a0909;
  --color-muted: #707070;
  --color-line: rgba(10, 9, 9, 0.1);
  --color-panel: #efedea;
  --color-panel-strong: #b4b1ad;
  --color-night: #171614;
  --color-night-muted: #a7a5a1;
  --color-clay: #9c6455;
  --color-sand: #ceb3a6;
  --color-cocoa: #5e3a30;
  --color-status: #35c759;
  --ease-out: cubic-bezier(0.22, 1, 0.36, 1);
}

@theme inline {
  --font-sans: var(--font-inter);
  --font-display: var(--font-inter-tight);
}

:root {
  color-scheme: light;
}

html,
body {
  height: 100%;
}

body {
  background: #d9d8d5;
  color: var(--color-ink);
  font-family: var(--font-inter), system-ui, sans-serif;
  -webkit-font-smoothing: antialiased;
}

::selection {
  background: var(--color-ink);
  color: var(--color-paper);
}
```

- [ ] **Step 6: Crear layout y página mínimos, y el arnés de tests**

`app/[locale]/layout.tsx` (se amplía en Task 3):

```tsx
import '../globals.css';

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale } = await params;
  return (
    <html lang={locale}>
      <body>{children}</body>
    </html>
  );
}
```

`app/[locale]/page.tsx`:

```tsx
export default function Page() {
  return (
    <main>
      <h1>Portfolio</h1>
    </main>
  );
}
```

`app/icon.svg`: cuadrado `#0A0909` con las iniciales `AR` en `#FDFDFD`.

`vitest.config.mts`: plugin `@vitejs/plugin-react`, `environment: 'jsdom'`, `setupFiles: ['./tests/setup.tsx']`, `globals: true`, `css: true`, alias `@` → raíz del repo.

`tests/setup.tsx`: importa `@testing-library/jest-dom/vitest`; define un `ResizeObserver` noop; mockea `window.matchMedia` (matches `false`); asigna `Element.prototype.scrollTo = vi.fn() as unknown as typeof Element.prototype.scrollTo`; mockea `next/image` como un `<img>` que descarta `fill` y `priority`.

`playwright.config.ts`: `testDir: './tests/e2e'`, `baseURL: 'http://localhost:3000'`, un proyecto `chromium` con `Desktop Chrome`, `trace: 'on-first-retry'`, `webServer.command: 'npm run dev'`, `reuseExistingServer` fuera de CI y `timeout: 120_000`.

- [ ] **Step 7: Verificar tests, tipos y build**

Run: `npx vitest run lib/cn.test.ts`
Expected: PASS (2 tests).

Run: `npm run typecheck && npm run build`
Expected: ambos terminan sin errores.

- [ ] **Step 8: Commit**

```bash
git add .
git commit -m "chore: scaffold next app, design tokens and test harness"
```

---

### Task 2: Modelo de contenido tipado y diccionarios

**Files:**
- Create: `content/dictionaries/types.ts`, `content/dictionaries/en.ts`, `content/dictionaries/es.ts`, `content/dictionaries/index.ts`
- Create: `content/site.ts`, `content/projects.ts`, `content/services.ts`, `content/experience.ts`
- Test: `content/content.test.ts`

**Interfaces:**
- Consumes: `Locale` (definido aquí mismo).
- Produces:
  - `type Locale = 'en' | 'es'`
  - `type ProjectCategory = 'real' | 'exploration'`
  - `type ToolId = 'figma' | 'framer'`
  - `interface Project`, `Service`, `ExperienceItem`, `SocialLink`, `Dictionary`
  - `const locales`, `site`, `projects`, `services`, `experience`, `en`, `es`
  - `getProject(slug: string): Project | undefined`
  - `getDictionary(locale: Locale): Dictionary`

- [ ] **Step 1: Escribir el test que falla**

`content/content.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import { en } from './dictionaries/en';
import { es } from './dictionaries/es';
import { experience } from './experience';
import { projects } from './projects';
import { services } from './services';
import { site } from './site';

function shapeOf(value: unknown): unknown {
  if (Array.isArray(value)) return value.map(shapeOf);
  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.entries(value as Record<string, unknown>)
        .sort(([a], [b]) => a.localeCompare(b))
        .map(([key, child]) => [key, shapeOf(child)]),
    );
  }
  return typeof value;
}

describe('content model', () => {
  it('has identical dictionary shapes', () => {
    expect(shapeOf(en)).toEqual(shapeOf(es));
  });

  it('has no empty dictionary strings', () => {
    const walk = (value: unknown): void => {
      if (typeof value === 'string') expect(value.trim().length).toBeGreaterThan(0);
      else if (value && typeof value === 'object') Object.values(value).forEach(walk);
    };
    walk(en);
    walk(es);
  });

  it('has four projects with unique slugs and both categories', () => {
    const slugs = projects.map((project) => project.slug);
    expect(slugs).toEqual(['bloomcare', 'fragwater', 'northwind', 'orbit']);
    expect(new Set(slugs).size).toBe(4);
    expect(projects.filter((project) => project.category === 'real')).toHaveLength(2);
    expect(projects.filter((project) => project.category === 'exploration')).toHaveLength(2);
  });

  it('localizes summaries and services for every project', () => {
    for (const project of projects) {
      expect(project.summary.en.length).toBeGreaterThan(40);
      expect(project.summary.es.length).toBeGreaterThan(40);
      expect(project.services.en.length).toBeGreaterThan(0);
      expect(project.services.es.length).toBe(project.services.en.length);
    }
  });

  it('has three services and four experiences', () => {
    expect(services.map((service) => service.id)).toEqual(['uiux', 'web', 'branding']);
    expect(experience).toHaveLength(4);
    for (const item of experience) {
      expect(item.role.en.length).toBeGreaterThan(0);
      expect(item.role.es.length).toBeGreaterThan(0);
    }
  });

  it('has a complete site identity', () => {
    expect(site.fullName).toBe('Alex Rivera');
    expect(site.email).toBe('hello@alexrivera.design');
    expect(site.socials).toHaveLength(4);
    expect(site.socials.map((social) => social.icon)).toEqual([
      'dribbble',
      'instagram',
      'linkedin',
      'behance',
    ]);
  });
});
```

- [ ] **Step 2: Ejecutar el test y verificar que falla**

Run: `npx vitest run content/content.test.ts`
Expected: FAIL — no existen los módulos `./dictionaries/en`, `./projects`, etc.

- [ ] **Step 3: Implementar tipos, diccionarios y datos**

`content/dictionaries/types.ts`: definir `Locale`, `locales = ['en','es'] as const` y `Dictionary` con esta forma exacta:

```ts
export interface Dictionary {
  meta: { title: string; description: string };
  nav: {
    work: string; service: string; experience: string; contact: string;
    talk: string; menu: string; close: string; navLabel: string;
  };
  status: { available: string };
  hero: { role: string; tagline: string; cta: string; socialsLabel: string };
  work: {
    eyebrow: string; ghost: string; viewAll: string;
    filters: { all: string; real: string; exploration: string };
    types: { real: string; exploration: string };
  };
  services: { eyebrow: string; ghost: string; hint: string };
  experience: { eyebrow: string; ghost: string; years: string; present: string };
  contact: {
    eyebrow: string; heading: string; body: string; cta: string;
    emailLabel: string; rights: string;
  };
  common: {
    back: string; livePreview: string; contactMe: string; nextProject: string;
    service: string; timeline: string; tools: string; skipToContent: string;
    notFoundTitle: string; notFoundBody: string; notFoundCta: string;
    localeLabel: string; backToTop: string;
  };
}
```

`content/dictionaries/en.ts` exporta `export const en = { ... } satisfies Dictionary;` y `es.ts` `export const es = { ... } satisfies Dictionary;`. Copy EN:

- status: `Available for New Project`
- nav: Work, Service, Experience, Contact, `Let's Talk`, Menu, Close, `Primary` (`navLabel`)
- hero.role: `UI/UX Designer`; tagline: `Designing digital products that are clear, usable, and conversion focused.`; cta: `Let's collaborate`
- work: eyebrow `Selected Work`, ghost `Portfolio`, filters All / Real Project / Exploration, viewAll `View All Work`
- services: eyebrow `Service`, ghost `Service`
- experience: eyebrow `Experience`, ghost `Experience`, years `9+ years of experience`, present `Now`
- contact: heading `Have a project in mind?`, body `Together, we can create something clear and impactful. Let's collaborate to bring our ideas to life in a way that resonates with everyone.`, cta `Contact Me`
- common: Back, Live Preview, Contact Me, Next Project, Service, Timeline, Tools, Skip to content, `Page not found`, `The page you are looking for does not exist.`, `Back to home`, `Language`, `Back to top`.
- hero.socialsLabel: `Social links`; contact.rights: `All rights reserved.`

Copy ES equivalente: `Disponible para nuevos proyectos`, `Trabajo / Servicios / Experiencia / Contacto`, `Hablemos`, `Menú`, `Cerrar`, `Principal`, `Diseñador UI/UX`, `Diseño productos digitales claros, usables y enfocados en conversión.`, `Colaboremos`, `Trabajo seleccionado`, `Portafolio`, `Todo / Proyecto real / Exploración`, `Ver todo el trabajo`, `Servicios`, `Servicio`, `Experiencia`, `9+ años de experiencia`, `Ahora`, `¿Tienes un proyecto en mente?`, `Volver`, `Vista previa`, `Contáctame`, `Siguiente proyecto`, `Servicio`, `Cronograma`, `Herramientas`, `Saltar al contenido`, `Página no encontrada`, `La página que buscas no existe.`, `Volver al inicio`, `Idioma`, `Volver arriba`, `Redes sociales`, `Todos los derechos reservados.`.

`content/dictionaries/index.ts`:

```ts
import type { Dictionary, Locale } from './types';
import { en } from './en';
import { es } from './es';

export const dictionaries = { en, es } as const;
export function getDictionary(locale: Locale): Dictionary {
  return dictionaries[locale];
}
```

`content/site.ts`:

```ts
export interface SocialLink {
  label: string;
  href: string;
  icon: 'dribbble' | 'instagram' | 'linkedin' | 'behance';
}

export const site = {
  firstName: 'Alex',
  lastName: 'Rivera',
  fullName: 'Alex Rivera',
  email: 'hello@alexrivera.design',
  location: 'Barcelona, Spain',
  years: '9+',
  url: 'https://alexrivera.design',
  socials: [
    { label: 'Dribbble', href: 'https://dribbble.com/', icon: 'dribbble' },
    { label: 'Instagram', href: 'https://instagram.com/', icon: 'instagram' },
    { label: 'LinkedIn', href: 'https://linkedin.com/', icon: 'linkedin' },
    { label: 'Behance', href: 'https://behance.net/', icon: 'behance' },
  ] satisfies SocialLink[],
} as const;
```

`content/projects.ts`: cuatro proyectos con esta metadata exacta:

| slug | title | category | year | tags | timeline | tools | cover |
|---|---|---|---|---|---|---|---|
| `bloomcare` | BloomCare | real | 2025 | `Landing Page`, `Kumpin Studio` | 4 Weeks | figma, framer | `/images/work/bloomcare.webp` |
| `fragwater` | FragWater | real | 2025 | `Landing Page`, `Kumpin Studio` | 4 Weeks | figma, framer | `/images/work/fragwater.webp` |
| `northwind` | Northwind | exploration | 2024 | `Dashboard`, `Self-initiated` | 3 Weeks | figma | `/images/work/northwind.webp` |
| `orbit` | Orbit | exploration | 2024 | `Mobile App`, `Self-initiated` | 2 Weeks | figma, framer | `/images/work/orbit.webp` |

Cada proyecto lleva `summary` EN/ES de 1–2 frases, `services` EN/ES (`['UI/UX Design','Web Design']` o equivalente), `gallery` con 2 rutas (`/images/work/{slug}-01.webp`, `-02.webp`), `liveUrl` (`https://example.com/bloomcare` y `https://example.com/fragwater` para los reales; ausente en exploraciones) y `accent` (`clay`, `sand`, `cocoa`, `ink`). Definir `export type ToolId = 'figma' | 'framer';` en este archivo y `export function getProject(slug: string) { return projects.find((project) => project.slug === slug); }`.

`content/services.ts`: ids `uiux`, `web`, `branding`; títulos EN `UIUX Design`, `Web Design & Dev`, `Branding`; descripciones EN/ES de una frase; 3 imágenes por servicio en `/images/services/{id}-0{1,2,3}.webp`.

`content/experience.ts`: 4 entradas con empresas ficticias `Northwind Studio`, `Mikan Team`, `Contoso`, `Globex`; roles EN/ES (`UI/UX & Product Designer`/`Diseñador UI/UX y Producto`, `Creative Director`/`Director Creativo`, `Interaction Designer`/`Diseñador de Interacción`, `Visual Designer`/`Diseñador Visual`); fechas `Nov 2025`, `Aug 2025`, `Jan 2022`, `Mar 2019`, `Feb 2017`; `end: null` en las dos primeras.

- [ ] **Step 4: Ejecutar el test y verificar que pasa**

Run: `npx vitest run content/content.test.ts`
Expected: PASS (6 tests).

- [ ] **Step 5: Verificar tipos y commit**

Run: `npm run typecheck`
Expected: sin errores.

```bash
git add content
git commit -m "feat: add typed bilingual content model"
```

---

### Task 3: Rutas i18n, layout raíz, metadata y 404

**Files:**
- Create: `lib/i18n.ts`, `lib/i18n.test.ts`
- Modify: `app/[locale]/layout.tsx`, `app/[locale]/page.tsx`
- Create: `app/[locale]/work/[slug]/page.tsx`, `app/[locale]/not-found.tsx`
- Create: `components/motion/MotionProvider.tsx`
- Create: `tests/e2e/routing.spec.ts`

**Interfaces:**
- Consumes: `locales`, `Locale`, `getDictionary`, `site`, `getProject`.
- Produces: `isLocale(value: string): value is Locale`, `localePath(locale: Locale, path?: string): string`, `switchLocalePath(pathname: string, target: Locale, hash?: string): string`, `otherLocale(locale: Locale): Locale`; layout con `<html lang>` y metadata; rutas `/en`, `/es`, `/[locale]/work/[slug]`.

- [ ] **Step 1: Escribir el test unitario que falla**

`lib/i18n.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import { isLocale, localePath, otherLocale, switchLocalePath } from './i18n';

describe('i18n helpers', () => {
  it('validates locales', () => {
    expect(isLocale('en')).toBe(true);
    expect(isLocale('es')).toBe(true);
    expect(isLocale('fr')).toBe(false);
    expect(isLocale('')).toBe(false);
  });

  it('builds locale paths', () => {
    expect(localePath('en')).toBe('/en');
    expect(localePath('es', '/work/fragwater')).toBe('/es/work/fragwater');
    expect(localePath('en', 'work/fragwater')).toBe('/en/work/fragwater');
  });

  it('switches locale while preserving path and hash', () => {
    expect(switchLocalePath('/en/work/fragwater', 'es')).toBe('/es/work/fragwater');
    expect(switchLocalePath('/es/work/fragwater#gallery', 'en')).toBe('/en/work/fragwater#gallery');
    expect(switchLocalePath('/', 'es')).toBe('/es');
    expect(switchLocalePath('/en', 'es')).toBe('/es');
  });

  it('returns the other locale', () => {
    expect(otherLocale('en')).toBe('es');
    expect(otherLocale('es')).toBe('en');
  });
});
```

- [ ] **Step 2: Ejecutar y verificar que falla**

Run: `npx vitest run lib/i18n.test.ts`
Expected: FAIL — no existe `./i18n`.

- [ ] **Step 3: Implementar `lib/i18n.ts`**

```ts
import { locales, type Locale } from '@/content/dictionaries/types';

export { locales };
export type { Locale };

export function isLocale(value: string): value is Locale {
  return (locales as readonly string[]).includes(value);
}

export function localePath(locale: Locale, path = '') {
  const suffix = path.startsWith('/') ? path : `/${path}`;
  return path ? `/${locale}${suffix}` : `/${locale}`;
}

export function otherLocale(locale: Locale): Locale {
  return locale === 'en' ? 'es' : 'en';
}

export function switchLocalePath(pathname: string, target: Locale, hash = '') {
  const [path, existingHash = ''] = pathname.split('#');
  const [, first, ...rest] = path.split('/');
  const tail = isLocale(first) ? rest.join('/') : path.replace(/^\//, '');
  const finalHash = hash || (existingHash ? `#${existingHash}` : '');
  return `/${target}${tail ? `/${tail}` : ''}${finalHash}`;
}
```

- [ ] **Step 4: Escribir el e2e de routing que falla**

`tests/e2e/routing.spec.ts`:

```ts
import { expect, test } from '@playwright/test';

test('redirects root to /en and sets lang', async ({ page }) => {
  await page.goto('/');
  await expect(page).toHaveURL(/\/en$/);
  await expect(page.locator('html')).toHaveAttribute('lang', 'en');
  await expect(page.getByRole('heading', { level: 1, name: 'Alex Rivera' })).toBeVisible();
});

test('serves /es with Spanish lang', async ({ page }) => {
  await page.goto('/es');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.getByRole('heading', { level: 1, name: 'Alex Rivera' })).toBeVisible();
});

test('returns 404 for invalid locale and slug', async ({ page }) => {
  const localeResponse = await page.goto('/fr');
  expect(localeResponse?.status()).toBe(404);
  await expect(page.getByText('Page not found')).toBeVisible();

  const slugResponse = await page.goto('/es/work/does-not-exist');
  expect(slugResponse?.status()).toBe(404);
  await expect(page.getByText('Página no encontrada')).toBeVisible();
});
```

- [ ] **Step 5: Ejecutar y verificar que falla**

Run: `npx playwright test tests/e2e/routing.spec.ts`
Expected: FAIL — `/en` no muestra `Alex Rivera` o no existe el 404.

- [ ] **Step 6: Implementar layout, metadata, páginas y 404**

`components/motion/MotionProvider.tsx`:

```tsx
'use client';
import { MotionConfig } from 'motion/react';

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
```

`app/[locale]/layout.tsx`:

```tsx
import { Inter, Inter_Tight } from 'next/font/google';
import { getDictionary } from '@/content/dictionaries';
import { site } from '@/content/site';
import { isLocale, locales } from '@/lib/i18n';
import { MotionProvider } from '@/components/motion/MotionProvider';
import '../globals.css';

const inter = Inter({ subsets: ['latin'], variable: '--font-inter', display: 'swap' });
const interTight = Inter_Tight({
  subsets: ['latin'],
  variable: '--font-inter-tight',
  display: 'swap',
  weight: ['500', '600', '700', '800'],
});

export function generateStaticParams() {
  return locales.map((locale) => ({ locale }));
}

export async function generateMetadata({ params }: { params: Promise<{ locale: string }> }) {
  const { locale: raw } = await params;
  if (!isLocale(raw)) return {};
  const dictionary = getDictionary(raw);
  return {
    metadataBase: new URL(site.url),
    title: { default: dictionary.meta.title, template: `%s — ${site.fullName}` },
    description: dictionary.meta.description,
    alternates: {
      canonical: `/${raw}`,
      languages: { en: '/en', es: '/es', 'x-default': '/en' },
    },
    openGraph: { type: 'website', locale: raw, url: `/${raw}`, siteName: site.fullName },
  };
}

export default async function LocaleLayout({
  children,
  params,
}: {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
}) {
  const { locale: raw } = await params;
  // Un locale inválido no rompe el layout: la página llama a notFound() y
  // el boundary se renderiza dentro del marco. El idioma cae a inglés.
  const locale = isLocale(raw) ? raw : 'en';
  const dictionary = getDictionary(locale);

  return (
    <html lang={locale} className={`${inter.variable} ${interTight.variable}`}>
      <body>
        <a className="skip-link" href="#main">
          {dictionary.common.skipToContent}
        </a>
        <MotionProvider>{children}</MotionProvider>
        <noscript>
          <style>{`[data-reveal]{opacity:1!important;transform:none!important;clip-path:none!important}`}</style>
        </noscript>
      </body>
    </html>
  );
}
```

`app/[locale]/page.tsx` provisional: server component que espera `params`, valida `isLocale` (si no, `notFound()`), obtiene el diccionario y renderiza `<main id="main" tabIndex={-1}><h1>{site.fullName}</h1><p>{dictionary.hero.role}</p></main>`. Se reemplaza en Task 8.

`app/[locale]/work/[slug]/page.tsx` provisional: `generateStaticParams()` devuelve `locales.flatMap(locale => projects.map(project => ({ locale, slug: project.slug })))`; la página valida locale y slug (`notFound()` si faltan) y renderiza el título del proyecto en un `h1`. Se completa en Task 10.

`app/[locale]/not-found.tsx` (client): `useParams` para el locale (fallback `en` si es inválido), diccionario, `<main id="main" tabIndex={-1}>` centrado con `min-h-[80dvh]`, eyebrow `404`, `h1` con `notFoundTitle`, cuerpo y link a `/${locale}`.

Añadir `.skip-link` y `.eyebrow` a `globals.css`.

- [ ] **Step 7: Verificar unitarios, e2e y build**

Run: `npx vitest run lib/i18n.test.ts`
Expected: PASS (4 tests).

Run: `npx playwright test tests/e2e/routing.spec.ts`
Expected: PASS (3 tests).

Run: `npm run build`
Expected: genera `/en`, `/es` y los 8 detalles de proyecto.

- [ ] **Step 8: Commit**

```bash
git add app lib components tests
git commit -m "feat: add locale routing, metadata and 404 handling"
```

---

### Task 4: Fondo de nubes, marco y scroll interno

**Files:**
- Create: `components/background/CloudBackdrop.tsx`
- Create: `components/layout/SiteFrame.tsx`, `components/layout/ScrollRoot.tsx`, `components/layout/SiteShell.tsx`
- Modify: `app/[locale]/layout.tsx`, `app/globals.css`
- Test: `components/layout/ScrollRoot.test.tsx`

**Interfaces:**
- Consumes: `cn`.
- Produces: `SiteShell({ children })`; `ScrollRootProvider({ children })`; `ScrollRoot({ children })`; `useScrollRoot(): RefObject<HTMLDivElement | null>`; `useOptionalScrollRoot(): RefObject<HTMLDivElement | null> | null`; `CloudBackdrop()`; `data-testid="scroll-root"` y `data-testid="cloud-layer"`.

El `ref` vive en `ScrollRootProvider` para que `CloudBackdrop` (hermano del marco) y el contenido compartan el mismo contenedor de scroll.

- [ ] **Step 1: Escribir el test que falla**

`components/layout/ScrollRoot.test.tsx`:

```tsx
import { render, renderHook, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { ScrollRoot, ScrollRootProvider, useScrollRoot } from './ScrollRoot';

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <ScrollRootProvider>
    <ScrollRoot>{children}</ScrollRoot>
  </ScrollRootProvider>
);

describe('ScrollRoot', () => {
  it('provides the scroll container ref', () => {
    const { result } = renderHook(() => useScrollRoot(), { wrapper });
    expect(result.current.current).toBeInstanceOf(HTMLDivElement);
    expect(result.current.current).toHaveAttribute('data-testid', 'scroll-root');
  });

  it('throws outside the provider', () => {
    vi.spyOn(console, 'error').mockImplementation(() => {});
    expect(() => renderHook(() => useScrollRoot())).toThrow(
      'useScrollRoot must be used within ScrollRootProvider',
    );
  });

  it('renders children', () => {
    render(
      <ScrollRootProvider>
        <ScrollRoot>
          <p>Contenido</p>
        </ScrollRoot>
      </ScrollRootProvider>,
    );
    expect(screen.getByText('Contenido')).toBeVisible();
  });
});
```

- [ ] **Step 2: Ejecutar y verificar que falla**

Run: `npx vitest run components/layout/ScrollRoot.test.tsx`
Expected: FAIL — no existe `./ScrollRoot`.

- [ ] **Step 3: Implementar `ScrollRoot`**

```tsx
'use client';
import { createContext, useContext, useRef } from 'react';

const ScrollRootContext = createContext<React.RefObject<HTMLDivElement | null> | null>(null);

export function ScrollRootProvider({ children }: { children: React.ReactNode }) {
  const ref = useRef<HTMLDivElement>(null);
  return <ScrollRootContext.Provider value={ref}>{children}</ScrollRootContext.Provider>;
}

export function ScrollRoot({ children }: { children: React.ReactNode }) {
  const ref = useScrollRoot();
  return (
    <div ref={ref} data-testid="scroll-root" className="scroll-root h-full">
      {children}
    </div>
  );
}

export function useScrollRoot() {
  const context = useContext(ScrollRootContext);
  if (!context) throw new Error('useScrollRoot must be used within ScrollRootProvider');
  return context;
}

export function useOptionalScrollRoot() {
  return useContext(ScrollRootContext);
}
```

- [ ] **Step 4: Implementar `SiteFrame`, `CloudBackdrop` y `SiteShell`**

`SiteFrame`:

```tsx
export function SiteFrame({ children }: { children: React.ReactNode }) {
  return (
    <div className="relative mx-auto h-full w-full max-w-[1440px] overflow-hidden border-0 bg-paper shadow-none sm:rounded-[20px] sm:border sm:border-line sm:shadow-[0_30px_80px_-20px_rgba(0,0,0,0.35)]">
      {children}
    </div>
  );
}
```

`SiteShell`:

```tsx
import { CloudBackdrop } from '@/components/background/CloudBackdrop';
import { ScrollRoot, ScrollRootProvider } from './ScrollRoot';
import { SiteFrame } from './SiteFrame';

export function SiteShell({ children }: { children: React.ReactNode }) {
  return (
    <ScrollRootProvider>
      <CloudBackdrop />
      <div className="h-[100dvh] w-full overflow-hidden p-0 sm:p-4 lg:px-[6vw] lg:py-[6vh]">
        <SiteFrame>
          <ScrollRoot>{children}</ScrollRoot>
        </SiteFrame>
      </div>
    </ScrollRootProvider>
  );
}
```

`CloudBackdrop` estático: `div` fijo `aria-hidden`, `data-testid="cloud-layer"`, base `#D9D8D5`, 6 blobs con clases `cloud cloud-a`…`cloud-f` y una capa `.grain`. Añadir a `globals.css`:

```css
.scroll-root {
  overflow-y: auto;
  overscroll-behavior: contain;
  scroll-behavior: smooth;
  scrollbar-width: thin;
  scrollbar-color: rgba(10, 9, 9, 0.18) transparent;
}

.scroll-root::-webkit-scrollbar { width: 6px; }
.scroll-root::-webkit-scrollbar-thumb { background: rgba(10, 9, 9, 0.18); border-radius: 999px; }

.cloud {
  position: absolute;
  border-radius: 50%;
  filter: blur(70px);
  will-change: transform;
}

.cloud-a { width: 70vw; height: 55vw; left: -12vw; top: -18vw; background: radial-gradient(circle, #f6f5f3 0%, #e9e8e5 45%, transparent 70%); }
.cloud-b { width: 55vw; height: 45vw; right: -10vw; top: 5vh; background: radial-gradient(circle, #b7b5b1 0%, transparent 68%); opacity: 0.8; }
.cloud-c { width: 80vw; height: 50vw; left: -20vw; bottom: -20vw; background: radial-gradient(circle, #f2f1ef 0%, transparent 66%); }
.cloud-d { width: 45vw; height: 40vw; right: 5vw; bottom: -10vw; background: radial-gradient(circle, #a9a7a3 0%, transparent 70%); opacity: 0.55; }
.cloud-e { width: 35vw; height: 30vw; left: 30vw; top: 25vh; background: radial-gradient(circle, #ffffff 0%, transparent 70%); opacity: 0.55; }
.cloud-f { width: 30vw; height: 25vw; right: 25vw; top: 55vh; background: radial-gradient(circle, #c9c7c3 0%, transparent 70%); opacity: 0.5; }

.grain {
  position: absolute;
  inset: 0;
  opacity: 0.04;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.9' numOctaves='3'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E");
}

.skip-link {
  position: absolute;
  left: 12px;
  top: -80px;
  z-index: 100;
  border-radius: 999px;
  background: var(--color-ink);
  color: var(--color-paper);
  padding: 10px 16px;
}

.skip-link:focus { top: 12px; }

@media (prefers-reduced-motion: reduce) {
  .scroll-root { scroll-behavior: auto; }
}
```

- [ ] **Step 5: Integrar en el layout**

Envolver `SiteShell` con `MotionProvider`:

```tsx
<MotionProvider>
  <SiteShell>{children}</SiteShell>
</MotionProvider>
```

Añadir `overflow: hidden` a `html, body` para que nunca scrollee la ventana.

- [ ] **Step 6: Verificar tests y e2e de scroll**

Añadir a `tests/e2e/routing.spec.ts`:

```ts
test('scrolls inside the frame, not the window', async ({ page }) => {
  await page.goto('/en');
  const metrics = await page.evaluate(() => ({
    windowScroll: window.scrollY,
    root: document.querySelector('[data-testid="scroll-root"]')?.scrollHeight ?? 0,
    client: document.querySelector('[data-testid="scroll-root"]')?.clientHeight ?? 0,
  }));
  expect(metrics.windowScroll).toBe(0);
  expect(metrics.root).toBeGreaterThan(metrics.client);
});
```

Run: `npx vitest run components/layout/ScrollRoot.test.tsx`
Expected: PASS (3 tests).

Run: `npx playwright test tests/e2e/routing.spec.ts`
Expected: PASS (4 tests).

- [ ] **Step 7: Commit**

```bash
git add app components tests
git commit -m "feat: add cloud backdrop, floating frame and internal scroll root"
```

---

### Task 5: Primitivas de UI y fallbacks de imagen

**Files:**
- Create: `components/ui/StatusPill.tsx`, `components/ui/ArrowButton.tsx`, `components/ui/Tag.tsx`, `components/ui/GhostWord.tsx`, `components/ui/SectionHeading.tsx`, `components/ui/ArtworkPlaceholder.tsx`, `components/ui/SocialIcon.tsx`, `components/ui/AdaptiveImage.tsx`
- Test: `components/ui/ui.test.tsx`

**Interfaces:**
- Consumes: `cn`, `SocialLink`.
- Produces:
  - `StatusPill({ label, className? })`
  - `ArrowButton({ href?, onClick?, children, variant?: 'dark'|'light'|'outline', external?, className? })`
  - `Tag({ children, className? })`
  - `GhostWord({ children, className? })`
  - `SectionHeading({ eyebrow, ghost, right?, tone?: 'light'|'dark', className? })`
  - `ArtworkPlaceholder({ label, accent?: 'ink'|'clay'|'sand'|'cocoa', className? })`
  - `SocialIcon({ name, size? })`
  - `AdaptiveImage({ src, alt, fallback, ...nextImageProps })`

- [ ] **Step 1: Escribir los tests que fallan**

`components/ui/ui.test.tsx`:

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { AdaptiveImage } from './AdaptiveImage';
import { ArrowButton } from './ArrowButton';
import { ArtworkPlaceholder } from './ArtworkPlaceholder';
import { GhostWord } from './GhostWord';
import { SectionHeading } from './SectionHeading';
import { StatusPill } from './StatusPill';

describe('UI primitives', () => {
  it('renders the availability pill', () => {
    render(<StatusPill label="Available for New Project" />);
    expect(screen.getByText('Available for New Project')).toBeVisible();
    expect(screen.getByTestId('status-dot')).toHaveAttribute('aria-hidden', 'true');
  });

  it('renders a link or a button', async () => {
    const onClick = vi.fn();
    const { rerender } = render(<ArrowButton href="#contact">Contact</ArrowButton>);
    expect(screen.getByRole('link', { name: /Contact/ })).toHaveAttribute('href', '#contact');

    rerender(<ArrowButton onClick={onClick}>Contact</ArrowButton>);
    await userEvent.click(screen.getByRole('button', { name: /Contact/ }));
    expect(onClick).toHaveBeenCalledOnce();
  });

  it('marks ghost words as decorative', () => {
    render(<GhostWord>Portfolio</GhostWord>);
    expect(screen.getByText('Portfolio')).toHaveAttribute('aria-hidden', 'true');
  });

  it('renders a section heading with an h2', () => {
    render(<SectionHeading eyebrow="Selected Work" ghost="Portfolio" />);
    expect(screen.getByRole('heading', { level: 2, name: /Selected Work/ })).toBeVisible();
  });

  it('derives initials for artwork placeholders', () => {
    render(<ArtworkPlaceholder label="Northwind Analytics" accent="clay" />);
    expect(screen.getByText('NA')).toBeVisible();
  });

  it('falls back when an image fails', () => {
    render(
      <AdaptiveImage
        src="/missing.webp"
        alt="Cover"
        width={800}
        height={500}
        fallback={<span>Fallback cover</span>}
      />,
    );
    fireEvent.error(screen.getByRole('img', { name: 'Cover' }));
    expect(screen.getByText('Fallback cover')).toBeVisible();
  });
});
```

- [ ] **Step 2: Ejecutar y verificar que falla**

Run: `npx vitest run components/ui/ui.test.tsx`
Expected: FAIL — no existen los módulos.

- [ ] **Step 3: Implementar las primitivas**

- `StatusPill`: `<span class="inline-flex ...">` con `<span data-testid="status-dot" aria-hidden class="size-2 rounded-full bg-status" />` y texto. Envolver en píldora blanca con borde y sombra.
- `ArrowButton`: si `href`, `<a>`; si no, `<button type="button">`. Flecha `ArrowUpRight` de `@phosphor-icons/react` con `aria-hidden`. Variantes: `dark` (fondo ink, texto paper), `light` (fondo paper, borde line), `outline` (transparente, borde). `external` añade `target="_blank" rel="noreferrer"`.
- `Tag`: píldora con borde `line`, texto 12 px.
- `GhostWord`: `aria-hidden`, `absolute`, `select-none`, `font-display`, `uppercase`, `text-[14vw]`, `text-ink/[0.04]`, `whitespace-nowrap`.
- `SectionHeading`: wrapper `relative`; `GhostWord` absoluto; `<p class="eyebrow">/{eyebrow}</p>` y `<h2 class="font-display ...">`; `right` alineado a la derecha en desktop. `tone="dark"` invierte texto y fantasma para la sección de experiencia.
- `ArtworkPlaceholder`: `data-testid="artwork-placeholder"`; gradiente inline según `accent` (`clay` `#9C6455`→`#5E3A30`, `sand` `#CEB3A6`→`#9C6455`, `cocoa` `#5E3A30`→`#0A0909`, `ink` `#2A2927`→`#0A0909`), iniciales en `font-display` grandes y `aria-hidden`; el wrapper recibe `aria-label={label}` y `role="img"`.
- `SocialIcon`: mapa `{ dribbble: DribbbleLogo, instagram: InstagramLogo, linkedin: LinkedInLogo, behance: BehanceLogo }` desde `@phosphor-icons/react`; `aria-hidden`.
- `AdaptiveImage`: client, `useState(false)`; si `failed`, renderiza `fallback`; si no, `next/image` con `onError={() => setFailed(true)}`.

- [ ] **Step 4: Ejecutar y verificar que pasa**

Run: `npx vitest run components/ui/ui.test.tsx`
Expected: PASS (6 tests).

- [ ] **Step 5: Commit**

```bash
git add components/ui
git commit -m "feat: add UI primitives and image fallbacks"
```

---

### Task 6: Primitivas de movimiento y reduced motion

**Files:**
- Create: `lib/motion.ts`, `components/motion/Reveal.tsx`, `components/motion/SplitText.tsx`, `components/motion/Parallax.tsx`, `components/motion/Magnetic.tsx`
- Test: `components/motion/motion.test.tsx`

**Interfaces:**
- Consumes: `cn`, `useScrollRoot`.
- Produces:
  - `EASE_OUT`, `DURATION`, `VIEWPORT_ONCE`
  - `Reveal({ children, delay?, y?, className? })`
  - `SplitText({ text, className?, as? })`
  - `Parallax({ children, speed?, className? })`
  - `Magnetic({ children, strength?, className? })`

- [ ] **Step 1: Escribir los tests que fallan**

`components/motion/motion.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';
import { Reveal } from './Reveal';
import { SplitText } from './SplitText';

const { reduced } = vi.hoisted(() => ({ reduced: { value: false } }));

vi.mock('motion/react', async (importOriginal) => {
  const actual = await importOriginal<typeof import('motion/react')>();
  return { ...actual, useReducedMotion: () => reduced.value };
});

describe('motion primitives', () => {
  beforeEach(() => {
    reduced.value = false;
  });

  it('renders animated content', () => {
    render(
      <Reveal>
        <p>Visible content</p>
      </Reveal>,
    );
    const wrapper = screen.getByText('Visible content').closest('[data-reveal]');
    expect(wrapper).toHaveAttribute('data-motion', 'animated');
  });

  it('renders static content under reduced motion', () => {
    reduced.value = true;
    render(
      <Reveal>
        <p>Static content</p>
      </Reveal>,
    );
    const wrapper = screen.getByText('Static content').closest('[data-reveal]');
    expect(wrapper).toHaveAttribute('data-motion', 'static');
  });

  it('keeps the accessible name of split text', () => {
    render(<SplitText text="Alex Rivera" />);
    expect(screen.getByRole('group', { name: 'Alex Rivera' })).toBeVisible();
  });

  it('splits long unbroken words safely', () => {
    render(<SplitText text="Extraordinarily" />);
    expect(screen.getByRole('group', { name: 'Extraordinarily' })).toBeVisible();
  });
});
```

- [ ] **Step 2: Ejecutar y verificar que falla**

Run: `npx vitest run components/motion/motion.test.tsx`
Expected: FAIL — no existen `./Reveal` y `./SplitText`.

- [ ] **Step 3: Implementar constantes y `Reveal`/`SplitText`**

`lib/motion.ts`:

```ts
export const EASE_OUT = [0.22, 1, 0.36, 1] as const;
export const DURATION = { fast: 0.25, base: 0.7, slow: 1.1 } as const;
export const VIEWPORT_ONCE = { once: true, margin: '-15% 0px' } as const;
```

`Reveal`:

```tsx
'use client';
import { motion, useReducedMotion } from 'motion/react';
import { EASE_OUT, DURATION, VIEWPORT_ONCE } from '@/lib/motion';
import { cn } from '@/lib/cn';

export function Reveal({
  children, delay = 0, y = 28, className,
}: { children: React.ReactNode; delay?: number; y?: number; className?: string }) {
  const reduced = useReducedMotion();
  if (reduced) {
    return <div data-reveal data-motion="static" className={className}>{children}</div>;
  }
  return (
    <motion.div
      data-reveal
      data-motion="animated"
      className={cn(className)}
      initial={{ opacity: 0, y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT_ONCE}
      transition={{ duration: DURATION.base, ease: EASE_OUT, delay }}
    >
      {children}
    </motion.div>
  );
}
```

`SplitText`: renderiza un contenedor (`span` por defecto, o el tag de `as`) con `aria-label={text}`; cuando no es un heading, añade `role="group"` para que el nombre sea accesible. Dentro, palabras visuales `aria-hidden` en `<span className="inline-block overflow-hidden align-bottom">` con un hijo animado marcado `data-reveal`. En reduced motion, sin animación; el texto visible sigue estando. Añadir `break-words` y `hyphens-auto`.

- [ ] **Step 4: Implementar `Parallax` y `Magnetic`**

- `Parallax`: client; `const ref = useRef<HTMLDivElement>(null); const scrollRef = useScrollRoot(); const { scrollYProgress } = useScroll({ container: scrollRef, target: ref, offset: ['start end', 'end start'] }); const y = useTransform(scrollYProgress, [0, 1], [speed, -speed]);`. Reduced motion: `<div>` estático.
- `Magnetic`: client; en `pointermove` calcula `(x - centerX) * strength` y aplica `motion.div` con `animate={{ x, y }}`; en `pointerleave` resetea. Reduced motion o `pointer: coarse`: div estático.

- [ ] **Step 5: Ejecutar y verificar que pasa**

Run: `npx vitest run components/motion/motion.test.tsx`
Expected: PASS (4 tests).

- [ ] **Step 6: Commit**

```bash
git add lib/motion.ts components/motion
git commit -m "feat: add reduced-motion aware animation primitives"
```

---

### Task 7: Navegación, menú móvil y selector de idioma

**Files:**
- Create: `components/layout/NavLinks.tsx`, `components/layout/LocaleSwitch.tsx`, `components/layout/MobileMenu.tsx`, `components/layout/Nav.tsx`
- Modify: `app/[locale]/page.tsx`
- Test: `components/layout/nav.test.tsx`

**Interfaces:**
- Consumes: `site`, `projects`, `services`, `experience`, `Dictionary`, `Locale`, `StatusPill`, `ArrowButton`, `SocialIcon`, `switchLocalePath`.
- Produces:
  - `Nav({ locale, dictionary })`
  - `NavLinks({ dictionary })`
  - `LocaleSwitch({ locale, dictionary })`
  - `MobileMenu({ locale, dictionary })`

- [ ] **Step 1: Escribir los tests que fallan**

`components/layout/nav.test.tsx`:

```tsx
import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';
import { en } from '@/content/dictionaries/en';
import { ScrollRoot, ScrollRootProvider } from './ScrollRoot';
import { LocaleSwitch } from './LocaleSwitch';
import { MobileMenu } from './MobileMenu';
import { NavLinks } from './NavLinks';

const wrapper = ({ children }: { children: React.ReactNode }) => (
  <ScrollRootProvider>
    <ScrollRoot>{children}</ScrollRoot>
  </ScrollRootProvider>
);

vi.mock('next/navigation', () => ({
  usePathname: () => '/en/work/fragwater',
  useRouter: () => ({ push: vi.fn() }),
}));

describe('navigation', () => {
  it('links to every section with counts', () => {
    render(<NavLinks dictionary={en} />);
    expect(screen.getByRole('link', { name: /Work/ })).toHaveAttribute('href', '#work');
    expect(screen.getByRole('link', { name: /Service/ })).toHaveAttribute('href', '#service');
    expect(screen.getByRole('link', { name: /Experience/ })).toHaveAttribute('href', '#experience');
    expect(screen.getByRole('link', { name: /Contact/ })).toHaveAttribute('href', '#contact');
    expect(screen.getByRole('link', { name: /Work/ })).toHaveTextContent('04');
  });

  it('points the locale switch at the counterpart route', () => {
    render(<LocaleSwitch locale="en" dictionary={en} />);
    expect(screen.getByRole('link', { name: 'ES' })).toHaveAttribute('href', '/es/work/fragwater');
  });

  it('opens and closes the mobile menu with Escape', async () => {
    render(<MobileMenu locale="en" dictionary={en} />, { wrapper });
    const trigger = screen.getByRole('button', { name: en.nav.menu });
    await userEvent.click(trigger);
    expect(trigger).toHaveAttribute('aria-expanded', 'true');
    const dialog = screen.getByRole('dialog');
    expect(within(dialog).getByRole('link', { name: /Work/ })).toBeVisible();
    await userEvent.keyboard('{Escape}');
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
```

- [ ] **Step 2: Ejecutar y verificar que falla**

Run: `npx vitest run components/layout/nav.test.tsx`
Expected: FAIL — no existen los componentes.

- [ ] **Step 3: Implementar `NavLinks` y `LocaleSwitch`**

- `NavLinks`: array `[work, service, experience, contact]` con hrefs `#work`, etc. Contadores: `projects.length` (04), `services.length` (03), `experience.length` (04); Contact sin contador. Render `<a>` con texto y `<span className="ml-1 align-super text-[9px] text-muted">[{count}]</span>`. El nombre accesible sale del propio texto visible (`Work 04`); no añadir `aria-label` con copy hardcodeado.
- `LocaleSwitch`: `usePathname()` y `useRouter()`; `const target = otherLocale(locale); const href = switchLocalePath(pathname, target);`. Dos enlaces `EN` y `ES`; el activo con `aria-current="true"` y color ink, el inactivo muted. `onClick`: si `window.location.hash` existe, `preventDefault()` y `router.push(switchLocalePath(pathname, target, window.location.hash))` para preservar el ancla. El grupo lleva `role="group"` y `aria-label={dictionary.common.localeLabel}` (no anidar un `<nav>`).

- [ ] **Step 4: Implementar `MobileMenu` y `Nav`**

- `MobileMenu`: botón hamburguesa 44×44 con `aria-expanded` y `aria-controls={open ? 'mobile-menu' : undefined}`; overlay `fixed inset-0 z-[60]` (en móvil el marco ocupa la pantalla). `role="dialog" aria-modal="true" aria-label={dictionary.nav.menu}`. Al abrir: focus al primer enlace; al cerrar: focus al trigger. Escape cierra. Bloquea el scroll del `scroll-root` guardando `overflow` previo. Incluye NavLinks, LocaleSwitch, socials y CTA. Test de `aria-expanded`.
- `Nav`: `sticky top-0 z-50` con `bg-paper/80 backdrop-blur-md`; inner `mx-auto flex max-w-[1180px] items-center justify-between gap-3 px-5 py-4 sm:px-8 lg:px-12`. Izquierda `StatusPill` (texto corto en móvil), centro `NavLinks` (hidden lg), derecha `LocaleSwitch` (`hidden md:flex`), CTA `ArrowButton href="#contact" variant="dark"` (`hidden sm:inline-flex`), `MobileMenu` (lg:hidden). Añadir `<nav aria-label={dictionary.nav.navLabel}>`.

- [ ] **Step 5: Integrar en la home**

`app/[locale]/page.tsx` renderiza `<Nav locale={raw} dictionary={dictionary} />` antes de `<main id="main">`.

- [ ] **Step 6: Ejecutar y verificar**

Run: `npx vitest run components/layout/nav.test.tsx`
Expected: PASS (3 tests).

Run: `npm run typecheck`
Expected: sin errores.

- [ ] **Step 7: Commit**

```bash
git add app components/layout
git commit -m "feat: add navigation, mobile menu and locale switch"
```

---

### Task 8: Hero

**Files:**
- Create: `components/hero/Hero.tsx`, `components/hero/Portrait.tsx`
- Modify: `app/[locale]/page.tsx`, `app/globals.css`
- Test: `components/hero/hero.test.tsx`

**Interfaces:**
- Consumes: `site`, `Dictionary`, `Locale`, `StatusPill`, `ArrowButton`, `SocialIcon`, `AdaptiveImage`, `Reveal`, `SplitText`.
- Produces: `Hero({ locale, dictionary, hasPortrait })`; `Portrait({ name, src, hasAsset })`.

- [ ] **Step 1: Escribir los tests que fallan**

`components/hero/hero.test.tsx`:

```tsx
import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { en } from '@/content/dictionaries/en';
import { Hero } from './Hero';
import { Portrait } from './Portrait';

describe('hero', () => {
  it('renders the name as the only h1 with social links', () => {
    render(<Hero locale="en" dictionary={en} hasPortrait={false} />);
    expect(screen.getByTestId('portrait-fallback')).toBeVisible();
    expect(screen.getByRole('heading', { level: 1, name: 'Alex Rivera' })).toBeVisible();
    expect(screen.getByText('UI/UX Designer')).toBeVisible();
    expect(screen.getByRole('link', { name: /Let's collaborate/ })).toHaveAttribute('href', '#contact');
    expect(screen.getByRole('link', { name: 'Dribbble' })).toHaveAttribute('href', 'https://dribbble.com/');
    expect(screen.getAllByRole('link')).toHaveLength(5);
  });

  it('shows initials when the portrait is missing', () => {
    render(<Portrait name="Alex Rivera" src="/images/portrait.webp" hasAsset={false} />);
    expect(screen.getByTestId('portrait-fallback')).toBeVisible();
    expect(screen.getByText('AR')).toBeVisible();
  });

  it('falls back if the portrait fails to load', () => {
    render(<Portrait name="Alex Rivera" src="/images/portrait.webp" hasAsset />);
    fireEvent.error(screen.getByRole('img', { name: 'Portrait of Alex Rivera' }));
    expect(screen.getByTestId('portrait-fallback')).toBeVisible();
  });
});
```

- [ ] **Step 2: Ejecutar y verificar que falla**

Run: `npx vitest run components/hero/hero.test.tsx`
Expected: FAIL — no existen los componentes.

- [ ] **Step 3: Implementar `Portrait`**

- Contenedor `relative h-[52%] w-[70%] max-w-[430px]` centrado, `z-20`, alineado al fondo, marcado `data-reveal`.
- Si `!hasAsset`, renderizar un wrapper `data-testid="portrait-fallback"` con `role="img" aria-label="Portrait of {name}"`, gradiente radial `#DDD9D5`→`#A9A6A2`, silueta SVG abstracta (cabeza + hombros) y monograma `AR` en `font-display` 64 px con `aria-hidden`.
- Si `hasAsset`, `AdaptiveImage` con `src`, `alt`, `fill`, `sizes="(max-width: 768px) 70vw, 430px"`, `priority`, `className="object-contain object-bottom grayscale"`; fallback = el monograma. No poner `role="img"` en el contenedor cuando hay imagen, para no duplicar el nombre accesible.
- Animación: `motion.div` con `initial={{ clipPath: 'inset(100% 0 0 0)', scale: 1.06 }} animate={{ clipPath: 'inset(0% 0 0 0)', scale: 1 }} transition={{ duration: 1.2, ease: EASE_OUT, delay: 0.25 }}`; reduced motion sin animación.

- [ ] **Step 4: Implementar `Hero`**

- `<section className="relative flex min-h-[760px] flex-col overflow-hidden px-5 pb-8 pt-10 sm:px-8 lg:min-h-[calc(100dvh-140px)] lg:px-12">`.
- Nav superior ya está fuera; el hero empieza con el nombre.
- Nombre: `<h1 aria-label="Alex Rivera" className="relative z-10 text-center font-display text-[clamp(3.5rem,12vw,10.5rem)] font-extrabold uppercase leading-[0.82] tracking-[-0.06em]">`. Primera palabra `className="text-outline"`, segunda `className="text-ink"`; ambas `aria-hidden` y animadas con máscara y `y:40`, delays 0.1/0.2. Marcar los wrappers animados con `data-reveal`.
- Retrato absoluto centrado abajo (`bottom-0 left-1/2 -translate-x-1/2`), `z-20`.
- Fila inferior `relative z-30 mt-auto flex items-end justify-between gap-8`: izquierda con rol (`text-2xl font-semibold`), tagline (`max-w-[300px] text-sm text-muted`), CTA `ArrowButton href="#contact"`; derecha con un `role="group" aria-label={dictionary.hero.socialsLabel}` que contiene 4 chips propios (`<a>` con borde, `SocialIcon` y label), uno por social, `href` externo. No usar `ArrowButton` para los chips: no llevan flecha.
- En móvil: columna; el retrato pasa a `relative` debajo del nombre; socials en grid 2×2. Usar `lg:absolute` para el retrato y `lg:` para la fila inferior.

`text-outline` en `globals.css`:

```css
.text-outline {
  color: transparent;
  -webkit-text-stroke: 1.5px var(--color-ink);
  paint-order: stroke fill;
}
```

- [ ] **Step 5: Integrar en la home y verificar**

`app/[locale]/page.tsx` (server component). Dentro del componente, tras obtener `raw` y `dictionary`, calcular `const hasPortrait = existsSync(join(process.cwd(), 'public/images/portrait.webp'))` y renderizar:

```tsx
<Nav locale={raw} dictionary={dictionary} />
<main id="main" tabIndex={-1}>
  <Hero locale={raw} dictionary={dictionary} hasPortrait={hasPortrait} />
</main>
```

Run: `npx vitest run components/hero/hero.test.tsx`
Expected: PASS (3 tests).

Run: `npx playwright test tests/e2e/routing.spec.ts`
Expected: PASS — el h1 sigue visible.

- [ ] **Step 6: Commit**

```bash
git add app components/hero
git commit -m "feat: build hero with outlined name and portrait fallback"
```

---

### Task 9: Trabajo seleccionado, filtros y tarjetas

**Files:**
- Create: `components/work/WorkSection.tsx`, `components/work/WorkFilter.tsx`, `components/work/ProjectCard.tsx`
- Modify: `app/[locale]/page.tsx`
- Test: `components/work/work.test.tsx`

**Interfaces:**
- Consumes: `projects`, `Project`, `ProjectCategory`, `Dictionary`, `Locale`, `Tag`, `ArtworkPlaceholder`, `AdaptiveImage`, `SectionHeading`, `Reveal`.
- Produces: `WorkSection({ locale, dictionary })`; `WorkFilter({ value, onChange, dictionary })`; `ProjectCard({ project, locale })`.

- [ ] **Step 1: Escribir los tests que fallan**

`components/work/work.test.tsx`:

```tsx
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { en } from '@/content/dictionaries/en';
import type { Project } from '@/content/projects';
import { ProjectCard } from './ProjectCard';
import { WorkSection } from './WorkSection';

describe('work', () => {
  it('shows all four projects by default', () => {
    render(<WorkSection locale="en" dictionary={en} />);
    expect(screen.getAllByTestId('project-card')).toHaveLength(4);
    expect(screen.getByRole('heading', { level: 2, name: /Selected Work/ })).toBeVisible();
  });

  it('filters exploration projects', async () => {
    render(<WorkSection locale="en" dictionary={en} />);
    await userEvent.click(screen.getByRole('button', { name: 'Exploration' }));
    await waitFor(() => expect(screen.getAllByTestId('project-card')).toHaveLength(2));
    expect(screen.getByText('Northwind')).toBeVisible();
    expect(screen.getByText('Orbit')).toBeVisible();
    expect(screen.queryByText('BloomCare')).not.toBeInTheDocument();
  });

  it('filters real projects and marks the active filter', async () => {
    render(<WorkSection locale="en" dictionary={en} />);
    const real = screen.getByRole('button', { name: 'Real Project' });
    await userEvent.click(real);
    expect(real).toHaveAttribute('aria-pressed', 'true');
    await waitFor(() => expect(screen.getAllByTestId('project-card')).toHaveLength(2));
  });

  it('links each card to its localized detail route', () => {
    render(<ProjectCard project={{ ...mockProject, slug: 'fragwater', title: 'FragWater' }} locale="es" />);
    expect(screen.getByRole('link', { name: /FragWater/ })).toHaveAttribute('href', '/es/work/fragwater');
  });

  it('renders an artwork fallback when the cover fails', () => {
    render(<ProjectCard project={mockProject} locale="en" />);
    fireEvent.error(screen.getByRole('img', { name: 'BloomCare' }));
    expect(screen.getByTestId('artwork-placeholder')).toBeVisible();
  });
});

const mockProject: Project = {
  slug: 'bloomcare',
  title: 'BloomCare',
  year: '2025',
  category: 'real',
  tags: ['Landing Page'],
  summary: { en: 'Summary', es: 'Resumen' },
  services: { en: ['UI/UX Design'], es: ['Diseño UI/UX'] },
  timeline: '4 Weeks',
  tools: ['figma'],
  cover: '/images/work/bloomcare.webp',
  gallery: [],
  accent: 'clay',
};
```

- [ ] **Step 2: Ejecutar y verificar que falla**

Run: `npx vitest run components/work/work.test.tsx`
Expected: FAIL — no existen los componentes.

- [ ] **Step 3: Implementar `WorkFilter` y `ProjectCard`**

- `WorkFilter`: tres `<button type="button" aria-pressed={value === id}>` con labels de `dictionary.work.filters`; layout horizontal; el activo con fondo ink y texto paper.
- `ProjectCard`: `<Link data-testid="project-card" href={`/${locale}/work/${project.slug}`} className="group ...">`. Imagen en `aspect-[4/3]` con `AdaptiveImage` `fill`, `sizes="(max-width: 768px) 100vw, 50vw"`; fallback `<ArtworkPlaceholder label={project.title} accent={project.accent} />`. Tag de tipo arriba-izquierda. Cuerpo con título (`h3`, `text-xl`), tags y flecha que aparece en hover. `aria-label` del link incluye título y categoría.

- [ ] **Step 4: Implementar `WorkSection`**

- Estado `const [filter, setFilter] = useState<'all' | ProjectCategory>('all')`.
- `const visible = filter === 'all' ? projects : projects.filter(p => p.category === filter)`.
- `useMemo` para el título; `LayoutGroup` + `AnimatePresence mode="popLayout"` para el grid; cada card `layout` con `initial={false}`, `animate={{opacity:1, scale:1}}` y `exit={{opacity:0, scale:0.98}}`. `initial={false}` mantiene las tarjetas visibles en el HTML sin JS y evita un flash en la primera carga.
- Estructura: `<section id="work" className="scroll-mt-24 px-5 py-20 sm:px-8 lg:px-12 lg:py-28">`, inner max-w 1180.
- `SectionHeading eyebrow={dictionary.work.eyebrow} ghost={dictionary.work.ghost}`.
- Fila de filtros + `ArrowButton` `View All Work` que hace `setFilter('all')` y enfoca el grid (`gridRef.current?.focus()`), con `aria-label`.
- Grid `grid gap-6 md:grid-cols-2`; primer card con `priority`.

- [ ] **Step 5: Integrar y verificar**

Añadir `<WorkSection locale={raw} dictionary={dictionary} />` después del Hero.

Run: `npx vitest run components/work/work.test.tsx`
Expected: PASS (5 tests).

Run: `npm run typecheck`
Expected: sin errores.

- [ ] **Step 6: Commit**

```bash
git add app components/work
git commit -m "feat: add selected work grid, filters and project cards"
```

---

### Task 10: Detalle de proyecto y transición de ruta

**Files:**
- Create: `components/work/ProjectDetail.tsx`, `components/work/ProjectMeta.tsx`, `components/work/ProjectGallery.tsx`, `components/layout/PageTransition.tsx`
- Modify: `app/[locale]/work/[slug]/page.tsx`, `app/[locale]/layout.tsx`
- Create: `app/[locale]/template.tsx`
- Test: `components/work/project-detail.test.tsx`, `tests/e2e/project.spec.ts`

**Interfaces:**
- Consumes: `Project`, `Dictionary`, `Locale`, `site`, `ArrowButton`, `Tag`, `StatusPill`, `LocaleSwitch`, `AdaptiveImage`, `ArtworkPlaceholder`, `Reveal`, `useScrollRoot`.
- Produces: `ProjectDetail({ project, locale, dictionary, nextProject })`; `ProjectMeta({ project, locale, dictionary })`; `PageTransition({ children })`.

- [ ] **Step 1: Escribir el test unitario que falla**

`components/work/project-detail.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { en } from '@/content/dictionaries/en';
import { projects } from '@/content/projects';
import { ProjectDetail } from './ProjectDetail';

vi.mock('next/navigation', () => ({
  usePathname: () => '/en/work/fragwater',
  useRouter: () => ({ push: vi.fn() }),
}));

const project = projects.find((item) => item.slug === 'fragwater')!;
const next = projects.find((item) => item.slug === 'northwind')!;

describe('project detail', () => {
  it('renders the project title as h1 and its metadata', () => {
    render(<ProjectDetail project={project} locale="en" dictionary={en} nextProject={next} />);
    expect(screen.getByRole('heading', { level: 1, name: 'FragWater' })).toBeVisible();
    expect(screen.getByText('/Real Project')).toBeVisible();
    expect(screen.getByText('4 Weeks')).toBeVisible();
    expect(screen.getByRole('link', { name: /Live Preview/ })).toBeVisible();
  });

  it('links back to the work section', () => {
    render(<ProjectDetail project={project} locale="en" dictionary={en} nextProject={next} />);
    expect(screen.getByRole('link', { name: /Back/ })).toHaveAttribute('href', '/en#work');
  });

  it('links to the next project', () => {
    render(<ProjectDetail project={project} locale="en" dictionary={en} nextProject={next} />);
    expect(screen.getByRole('link', { name: /Next Project/ })).toHaveAttribute('href', '/en/work/northwind');
  });
});
```

- [ ] **Step 2: Ejecutar y verificar que falla**

Run: `npx vitest run components/work/project-detail.test.tsx`
Expected: FAIL — no existe `./ProjectDetail`.

- [ ] **Step 3: Implementar página, metadata y componentes**

`app/[locale]/work/[slug]/page.tsx`: `generateStaticParams` ya existe; añadir `generateMetadata` con `title: project.title`, `description: project.summary[locale]`, `alternates` con `/en/work/{slug}` y `/es/work/{slug}`. Calcular el siguiente proyecto con `const index = projects.findIndex((item) => item.slug === project.slug); const nextProject = projects[(index + 1) % projects.length];` y renderizar:

```tsx
<ProjectDetail project={project} locale={raw} dictionary={dictionary} nextProject={nextProject} />
```

`ProjectDetail`:

- Barra superior: `Back` (link `/${locale}#work`, `ArrowLeft`), `StatusPill`, `LocaleSwitch`.
- Cabecera: tags de categoría (`Tag`), `<h1>` título + `<span className="text-muted">/{type}</span>`, resumen, botones `Live Preview` (external, si existe) y `Contact Me` (`mailto:`), meta a la derecha.
- `ProjectMeta`: columnas `Service`, `Timeline`, `Tools` con iconos `FigmaLogo`/`FramerLogo`.
- `ProjectGallery`: cover grande `aspect-[16/10]` con `AdaptiveImage`/fallback; galería en grid de 2.
- Footer: `Next Project` con título y flecha.
- `Reveal` en bloques; `data-reveal` para no-JS.

- [ ] **Step 4: Implementar `PageTransition` y `template.tsx`**

`PageTransition`: client; `useReducedMotion`, `useScrollRoot`, `useEffect`. `const hash = window.location.hash.slice(1)`. Si no hay hash, `ref.current?.scrollTo({ top: 0, behavior: 'auto' })`; si lo hay, `document.getElementById(hash)?.scrollIntoView()` para que funcione el retorno a `#work` dentro del scroll interno. Reduced motion: `<div data-reveal data-motion="static">`; si no, `motion.div` con `data-reveal` y `initial={{opacity:0,y:12}} animate={{opacity:1,y:0}} transition={{duration:0.35,ease:EASE_OUT}}`.

`app/[locale]/template.tsx`:

```tsx
'use client';
import { PageTransition } from '@/components/layout/PageTransition';

export default function Template({ children }: { children: React.ReactNode }) {
  return <PageTransition>{children}</PageTransition>;
}
```

- [ ] **Step 5: Escribir el e2e que falla**

`tests/e2e/project.spec.ts`:

```ts
import { expect, test } from '@playwright/test';

test('opens a project, shows metadata and returns to work', async ({ page }) => {
  await page.goto('/en');
  await page.getByRole('link', { name: /FragWater/ }).first().click();
  await expect(page).toHaveURL('/en/work/fragwater');
  await expect(page.getByRole('heading', { level: 1, name: 'FragWater' })).toBeVisible();
  await expect(page.getByText('4 Weeks')).toBeVisible();
  await expect(page.getByText('UI/UX Design').first()).toBeVisible();

  await page.getByRole('link', { name: /Back/ }).click();
  await expect(page).toHaveURL('/en#work');
  await expect(page.getByRole('heading', { level: 2, name: /Selected Work/ })).toBeVisible();
});

test('detail page starts at the top of the internal scroller', async ({ page }) => {
  await page.goto('/en');
  await page.locator('[data-testid="scroll-root"]').evaluate((el) => el.scrollTo(0, 600));
  await page.getByRole('link', { name: /BloomCare/ }).first().click();
  await expect(page.getByRole('heading', { level: 1, name: 'BloomCare' })).toBeVisible();
  const scrollTop = await page.locator('[data-testid="scroll-root"]').evaluate((el) => el.scrollTop);
  expect(scrollTop).toBeLessThan(4);
});
```

- [ ] **Step 6: Verificar unitarios, e2e y build**

Run: `npx vitest run components/work/project-detail.test.tsx`
Expected: PASS (3 tests).

Run: `npx playwright test tests/e2e/project.spec.ts`
Expected: PASS (2 tests).

Run: `npm run build`
Expected: sin errores; 8 páginas de detalle generadas.

- [ ] **Step 7: Commit**

```bash
git add app components tests
git commit -m "feat: add project detail route with page transitions"
```

---

### Task 11: Servicios en acordeón

**Files:**
- Create: `components/services/ServicesSection.tsx`, `components/services/ServiceAccordion.tsx`
- Modify: `app/[locale]/page.tsx`
- Test: `components/services/services.test.tsx`

**Interfaces:**
- Consumes: `services`, `Service`, `Dictionary`, `Locale`, `SectionHeading`, `ArtworkPlaceholder`, `AdaptiveImage`, `Reveal`.
- Produces: `ServicesSection({ locale, dictionary })`; `ServiceAccordion({ services, locale, dictionary, defaultOpenId? })`.

- [ ] **Step 1: Escribir el test que falla**

`components/services/services.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import { en } from '@/content/dictionaries/en';
import { services } from '@/content/services';
import { ServiceAccordion } from './ServiceAccordion';

describe('service accordion', () => {
  it('opens the first service by default', () => {
    render(<ServiceAccordion services={services} locale="en" dictionary={en} />);
    expect(screen.getByRole('button', { name: /UIUX Design/ })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('button', { name: /Branding/ })).toHaveAttribute('aria-expanded', 'false');
  });

  it('keeps only one service open', async () => {
    render(<ServiceAccordion services={services} locale="en" dictionary={en} />);
    await userEvent.click(screen.getByRole('button', { name: /Branding/ }));
    expect(screen.getByRole('button', { name: /Branding/ })).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByRole('button', { name: /UIUX Design/ })).toHaveAttribute('aria-expanded', 'false');
  });

  it('supports keyboard activation', async () => {
    render(<ServiceAccordion services={services} locale="en" dictionary={en} />);
    const web = screen.getByRole('button', { name: /Web Design/ });
    web.focus();
    await userEvent.keyboard('{Enter}');
    expect(web).toHaveAttribute('aria-expanded', 'true');
  });

  it('renders decorative image fallbacks', async () => {
    render(<ServiceAccordion services={services} locale="en" dictionary={en} />);
    expect(screen.getAllByTestId('artwork-placeholder')).toHaveLength(3);
  });
});
```

- [ ] **Step 2: Ejecutar y verificar que falla**

Run: `npx vitest run components/services/services.test.tsx`
Expected: FAIL — no existe `./ServiceAccordion`.

- [ ] **Step 3: Implementar `ServiceAccordion`**

- Estado `openId` inicial `defaultOpenId ?? services[0]?.id`.
- Cada fila: `<h3><button type="button" aria-expanded={open} aria-controls={open ? `panel-${id}` : undefined} id={`trigger-${id}`} className="flex w-full items-center justify-between py-6 text-left">` con título en `font-display text-[clamp(1.75rem,4vw,3.25rem)] uppercase` y flecha `ArrowUpRight` que rota 45° al abrir. No dejar `aria-controls` apuntando a un panel desmontado.
- Panel: `id={`panel-${id}`}` `role="region"` `aria-labelledby`; `AnimatePresence initial={false}` + `motion.div` `initial={{height:0,opacity:0}} animate={{height:'auto',opacity:1}} exit={{height:0,opacity:0}}`; contenido con `overflow-hidden`.
- Panel abierto: fondo `bg-panel-strong` (o `#B4B1AD`), texto paper, descripción, y abanico de 3 imágenes: contenedor `relative h-[300px]`, tres `AdaptiveImage` rotadas `-8deg`, `0deg`, `8deg` y desplazadas; fallback `ArtworkPlaceholder` (su `data-testid="artwork-placeholder"` ya sirve para el test).
- En móvil, imágenes en fila con scroll horizontal contenido o `hidden sm:block`; el test espera 3 artworks, así que se renderizan siempre, solo cambia el tamaño.
- Borde inferior `border-b border-line` en cada fila.

- [ ] **Step 4: Implementar `ServicesSection`**

`<section id="service" className="scroll-mt-24 px-5 py-20 ...">` con `SectionHeading eyebrow={dictionary.services.eyebrow} ghost={dictionary.services.ghost}`, texto de pista opcional y `ServiceAccordion`.

- [ ] **Step 5: Integrar y verificar**

Añadir `<ServicesSection locale={raw} dictionary={dictionary} />` después de Work.

Run: `npx vitest run components/services/services.test.tsx`
Expected: PASS (4 tests).

- [ ] **Step 6: Commit**

```bash
git add app components/services
git commit -m "feat: add services accordion with animated panels"
```

---

### Task 12: Experiencia

**Files:**
- Create: `components/experience/ExperienceSection.tsx`
- Modify: `app/[locale]/page.tsx`
- Test: `components/experience/experience.test.tsx`

**Interfaces:**
- Consumes: `experience`, `Dictionary`, `Locale`, `SectionHeading`, `Reveal`.
- Produces: `ExperienceSection({ locale, dictionary })`.

- [ ] **Step 1: Escribir el test que falla**

`components/experience/experience.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { en } from '@/content/dictionaries/en';
import { es } from '@/content/dictionaries/es';
import { ExperienceSection } from './ExperienceSection';

describe('experience', () => {
  it('renders the dark section with all roles in English', () => {
    render(<ExperienceSection locale="en" dictionary={en} />);
    expect(screen.getByRole('heading', { level: 2, name: /Experience/ })).toBeVisible();
    expect(screen.getByText('Northwind Studio')).toBeVisible();
    expect(screen.getByText('9+ years of experience')).toBeVisible();
    expect(screen.getAllByTestId('experience-row')).toHaveLength(4);
  });

  it('localizes roles in Spanish', () => {
    render(<ExperienceSection locale="es" dictionary={es} />);
    expect(screen.getByText('Director Creativo')).toBeVisible();
    expect(screen.getAllByText('Ahora').length).toBeGreaterThan(0);
  });
});
```

- [ ] **Step 2: Ejecutar y verificar que falla**

Run: `npx vitest run components/experience/experience.test.tsx`
Expected: FAIL — no existe `./ExperienceSection`.

- [ ] **Step 3: Implementar `ExperienceSection`**

- `<section id="experience" className="scroll-mt-24 bg-night px-5 py-20 text-paper sm:px-8 lg:px-12 lg:py-28">`, inner max-w 1180.
- `SectionHeading` en variante clara: eyebrow blanco, ghost `text-paper/[0.05]`; derecha `9+ years of experience` en `text-night-muted`.
- Lista: cada fila `data-testid="experience-row"` con grid `md:grid-cols-[1.2fr_1fr_auto]`, empresa (font-medium), rol (`text-night-muted`), fechas (`text-night-muted`, `end ?? dictionary.experience.present`), borde `border-white/10`, `py-6`.
- `Reveal` con stagger `delay={index * 0.06}`.
- `aria-label` de sección si hace falta.

- [ ] **Step 4: Integrar y verificar**

Añadir `<ExperienceSection locale={raw} dictionary={dictionary} />` después de Services.

Run: `npx vitest run components/experience/experience.test.tsx`
Expected: PASS (2 tests).

- [ ] **Step 5: Commit**

```bash
git add app components/experience
git commit -m "feat: add dark experience section"
```

---

### Task 13: Contacto y footer

**Files:**
- Create: `components/contact/ContactSection.tsx`, `components/contact/Footer.tsx`
- Modify: `app/[locale]/page.tsx`, `app/globals.css`
- Test: `components/contact/contact.test.tsx`

**Interfaces:**
- Consumes: `site`, `Dictionary`, `Locale`, `StatusPill`, `ArrowButton`, `SocialIcon`, `LocaleSwitch`, `Reveal`, `SplitText`.
- Produces: `ContactSection({ locale, dictionary })`; `Footer({ locale, dictionary })`.

- [ ] **Step 1: Escribir el test que falla**

`components/contact/contact.test.tsx`:

```tsx
import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { en } from '@/content/dictionaries/en';
import { ContactSection } from './ContactSection';
import { Footer } from './Footer';

vi.mock('next/navigation', () => ({
  usePathname: () => '/en',
  useRouter: () => ({ push: vi.fn() }),
}));

describe('contact', () => {
  it('renders the closing heading and mailto CTA', () => {
    render(<ContactSection locale="en" dictionary={en} />);
    expect(screen.getByRole('heading', { level: 2, name: /Have a project in mind/i })).toBeVisible();
    expect(screen.getByRole('link', { name: /Contact Me/ })).toHaveAttribute(
      'href',
      'mailto:hello@alexrivera.design',
    );
  });

  it('renders the footer with rights and locale switch', () => {
    render(<Footer locale="en" dictionary={en} />);
    expect(screen.getByText(/Alex Rivera/)).toBeVisible();
    expect(screen.getByRole('link', { name: 'ES' })).toHaveAttribute('href', '/es');
    expect(screen.getByRole('link', { name: 'Dribbble' })).toHaveAttribute('href', 'https://dribbble.com/');
  });
});
```

- [ ] **Step 2: Ejecutar y verificar que falla**

Run: `npx vitest run components/contact/contact.test.tsx`
Expected: FAIL — no existen los componentes.

- [ ] **Step 3: Implementar `ContactSection`**

- `<section id="contact" className="relative scroll-mt-24 overflow-hidden px-5 pb-16 pt-24 text-center sm:px-8 lg:px-12">`.
- Fondo: `div` absoluto con blobs de nubes (reutilizar clases `cloud` con opacidad alta) y overlay `bg-gradient-to-b from-paper via-paper/60 to-transparent`.
- Contenido `relative z-10`: `StatusPill`, `SplitText` con el heading en `font-display text-[clamp(2.75rem,7vw,6.5rem)] uppercase tracking-[-0.05em]`, párrafo centrado `max-w-[560px]` y un único `ArrowButton href={`mailto:${site.email}`}` variante dark con `dictionary.contact.cta`.
- El heading debe ser un `<h2>` con `aria-label` completo (usa `SplitText as="h2"`). No duplicar el CTA de contacto.
- Footer: borde superior, grid con copyright `© {new Date().getFullYear()} {site.fullName}. {dictionary.contact.rights}`, email, socials, `LocaleSwitch` y `dictionary.common.backToTop` como link `href="#main"`.

`Footer` puede vivir dentro de `ContactSection` o renderizarse después; la home decide. Mantenerlo separado.

- [ ] **Step 4: Integrar y verificar**

`app/[locale]/page.tsx`:

```tsx
<main id="main" tabIndex={-1}>
  {/* Hero, Work, Services, Experience */}
  <ContactSection locale={raw} dictionary={dictionary} />
</main>
<Footer locale={raw} dictionary={dictionary} />
```

Run: `npx vitest run components/contact/contact.test.tsx`
Expected: PASS (2 tests).

Run: `npm run build`
Expected: sin errores.

- [ ] **Step 5: Commit**

```bash
git add app components/contact
git commit -m "feat: add contact section and footer"
```

---

### Task 14: Movimiento ligado al scroll y estados del nav

**Files:**
- Modify: `components/background/CloudBackdrop.tsx`, `components/layout/Nav.tsx`, `components/ui/GhostWord.tsx`, `components/motion/Magnetic.tsx`, `app/globals.css`
- Test: `tests/e2e/motion.spec.ts`

**Interfaces:**
- Consumes: `useScrollRoot`, `useScroll`, `useTransform`, `useReducedMotion`, `useMotionValueEvent`.
- Produces: `CloudBackdrop` con parallax; `GhostWord` con parallax opcional; `Nav` con `data-scrolled="true|false"`; `Magnetic` aplicado a los CTA principales.

- [ ] **Step 1: Escribir el e2e que falla**

`tests/e2e/motion.spec.ts`:

```ts
import { expect, test } from '@playwright/test';

test('nav gains its scrolled state and content keeps moving', async ({ page }) => {
  await page.goto('/en');
  const nav = page.getByRole('navigation', { name: 'Primary' });
  await expect(nav).toHaveAttribute('data-scrolled', 'false');

  await page.locator('[data-testid="scroll-root"]').evaluate((el) => el.scrollTo(0, 400));
  await expect(nav).toHaveAttribute('data-scrolled', 'true');
  await expect(page.getByRole('heading', { level: 2, name: /Selected Work/ })).toBeVisible();
});

test('reduced motion keeps all content visible', async ({ page, browserName }) => {
  test.skip(browserName !== 'chromium', 'reduced motion emulation is chromium-only here');
  await page.emulateMedia({ reducedMotion: 'reduce' });
  await page.goto('/en');
  await expect(page.getByRole('heading', { level: 1, name: 'Alex Rivera' })).toBeVisible();
  await page.locator('[data-testid="scroll-root"]').evaluate((el) => el.scrollTo(0, el.scrollHeight));
  await expect(page.getByRole('heading', { level: 2, name: /Have a project in mind/i })).toBeVisible();
  await expect(page.locator('[data-reveal][data-motion="static"]').first()).toBeVisible();
});
```

- [ ] **Step 2: Ejecutar y verificar que falla**

Run: `npx playwright test tests/e2e/motion.spec.ts`
Expected: FAIL — el nav no tiene `data-scrolled` o el contenido no es visible.

- [ ] **Step 3: Implementar el parallax de nubes y fantasmas**

- `CloudBackdrop`: `'use client'`; `const scrollRef = useScrollRoot(); const { scrollY } = useScroll({ container: scrollRef }); const y = useTransform(scrollY, [0, 2400], [0, -60]);`. Aplicar `style={{ y }}` a un wrapper `motion.div` que contiene los blobs. Reduced motion: div estático.
- Deriva CSS: `@keyframes drift { from { transform: translate3d(-2%,0,0) } to { transform: translate3d(2%,0,0) } }`; aplicar a `.cloud-a`, `.cloud-c`, `.cloud-e` con duraciones 60/80/70 s `alternate infinite`; bajo reduced motion `animation: none`.
- `GhostWord`: acepta `parallax?: boolean` (default `true`). Usa `useOptionalScrollRoot()`; si no hay contenedor (tests unitarios), renderiza estático. Con contenedor, usa un `motion.span` con `useScroll` sobre su propio `ref` y `useTransform(scrollYProgress, [0,1], [40,-40])`. El `SectionHeading` lo usa por defecto.
- `Nav`: `const [scrolled, setScrolled] = useState(false);` y `useMotionValueEvent(scrollY, 'change', (value) => setScrolled(value > 24))` sobre el scroll root. `data-scrolled={scrolled}`; clase `border-b border-line` y `bg-paper/80 backdrop-blur-md` cuando `scrolled`, `bg-transparent` cuando no.
- `Magnetic`: envolver el CTA del hero y el de contacto. En touch o reduced motion, sin transformación.

- [ ] **Step 4: Verificar el e2e**

Run: `npx playwright test tests/e2e/motion.spec.ts`
Expected: PASS (2 tests).

- [ ] **Step 5: Commit**

```bash
git add app components tests/e2e/motion.spec.ts
git commit -m "feat: add scroll-linked clouds, ghost parallax and nav state"
```

---

### Task 15: Accesibilidad, SEO, sitemap y OG

**Files:**
- Create: `app/sitemap.ts`, `app/robots.ts`, `app/[locale]/opengraph-image.tsx`, `components/seo/JsonLd.tsx`
- Modify: `app/globals.css`, `app/[locale]/layout.tsx`, `app/[locale]/work/[slug]/page.tsx`
- Test: `app/seo.test.ts`, `tests/e2e/a11y.spec.ts`

**Interfaces:**
- Consumes: `site`, `projects`, `locales`.
- Produces: `sitemap()`, `robots()`, JSON-LD `ProfilePage`, metadata con `alternates` y `openGraph`.

- [ ] **Step 1: Escribir los tests que fallan**

`app/seo.test.ts`:

```ts
import { describe, expect, it } from 'vitest';
import robots from './robots';
import sitemap from './sitemap';

describe('seo routes', () => {
  it('lists both locales and every project', () => {
    const urls = sitemap().map((entry) => entry.url);
    expect(urls).toHaveLength(10);
    expect(urls).toContain('https://alexrivera.design/en');
    expect(urls).toContain('https://alexrivera.design/es/work/orbit');
  });

  it('points robots at the sitemap', () => {
    expect(robots().sitemap).toBe('https://alexrivera.design/sitemap.xml');
  });
});
```

`tests/e2e/a11y.spec.ts`:

```ts
import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';

for (const path of ['/en', '/es', '/en/work/fragwater']) {
  test(`has no serious axe violations on ${path}`, async ({ page }) => {
    await page.goto(path);
    const results = await new AxeBuilder({ page }).analyze();
    const serious = results.violations.filter((v) => ['critical', 'serious'].includes(v.impact ?? ''));
    expect(serious).toEqual([]);
  });
}

test('skip link and keyboard navigation work', async ({ page }) => {
  await page.goto('/en');
  await page.keyboard.press('Tab');
  await expect(page.getByRole('link', { name: /Skip to content/ })).toBeFocused();
  await page.keyboard.press('Enter');
  await expect(page).toHaveURL(/#main$/);
  await expect(page.locator('#main')).toBeVisible();
});
```

- [ ] **Step 2: Ejecutar y verificar que falla**

Run: `npx vitest run app/seo.test.ts`
Expected: FAIL — no existen `./sitemap` y `./robots`.

- [ ] **Step 3: Implementar sitemap, robots, JSON-LD y OG**

`app/sitemap.ts`:

```ts
import type { MetadataRoute } from 'next';
import { projects } from '@/content/projects';
import { site } from '@/content/site';
import { locales } from '@/lib/i18n';

export default function sitemap(): MetadataRoute.Sitemap {
  const now = new Date();
  return locales.flatMap((locale) => [
    { url: `${site.url}/${locale}`, lastModified: now, changeFrequency: 'monthly', priority: 1 },
    ...projects.map((project) => ({
      url: `${site.url}/${locale}/work/${project.slug}`,
      lastModified: now,
      changeFrequency: 'yearly' as const,
      priority: 0.7,
    })),
  ]);
}
```

`app/robots.ts`:

```ts
import type { MetadataRoute } from 'next';
import { site } from '@/content/site';

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: '*', allow: '/' },
    sitemap: `${site.url}/sitemap.xml`,
    host: site.url,
  };
}
```

`components/seo/JsonLd.tsx`: recibe `locale: Locale`, obtiene el diccionario y renderiza `<script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ '@context':'https://schema.org', '@type':'ProfilePage', mainEntity:{ '@type':'Person', name:site.fullName, jobTitle:dictionary.hero.role, url:site.url, sameAs:site.socials.map(s=>s.href) } }) }} />`. Renderizar en el layout pasando el locale.

`app/[locale]/opengraph-image.tsx`: `ImageResponse` 1200×630 con fondo `#FDFDFD`, nombre en `Inter Tight` (o `system-ui`) y paleta; exportar `alt`, `size`, `contentType`.

- [ ] **Step 4: Completar a11y**

- Añadir `aria-label="Primary"` al nav; `aria-label` a los navs secundarios.
- Añadir `focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ink` global en `globals.css` para `a, button, [tabindex]`.
- Asegurar `alt` en todas las imágenes; decorativas con `alt=""`.
- Añadir `lang` y `hreflang` en metadata; verificar `canonical`.
- Revisar que el menú móvil atrapa el foco (Tab cicla dentro) y devuelve el foco al trigger.

- [ ] **Step 5: Verificar**

Run: `npx vitest run app/seo.test.ts`
Expected: PASS (2 tests).

Run: `npx playwright test tests/e2e/a11y.spec.ts`
Expected: PASS (4 tests).

Run: `npm run build`
Expected: genera `sitemap.xml`, `robots.txt` y OG image sin errores.

- [ ] **Step 6: Commit**

```bash
git add app components/seo tests
git commit -m "feat: add accessibility polish, sitemap, robots and OG metadata"
```

---

### Task 16: QA responsive, rendimiento, deploy y handoff

**Files:**
- Create: `tests/e2e/responsive.spec.ts`, `tests/e2e/no-js.spec.ts`
- Create: `README.md`, `docs/content-checklist.md`
- Modify: `package.json` si hace falta.

**Interfaces:**
- Consumes: todo lo anterior.
- Produces: suite e2e completa, documentación de sustitución de contenido y despliegue.

- [ ] **Step 1: Escribir los e2e responsive y no-JS**

`tests/e2e/responsive.spec.ts`:

```ts
import { expect, test } from '@playwright/test';

const widths = [320, 390, 768, 1024, 1440, 1920];

for (const width of widths) {
  test(`has no horizontal overflow at ${width}px`, async ({ page }) => {
    await page.setViewportSize({ width, height: 900 });
    await page.goto('/es');
    const metrics = await page.evaluate(() => {
      const root = document.querySelector('[data-testid="scroll-root"]') as HTMLElement;
      return {
        rootScroll: root.scrollWidth,
        rootClient: root.clientWidth,
        docScroll: document.documentElement.scrollWidth,
        window: window.innerWidth,
      };
    });
    expect(metrics.rootScroll).toBeLessThanOrEqual(metrics.rootClient + 1);
    expect(metrics.docScroll).toBeLessThanOrEqual(metrics.window + 1);
  });
}

test('mobile menu and contact CTA are reachable', async ({ page }) => {
  await page.setViewportSize({ width: 390, height: 844 });
  await page.goto('/en');
  await page.getByRole('button', { name: /Menu/ }).click();
  await expect(page.getByRole('dialog')).toBeVisible();
  await page.keyboard.press('Escape');
  const root = page.locator('[data-testid="scroll-root"]');
  await root.evaluate((el) => el.scrollTo(0, el.scrollHeight));
  await expect(page.getByRole('link', { name: /Contact Me/ })).toBeVisible();
});

test('locale switch preserves the project detail route', async ({ page }) => {
  await page.goto('/en/work/fragwater');
  await page.getByRole('link', { name: 'ES' }).click();
  await expect(page).toHaveURL('/es/work/fragwater');
  await expect(page.locator('html')).toHaveAttribute('lang', 'es');
  await expect(page.getByRole('heading', { level: 1, name: 'FragWater' })).toBeVisible();
});
```

`tests/e2e/no-js.spec.ts`:

```ts
import { expect, test } from '@playwright/test';

test.use({ javaScriptEnabled: false });

test('server-rendered content is visible without JavaScript', async ({ page }) => {
  await page.goto('/en');
  await expect(page.getByRole('heading', { level: 1, name: 'Alex Rivera' })).toBeVisible();
  await expect(page.getByRole('heading', { level: 2, name: /Selected Work/ })).toBeVisible();
});
```

- [ ] **Step 2: Ejecutar y corregir desbordes**

Run: `npx playwright test tests/e2e/responsive.spec.ts tests/e2e/no-js.spec.ts`
Expected: PASS. Si falla, corregir con `break-words`, `text-balance`, `min-w-0`, `max-w-full` o reduciendo el tamaño fluido; nunca ocultar contenido.

- [ ] **Step 3: Ejecutar la suite completa y el build**

```bash
npm run lint
npm run typecheck
npm run test
npm run build
npm run test:e2e
```

Expected: todos pasan. `npm run build` muestra las rutas `/en`, `/es`, 8 detalles y `sitemap.xml`.

- [ ] **Step 4: Medir rendimiento**

En una terminal: `npm run start`. En otra:

```bash
npx lighthouse http://localhost:3000/en --preset=desktop --chrome-flags="--headless" --output=html --output-path=./lighthouse.html
npx lighthouse http://localhost:3000/en --form-factor=mobile --throttling-method=simulate --chrome-flags="--headless" --output=json --output-path=./lighthouse-mobile.json
```

Expected: Performance ≥ 90 mobile, Accessibility 100, Best Practices ≥ 95, SEO 100. Si no, optimizar en este orden: peso de imágenes, fuentes, JS de Motion en above-the-fold, LCP.

- [ ] **Step 5: Documentar handoff**

`README.md` con:

- Requisitos, instalación, scripts.
- Cómo sustituir contenido en `content/` y assets en `public/images/`.
- Cómo cambiar el nombre, email, redes y años.
- Cómo añadir un proyecto (slug, cover, galería, traducciones).
- Cómo verificar reduced motion.
- Deploy en Vercel (`npx vercel`, framework Next.js, sin variables de entorno).
- Nota legal: contenido placeholder ficticio; reemplazar antes de publicar.

`docs/content-checklist.md` con la lista de assets e información del spec (sección 15), en formato checkbox.

- [ ] **Step 6: Deploy (si hay sesión de Vercel)**

```bash
npx vercel --prod
```

Expected: URL de producción. Si no hay autenticación, ejecutar `npx vercel login` y repetir; no inventar credenciales.

- [ ] **Step 7: Commit final**

```bash
git add .
git commit -m "test: complete responsive, no-js and performance QA"
```

---

## Verificación final (Definition of Done)

- [ ] `npm run lint` sin errores.
- [ ] `npm run typecheck` sin errores.
- [ ] `npm test` en verde.
- [ ] `npm run build` genera las 10 rutas y los archivos SEO.
- [ ] `npm run test:e2e` en verde (routing, proyecto, motion, a11y, responsive, no-JS).
- [ ] Lighthouse mobile ≥ 90 / 100 / ≥ 95 / 100.
- [ ] Revisión visual a 1440 px contra los frames de referencia: marco, nubes, hero, work, servicios, experiencia y contacto.
- [ ] Revisión visual a 390 px: sin overflow, menú usable, CTA alcanzable.
- [ ] Reduced motion y JS desactivado: contenido visible.
- [ ] Contenido placeholder identificado en `README.md` y `docs/content-checklist.md`.
