import type { SiteData } from './types';
import heroImage from '../assets/amora/IMG_5588.webp';
import floral1 from '../assets/amora/IMG_5601.webp';
import floral2 from '../assets/amora/IMG_5611.webp';
import floral3 from '../assets/amora/IMG_5612.webp';
import floral4 from '../assets/amora/IMG_5613.webp';
import futbol1 from '../assets/amora/IMG_0943.webp';
import futbol2 from '../assets/amora/IMG_0968.webp';
import futbol3 from '../assets/amora/IMG_0894.webp';
import futbol4 from '../assets/amora/IMG_0885.webp';
import futbol5 from '../assets/amora/IMG_0918.webp';
import rosa1 from '../assets/amora/IMG_5641.webp';
import rosa2 from '../assets/amora/IMG_5638.webp';
import rosa3 from '../assets/amora/IMG_5580.webp';
import rosa4 from '../assets/amora/IMG_5572.webp';
import rosa5 from '../assets/amora/IMG_5658.webp';
import rosa6 from '../assets/amora/IMG_5660.webp';

// Los títulos describen lo visible. Nombres de eventos, autoría y permisos siguen pendientes.
export const site: SiteData = {
  brand: { name: 'Amora', tagline: 'Event Planner', locale: 'es-AR' },
  seo: {
    title: 'Amora | Catálogo visual en revisión',
    description: 'Vista preliminar del catálogo visual de Amora. Contenido, fotografías y datos comerciales sujetos a confirmación.'
  },
  theme: 'editorial-fotografica',
  hero: {
    eyebrow: 'Catálogo preliminar',
    heading: 'Ideas para celebrar',
    description: 'Una primera selección de imágenes para darle forma al catálogo de Amora. Estamos revisando los textos y los datos de contacto.',
    visual: { image: heroImage, alt: 'Ambientación con flores y objetos decorativos en estantes blancos' }
  },
  services: [
    { title: 'Organización', description: 'Descripción del servicio pendiente de confirmación.', placeholder: true },
    { title: 'Ambientación', description: 'Descripción del servicio pendiente de confirmación.', placeholder: true },
    { title: 'Coordinación', description: 'Descripción del servicio pendiente de confirmación.', placeholder: true }
  ],
  projects: [
    {
      id: 'ambientacion-floral', title: 'Ambientación floral',
      description: 'Selección visual. Nombre del evento y participación de Amora por confirmar.',
      cover: { image: floral1, alt: 'Vista amplia de una ambientación con flores y estantes blancos' },
      photos: [
        { image: floral2, alt: 'Detalle de flores y elementos decorativos en estantes blancos' },
        { image: floral3, alt: 'Arreglo floral en una estructura blanca' },
        { image: floral4, alt: 'Otra vista de la ambientación floral' }
      ],
      confirmed: false
    },
    {
      id: 'mesa-tematica', title: 'Mesa temática',
      description: 'Selección visual. Nombre del evento y participación de Amora por confirmar.',
      cover: { image: futbol1, alt: 'Mesa larga con decoración de temática futbolera' },
      photos: [
        { image: futbol2, alt: 'Vista frontal de la mesa temática de fútbol' },
        { image: futbol3, alt: 'Vista lateral de la mesa con vajilla y decoración de fútbol' },
        { image: futbol4, alt: 'Detalle de la vajilla y los centros de mesa futboleros' },
        { image: futbol5, alt: 'Centro de mesa con pelota de fútbol en miniatura' }
      ],
      confirmed: false
    },
    {
      id: 'escenografia-rosa', title: 'Escenografía rosa',
      description: 'Selección visual. Nombre del evento y participación de Amora por confirmar.',
      cover: { image: rosa1, alt: 'Escenario rosa con sillones, mesas y panel de fondo' },
      photos: [
        { image: rosa2, alt: 'Vista frontal del escenario con mobiliario rosa' },
        { image: rosa3, alt: 'Vista lateral del escenario con sillones y mesas' },
        { image: rosa4, alt: 'Detalle de sillones y mesas rosas' },
        { image: rosa5, alt: 'Sillón rosa junto a cubos decorativos' },
        { image: rosa6, alt: 'Mesas y sillas rosas frente al escenario' }
      ],
      confirmed: false
    }
  ],
  about: {
    heading: 'La historia detrás de Amora',
    text: 'Este espacio está reservado para contar quién está detrás de Amora, su recorrido y la forma en que trabaja. Texto pendiente de la clienta.',
    placeholder: true
  },
  contact: { primary: 'instagram', heading: 'Hablemos de tu evento', instagram: 'https://www.instagram.com/amora_eventplanner/', whatsappPending: true },
  features: { gallery: true, filters: false, testimonials: false },
  demo: true,
  pending: [
    'Nombre comercial, logo e identidad visual definitivos',
    'Permisos, autoría y selección final de las fotografías',
    'Nombres de eventos y participación real de Amora en cada uno',
    'Historia y experiencia para la presentación',
    'Servicios reales y sus descripciones',
    'Instagram como canal de consultas y número internacional de WhatsApp',
    'Dominio, datos SEO y autorización de publicación'
  ]
};
