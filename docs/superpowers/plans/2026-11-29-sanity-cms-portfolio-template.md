# Sanity CMS Portfolio Template Implementation Plan

> **For agentic workers:** REQUIRED SUB-SKILL: Use superpowers:subagent-driven-development (recommended) or superpowers:executing-plans to implement this plan task-by-task. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Convertir el portafolio estático en una plantilla comercial con todo el contenido editable en Sanity CMS y publicación automática en GitHub Pages.

**Architecture:** Next.js sigue generando un sitio estático. Sanity actúa como CMS y almacenamiento de contenido/media; GitHub Actions consulta el contenido publicado durante el build. Un webhook de Sanity dispara el workflow y un fallo conserva el deployment anterior.

**Tech Stack:** Next.js 16.4.6, React 19.3.1, TypeScript 5.9.3, Sanity, `next-sanity`, `@sanity/image-url`, GitHub Actions, GitHub Pages, Vitest, Playwright.

**Spec:** `docs/superpowers/specs/2026-11-29-sanity-cms-portfolio-template-design.md`

## Global Constraints

- Node.js `>=20.9.0`; el workflow usa Node.js 22.
- El build de GitHub Pages permanece estático y usa `basePath` `/portfolio` para este repositorio.
- Todo el contenido visible debe ser editable y mantiene los idiomas `en` y `es`.
- No se inventan clientes, métricas, testimonios ni claims.
- El build de producción exige Sanity; el modo demo solo se usa en desarrollo y tests.
- El dataset es privado, el token de Sanity es de solo lectura y no entra en el bundle del navegador.
- Un único administrador humano; 2FA lo aporta Google o GitHub.
- Sin analítica ni cookies de marketing por defecto.
- Licencia de sitios ilimitados para el comprador, con reventa del código prohibida.
- Las vulnerabilidades críticas y altas bloquean CI.
- Objetivos p75: LCP ≤ 2,5 s, INP ≤ 200 ms y CLS ≤ 0,1.
- Se conserva WCAG 2.2 AA, navegación por teclado, focus visible y reduced motion.

## Review Focus

1. **Traducción faltante:** el build debe fallar con un error que nombre locale, documento y campo; no debe desplegarse contenido incompleto. Test en Task 4.
2. **Sanity no disponible:** `getContent()` no debe usar demo en producción y el workflow debe conservar la web anterior. Tests en Task 4 y verificación de workflow en Task 7.
3. **Contenido borrador:** ningún draft puede aparecer en rutas, sitemap, canonicals o HTML. Test en Task 4 y aserción de artefacto en Task 6.
4. **Slug duplicado o inválido:** Sanity debe rechazarlo y el mapper debe detectar duplicados antes de generar rutas. Tests en Tasks 3 y 4.
5. **Secreto en código o bundle:** CI debe fallar antes de publicar y el ZIP de entrega no debe contener credenciales. Verificación en Task 8 y test de empaquetado en Task 9.

## File Structure

| Path | Responsabilidad |
|---|---|
| `content/types.ts` | Tipos del dominio: `Locale`, `Dictionary`, `Site`, `Tool`, `MediaAsset`, `Project`, `ExperienceItem`, `StackGroup`, `SpokenLanguage`, `ContentBundle`. |
| `content/demo.ts` | Ensambla el contenido actual como `ContentBundle` de demostración. |
| `lib/content/index.ts` | Selecciona demo o Sanity y exporta `getContent()`. |
| `lib/content/demo.ts` | Fuente demo usada en desarrollo y tests. |
| `lib/sanity/client.ts` | Cliente de solo lectura con perspectiva publicada. |
| `lib/sanity/queries.ts` | Consulta GROQ del bundle publicado. |
| `lib/sanity/mappers.ts` | Convierte documentos de Sanity a tipos del dominio y valida traducciones/slugs. |
| `lib/sanity/image.ts` | Construye URLs y `srcSet` de imágenes de Sanity. |
| `lib/content/sanity.ts` | Fuente Sanity usada en producción. |
| `scripts/build-demo.mjs` | Build estático local con contenido demo para tests del artefacto. |
| `scripts/verify-env.mjs` | Valida las variables obligatorias antes de un build de producción. |
| `scripts/check-env-example.mjs` | Comprueba que `.env.example` no contiene secretos reales. |
| `lib/seo/metadata.ts` | Construye metadata, canonicals, hreflang, Open Graph y JSON-LD. |
| `sanity/sanity.cli.ts` | Configuración del Studio alojado. |
| `sanity/sanity.config.ts` | Configuración de Studio, esquemas y estructura. |
| `sanity/schemas/` | Esquemas de sitio, proyectos, experiencia, stack, idiomas, herramientas y copia. |
| `sanity/schemas/validators.ts` | Validaciones de localización, campos obligatorios y slugs. |
| `sanity/scripts/seed.ts` | Importa el contenido demo a un dataset. |
| `sanity/scripts/export.ts` | Exporta el dataset como copia de seguridad. |
| `scripts/serve-pages.mjs` | Sirve `out/` bajo `/portfolio` para tests E2E locales. |
| `scripts/package-template.mjs` | Genera un ZIP limpio para vender la plantilla. |
| `.github/workflows/deploy-pages.yml` | Build y deploy estático, incluido `repository_dispatch`. |
| `.github/workflows/security.yml` | Secretos, dependencias y verificaciones de seguridad. |
| `.github/dependabot.yml` | Actualizaciones de seguridad. |
| `.env.example` | Variables necesarias sin valores reales. |
| `docs/sanity-cms-setup.md` | Guía de configuración para el comprador. |
| `docs/template-license.md` | Términos de uso de la plantilla. |
| `docs/privacy-template.md` | Política de privacidad base. |
| `LICENSE.md` | Licencia comercial de sitios ilimitados. |
| `playwright.pages.config.ts` | Configuración E2E contra la exportación estática. |
| `tests/e2e/pages.spec.ts` | Smoke tests del sitio exportado. |

Los componentes existentes solo cambian para recibir datos por props o consumir la capa de contenido; no se reescribe el diseño.

---

### Task 1: Crear el contrato de contenido y el bundle demo

**Files:**
- Create: `content/types.ts`
- Create: `content/demo.ts`
- Modify: `content/site.ts`, `content/projects.ts`, `content/experience.ts`, `content/stack.ts`, `content/dictionaries/types.ts`
- Modify: `components/work/ProjectCard.tsx`, `components/work/ProjectGallery.tsx`, `components/work/ProjectDetail.tsx`, `components/work/ProjectMeta.tsx`
- Test: `content/demo.test.ts`, `components/work/work.test.tsx`, `components/work/project-detail.test.tsx`

**Interfaces:**
- Produce: `ContentBundle { site: Site; projects: Project[]; experience: ExperienceItem[]; stackGroups: StackGroup[]; spokenLanguages: SpokenLanguage[]; dictionaries: Record<Locale, Dictionary> }`.
- Produce: `MediaAsset { url: string; width?: number; height?: number; alt?: Record<Locale, string>; srcSet?: string }`.
- Produce: `Tool { id: string; name: string; icon?: string }`.
- Modify: `Project.tools` pasa de `ToolId[]` a `Tool[]`; `Project.cover` y `Project.gallery` pasan a `MediaAsset` y `MediaAsset[]`; `Project` añade `publishedAt?: string` y `updatedAt?: string`.
- Produce: `demoContent: ContentBundle` con 6 proyectos, 7 elementos de experiencia, 4 grupos de stack y 3 idiomas hablados.

- [ ] **Step 1: Escribir el test del bundle demo**

Crear `content/demo.test.ts` con aserciones literales: 6 proyectos, locales `['en','es']`, 7 experiencias, 4 grupos, 3 idiomas y todos los proyectos con `summary.en`, `summary.es`, `cover.url` y al menos una herramienta.

- [ ] **Step 2: Ejecutar el test y verificar que falla**

Run: `npm test -- content/demo.test.ts`
Expected: FAIL porque `demoContent` y los nuevos tipos aún no existen.

- [ ] **Step 3: Implementar tipos y adaptar los datos demo**

Mover las interfaces a `content/types.ts`, convertir covers y galerías a `MediaAsset`, crear el catálogo de herramientas, actualizar los consumidores de proyecto y ensamblar `demoContent` sin cambiar textos ni claims.

- [ ] **Step 4: Ejecutar el test del bundle**

Run: `npm test -- content/demo.test.ts`
Expected: PASS.

- [ ] **Step 5: Ejecutar la suite completa y commitear**

Run: `npm test`
Expected: todas las pruebas existentes pasan; actualizar los fixtures que dependan de `ToolId[]` o `cover: string`.

```bash
git add content components/work
git commit -m "refactor: define portable content domain types"
```

---

### Task 2: Introducir la capa de contenido demo y desacoplar componentes

**Files:**
- Create: `lib/content/demo.ts`, `lib/content/index.ts`
- Modify: `app/[locale]/page.tsx`, `app/[locale]/layout.tsx`, `app/[locale]/not-found.tsx`
- Modify: `components/hero/Hero.tsx`, `components/work/WorkSection.tsx`, `components/work/ProjectDetail.tsx`
- Modify: `components/experience/ExperienceSection.tsx`, `components/stack/StackSection.tsx`
- Modify: `components/contact/ContactSection.tsx`, `components/contact/Footer.tsx`, `components/seo/JsonLd.tsx`
- Test: `lib/content/index.test.ts`, `components/hero/hero.test.tsx`, `components/work/work.test.tsx`, `components/work/project-detail.test.tsx`

**Interfaces:**
- Produce: `getContent(): Promise<ContentBundle>`; en esta task devuelve siempre `demoContent`.
- Modify: `HeroProps` añade `site: Site`.
- Modify: `WorkSectionProps` añade `projects: Project[]` y `site: Site`.
- Modify: `ExperienceSectionProps` añade `experience: ExperienceItem[]`.
- Modify: `StackSectionProps` añade `stackGroups: StackGroup[]` y `spokenLanguages: SpokenLanguage[]`.
- Modify: `ContactSectionProps` y `FooterProps` añaden `site: Site`.
- Modify: `JsonLdProps` añade `site: Site` y `dictionary: Dictionary`.
- Modify: `ProjectDetailProps` añade `site: Site`.

- [ ] **Step 1: Escribir tests de carga y props**

Añadir un test que verifique `getContent()` devuelve el bundle demo y tests de componentes que rendericen proyectos, experiencia, stack y contacto desde props, no desde imports estáticos.

- [ ] **Step 2: Ejecutar los tests y verificar que fallan**

Run: `npm test -- lib/content/index.test.ts components/hero/hero.test.tsx components/work/work.test.tsx components/work/project-detail.test.tsx`
Expected: FAIL porque `getContent` no existe y los componentes aún importan datos estáticos.

- [ ] **Step 3: Implementar la capa demo y pasar datos desde servidor**

Crear `getContent()` y cargar el bundle en las páginas/layouts de servidor. Pasar datos a los componentes cliente mediante props. Mantener los componentes de servidor sincrónicos y recibir también sus datos por props.

- [ ] **Step 4: Ejecutar los tests afectados**

Run: `npm test -- lib/content/index.test.ts components/hero/hero.test.tsx components/work/work.test.tsx components/work/project-detail.test.tsx`
Expected: PASS.

- [ ] **Step 5: Ejecutar suite, lint y typecheck**

Run: `npm test && npm run lint && npm run typecheck`
Expected: PASS.

- [ ] **Step 6: Commitear**

```bash
git add app components lib/content
git commit -m "refactor: load portfolio content through a server boundary"
```

---

### Task 3: Crear Sanity Studio y los esquemas editables

**Files:**
- Create: `sanity/sanity.cli.ts`, `sanity/sanity.config.ts`
- Create: `sanity/schemas/validators.ts`
- Create: `sanity/schemas/siteSettings.ts`, `project.ts`, `experienceItem.ts`, `stackGroup.ts`, `spokenLanguage.ts`, `tool.ts`, `localeCopy.ts`
- Modify: `package.json`, `package-lock.json`
- Test: `sanity/schemas/validators.test.ts`

**Interfaces:**
- Produce: `validateLocalizedText(value: { en?: string; es?: string }, fieldName: string): string[]`.
- Produce: `validateSlug(value?: string): string[]`.
- Produce: `validateUniqueSlug(slug: string, existingSlugs: string[]): string[]`.
- Produce: `schemaTypes` con los siete tipos de documento del spec.
- Config: `SANITY_STUDIO_HOST`, `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`.

- [ ] **Step 1: Escribir tests de validación**

Probar que `validateLocalizedText` devuelve error cuando falta `es`, que `validateSlug` rechaza mayúsculas y espacios, que `validateUniqueSlug` rechaza un slug ya presente y que un par EN/ES completo pasa.

- [ ] **Step 2: Ejecutar los tests y verificar que fallan**

Run: `npm test -- sanity/schemas/validators.test.ts`
Expected: FAIL porque las validaciones no existen.

- [ ] **Step 3: Instalar y configurar Sanity**

Añadir `sanity`, `next-sanity` y `@sanity/image-url`. Crear la configuración del Studio alojado, la estructura del panel y los esquemas. Usar los validadores en campos obligatorios y una regla de slug único que consulte los documentos existentes.

- [ ] **Step 4: Ejecutar los tests de validación**

Run: `npm test -- sanity/schemas/validators.test.ts`
Expected: PASS.

- [ ] **Step 5: Verificar el esquema y el Studio**

Run: `npx sanity schema validate`
Expected: los esquemas son válidos y no referencian tipos inexistentes.

- [ ] **Step 6: Ejecutar suite, lint y typecheck; commitear**

Run: `npm test && npm run lint && npm run typecheck`
Expected: PASS.

```bash
git add sanity package.json package-lock.json
git commit -m "feat: add Sanity Studio content schemas"
```

---

### Task 4: Implementar la fuente Sanity y los adaptadores

**Files:**
- Create: `lib/sanity/client.ts`, `lib/sanity/queries.ts`, `lib/sanity/mappers.ts`, `lib/sanity/image.ts`, `lib/content/sanity.ts`
- Create: `scripts/build-demo.mjs`
- Modify: `lib/content/index.ts`, `package.json`
- Test: `lib/sanity/mappers.test.ts`, `lib/content/index.test.ts`, `lib/sanity/fixtures.ts`, `scripts/build-demo.test.mjs`

**Interfaces:**
- Produce: `createSanityClient(): SanityClient`.
- Produce: `contentQuery: string`.
- Produce: `SanityContentDocuments` en `lib/sanity/fixtures.ts`, con arrays tipadas para los siete tipos de documento.
- Produce: `toMediaAsset(asset: SanityImageAsset | undefined, alt?: Record<Locale, string>): MediaAsset | undefined`.
- Produce: `mapContent(documents: SanityContentDocuments): ContentBundle`.
- Produce: `getSanityContent(): Promise<ContentBundle>`.
- Produce: `SanityContentError extends Error`.
- Modify: `getContent()` usa Sanity si existen `SANITY_PROJECT_ID`, `SANITY_DATASET` y `SANITY_READ_TOKEN`; si no existen y `NODE_ENV === 'production'`, lanza `SanityContentError`. Un override local `CONTENT_SOURCE=demo` solo se acepta con `ALLOW_DEMO_BUILD=true`.
- Produce: `demoBuildEnv(): NodeJS.ProcessEnv`.
- Produce: `npm run build:demo` ejecuta un build estático local con `GITHUB_PAGES=true`, `CONTENT_SOURCE=demo`, `ALLOW_DEMO_BUILD=true`, `NEXT_PUBLIC_BASE_PATH=/portfolio` y `NEXT_PUBLIC_SITE_URL=https://dimetuuna.github.io/portfolio`.
- Config: `SANITY_API_VERSION`, `SANITY_READ_TOKEN`, `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`.

- [ ] **Step 1: Crear fixtures y tests de mapeo**

Fixture con sitio, dos proyectos, experiencia, stack, idiomas, herramientas y diccionarios. Tests: mapeo completo, error por traducción faltante, error por slug duplicado, ignorar documentos con `_id` que empieza por `drafts.`, error de configuración en producción, override demo bloqueado sin `ALLOW_DEMO_BUILD` y `demoBuildEnv()` con las variables exactas del build local.

- [ ] **Step 2: Ejecutar los tests y verificar que fallan**

Run: `npm test -- lib/sanity/mappers.test.ts lib/content/index.test.ts && node --test scripts/build-demo.test.mjs`
Expected: FAIL porque la fuente Sanity y el build demo no existen.

- [ ] **Step 3: Implementar cliente, consulta y mappers**

Configurar perspectiva `published`, token de solo lectura y una consulta GROQ que devuelva todos los documentos publicados. Implementar `toMediaAsset` y `mapContent` con validación de traducciones, slugs y referencias de herramientas.

- [ ] **Step 4: Implementar selección de fuente**

`getContent()` usará demo en desarrollo/tests sin configuración y Sanity en producción. Nunca hará fallback a demo cuando Sanity esté configurado pero falle. Añadir `scripts/build-demo.mjs` para tests locales del artefacto sin credenciales.

- [ ] **Step 5: Ejecutar los tests**

Run: `npm test -- lib/sanity/mappers.test.ts lib/content/index.test.ts && node --test scripts/build-demo.test.mjs`
Expected: PASS, incluidos los casos de Review Focus.

- [ ] **Step 6: Ejecutar suite, lint y typecheck; commitear**

Run: `npm test && npm run lint && npm run typecheck`
Expected: PASS.

```bash
git add lib/content lib/sanity scripts/build-demo.mjs scripts/build-demo.test.mjs package.json
git commit -m "feat: load published content from Sanity"
```

---

### Task 5: Integrar imágenes y vídeo de Sanity

**Files:**
- Modify: `lib/sanity/image.ts`, `lib/sanity/mappers.ts`, `components/ui/AdaptiveImage.tsx`, `components/hero/Portrait.tsx`, `components/hero/Hero.tsx`
- Modify: `components/work/ProjectCard.tsx`, `components/work/ProjectGallery.tsx`, `components/work/ProjectDetail.tsx`
- Test: `lib/sanity/image.test.ts`, `components/ui/ui.test.tsx`, `components/hero/hero.test.tsx`

**Interfaces:**
- Produce: `toImageSrcSet(asset: SanityImageAsset, widths?: number[]): string`.
- Modify: `toMediaAsset` incorpora `srcSet`, dimensiones y texto alternativo.
- Modify: `AdaptiveImageProps` acepta `image: string | MediaAsset` y mantiene `fallback`, `alt`, `fill`, `sizes`, `priority`.
- Produce: `AdaptiveImage` usa `next/image` en ambos casos y pasa `src`, `srcSet`, dimensiones y tamaños cuando recibe un `MediaAsset`.
- Modify: `PortraitProps` acepta `image?: MediaAsset`, `poster?: MediaAsset`, `videoUrl?: string` y `hasAsset: boolean`.

- [ ] **Step 1: Escribir tests de media**

Probar URL absoluta de Sanity sin prefijo local, `srcSet` con anchos 320/640/960/1600, cover sin asset, poster ausente y fallback de vídeo. Añadir un test de `AdaptiveImage` con `MediaAsset`.

- [ ] **Step 2: Ejecutar los tests y verificar que fallan**

Run: `npm test -- lib/sanity/image.test.ts components/ui/ui.test.tsx components/hero/hero.test.tsx`
Expected: FAIL porque `toImageSrcSet` y las nuevas props de media no existen.

- [ ] **Step 3: Implementar URLs, srcSet y adaptación de componentes**

Usar `@sanity/image-url` para generar URLs CDN. Mantener `withBasePath` solo para assets locales del demo. Actualizar tarjetas, galería, detalle y retrato para consumir `MediaAsset`.

- [ ] **Step 4: Ejecutar los tests de media**

Run: `npm test -- lib/sanity/image.test.ts components/ui/ui.test.tsx components/hero/hero.test.tsx`
Expected: PASS.

- [ ] **Step 5: Ejecutar suite, lint y typecheck; commitear**

Run: `npm test && npm run lint && npm run typecheck`
Expected: PASS.

```bash
git add lib/sanity components/ui components/hero components/work
git commit -m "feat: render Sanity images and portrait media"
```

---

### Task 6: Generar SEO y datos estructurados desde Sanity

**Files:**
- Create: `lib/seo/metadata.ts`, `lib/seo/jsonLd.ts`
- Modify: `app/[locale]/layout.tsx`, `app/[locale]/work/[slug]/page.tsx`, `app/[locale]/opengraph-image.tsx`
- Modify: `app/sitemap.ts`, `app/robots.ts`, `components/seo/JsonLd.tsx`
- Test: `lib/seo/metadata.test.ts`, `lib/seo/jsonLd.test.ts`, `app/seo.test.ts`

**Interfaces:**
- Produce: `buildLocaleMetadata(content: ContentBundle, locale: Locale): Metadata`.
- Produce: `buildProjectMetadata(content: ContentBundle, locale: Locale, project: Project): Metadata`.
- Produce: `buildSitemap(content: ContentBundle): MetadataRoute.Sitemap`.
- Produce: `buildRobots(content: ContentBundle): MetadataRoute.Robots`.
- Produce: `buildProfileJsonLd(content: ContentBundle, locale: Locale): Record<string, unknown>`.
- Produce: `buildProjectJsonLd(content: ContentBundle, locale: Locale, project: Project): Record<string, unknown>`.

- [ ] **Step 1: Escribir tests de SEO**

Usar `demoContent`: verificar canonical EN/ES, hreflang y `x-default`, 14 entradas de sitemap, Open Graph del proyecto, JSON-LD `Person` y `CreativeWork`, y ausencia de proyectos draft en una variante fixture.

- [ ] **Step 2: Ejecutar los tests y verificar que fallan**

Run: `npm test -- lib/seo/metadata.test.ts lib/seo/jsonLd.test.ts app/seo.test.ts`
Expected: FAIL porque los builders no existen.

- [ ] **Step 3: Implementar builders y actualizar rutas**

Centralizar metadata, sitemap, robots y JSON-LD. Usar `site.url`, `MediaAsset.url`, `publishedAt`/`updatedAt` y los textos publicados. Mantener la basePath de GitHub Pages.

- [ ] **Step 4: Ejecutar los tests de SEO**

Run: `npm test -- lib/seo/metadata.test.ts lib/seo/jsonLd.test.ts app/seo.test.ts`
Expected: PASS.

- [ ] **Step 5: Verificar el HTML exportado**

Run: `npm run build:demo`
Expected: PASS y `out/en/index.html` contiene canonical, hreflang y JSON-LD correctos sin IDs draft; `out/sitemap.xml` contiene 14 URLs.

- [ ] **Step 6: Ejecutar suite, lint y typecheck; commitear**

Run: `npm test && npm run lint && npm run typecheck`
Expected: PASS.

```bash
git add app components/seo lib/seo
git commit -m "feat: derive SEO and structured data from Sanity"
```

---

### Task 7: Conectar el webhook de Sanity con GitHub Actions

**Files:**
- Modify: `.github/workflows/deploy-pages.yml`
- Create: `.env.example`, `scripts/verify-env.mjs`
- Modify: `README.md`
- Test: `scripts/verify-env.test.mjs`

**Interfaces:**
- Trigger: `repository_dispatch` con `types: [sanity-publish]`.
- Secrets: `SANITY_PROJECT_ID`, `SANITY_DATASET`, `SANITY_API_VERSION`, `SANITY_READ_TOKEN`, `NEXT_PUBLIC_SANITY_PROJECT_ID`, `NEXT_PUBLIC_SANITY_DATASET`, `NEXT_PUBLIC_SITE_URL`, `NEXT_PUBLIC_BASE_PATH`.
- Produce: `verifyEnv(env: NodeJS.ProcessEnv): string[]` devuelve los nombres de variables obligatorias ausentes.
- CLI: `node scripts/verify-env.mjs` sale con código 1 y lista las variables ausentes; sale con 0 cuando están completas.

- [ ] **Step 1: Escribir tests de verificación de entorno**

Ejecutar el CLI con un entorno incompleto y otro completo. Afirmar códigos de salida 1/0 y que el error nombre las variables faltantes sin mostrar valores.

- [ ] **Step 2: Ejecutar los tests y verificar que fallan**

Run: `node --test scripts/verify-env.test.mjs`
Expected: FAIL porque `verify-env.mjs` no existe.

- [ ] **Step 3: Actualizar workflow y ejemplo de entorno**

Añadir `repository_dispatch`, los secretos y el paso `node scripts/verify-env.mjs` antes del build. Documentar el webhook y el token de GitHub con permisos mínimos.

- [ ] **Step 4: Ejecutar tests y validar sintaxis del workflow**

Run: `node --test scripts/verify-env.test.mjs && npx --yes actionlint@latest .github/workflows/deploy-pages.yml`
Expected: PASS.

- [ ] **Step 5: Ejecutar suite, lint y typecheck; commitear**

Run: `npm test && npm run lint && npm run typecheck`
Expected: PASS.

```bash
git add .github/workflows/deploy-pages.yml .env.example README.md scripts/verify-env.mjs scripts/verify-env.test.mjs
git commit -m "ci: rebuild pages when Sanity content is published"
```

---

### Task 8: Añadir seguridad de CI y protección de secretos

**Files:**
- Create: `.github/workflows/security.yml`, `.github/dependabot.yml`
- Create: `docs/security-setup.md`, `scripts/check-env-example.mjs`
- Test: `scripts/check-env-example.test.mjs`

**Interfaces:**
- Produce: workflow que ejecuta `gitleaks` y `npm audit --audit-level=high`.
- Produce: Dependabot para npm y GitHub Actions.
- CLI: `node scripts/check-env-example.mjs <archivo>` valida que las variables sensibles estén vacías y que no haya tokens con prefijos `ghp_`, `github_pat_` o `sanity.`.

- [ ] **Step 1: Escribir tests del detector de secretos de ejemplo**

Crear dos archivos temporales: uno con `SANITY_READ_TOKEN=ghp_fake_token` y otro con valores vacíos. Ejecutar el CLI y afirmar códigos 1/0 y el nombre de la variable ofensora.

- [ ] **Step 2: Ejecutar los tests y verificar que fallan**

Run: `node --test scripts/check-env-example.test.mjs`
Expected: FAIL porque el checker no existe.

- [ ] **Step 3: Implementar workflows y documentación**

Añadir el checker al workflow de seguridad, junto con `gitleaks`, `npm audit` y Dependabot. Documentar secret scanning, push protection, rotación y revocación de tokens.

- [ ] **Step 4: Ejecutar tests y verificaciones reales**

Run: `node --test scripts/check-env-example.test.mjs && node scripts/check-env-example.mjs .env.example && npx --yes actionlint@latest .github/workflows/security.yml && npm audit --audit-level=high`
Expected: PASS.

- [ ] **Step 5: Ejecutar suite, lint y typecheck; commitear**

Run: `npm test && npm run lint && npm run typecheck`
Expected: PASS.

```bash
git add .github docs/security-setup.md scripts/check-env-example.mjs scripts/check-env-example.test.mjs
git commit -m "ci: add secret and dependency security checks"
```

---

### Task 9: Crear semillas, exportación, documentación y licencia

**Files:**
- Create: `sanity/scripts/seed.ts`, `sanity/scripts/export.ts`
- Create: `scripts/package-template.mjs`
- Create: `docs/sanity-cms-setup.md`, `docs/template-license.md`, `docs/privacy-template.md`, `LICENSE.md`
- Modify: `README.md`, `package.json`, `package-lock.json`, `.gitignore`
- Test: `sanity/scripts/seed.test.ts`, `sanity/scripts/export.test.ts`, `scripts/package-template.test.mjs`

**Interfaces:**
- CLI: `npm run sanity:seed -- --dry-run` muestra conteos; `npm run sanity:seed -- --commit` escribe el dataset.
- CLI: `npm run sanity:export -- --output ./backup.json` exporta el dataset.
- CLI: `npm run package:template` genera `dist/portfolio-template.zip`.
- Produce: `buildTemplateManifest(): { files: string[]; excluded: string[] }`.
- Pack: excluye `.env*` salvo `.env.example`, credenciales, `node_modules`, `.next`, `out`, `.git`, `test-results`, `playwright-report`, `coverage` y archivos temporales.

- [ ] **Step 1: Escribir tests de semillas, exportación y empaquetado**

Dry-run devuelve los conteos del demo; commit llama al cliente una vez por documento; export genera JSON válido; el manifiesto excluye secretos y artefactos; el ZIP contiene `LICENSE.md` y `.env.example`.

- [ ] **Step 2: Ejecutar los tests y verificar que fallan**

Run: `npm test -- sanity/scripts/seed.test.ts sanity/scripts/export.test.ts && node --test scripts/package-template.test.mjs`
Expected: FAIL porque los scripts no existen.

- [ ] **Step 3: Implementar scripts y documentación**

Añadir `archiver` para el ZIP. Escribir la guía en pasos numerados: crear Sanity, desplegar Studio, configurar secrets, configurar webhook, sembrar contenido y publicar. Incluir licencia de sitios ilimitados, prohibición de reventa y aviso de revisión legal.

- [ ] **Step 4: Ejecutar los tests**

Run: `npm test -- sanity/scripts/seed.test.ts sanity/scripts/export.test.ts && node --test scripts/package-template.test.mjs`
Expected: PASS.

- [ ] **Step 5: Ejecutar suite, lint y typecheck; commitear**

Run: `npm test && npm run lint && npm run typecheck`
Expected: PASS.

```bash
git add sanity/scripts scripts/package-template.mjs docs LICENSE.md README.md package.json package-lock.json .gitignore
git commit -m "docs: package the Sanity portfolio template for buyers"
```

---

### Task 10: Verificar la exportación estática y el flujo completo

**Files:**
- Create: `scripts/serve-pages.mjs`, `playwright.pages.config.ts`, `tests/e2e/pages.spec.ts`
- Modify: `package.json`, `playwright.config.ts` si es necesario para evitar conflictos de puertos
- Test: `tests/e2e/pages.spec.ts`

**Interfaces:**
- Script: `npm run preview:pages` sirve `out/` en `http://127.0.0.1:3002/portfolio/`.
- Script: `npm run test:e2e:pages` ejecuta Playwright contra esa URL.
- Test cases: redirect raíz según idioma, home EN/ES, detalle de proyecto, cambio de idioma, imágenes cargadas, tema en menú móvil, metadata SEO y 404.

- [ ] **Step 1: Escribir los tests E2E del artefacto estático**

Añadir tests con viewport desktop y 390px. Verificar `naturalWidth > 0` en covers, `readyState` del vídeo si existe, ausencia de requests 404 a `/images` o `/videos`, canonicals/hreflang y navegación.

- [ ] **Step 2: Ejecutar los tests y verificar que fallan**

Run: `npm run test:e2e:pages`
Expected: FAIL porque el servidor estático y la configuración aún no existen.

- [ ] **Step 3: Implementar servidor y configuración E2E**

Crear un servidor Node mínimo que mapee `/portfolio` a `out/`, sin dependencias externas. Configurar Playwright para usar `webServer` y `baseURL`.

- [ ] **Step 4: Ejecutar los tests E2E**

Run: `npm run test:e2e:pages`
Expected: PASS.

- [ ] **Step 5: Ejecutar la verificación final**

Run: `npm run lint && npm run typecheck && npm test && npm run build:demo && npm run test:e2e:pages && npm audit --audit-level=high`
Expected: PASS. Revisar `out/` para confirmar que no hay drafts ni secretos.

- [ ] **Step 6: Probar el flujo real en un dataset de prueba**

Crear un proyecto de Sanity de prueba, sembrar contenido, configurar el webhook, publicar un cambio y comprobar que el workflow termina en éxito y la URL pública cambia.

- [ ] **Step 7: Commitear**

```bash
git add scripts/serve-pages.mjs playwright.pages.config.ts tests/e2e/pages.spec.ts package.json
git commit -m "test: verify the exported Sanity portfolio end to end"
```

## Completion Gate

La implementación termina solo cuando:

- El Studio permite editar todo el contenido actual.
- Un cambio publicado dispara y completa el workflow.
- La web pública usa el contenido publicado y no los drafts.
- Las imágenes y el vídeo cargan bajo `/portfolio`.
- SEO, accesibilidad y seguridad pasan sus verificaciones.
- El ZIP de venta no contiene secretos ni artefactos locales.
- La documentación permite configurar una copia limpia sin conocimiento previo de Sanity.
