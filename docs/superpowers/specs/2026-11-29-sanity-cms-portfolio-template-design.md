# Diseño: plantilla de portafolio con Sanity CMS

- Fecha: 2026-11-29
- Estado: diseño aprobado en conversación; pendiente de revisión del documento
- Alcance: convertir el portafolio estático actual en una plantilla comercial con todo el contenido editable mediante Sanity CMS y publicación automática en GitHub Pages

## 1. Contexto

El proyecto actual es una web estática construida con Next.js 16, React 19 y TypeScript. El contenido vive en archivos de `content/`: perfil, proyectos, experiencia, stack, idiomas y diccionarios EN/ES. La web se exporta estáticamente y se publica en GitHub Pages mediante GitHub Actions.

GitHub Pages no ejecuta Node.js, bases de datos ni APIs. Para editar todo el contenido sin tocar código se necesita un CMS externo. La plantilla está pensada para venderse como producto digital a compradores que podrán crear sus propias cuentas y usar la plantilla en sitios ilimitados, sin poder revenderla como plantilla.

## 2. Objetivos

1. Permitir editar todo el contenido visible desde un panel visual, sin modificar archivos del repositorio.
2. Mantener el frontend estático en GitHub Pages.
3. Ofrecer subida directa de imágenes y soporte para el retrato en vídeo.
4. Publicar automáticamente los cambios mediante un webhook de Sanity que dispare GitHub Actions.
5. Conservar los tipos, componentes, accesibilidad y diseño actuales.
6. Incluir modo demo local para que la plantilla arranque sin configurar servicios externos.
7. Preparar la arquitectura para ofrecer hosting gestionado en el futuro, sin construirlo ahora.
8. Incluir documentación, licencia, controles de seguridad y una checklist SEO completa.

## 3. No objetivos

- Multi-tenencia, panel de clientes, facturación o hosting gestionado en esta versión.
- Contenido renderizado en tiempo real desde Sanity; la web seguirá siendo estática y requerirá un rebuild.
- Varios administradores, roles personalizados o un page builder visual.
- SAML SSO empresarial.
- Analítica, cookies de marketing o tracking por defecto.
- Un backend propio con Postgres, APIs personalizadas o autenticación propia.

## 4. Arquitectura

### 4.1 Componentes

- **Frontend:** Next.js estático alojado en GitHub Pages.
- **CMS:** Sanity Studio alojado por Sanity, fuera del dominio de GitHub Pages.
- **Contenido:** documentos publicados en un dataset privado de Sanity.
- **Media:** assets de imagen y archivo de vídeo alojados en Sanity.
- **Build:** GitHub Actions consulta Sanity durante `next build` y genera `out/`.
- **Publicación:** un webhook de Sanity llama a la API de GitHub para disparar el workflow mediante `repository_dispatch`.
- **Administración:** un único usuario humano con rol de administrador y acceso mediante Google o GitHub con 2FA activado en el proveedor.

### 4.2 Flujo de publicación

1. El administrador crea o edita un borrador en Sanity Studio.
2. Sanity valida los campos obligatorios y la paridad de traducciones.
3. El administrador publica el documento.
4. El webhook de Sanity envía un `repository_dispatch` de tipo `sanity-publish` al repositorio del comprador.
5. GitHub Actions ejecuta lint, typecheck, tests, validaciones de seguridad y build estático.
6. Next.js consulta únicamente contenido publicado y genera las rutas EN/ES y los metadatos.
7. Se sube el artefacto a GitHub Pages.
8. Si cualquier paso falla, no se reemplaza el despliegue anterior.

### 4.3 Aislamiento por comprador

Cada comprador utilizará:

- Su propio repositorio de GitHub.
- Su propio proyecto y dataset de Sanity.
- Sus propias credenciales y secretos.
- Su propio dominio o URL de GitHub Pages.

No se compartirán datasets, tokens ni permisos entre compradores. Esta misma separación permitirá ofrecer más adelante un servicio de hosting gestionado con un proyecto por cliente.

## 5. Modelo de contenido

Los tipos actuales de TypeScript se mantendrán como contrato del dominio. Una capa de adaptación convertirá los documentos de Sanity a esos tipos para minimizar cambios en los componentes.

### 5.1 `siteSettings` — documento único

- Nombre y apellidos.
- Nombre visible y nombre completo.
- Email, ubicación y URL pública.
- GitHub y redes sociales.
- Estado de disponibilidad.
- Retrato: imagen, póster y archivo de vídeo opcional.
- Valores SEO predeterminados.
- Texto de derechos de autor.

### 5.2 `project`

- Slug único y validado.
- Título y año.
- Categoría: proyecto real o exploración.
- Etiquetas.
- Resumen EN/ES.
- Aprendizajes EN/ES.
- Servicios EN/ES.
- Empresa o contexto.
- Herramientas como referencias a documentos `tool`.
- Cover y galería de imágenes.
- URL de demo y URL de repositorio.
- Acento visual.
- Orden manual.
- Fecha de publicación y actualización aportadas por Sanity.

### 5.3 `experienceItem`

- Tipo: trabajo o formación.
- Empresa o centro.
- Puesto EN/ES.
- Fecha de inicio y fin.
- Nota opcional EN/ES.
- Orden manual.

### 5.4 `stackGroup`

- Identificador estable.
- Etiqueta EN/ES.
- Lista editable de elementos.

### 5.5 `spokenLanguage`

- Nombre EN/ES.
- Nivel EN/ES.
- Orden manual.

### 5.6 `tool`

- Nombre.
- Clave de icono opcional dentro del catálogo soportado.
- Fallback visual para herramientas sin icono.
- Referencia reutilizable desde proyectos.

### 5.7 `localeCopy`

Existirá un documento por idioma con los textos de interfaz agrupados en:

- Meta y SEO.
- Navegación.
- Estado.
- Hero.
- Trabajo y filtros.
- Experiencia.
- Stack.
- Contacto.
- Textos comunes, errores y accesibilidad.

Todos los campos de texto visibles serán editables. Las validaciones impedirán publicar documentos con campos obligatorios vacíos o con una traducción faltante.

## 6. Capa de acceso al contenido

### 6.1 Cliente y consultas

- `next-sanity` será la integración oficial con Next.js.
- El cliente de lectura usará perspectiva publicada y un token de solo lectura.
- El token de lectura no se expondrá al navegador.
- El project ID y dataset podrán ser públicos porque identifican recursos, no conceden permisos.
- Las consultas vivirán en `lib/sanity/queries.ts`.
- Los adaptadores a los tipos actuales vivirán en `lib/sanity/mappers.ts`.
- La construcción de URLs de imágenes se centralizará en `lib/sanity/image.ts`.

### 6.2 Modo demo

- El contenido actual se conservará como datos de demostración y semillas.
- En desarrollo y tests, si no hay configuración de Sanity, se usarán los datos demo.
- En un build de producción para GitHub Pages, la ausencia de configuración de Sanity producirá un error claro para evitar publicar contenido demo por accidente.
- Los datos demo también servirán para probar la plantilla sin consumir recursos de un dataset real.

### 6.3 Migración y copias de seguridad

- Un script de semillas importará el contenido actual a un dataset vacío.
- Un script de exportación generará una copia de seguridad del dataset.
- La documentación indicará cómo restaurar o migrar contenido entre proyectos.

## 7. Integración con GitHub Pages

El workflow existente se ampliará para:

- Escuchar pushes a `master`, ejecuciones manuales y `repository_dispatch` de tipo `sanity-publish`.
- Leer los secretos de Sanity desde GitHub Secrets.
- Validar que no haya secretos en el bundle ni en el repositorio.
- Ejecutar lint, typecheck, tests, build estático y publicación.
- Conservar el despliegue anterior si el build o el deploy fallan.

El webhook de Sanity usará un token de GitHub de acceso específico para el repositorio y con permisos limitados a ejecutar workflows. El token se guardará únicamente en la configuración del webhook, nunca en el código ni en el bundle.

## 8. Seguridad

### 8.1 Acceso al panel

- Acceso mediante Google o GitHub con 2FA activado en el proveedor de identidad.
- Un único miembro humano con rol de administrador.
- Dataset privado.
- Token de lectura de Sanity de solo lectura.
- Documentación para revocar miembros, rotar tokens y retirar accesos.

### 8.2 Secretos y CI

- `.env.example` sin valores reales.
- Secretos exclusivamente en GitHub Secrets y en la configuración privada del webhook.
- Secret scanning y push protection en el repositorio.
- `gitleaks` como verificación de CI.
- Escaneo de dependencias que bloquee vulnerabilidades críticas y altas; las avisadas de severidad media quedarán registradas para revisión.
- Dependabot para actualizaciones de seguridad.
- Revisión de que ningún token aparezca en archivos exportados, HTML o JavaScript del navegador.

### 8.3 Privacidad

- Sin analítica ni cookies de marketing por defecto.
- Plantilla de política de privacidad.
- Guía para añadir analítica con consentimiento cuando el comprador la necesite.

### 8.4 Licencia y entrega

- Licencia de sitios ilimitados para el comprador.
- Prohibida la reventa o redistribución del código como plantilla.
- `LICENSE.md`, guía de uso y avisos de copyright.
- Entrega mediante ZIP limpio o acceso a repositorio privado.
- Exclusión de credenciales, `.env`, `node_modules`, `.next`, `out` y artefactos locales.

La licencia ofrece protección legal, pero no impide técnicamente que una persona determinada copie el código.

## 9. SEO, accesibilidad y rendimiento

### 9.1 SEO

- Títulos y descripciones editables por idioma y por proyecto.
- Canonicals y Open Graph generados desde Sanity.
- Twitter Cards.
- Hreflang EN/ES y `x-default`.
- Sitemap bilingüe con proyectos y fechas de actualización.
- `robots.txt` y `metadataBase`.
- JSON-LD para persona y proyectos, sin métricas ni clientes inventados.
- Campos SEO obligatorios y validación de imágenes.
- Borradores excluidos de sitemap, canonicals y rutas públicas.

### 9.2 Accesibilidad

- Conservar la estructura semántica, navegación por teclado, focus visible y reduced motion.
- Mantener los textos alternativos y etiquetas accesibles editables cuando corresponda.
- Ejecutar las comprobaciones actuales de axe sobre EN, ES y una página de proyecto.

### 9.3 Rendimiento

- Mantener la exportación estática.
- Usar el CDN de imágenes de Sanity con `srcset`, tamaños y dimensiones correctas.
- Cargar imágenes bajo demanda salvo prioridad explícita.
- No introducir JavaScript de cliente para renderizar contenido esencial.
- Verificar Core Web Vitals en las rutas principales después de la implementación, con objetivos p75 de LCP ≤ 2,5 s, INP ≤ 200 ms y CLS ≤ 0,1.

## 10. Manejo de errores

- Sanity no disponible durante el build: fallo controlado y conservación del deployment anterior.
- Documento obligatorio ausente: error claro con el tipo de documento esperado.
- Traducción faltante: error de validación antes de publicar y verificación adicional en build.
- Slug duplicado o inválido: validación en Sanity y comprobación en build.
- Imagen opcional ausente: uso del fallback visual existente.
- Vídeo del retrato no disponible: fallback a imagen o monograma.
- Webhook fallido: registro en GitHub Actions y documentación para reejecutar el workflow manualmente.

## 11. Pruebas y verificación

### 11.1 Tests unitarios

- Adaptadores de documentos de Sanity a tipos del dominio.
- Validaciones de campos obligatorios y paridad EN/ES.
- Slugs, orden y proyectos publicados.
- Construcción de URLs de imagen y fallbacks.

### 11.2 Tests de integración

- Consultas y respuestas con fixtures, sin depender siempre de un dataset real.
- Generación de rutas estáticas a partir de contenido fixture.
- Metadatos, canonicals, hreflang, sitemap y JSON-LD.
- Verificación de que los borradores no aparecen en el resultado.

### 11.3 Tests end-to-end

- Navegación EN/ES y detalle de proyecto con contenido demo.
- Panel de administración en un dataset de prueba.
- Flujo completo de publicar, disparar rebuild y comprobar la web actualizada.
- Carga de imágenes y vídeo del retrato.

### 11.4 Verificaciones de build y seguridad

- Inspección del HTML exportado para detectar secretos, rutas rotas y metadatos incorrectos.
- `gitleaks`, lint, typecheck, tests y escaneo de dependencias.
- Prueba de instalación desde una copia limpia siguiendo únicamente la documentación del comprador.

## 12. Estructura propuesta

```text
sanity/
  sanity.cli.ts
  sanity.config.ts
  schemas/
  scripts/
    seed.ts
    export.ts
lib/
  sanity/
    client.ts
    queries.ts
    mappers.ts
    image.ts
content/
  types/
  demo/
docs/
  sanity-cms-setup.md
  template-license.md
.github/
  workflows/
    deploy-pages.yml
    security.yml
  dependabot.yml
.env.example
LICENSE.md
```

Las rutas y componentes existentes se modificarán solo donde necesiten consumir la nueva capa de contenido.

## 13. Criterios de aceptación

1. Todo el contenido visible actual puede editarse desde Sanity Studio.
2. Un administrador puede iniciar sesión con 2FA del proveedor y no se exponen otros miembros.
3. Las imágenes se suben directamente y se renderizan correctamente en GitHub Pages.
4. El retrato admite imagen, póster y vídeo con fallback.
5. Publicar contenido dispara automáticamente el workflow.
6. Los borradores nunca aparecen en la web pública.
7. Una traducción faltante o un documento obligatorio ausente bloquea la publicación.
8. Si Sanity o el build fallan, la versión anterior de GitHub Pages permanece activa.
9. Canonicals, hreflang, sitemap, Open Graph y JSON-LD se generan desde el contenido publicado.
10. No hay tokens ni secretos en el bundle del navegador ni en los artefactos de entrega.
11. La plantilla arranca en modo demo sin configuración externa.
12. Un comprador puede configurarla desde una copia limpia siguiendo la documentación.
13. La licencia de sitios ilimitados y la prohibición de reventa están incluidas.
14. Las pruebas actuales y las nuevas verificaciones de seguridad y SEO pasan.

## 14. Riesgos y mitigaciones

| Riesgo | Mitigación |
|---|---|
| Dependencia de Sanity y límites del plan gratuito | Documentar límites y upgrade; mantener exportación del dataset y adaptadores aislados. |
| Retraso entre publicar y ver la web | Explicar el rebuild; mostrar el estado del workflow y permitir reejecución manual. |
| Configuración compleja de webhook y tokens | Guía paso a paso, checklist y prueba end-to-end desde una copia limpia. |
| Esquema grande para todos los textos EN/ES | Agrupar campos por sección y validar paridad de traducciones. |
| Permisos excesivos | Tokens de solo lectura, dataset privado y permisos mínimos. |
| Costes futuros de hosting gestionado | Separar clientes por dataset y repositorio; no construir multi-tenencia ahora. |

## 15. Decisión resumida

Se utilizará **Sanity CMS como backend gestionado** y **GitHub Pages como frontend estático**. La plantilla incluirá un Studio alojado, esquemas completos, subida de media, modo demo, rebuild automático, documentación, licencia comercial de sitios ilimitados y verificaciones de seguridad y SEO. El backend propio, el hosting gestionado y las funciones empresariales quedan fuera de esta primera versión.
