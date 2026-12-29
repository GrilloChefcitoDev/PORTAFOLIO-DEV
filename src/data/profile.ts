import { assetUrl } from '../utils/assetPath';
export const PROFILE = {
  brandName: 'Grillos Studios',
  fullName: 'Jhon Didier Urbano Hernández',
  shortName: 'Jhon Didier Urbano',
  eyebrow: 'DISPONIBLE PARA PRÁCTICAS Y PROYECTOS · 7.º SEM. ING. MULTIMEDIA · CALI',
  headlineStart: 'Diseño y construyo',
  headlineAccent: 'videojuegos, software interactivo',
  headlineEnd: 'y mundos visuales.',
  lead: 'Soy Jhon Didier Urbano Hernández (USB Cali). Convierto ideas originales en productos y prototipos verificables combinando programación, dirección artística y diseño de experiencias.',
  location: 'Cali, Valle del Cauca, Colombia',
  university: 'Universidad de San Buenaventura Cali',
  semester: 'Ingeniería Multimedia — 7.º semestre en curso',
  email: 'jeiron122@outlook.es',
  phoneDisplay: '+57 322 540 2024',
  phoneHref: 'tel:+573225402024',
  linkedin: 'https://www.linkedin.com/in/jhon-didier-urbano-hernandez-2447b439a/',
  github: 'https://github.com/GrilloChefcitoDev',
  itchio: 'https://grillosstudio.itch.io/',
  vercel: 'https://vercel.com/grillo-studios',
  proofStats: [
    { value: '7.º sem.', label: 'Ing. Multimedia · USB Cali' },
    { value: '2× 1.er puesto', label: 'Creatividad · Cali Game Jam' },
    { value: '71 tests OK', label: 'Pruebas unitarias reales' },
    { value: '5 demos vivas', label: 'Vercel & itch.io públicos' },
  ],
  bioCompact:
    'Estudiante de séptimo semestre de Ingeniería Multimedia en la Universidad de San Buenaventura Cali. Mi fortaleza está en concebir experiencias interactivas y llevarlas a prototipos reales —tanto en videojuegos como en web, arte digital y producto— apoyándome en prototipado acelerado (vibe coding) con validación técnica.',
  capabilities: [
    {
      title: 'Videojuegos & Narrativa',
      items: ['HTML5 Canvas (60 Hz)', 'Three.js / WebGL', 'Unity 6 (C# en desarrollo)', 'Minecraft Fabric / GeckoLib', 'Game Design & Worldbuilding'],
    },
    {
      title: 'Web, Programación & Prototipado',
      items: ['JavaScript ES6+', 'React 18 / 19', 'TypeScript (en desarrollo)', 'Node.js & WebSockets', 'MediaPipe CV', 'Testing (node --test)', 'Vibe coding / IA'],
    },
    {
      title: 'Arte 2D, 3D & Marca',
      items: ['Pixel Art & Sprites', 'Blender & glTF / GLB', 'Adobe Illustrator', 'CorelDRAW (SENA)', 'Krita & Clip Studio'],
    },
    {
      title: 'UI/UX, Audiovisual & Equipo',
      items: ['Diseño Responsive', 'Wireframing UX', 'Premiere & After Effects', 'Fotografía DSLR', 'Metodologías Ágiles'],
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
      project: 'Música ambiental del portafolio',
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
