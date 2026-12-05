# Contexto de desarrollo de Amora Eventos

Trabajá en español rioplatense. Este proyecto contiene el catálogo de Amora, un sitio Astro estático con TypeScript, CSS nativo y JavaScript mínimo. Priorizá la revisión de las fotos y el contacto con la clienta.

## Antes de editar

Leé `README.md`, `docs/BRIEF.md`, `docs/ALCANCE-ESENCIAL.md` y `docs/CHECKLIST.md`. Inspeccioná el estado actual del proyecto. `docs/PRODUCTO.md` y `docs/ARQUITECTURA.md` son documentación de la plantilla de origen. Para este proyecto, seguí el alcance esencial acordado y tomá el README y el código como referencia del estado actual.

## Alcance y contenido

- Mantené una página con Inicio, Sobre mí, Servicios, Galería y Contacto, con hasta 30 fotos. Conservá la separación de componentes, datos, estilos y fotos. El contenido se renderiza en HTML al compilar.
- `src/content/site.ts` concentra los textos, fotos, contacto y pendientes. `Amora Fotos/` contiene los originales. Usá copias seleccionadas en `src/assets/amora/`, procesadas con Astro, con textos alternativos. Conservá intactos los originales.
- Mantené los datos pendientes claramente identificados. No atribuyas trabajos a Amora sin confirmación. Confirmá permisos de uso antes de publicar fotografías. Usá el perfil de Instagram provisto y habilitá WhatsApp solo con el número internacional confirmado y el mensaje codificado.
- Priorizá el diseño para celular, la navegación con teclado, el foco visible, el contraste y el movimiento reducido. Usá datos confirmados en los metadatos. Conservá `demo: true` mientras el catálogo esté en revisión.
- Mantené los secretos fuera del proyecto. Requerí autorización expresa para publicar, comprar o conectar dominios, cambiar DNS, enviar comunicaciones o hacer push.

## Verificación y entrega

Para cambios en la web, ejecutá las comprobaciones disponibles (`npm ci`, `npm run check`, `npm run build` y vista previa local según corresponda). Informá archivos cambiados, decisiones, resultados reales, limitaciones, pendientes y pasos de despliegue. Actualizá `README.md` cuando cambie el uso del proyecto.
