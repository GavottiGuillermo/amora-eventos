# Arquitectura objetivo (a implementar por Codex)

Un repositorio plantilla Astro, clonado por cada cliente; cada clon tiene su propio proyecto de Cloudflare Pages. No crear plataforma multi-tenant ni un monorepo en el MVP. Este paquete contiene instrucciones y referencia, no una aplicación Astro ya instalada.

```text
src/
  components/  Header, Hero, Services, Portfolio, About, Contact, Footer
  layouts/     BaseLayout.astro
  pages/       index.astro
  content/     site.ts (datos tipados del cliente)
  assets/      fotos del cliente, organizadas por evento
  styles/      global.css, theme.css
public/        favicon, robots.txt cuando corresponda
```

Datos tipados: brand {name, tagline, logo, locale}; seo {title, description, siteUrl, socialImage}; hero {heading, description, image, alt}; services [{title, description}]; projects [{id, title, category, description, cover, photos, alt}]; about; contact {whatsapp, message, instagram, email}; features {gallery, filters, testimonials}. Adaptar tipos a las necesidades reales. No incluir secciones vacías ni enlaces sin destino. Configurar imágenes importadas de src/assets con Astro Image; evitar rutas arbitrarias que rompan el build.

Tema: variables semánticas para fondo, superficie, texto, secundario, acento, tipografías, espaciado y radios. Evitar nombres de marca o de colores específicos en componentes. Dos variantes iniciales: editorial creativa (inspirada en Manu) y editorial fotográfica (Amora). Mantener componentes compartidos y permitir variaciones sin copiar páginas completas.

Construcción: usar versión estable de Astro compatible con Node instalado, fijar dependencias con package-lock.json y registrar requisitos. Scripts dev, build, preview y check (instalar dependencias necesarias para el check). Salida estática dist/. No imponer herramientas adicionales de calidad sin solicitud.

Despliegue previsto: repositorio GitHub privado del cliente o acceso acordado; Cloudflare Pages conectado al repositorio, comando npm run build, directorio dist, rama main, versión Node compatible. Probar URL de vista previa. Configurar dominio personalizado desde Pages y seguir instrucciones DNS del proveedor; no ejecutar cambios sin permiso. Comprobar HTTPS y redirección entre www y dominio raíz si corresponde. Mantener la referencia original fuera de dist.
