import { assetUrl } from '../utils/assetPath';

export const PROFILE = {
  brandName: 'Grillos Studios',
  fullName: 'Jhon Didier Urbano Hernández',
  shortName: 'Jhon Didier Urbano',
  eyebrow: 'Ingeniería Multimedia · 7.º semestre · Cali, Colombia',
  roleConcrete:
    'Programador de videojuegos y software interactivo, diseñador narrativo (storytelling) y artista digital.',
  whyStatement:
    'Combino programación, narrativa y diseño visual para llevar ideas originales desde el concepto hasta prototipos jugables y verificables.',
  location: 'Cali, Valle del Cauca, Colombia',
  university: 'Universidad de San Buenaventura Cali',
  semester: 'Ingeniería Multimedia — 7.º semestre en curso',
  email: 'jeiron122@outlook.es',
  phoneDisplay: '+57 322 540 2024',
  phoneHref: 'tel:+573225402024',
  whatsappUrl:
    'https://wa.me/573225402024?text=Hola%20Jhon%20Didier%2C%20vi%20tu%20portafolio%20y%20me%20gustar%C3%ADa%20hablar%20contigo.',
  linkedin: 'https://www.linkedin.com/in/jhon-didier-urbano-hernandez-2447b439a/',
  github: 'https://github.com/GrilloChefcitoDev',
  itchio: 'https://grillosstudio.itch.io/',
  vercel: 'https://vercel.com/grillo-studios',
  education: [
    {
      title: 'Ingeniería Multimedia (Pregrado — 7.º semestre en curso)',
      institution: 'Universidad de San Buenaventura Cali',
      period: 'En curso',
    },
    {
      title: 'Bootcamp Internacional PlayForChange',
      institution: 'USB Cali × Universidad del Valle de México (UVM)',
      period: 'Ago – Oct 2025',
    },
    {
      title: 'Residencia de Cómic, Dibujo y Bases de Risografía',
      institution: 'Fundación Entreviñetas («de todas formas», Buenaventura · apoyo Embajada de Francia)',
      period: 'Sep – Oct 2023',
    },
    {
      title: 'CorelDRAW y Herramientas Vectoriales · Inglés A1–A2',
      institution: 'Servicio Nacional de Aprendizaje (SENA)',
      period: 'May 2022 – May 2023',
    },
    {
      title: 'Bachiller con enfoque pedagógico y didáctico',
      institution: 'Escuela Normal Superior Juan de Ladrilleros, Buenaventura',
      period: 'Completado',
    },
  ],
  capabilities: [
    {
      title: 'Videojuegos & Storytelling',
      items: [
        'HTML5 Canvas (60 Hz)',
        'Three.js / WebGL',
        'Game Design & Narrativa',
        'Worldbuilding & Storyboard',
        'Unity 6 (C# en desarrollo)',
        'Minecraft Fabric / GeckoLib',
      ],
    },
    {
      title: 'Programación & Web Interactiva',
      items: [
        'JavaScript ES6+',
        'React 18 / 19',
        'TypeScript (en desarrollo)',
        'Node.js & WebSockets',
        'MediaPipe CV',
        'Testing (node --test)',
        'Vibe coding / prototipado IA',
      ],
    },
    {
      title: 'Arte 2D, 3D & Diseño Visual',
      items: [
        'Pixel Art & Sprites',
        'Blender & glTF / GLB',
        'Adobe Illustrator',
        'CorelDRAW (SENA)',
        'Krita & Clip Studio',
      ],
    },
    {
      title: 'UI/UX, Audiovisual & Equipo',
      items: [
        'Diseño Responsive',
        'Wireframing UX',
        'Premiere & After Effects',
        'Fotografía DSLR',
        'Metodologías Ágiles',
      ],
    },
  ],
  cvFiles: [
    {
      id: 'general',
      label: 'Hoja de Vida General (PDF)',
      meta: '1 página · Perfil integral multimedia',
      href: assetUrl('cv/CV_Jhon_Didier_Urbano_General.pdf'),
      primary: true,
    },
    {
      id: 'ats',
      label: 'Versión ATS 1 Columna (PDF)',
      meta: '1 página · Optimizada para filtros automáticos',
      href: assetUrl('cv/CV_Jhon_Didier_Urbano_ATS.pdf'),
      primary: false,
    },
    {
      id: 'games',
      label: 'Enfoque Videojuegos y Arte',
      meta: '1 página · Game Design, Canvas, 3D y Arte',
      href: assetUrl('cv/CV_Jhon_Didier_Urbano_Videojuegos.pdf'),
      primary: false,
    },
    {
      id: 'web',
      label: 'Enfoque Web y Producto Digital',
      meta: '1 página · React, TypeScript, WebSockets y UI',
      href: assetUrl('cv/CV_Jhon_Didier_Urbano_Web_Creativo.pdf'),
      primary: false,
    },
  ],
  audioTracks: [
    {
      id: 'ambient',
      title: 'Ambientación — Grillos Studios',
      project: 'Música ambiental',
      src: assetUrl('audio/ambient-grillos.mp3'),
    },
    {
      id: 'emoshift',
      title: 'Andén Cero — Tema de Menú',
      project: 'EMO-SHIFT TRAVEL (Pista original)',
      src: assetUrl('audio/emoshift-menu.mp3'),
    },
  ],
} as const;
