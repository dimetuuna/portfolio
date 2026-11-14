# Checklist de contenido y assets

Estado actual: contenido real de Pablo Bermejo, proyectos de GitHub y covers capturados de las demos. Solo queda el dominio final de Vercel.

## Identidad

- [x] Nombre real en `content/site.ts` (`Pablo Bermejo Pérez` / `displayName` Pablo Bermejo).
- [x] Email real (`dimetuuna@gmail.com`) y enlace `mailto:` funcionando.
- [x] Ubicación (`A Coruña, Galicia`).
- [x] Rol, tagline y copy en `content/dictionaries/en.ts` y `es.ts`.
- [x] GitHub (`github.com/dimetuuna`) y email como enlaces.
- [x] Sin nombres de estudio/equipo tomados de la referencia.
- [ ] Dominio real en `site.url` y en `README.md` (ahora `portfolio-dimetuuna.vercel.app` como provisional).
- [x] Meta título y descripción en ambos idiomas.

## Retrato

- [x] `public/images/portrait.webp`: recorte transparente a partir del asset proporcionado.
- [ ] Revisar bordes del recorte (pelo, hombros) sobre el fondo claro.
- [x] Fallback de monograma si falta el retrato.

## Proyectos (6)

- [x] REST Countries API.
- [x] Multi-step Form.
- [x] Weather App.
- [x] Rock Paper Scissors.
- [x] Intro Section.
- [x] Blog Preview Card.
- [x] `summary` y `services` en EN y ES.
- [x] Contexto (`Frontend Mentor`) y herramientas.
- [x] `liveUrl` (Vercel/Netlify) y `repoUrl` (GitHub) en cada proyecto.
- [x] Covers 1600×1000 y galerías de las demos.
- [x] Detalles `/en/work/{slug}` y `/es/work/{slug}` revisados.
- [ ] Revisar las capturas si alguna demo cambia de diseño.

## Servicios (3)

- [x] Maquetación Web.
- [x] Apps Web.
- [x] Despliegue y Rendimiento.
- [x] Descripciones EN/ES e imágenes.
- [ ] Revisar el acordeón abierto y cerrado en desktop y móvil.

## Experiencia y formación

- [x] Bermejo Representaciones (2018–2025 y 2011–2012).
- [x] Prácticas en Instaladora Coruñesa de Gas / Elinte (2006–2009).
- [x] IES Cruceiro Baleares (2007–2009).
- [x] IES de Sabón (2004–2006).
- [x] SeisCocos, Desarrollo Web (2015).
- [x] BIG school, Desarrollo con IA (2026, 6 h).
- [x] Roles EN/ES y orden cronológico.

## Contacto y footer

- [x] Copy de cierre EN/ES.
- [x] CTA `mailto:dimetuuna@gmail.com`.
- [x] Copyright y enlace “Back to top”.
- [x] GitHub y email en el footer.

## QA final

- [x] `npm run lint`
- [x] `npm run typecheck`
- [x] `npm test`
- [x] `npm run build`
- [x] `npm run test:e2e`
- [x] Revisión visual a 320, 390, 768, 1024, 1440 y 1920 px.
- [x] Reduced motion: todo el contenido visible.
- [x] JavaScript desactivado: hero y trabajo visibles.
- [x] Lighthouse mobile: Performance ≥ 90, A11y 100, Best Practices 100, SEO 100.
- [ ] OG image y favicon revisados tras cambiar el nombre.
- [ ] Deploy en Vercel y dominio conectado.
- [ ] Actualizar `site.url` con la URL definitiva y volver a medir Lighthouse.
