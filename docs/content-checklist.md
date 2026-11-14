# Checklist de contenido y assets

Marca cada punto antes de publicar. Mientras estén pendientes, el sitio usa placeholders.

## Identidad

- [ ] Nombre real en `content/site.ts` (`firstName`, `lastName`, `fullName`).
- [ ] Email real (`email`) y enlace `mailto:` funcionando.
- [ ] Ubicación y años de experiencia.
- [ ] Rol, tagline y bio en `content/dictionaries/en.ts` y `es.ts`.
- [ ] URLs reales de Dribbble, Instagram, LinkedIn y Behance.
- [ ] Sin nombres de estudio/equipo tomados de la referencia (Mikan, Kumpin u otros).
- [ ] Dominio real en `site.url` y en `README.md`.
- [ ] Meta título y descripción en ambos idiomas.

## Retrato

- [ ] `public/images/portrait.webp`: PNG/WebP con fondo transparente, mínimo 1200×1600, cabeza y hombros, monocromo.
- [ ] Revisar bordes del recorte (pelo, hombros) sobre el fondo claro.
- [ ] Si no hay retrato, el monograma de respaldo sigue siendo aceptable.

## Proyectos (4)

Para cada proyecto:

- [ ] Título, año, categoría (`real` / `exploration`) y tags.
- [ ] `summary` en EN y ES.
- [ ] `services` en EN y ES.
- [ ] Timeline y herramientas (`figma`, `framer`).
- [ ] `liveUrl` si existe.
- [ ] Cover 1600×1000 en `public/images/work/{slug}.webp`.
- [ ] Galería `{slug}-01.webp` y `{slug}-02.webp` (opcional).
- [ ] Revisar que el detalle `/en/work/{slug}` y `/es/work/{slug}` se ve bien.
- [ ] Sustituir también los nombres de proyecto/slug heredados de la referencia si se publican como casos propios.

## Servicios (3)

- [ ] Título y descripción en EN y ES.
- [ ] Tres imágenes verticales por servicio en `public/images/services/{id}-01.webp`, `-02.webp` y `-03.webp`.
- [ ] Revisar el acordeón abierto y cerrado en desktop y móvil.

## Experiencia (4)

- [ ] Empresa.
- [ ] Rol en EN y ES.
- [ ] Fecha de inicio y fin (`null` si es el puesto actual).
- [ ] Orden cronológico correcto.

## Contacto y footer

- [ ] Copy de cierre en EN y ES.
- [ ] CTA `mailto:` con el email real.
- [ ] Copyright y enlace “Back to top”.
- [ ] Redes del footer.

## QA final

- [ ] `npm run lint`
- [ ] `npm run typecheck`
- [ ] `npm test`
- [ ] `npm run build`
- [ ] `npm run test:e2e`
- [ ] Revisión visual a 320, 390, 768, 1024, 1440 y 1920 px.
- [ ] Reduced motion: todo el contenido visible.
- [ ] JavaScript desactivado: hero y trabajo visibles.
- [ ] Lighthouse mobile ≥ 90 Performance, 100 A11y, ≥ 95 Best Practices, 100 SEO.
- [ ] OG image y favicon revisados.
- [ ] Deploy en Vercel y dominio conectado.
