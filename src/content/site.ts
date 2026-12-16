import type { SiteData } from './types';
import heroImage from '../assets/amora/IMG_5640.webp';
import anaPortrait from '../assets/amora/IMG_2538.webp';
import cateringPhoto from '../assets/amora/catering-picadas.png';
import floral1 from '../assets/amora/IMG_5601.webp';
import floral2 from '../assets/amora/IMG_5611.webp';
import floral3 from '../assets/amora/IMG_5612.webp';
import floral4 from '../assets/amora/IMG_5613.webp';
import floral5 from '../assets/amora/IMG_5588.webp';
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

export const site: SiteData = {
  brand: { name: 'Amora', tagline: 'Event Planner', locale: 'es-AR' },
  seo: {
    title: 'Amora | Catálogo visual en revisión',
    description: 'Vista preliminar del catálogo visual de Amora. Contenido, fotografías y datos comerciales sujetos a confirmación.'
  },
  theme: 'editorial-fotografica',
  hero: {
    eyebrow: 'Catálogo preliminar',
    heading: 'Ideas para',
    headingEmphasis: 'celebrar',
    description: 'En Amora organizamos, diseñamos y producimos eventos para instituciones, empresas y proyectos.',
    visual: { image: heroImage, alt: 'Escenario de la Feria del Libro 2026, con sillones de madera y luces rosas' }
  },
  servicesIntro: {
    heading: 'Qué hacemos'
  },
  services: [
    {
      title: 'Organización y producción',
      description: 'Planificación, coordinación de proveedores y supervisión durante el evento.',
      visual: { image: rosa2, alt: 'Vista frontal del escenario de la Feria del Libro con sillones y luces rosas' }
    },
    {
      title: 'Diseño y ambientación',
      description: 'Diseño de mesas, escenarios, sectores temáticos y espacios para fotos.',
      visual: { image: floral1, alt: 'Flores y objetos decorativos en estantes blancos en la Feria del Libro' }
    },
    {
      title: 'Eventos y celebraciones',
      description: 'Celebraciones y encuentros para familias, instituciones y empresas.',
      visual: { image: futbol2, alt: 'Mesa de cumpleaños con temática de fútbol y banderas argentinas' }
    },
    {
      title: 'Catering y encuentros',
      description: 'Desayunos empresariales, coffee breaks, meriendas, cócteles y catering para eventos.',
      visual: { image: cateringPhoto, alt: 'Bandejas de picadas con fiambres, quesos y banderas argentinas', branded: true }
    }
  ],
  projects: [
    {
      id: 'feria-del-libro-zarate',
      title: 'Feria del Libro de Zárate',
      description: 'Vistas del escenario y de la ambientación floral de la edición 2026.',
      cover: { image: rosa1, alt: 'Escenario con sillones de madera, luces rosas y la pantalla de la Feria del Libro 2026' },
      photos: [
        { image: rosa2, alt: 'Vista frontal del escenario con mobiliario rosa' },
        { image: rosa3, alt: 'Vista lateral del escenario con sillones y mesas' },
        { image: rosa4, alt: 'Detalle de sillones y mesas rosas' },
        { image: rosa5, alt: 'Sillón rosa junto a cubos decorativos' },
        { image: rosa6, alt: 'Mesas y sillas rosas frente al escenario' },
        { image: floral1, alt: 'Vista amplia de una ambientación con flores y estantes blancos' },
        { image: floral2, alt: 'Detalle de flores y elementos decorativos en estantes blancos' },
        { image: floral3, alt: 'Arreglo floral en una estructura blanca' },
        { image: floral4, alt: 'Otra vista de la ambientación floral' },
        { image: floral5, alt: 'Flores y objetos decorativos en estantes blancos' }
      ],
      confirmed: false
    },
    {
      id: 'cumpleanos-de-futbol',
      title: 'Cumpleaños infantil de fútbol',
      description: 'Una mesa temática con banderas argentinas y detalles futboleros.',
      cover: { image: futbol1, alt: 'Mesa larga con decoración de temática futbolera' },
      photos: [
        { image: futbol2, alt: 'Vista frontal de la mesa temática de fútbol' },
        { image: futbol3, alt: 'Vista lateral de la mesa con vajilla y decoración de fútbol' },
        { image: futbol4, alt: 'Detalle de la vajilla y los centros de mesa futboleros' },
        { image: futbol5, alt: 'Centro de mesa con pelota de fútbol en miniatura' }
      ],
      confirmed: false
    }
  ],
  about: {
    heading: 'Soy Ana',
    introduction: 'Diseño experiencias que se recuerdan.',
    text: [
      'Me apasiona cuidar cada detalle y transformar ideas en recuerdos especiales, ya sea en un evento corporativo, una celebración o un brunch.',
      'Me estoy formando en organización de eventos y sigo capacitándome para aprender, crecer y darles forma a propuestas cada vez más creativas.',
      'Así nació Amora, un proyecto que crece con dedicación y amor por lo que hago.'
    ],
    location: 'Zárate y Campana, Buenos Aires',
    visual: { image: anaPortrait, alt: 'Ana sonríe sentada en el apoyabrazos de un sillón' }
  },
  contact: {
    primary: 'whatsapp',
    heading: 'Hablemos de tu evento',
    instagram: 'https://www.instagram.com/amora_eventplanner/',
    whatsapp: '+54 9 3487 409663',
    message: 'Hola, Ana. Vi el catálogo de Amora y quisiera consultar por un evento.'
  },
  features: { gallery: true, filters: false, testimonials: false },
  demo: true,
  pending: [
    'Nombre comercial, logo e identidad visual definitivos',
    'Autoría, selección final y autorización de las fotos para la publicación comercial',
    'Participación de Amora en cada evento de la galería',
    'Instagram como canal de consultas',
    'Dominio, datos SEO y autorización de publicación'
  ]
};
