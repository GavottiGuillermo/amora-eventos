# Amora — catálogo preliminar

Sitio estático de una página, construido con Astro. Esta copia pertenece únicamente a Amora y contiene 16 fotos seleccionadas de `Amora Fotos`: una portada y 15 imágenes en tres grupos visuales. La carpeta original de fotos se conserva intacta.

**Estado:** versión para revisión, con `noindex,nofollow`. No publicar comercialmente hasta confirmar contenido, permisos y aprobación final.

## Desarrollo local

Requiere Node.js 22.23.4 o superior (versión par) y npm. Desde esta carpeta:

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

`npm run build` genera `dist/`. El sitio no necesita backend, base de datos ni servicios pagos.

## Cómo editar el catálogo

- Los textos, grupos de fotos, enlaces y pendientes están en `src/content/site.ts`.
- Las fotos usadas por el sitio están en `src/assets/amora/`. Astro genera tamaños optimizados durante el build. Agregá nuevas fotos importándolas en `site.ts` y completá cada texto alternativo. El alcance acordado admite hasta 30 fotografías en total.
- Los estilos globales están en `src/styles/global.css`; la paleta preliminar y las variantes de tema están en `src/styles/theme.css`.
- Los componentes están en `src/components/`. La galería es estática, sin filtros ni panel de administración.
- El enlace de Instagram es el único canal disponible por ahora. Para habilitar WhatsApp, agregá el número internacional confirmado en `contact.whatsapp` y el mensaje en `contact.message`. El enlace se construye en `src/lib/contact.ts`.

## Pendientes antes de publicar

1. Confirmar el nombre comercial, logo y colores definitivos.
2. Confirmar autorización de uso, autoría y selección final de las fotos. Verificar qué realizó Amora en cada conjunto y el nombre real de los eventos. Los títulos actuales solo describen lo visible.
3. Recibir historia y experiencia para «Sobre mí», y servicios reales con descripciones breves.
4. Confirmar Instagram para consultas y número internacional de WhatsApp.
5. Confirmar dominio, título y descripción SEO finales, responsable de renovación y aprobación para publicar.

Cuando todo esté aprobado, configurar `seo.siteUrl`, revisar los metadatos y cambiar `demo` a `false` en `site.ts`. Repetir `npm run check` y `npm run build` y probar móvil, teclado, imágenes y enlaces antes del despliegue.

## Despliegue previsto

Con autorización expresa, crear un repositorio privado y un proyecto estático en Cloudflare Pages: comando `npm run build`, salida `dist`, rama `main` y Node compatible. Probar primero la URL de vista previa. El dominio se paga aparte y se renueva anualmente; su precio y las condiciones del proveedor deben comprobarse antes de contratarlo. No hay abono mensual obligatorio en el alcance acordado. La configuración SEO básica no garantiza una posición ni una fecha de aparición en Google.


## Contexto para asistentes de IA

Las instrucciones del proyecto están en [AGENTS.md](AGENTS.md). Usá [PROMPT-INICIAL.md](PROMPT-INICIAL.md) para retomar el trabajo en una sesión nueva.
