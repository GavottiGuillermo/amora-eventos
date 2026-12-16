# Amora — catálogo preliminar

Sitio estático de una página, construido con Astro. Esta copia pertenece únicamente a Amora y contiene 19 fotos seleccionadas de `Amora Fotos`: una portada, un retrato de Ana, una foto de catering y 16 imágenes en dos galerías, Feria del Libro de Zárate y cumpleaños infantil de fútbol. La carpeta original de fotos se conserva intacta.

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
- Los estilos globales están en `src/styles/global.css`. El tema activo usa verde oliva, rosa empolvado y marfil. La paleta y las declaraciones de Bodoni Moda están en `src/styles/theme.css`, los archivos de la fuente en `src/assets/fonts/` y su licencia en `public/licenses/`.
- Los componentes están en `src/components/`. Hacé clic en la foto de un evento para abrir su galería a pantalla completa. Podés recorrerla con las flechas laterales, con el teclado o deslizando en el celular. Cerrala con la cruz o con Escape.
- El marco de las fotos se aplica desde `src/styles/global.css` con un degradado y el PNG transparente `src/assets/amora-logo-transparente.png`. Las fotos se conservan como archivos separados.
- La portada usa `hero.visual` de fondo. Las tarjetas de Servicios toman sus fotos de `services[].visual` y aplican el tono cálido desde CSS. Con `branded: true` muestran la foto completa con su marca incorporada.
- El campo `services[].detail` define el enlace, los párrafos y las fotos de la ficha que se abre al seleccionar una tarjeta de Servicios.
- WhatsApp es el canal principal y usa el número internacional confirmado en `contact.whatsapp`. El enlace se construye en `src/lib/contact.ts` con el texto de `contact.message` como mensaje inicial. En la demo, el otro botón lleva al perfil de Instagram.
- El formulario de consultas usa Formspree. Para activarlo, definí `FORMSPREE_FORM_ID` con el identificador que aparece después de `https://formspree.io/f/` en el panel de Formspree y volvé a compilar. Usá `.env.local` en desarrollo o una variable del entorno de compilación de GitHub Actions. El correo destinatario se verifica y configura en Formspree. Mientras falta el identificador, los envíos por correo están deshabilitados.

## Pendientes antes de la publicación comercial

1. Confirmar el nombre comercial, logo y colores definitivos.
2. Confirmar autoría, selección final y autorización de las fotos para la publicación comercial. Verificar qué realizó Amora en cada evento. Las fotos actuales están autorizadas para la vista de revisión.
3. Validar la redacción final de «Sobre mí» y «Servicios».
4. Confirmar Instagram como canal de consultas y verificar el envío del formulario al correo definitivo.
5. Confirmar dominio, título y descripción SEO finales, responsable de renovación y aprobación para publicar.

Cuando todo esté aprobado, configurar `seo.siteUrl`, revisar los metadatos y cambiar `demo` a `false` en `site.ts`. Repetir `npm run check` y `npm run build` y probar móvil, teclado, imágenes y enlaces antes del despliegue.

## Vista de revisión en GitHub Pages

El flujo manual **Publicar vista de revisión** compila la rama seleccionada para `/amora-eventos/` y publica `dist/`. En el repositorio de GitHub, la fuente de Pages debe ser **GitHub Actions**. Definí `FORMSPREE_FORM_ID` en las variables del repositorio para activar el formulario de prueba en esa compilación. La vista conserva `noindex,nofollow` y se ejecuta con autorización de publicación.

## Despliegue comercial previsto

Cloudflare Pages es una opción para el despliegue comercial. Usa `npm run build` con salida en `dist`, rama `main` y Node compatible. El dominio se paga aparte y se renueva anualmente; su precio y las condiciones del proveedor deben comprobarse antes de contratarlo. No hay abono mensual obligatorio en el alcance acordado. La configuración SEO básica no garantiza una posición ni una fecha de aparición en Google.


## Contexto para asistentes de IA

Las instrucciones del proyecto están en [AGENTS.md](AGENTS.md). Usá [PROMPT-INICIAL.md](PROMPT-INICIAL.md) para retomar el trabajo en una sesión nueva.
