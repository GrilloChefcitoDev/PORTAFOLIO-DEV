import { assetUrl } from '../utils/assetPath';
import type { PortfolioProject, ProjectCategory } from '../types/studio';

export const PROJECT_FILTERS: { id: ProjectCategory; label: string }[] = [
  { id: 'todos', label: 'Todos' },
  { id: 'videojuegos', label: 'Videojuegos' },
  { id: 'web-producto', label: 'Software & Web' },
  { id: '3d-arte', label: '3D & Arte' },
];

export const FEATURED_PROJECTS: PortfolioProject[] = [
  {
    slug: 'emo-shift-travel',
    title: 'EMO-SHIFT TRAVEL — El Andén Cero',
    categoryLabel: 'Videojuego 2D · IP Original',
    categories: ['videojuegos', '3d-arte'],
    status: 'EN DESARROLLO',
    year: '2026',
    platform: 'Web / PC',
    role: 'Concepto, narrativa, pixel art y motor Canvas',
    stack: 'HTML5 Canvas · JS Modular (56 archivos) · Node.js',
    shortDesc: 'Plataformero 2D original donde cada emoción altera las físicas del escenario y abre nuevas rutas.',
    verifiedMetric: 'Demo Beta jugable (3 niveles + jefe) · 57/57 módulos JS verificados · 369 sprites',
    tags: ['HTML5 Canvas', 'Pixel Art', 'Game Design'],
    coverImage: assetUrl('images/projects/emoshift-boss-l6.webp'),
    coverAlt: 'Captura real de combate contra el jefe Guardián del Silencio en EMO-SHIFT TRAVEL',
    gallery: [
      {
        src: assetUrl('images/projects/emoshift-boss-l6.webp'),
        alt: 'Captura real de combate contra el jefe Guardián del Silencio en EMO-SHIFT TRAVEL',
        caption: 'Gameplay real (v13.19): combate contra el jefe Guardián del Silencio con cambio emocional [1–4].',
      },
      {
        src: assetUrl('images/projects/emoshift-gameplay-l2.webp'),
        alt: 'Captura real de plataforma nivel 2 Vías Olvidadas en EMO-SHIFT TRAVEL',
        caption: 'Gameplay real en el nivel Vías Olvidadas sobre HTML5 Canvas 2D.',
      },
      {
        src: assetUrl('images/projects/emoshift-mapa.webp'),
        alt: 'Captura real del selector de capítulos y estaciones en EMO-SHIFT TRAVEL',
        caption: 'Mapa interactivo de capítulos y estaciones del Andén Cero.',
      },
      {
        src: assetUrl('images/projects/emoshift-inventario.webp'),
        alt: 'Captura real del inventario de objetos de viaje en EMO-SHIFT TRAVEL',
        caption: 'Sistema de inventario y progresión de objetos de viaje.',
      },
      {
        src: assetUrl('images/projects/emoshift-crest.webp'),
        alt: 'Emblema principal de EMO-SHIFT TRAVEL',
        caption: 'Identidad oficial de EMO-SHIFT TRAVEL (propiedad intelectual original).',
      },
      {
        src: assetUrl('images/projects/emoshift-sprites-sheet.webp'),
        alt: 'Hoja de sprites reales pixel art de Nara, jefes y enemigos',
        caption: 'Sprites reales extraídos del juego: protagonista, jefes (Eco Menor, Guardián, Espejo) y enemigos elementales.',
      },
      {
        src: assetUrl('images/projects/emoshift-portraits.webp'),
        alt: 'Hoja de 8 retratos emocionales en pixel art de Nara',
        caption: 'Sistema de retratos emocionales de Nara (Ira, Calma, Miedo, Alegría y matices narrativos).',
      },
    ],
    model3dId: 'anden-cassette',
    audioSampleId: 'emoshift-menu',
    playUrl: 'https://grillosstudio.itch.io/emo-shift-travel-demo',
    playLabel: 'Jugar Demo (itch.io)',
    liveUrl: 'https://emo-shift-travel-presskit.vercel.app',
    liveLabel: 'Presskit en vivo',
    repoUrl: 'https://github.com/GrilloChefcitoDev/Emo_shift_travel',
    details: {
      challenge:
        'Acotar una visión de 24 niveles en una Demo Beta jugable a 60 Hz fijos donde el cambio emocional transforme mecánicamente el nivel.',
      solution:
        'Motor modular en JavaScript puro sobre Canvas 2D (960×540, 56 módulos), 369 sprites pixel art, 22 retratos, 4 pistas originales y servidor local en Node.js.',
      result:
        '57/57 archivos JS/MJS aprueban validación sintáctica sin errores; 3 niveles jugables y primer combate contra jefe operativos.',
      limitations:
        'Versión Demo Beta activa; niveles L4–L24, tienda y cooperativo local pertenecen a etapas futuras.',
    },
  },
  {
    slug: 'chestgoal-gambit',
    title: 'Striker’s Gambit (Chestgoal Gambit)',
    categoryLabel: 'Videojuego 3D Web · TypeScript',
    categories: ['videojuegos', 'web-producto', '3d-arte'],
    status: 'FUNCIONAL / MEJORABLE',
    year: '2026',
    platform: 'WebGL / PC',
    role: 'Game Design, Three.js 3D, React/TS y seguridad Firestore',
    stack: 'React 19 · TypeScript · Three.js · Tailwind v4 · Express · Firebase',
    shortDesc: 'Híbrido táctico 3D en Three.js donde futbolistas siguen patrones de ajedrez para generar remates xG.',
    verifiedMetric: 'Estadio 3D Three.js · 41 módulos TS/TSX · Build web itch.io · 12 reglas Firestore',
    tags: ['Three.js', 'TypeScript', 'React 19'],
    coverImage: assetUrl('images/projects/chestgoal-live-capture.webp'),
    coverAlt: 'Captura real de la interfaz táctica y estadio 3D de Chestgoal Gambit',
    gallery: [
      {
        src: assetUrl('images/projects/chestgoal-live-capture.webp'),
        alt: 'Pantalla principal y pizarra táctica sobre el estadio 3D de Chestgoal Gambit',
        caption: 'Captura real en vivo de Chestgoal Gambit: pizarra táctica 4-4-2 sobre el estadio 3D WebGL.',
      },
      {
        src: assetUrl('images/projects/chestgoal-3d-pitch.webp'),
        alt: 'Selector real de clubes, uniformes 3D y 12 esquemas tácticos en Chestgoal Gambit',
        caption: 'Vestuario interactivo: 10 clubes, 20 equipaciones 3D y 12 formaciones tácticas.',
      },
      {
        src: assetUrl('images/projects/chestgoal-cover.webp'),
        alt: 'Emblema oficial de Chestgoal Gambit',
        caption: 'Emblema de Chestgoal Gambit combinando caballo de ajedrez y campo cuadriculado.',
      },
    ],
    playUrl: 'https://grillosstudio.itch.io/chestgoal-gambit',
    playLabel: 'Jugar en itch.io',
    repoUrl: 'https://github.com/GrilloChefcitoDev/Chestgoal',
    details: {
      challenge:
        'Hacer intuitiva una mecánica híbrida de ajedrez y fútbol dentro de un estadio 3D web con analítica táctica y formaciones.',
      solution:
        'Separación entre motor de reglas en TypeScript y escena Three.js, 22 componentes UI con tutoriales/drills, reglas Firestore contra 12 vectores y paquete autónomo para itch.io.',
      result:
        'Compilación web funcional de 2.8 MB lista para publicar en navegador y arquitectura backend preparada en Express/WebSockets.',
      limitations:
        'El modo online y narrador IA requieren desplegar el servidor Express con credenciales Firebase/Gemini.',
    },
  },
  {
    slug: 'dexorium',
    title: 'DEXORIUM — Arena Multijugador Online',
    categoryLabel: 'Web Full-Stack · Tiempo Real',
    categories: ['web-producto', 'videojuegos'],
    status: 'COMPLETADO',
    year: '2026',
    platform: 'Web / Móvil (v4.21)',
    role: 'Frontend React, servidor WebSockets, pruebas y marca V1–V3',
    stack: 'React 18 · Vite · Node.js · WebSockets (ws) · PokéAPI',
    shortDesc: 'Combate táctico multijugador (1v1, Dúos y Espectador) con servidor autoritativo y respaldo offline.',
    verifiedMetric: '58/58 pruebas unitarias pasando · Servidor autoritativo 59 KB · Responsive móvil',
    tags: ['React 18', 'WebSockets', '58 Tests OK'],
    coverImage: assetUrl('images/projects/dexorium-logo.webp'),
    coverAlt: 'Logotipo oficial de DEXORIUM',
    gallery: [
      {
        src: assetUrl('images/projects/dexorium-brand-evolution.webp'),
        alt: 'Comparación de evolución del logotipo de DEXORIUM de V1 a V3',
        caption: 'Proceso real de diseño de marca: V1 Prototipo → V2 Refinamiento → V3 Logotipo final.',
      },
      {
        src: assetUrl('images/projects/dexorium-logo.webp'),
        alt: 'Marca final de DEXORIUM',
        caption: 'Identidad aplicada a la interfaz responsive v4.21.',
      },
    ],
    liveUrl: 'https://dexorium.vercel.app',
    liveLabel: 'Demo en vivo',
    repoUrl: 'https://github.com/GrilloChefcitoDev/Dexorium',
    details: {
      challenge:
        'Sincronizar partidas multijugador evitando manipulación del lado cliente y tolerando caídas externas de PokéAPI.',
      solution:
        'Servidor autoritativo en Node.js/WebSockets, 8 módulos compartidos de reglas, catálogo local offline y 9 suites de pruebas unitarias.',
      result:
        '58 de 58 pruebas unitarias aprobadas (0 fallos en 778 ms) y guía técnica de mantenimiento documentada.',
      limitations:
        'Requiere servidor WebSocket externo para despliegue público y skin propia si se lleva a uso comercial.',
      ipNotice: 'Proyecto educativo sin fines comerciales. Pokémon © Nintendo / Game Freak / Creatures.',
    },
  },
  {
    slug: 'flextech-prototype',
    title: 'Flextech 7.0 — Panel de Control Discord (Prototipo)',
    categoryLabel: 'Software Escritorio & Web · Prototipo en desarrollo',
    categories: ['web-producto'],
    status: 'PROTOTIPO',
    year: '2026',
    platform: 'Windows (C# + Node.js)',
    role: 'Arquitectura local Node.js, launcher/updater C#, OAuth2 Discord y UI de configuración',
    stack: 'Node.js (>=22) · C# (.NET Launcher/Updater) · Discord OAuth2 · HTML/CSS/JS · DPAPI',
    shortDesc: 'Prototipo en desarrollo (no lanzado) para gestionar servidores Discord, stickers/emojis y planificador IA local.',
    verifiedMetric: 'Asistente OAuth2 4 pasos · Planificador local sin clave obligatoria · Credenciales DPAPI Windows',
    tags: ['Prototipo no lanzado', 'Node.js + C#', 'Discord OAuth2'],
    coverImage: assetUrl('images/projects/flextech-prototype-ui.webp'),
    coverAlt: 'Capturas reales del asistente de configuración OAuth2 del prototipo Flextech 7.0 en Windows',
    gallery: [
      {
        src: assetUrl('images/projects/flextech-prototype-ui.webp'),
        alt: 'Interfaz real de Flextech 7.0 mostrando el asistente de conexión con Discord',
        caption: 'Capturas reales extraídas de Flextech 7.0 (prototipo funcional en desarrollo, aún no publicado comercialmente).',
      },
      {
        src: assetUrl('images/projects/flextech-onboarding.webp'),
        alt: 'Pasos 2 y 3 del flujo de credenciales DPAPI y diagnóstico OAuth2 en Flextech 7.0',
        caption: 'Gestión de credenciales locales protegidas por usuario de Windows (DPAPI) y verificación de redirección OAuth2.',
      },
    ],
    details: {
      challenge:
        'Simplificar la configuración técnica de bots y estructuras de servidores Discord en escritorio sin pedir contraseñas ni tokens personales de la cuenta del usuario.',
      solution:
        'Aplicación local híbrida con servidor Node.js (>=22), launcher/instalador/actualizador con verificación de firma en C#, almacenamiento DPAPI por usuario, planificador IA local (y soporte opcional OpenAI con clave propia), gestión de stickers/emojis y copias de seguridad.',
      result:
        'Prototipo v7.0 empaquetado para pruebas locales en Windows con asistente guiado de 4 pasos y diagnóstico en vivo de conexión OAuth2.',
      limitations:
        'Prototipo en desarrollo activo que todavía no ha salido al mercado: el ejecutable no cuenta con firma comercial de Windows ni canal remoto de actualizaciones en producción.',
      ipNotice: 'Prototipo experimental independiente no afiliado ni respaldado por Discord Inc. Discord © Discord Inc.',
    },
  },
  {
    slug: 'cali-game-jam',
    title: 'Cali Game Jam & Play for Change',
    categoryLabel: 'Game Jam · Arte 2D & Narrativa',
    categories: ['videojuegos', '3d-arte'],
    status: 'COMPLETADO',
    year: '2024–2025',
    platform: 'PC · Equipos Ágiles',
    role: 'Arte 2D, dirección visual, narrativa y apoyo en mecánicas',
    stack: 'Arte 2D · Narrativa · Diseño de Mecánicas · Metodologías Ágiles',
    shortDesc: 'Dos veces 1.er puesto en Creatividad (Bugs A Light y El Cerro Invertido) y sprint binacional USB × UVM.',
    verifiedMetric: '2× 1.er puesto Creatividad (Word Games) · 3.º y 5.º tabla general',
    tags: ['Premio Creatividad ×2', 'Arte 2D', 'Equipo Ágil'],
    coverImage: assetUrl('images/projects/gamejam-award.webp'),
    coverAlt: 'Fotografía real de Bugs A Light en Cali Game Jam con el premio de Creatividad',
    gallery: [
      {
        src: assetUrl('images/projects/gamejam-award.webp'),
        alt: 'Laptop mostrando Bugs A Light junto al premio Creatividad en Cali Game Jam',
        caption: 'Evidencia real en sitio: portada de Bugs A Light y premio oficial Creatividad (Word Games).',
      },
      {
        src: assetUrl('images/gallery/bugs-a-light-monitor.webp'),
        alt: 'Monitor en Cali Game Jam exhibiendo el arte principal de Bugs A Light',
        caption: 'Exhibición del juego durante la jornada de evaluación en Cali Game Jam.',
      },
      {
        src: assetUrl('images/projects/gamejam-trophy-card.webp'),
        alt: 'Tarjeta oficial del premio Creatividad By Word Games',
        caption: 'Reconocimiento oficial: Cali Game Jam — Creatividad By Word Games.',
      },
      {
        src: assetUrl('images/projects/gamejam-team.webp'),
        alt: 'Jhon Didier Urbano con su equipo multidisciplinario en la premiación',
        caption: 'Trabajo multidisciplinario en equipo durante la premiación (abril 2025).',
      },
    ],
    repoUrl: 'https://github.com/GrilloChefcitoDev/Game-Jam',
    details: {
      challenge:
        'Crear videojuegos memorables bajo presión de 48 horas (Game Jam) y 1 mes (Play for Change con UVM México).',
      solution:
        'Aporté dirección artística 2D, narrativa y diseño de mecánicas en estrecha coordinación con los programadores del equipo.',
      result:
        '1.er puesto en Creatividad en dos ediciones consecutivas (3.º y 5.º lugar general) y culminación de Play for Change 2025.',
      limitations:
        'Los ejecutables grupales no se encuentran respaldados en esta carpeta; se presenta con evidencia fotográfica real.',
    },
  },
  {
    slug: 'ben10-hand-tracking',
    title: 'Ben 10: Omnitrix Battle (Hand Tracking)',
    categoryLabel: 'Visión por Computador · Web 3D',
    categories: ['web-producto', 'videojuegos', '3d-arte'],
    status: 'COMPLETADO',
    year: '2026',
    platform: 'Web (Cámara + Teclado)',
    role: 'Tracking gestual MediaPipe, FSM, React Three Fiber y QA v12.1',
    stack: 'React 18 · MediaPipe HandLandmarker · Three.js / R3F · node --test',
    shortDesc: 'Juego web universitario controlado con gestos de mano en cámara real, modelo 3D GLB y 5 jefes.',
    verifiedMetric: '13/13 pruebas unitarias pasando · 6 gestos con histéresis · Modelo 3D animado',
    tags: ['MediaPipe CV', 'Three.js', '13 Tests OK'],
    coverImage: assetUrl('images/projects/ben10-aliens-grid.webp'),
    coverAlt: 'Catálogo de transformaciones del proyecto Ben 10 Hand Tracking',
    gallery: [
      {
        src: assetUrl('images/projects/ben10-aliens-grid.webp'),
        alt: 'Grilla visual de transformaciones del juego Ben 10 Hand Tracking',
        caption: 'Catálogo de transformaciones controlado por gestos en tiempo real o teclado.',
      },
    ],
    model3dId: 'ben10-omnitrix',
    liveUrl: 'https://ben10-omnitrix-battle.vercel.app',
    liveLabel: 'Demo en vivo',
    details: {
      challenge:
        'Evitar falsos disparos por ruido de cámara y asegurar accesibilidad total para usuarios sin webcam.',
      solution:
        'Máquina de estados finitos con histéresis y rearme neutral, Laboratorio de Gestos interactivo, soporte 100 % teclado y modelo 3D animado.',
      result:
        '13 de 13 pruebas unitarias aprobadas (0 fallos en 396 ms) validando estabilidad gestual e integridad del modelo .glb.',
      limitations:
        'Proyecto universitario no comercial que requiere contexto seguro HTTPS/localhost para la cámara.',
      ipNotice: 'Proyecto académico USB Cali sin fines comerciales. Ben 10 © Cartoon Network.',
    },
  },
  {
    slug: 'ben10-minecraft-mod',
    title: 'Ben 10: Omnitrix Mod (Minecraft Fabric)',
    categoryLabel: 'Modding Java · Voxel 3D',
    categories: ['videojuegos', '3d-arte'],
    status: 'FUNCIONAL / MEJORABLE',
    year: '2026',
    platform: 'PC (Fabric 1.20.1 · Build v1.2.0)',
    role: 'Arquitectura del mod, 18 aliens, 7 pantallas GUI y pipeline de 27 modelos GeckoLib',
    stack: 'Java 17 · Fabric 1.20.1 · GeckoLib 4.8.6 · Trinkets 3.7.2',
    shortDesc: 'Build v1.2.0 con 18 aliens, 7 pantallas GUI, Failsafe, escáner ADN y 27 modelos voxel texturizados.',
    verifiedMetric: '119 clases Java (172 .class) · 18 aliens · 27 modelos .geo.json · 69 texturas · 47 sonidos .ogg',
    tags: ['Java 17 / Fabric', 'GeckoLib 3D', '18 Aliens · 7 GUI'],
    coverImage: assetUrl('images/projects/minecraft-mod-preview.webp'),
    coverAlt: 'Render 3D real con texturas UV originales extraídas de ben10-omnitrix-fabric-1.20.1.jar mostrando Heatblast, Four Arms, Diamondhead, XLR8, Omnitrix Clásico y Ultimatrix',
    gallery: [
      {
        src: assetUrl('images/projects/minecraft-mod-preview.webp'),
        alt: 'Modelos 3D texturizados de Heatblast, Four Arms, Diamondhead, XLR8, Omnitrix Clásico, Ultimatrix e ítems reales del JAR',
        caption: 'Render 3D real generado directamente con los modelos .geo.json y texturas UV .png extraídas de ben10-omnitrix-fabric-1.20.1.jar (v1.2.0).',
      },
    ],
    details: {
      challenge:
        'Integrar transformaciones jugables, ranura permanente en muñeca (Trinkets), progresión de relojes, NPCs, estructuras de mundo y 7 pantallas GUI dentro de Fabric 1.20.1.',
      solution:
        'Arquitectura modular de 30 paquetes Java (119 clases principales / 172 .class), 18 alienígenas con habilidades en servidor, Failsafe, escáner de ADN con 6 viales, 5 estructuras de mundo, 4 NPCs, 47/47 sonidos .ogg y localización en 8 idiomas (658 claves cada uno).',
      result:
        'Build compilado v1.2.0 verificado a nivel de bytecode (javap JDK 17) junto a sus dependencias exactas de Fabric, GeckoLib y Trinkets.',
      limitations:
        'Estado real en desarrollo: la variante Omniverse figura como bloqueada/pendiente en survival, no hay recetas JSON estándar (usa estructuras/loot/Mesa de Edición), falta completar el campo authors en fabric.mod.json y aún no hay capturas in-game ni código fuente Gradle respaldado en esta carpeta.',
      ipNotice: 'Fan-project comunitario no comercial (MIT). Ben 10 © Cartoon Network; Minecraft © Mojang AB.',
    },
  },
];
