import { assetUrl } from '../utils/assetPath';
export type JourneyDiscipline = 'todos' | 'narrativa-marca' | 'cultura-comunidad' | 'sistemas-juegos';

export interface JourneyMilestone {
  id: string;
  period: string;
  badge: string;
  title: string;
  organization: string;
  discipline: Exclude<JourneyDiscipline, 'todos'>;
  summary: string;
  honestScope: string;
  transferableValue: string[];
  image?: string;
  imageAlt?: string;
  imageFit?: 'cover' | 'contain';
  videoSrc?: string;
  videoPoster?: string;
  quote?: {
    label: string;
    text: string;
  };
}

export const JOURNEY_FILTERS: { id: JourneyDiscipline; label: string }[] = [
  { id: 'todos', label: 'Toda la trayectoria' },
  { id: 'narrativa-marca', label: 'Narrativa & Marca' },
  { id: 'cultura-comunidad', label: 'Cultura & Formación' },
  { id: 'sistemas-juegos', label: 'Game Design & Sistemas' },
];

export const CREATIVE_JOURNEY: JourneyMilestone[] = [
  {
    id: 'entrevinetas-2023',
    period: 'Sep – Oct 2023',
    badge: 'FORMACIÓN GRÁFICA',
    title: 'Entre Viñetas («de todas formas») — Cómic y Bases de Risografía',
    organization: 'Fundación Entreviñetas · Buenaventura (apoyo Embajada de Francia)',
    discipline: 'cultura-comunidad',
    summary:
      'Formé parte del primer grupo juvenil de la fundación en Buenaventura capacitado durante tres semanas en narrativa gráfica, cómic, edición comunitaria y principios de impresión risográfica.',
    honestScope:
      'Experiencia formativa introductoria: conservo las bases conceptuales y técnicas de producción gráfica, sin presentarme como operador avanzado de risografía.',
    transferableValue: ['Edición comunitaria', 'Narrativa gráfica', 'Trabajo cooperativo'],
    image: assetUrl('images/experiences/entrevinetas-risografia.webp'),
    imageAlt: 'Afiche oficial de la residencia Entre Viñetas de todas formas en Buenaventura',
    imageFit: 'contain',
  },
  {
    id: 'plumasia-2025',
    period: 'Mar 2025',
    badge: 'EVOLUCIÓN DE MARCA & UX',
    title: 'Plumasia Stories — Del concepto inicial al rediseño en cuaderno',
    organization: 'Iniciativa editorial independiente (separada de Grillos Studios)',
    discipline: 'narrativa-marca',
    summary:
      'Exploración de marca y arquitectura web/móvil para una plataforma de lectura y editorial independiente. Descarté un primer logotipo exploratorio y rediseñé a mano una identidad propia de pluma junto a wireframes completos.',
    honestScope:
      'Concepto de marca y wireframing UX en etapa de diseño; se presenta como caso honesto de criterio visual e iteración.',
    transferableValue: ['Iteración de marca', 'Wireframing UX', 'Criterio editorial'],
    image: assetUrl('images/experiences/plumasia-evolucion.webp'),
    imageAlt: 'Evolución real de Plumasia Stories: primer concepto frente a rediseño manual en cuaderno',
    imageFit: 'contain',
  },
  {
    id: 'microrelato-usb',
    period: '2025 · Antología digital',
    badge: 'PUBLICACIÓN COLECTIVA',
    title: 'Concurso de Microrrelatos USB Cali — «Pasantía en delirio»',
    organization: 'Universidad de San Buenaventura Cali (obra colectiva institucional)',
    discipline: 'narrativa-marca',
    summary:
      'Participé entre ~80–90 relatos estudiantiles y compartí poesía en la jornada cultural presencial. Mi microrrelato «Pasantía en delirio» fue seleccionado y publicado en el libro digital colectivo de la universidad.',
    honestScope:
      'Selección y publicación en antología colectiva (no premio top-3); único texto de mi autoría dentro de la compilación.',
    transferableValue: ['Escritura creativa', 'Narrativa breve', 'Expresión escénica'],
    image: assetUrl('images/experiences/microrelato-pasantia.webp'),
    imageAlt: 'Captura real del libro digital colectivo mostrando Pasantía en delirios por Jhon Didier Urbano Hernández',
    imageFit: 'contain',
    quote: {
      label: 'Extracto publicado — «Pasantía en delirio»',
      text: '«Pienso que es como un peón en ajedrez, el cual se queda bloqueado, mirando una batalla campal en la que no hay paso debido a alguna pieza... el único camino por seguir es avanzar.»',
    },
  },
  {
    id: 'palenko-banda',
    period: 'Etapa universitaria breve',
    badge: 'EXPERIENCIA MUSICAL & CULTURA',
    title: 'Palenko (Folclor Colombiano) & Banda Universitaria',
    organization: 'Agrupaciones culturales USB Cali · Percusión (redoblante)',
    discipline: 'cultura-comunidad',
    summary:
      'Participé durante una etapa breve tocando el redoblante en Palenko —agrupación de música folclórica del Pacífico y colombiana— y acompañando eventos de la banda universitaria de pop, rock y jazz.',
    honestScope:
      'Etapa artística breve y ya concluida (no integrante activo ni músico profesional). Aporta evidencia real de ritmo, escucha colectiva y disciplina en escenario.',
    transferableValue: ['Trabajo en equipo', 'Ritmo y escucha', 'Versatilidad cultural'],
    videoSrc: assetUrl('videos/palenko-clip.mp4'),
    videoPoster: assetUrl('images/experiences/palenko-redoblante.webp'),
  },
  {
    id: 'playforchange-2025',
    period: 'Ago – Oct 2025',
    badge: 'BOOTCAMP INTERNACIONAL',
    title: 'PlayForChange — Sprint Binacional de Videojuegos',
    organization: 'USB Cali × Universidad del Valle de México (UVM)',
    discipline: 'sistemas-juegos',
    summary:
      'Colaboración multidisciplinaria internacional orientada a diseñar y prototipar una experiencia interactiva con propósito social bajo dinámicas ágiles junto a estudiantes y mentores de Colombia y México.',
    honestScope:
      'Participación acreditada en formación y documentación previa; capturas del entregable grupal pendientes de respaldo en esta carpeta.',
    transferableValue: ['Equipos remotos', 'Metodologías ágiles', 'Diseño con propósito'],
  },
  {
    id: 'serious-games-2026',
    period: '2026',
    badge: 'GAME DESIGN & SISTEMAS',
    title: 'Pregúntale a Pepe, Blah Blah Run & Turismo Mundial',
    organization: 'Diseño narrativo, balanceo de cartas y arquitectura backend USB Cali',
    discipline: 'sistemas-juegos',
    summary:
      'Dossier narrativo y storyboard de 12 viñetas para videojuego educativo de prevención (Bomberos Cali), hoja de balanceo de 11 mecánicas de cartas para Blah Blah Run y arquitectura REST Node.js/Express/Sequelize/MySQL/JWT.',
    honestScope:
      'Documentos de diseño verificables (GDD, storyboard, Excel de balanceo y arquitectura SQL/API); proyectos académicos en fase de concepto/prototipo.',
    transferableValue: ['GDD & Storyboard', 'Balanceo de sistemas', 'SQL & API REST'],
    image: assetUrl('images/experiences/mapa-mental-videojuegos.webp'),
    imageAlt: 'Mapa mental manuscrito sobre videojuegos y su impacto estructurado en tres capítulos',
    imageFit: 'contain',
  },
  {
    id: 'formacion-inicial-dibujo',
    period: 'Etapa preuniversitaria',
    badge: 'BASE FORMATIVA',
    title: 'Cursos iniciales de dibujo e ilustración (Archivo de evolución)',
    organization: 'Formación previa a Ingeniería Multimedia',
    discipline: 'cultura-comunidad',
    summary:
      'Primeros talleres y prácticas tradicionales de lápiz, tinta y composición previos al ingreso universitario. Sembraron la curiosidad visual que hoy canalizo hacia dirección de arte, pixel art, 3D y UI.',
    honestScope:
      'Formación introductoria de base: se conserva con transparencia como punto de partida en el archivo de proceso, no como ilustración avanzada.',
    transferableValue: ['Fundamentos visuales', 'Curiosidad creativa', 'Evolución continua'],
    image: assetUrl('images/projects/art-sketch-character.webp'),
    imageAlt: 'Boceto tradicional de personaje en cuaderno como parte del archivo de evolución visual',
    imageFit: 'contain',
  },
];
