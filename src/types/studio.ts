export type ProjectStatus =
  | 'COMPLETADO'
  | 'FUNCIONAL / MEJORABLE'
  | 'EN DESARROLLO'
  | 'PROTOTIPO'
  | 'EXPERIMENTO';

export type ProjectCategory = 'todos' | 'videojuegos' | 'web-producto' | '3d-arte';

export interface MediaAsset {
  src: string;
  alt: string;
  caption: string;
}

export interface PortfolioProject {
  slug: string;
  title: string;
  categoryLabel: string;
  categories: Exclude<ProjectCategory, 'todos'>[];
  status: ProjectStatus;
  year: string;
  platform: string;
  role: string;
  stack: string;
  shortDesc: string; // Máximo 2 líneas en tarjeta
  verifiedMetric: string;
  tags: string[];
  coverImage: string;
  coverAlt: string;
  gallery: MediaAsset[];
  playUrl?: string;
  playLabel?: string;
  liveUrl?: string;
  liveLabel?: string;
  repoUrl?: string;
  model3dId?: string;
  audioSampleId?: string;
  details: {
    challenge: string;
    solution: string;
    result: string;
    limitations: string;
    ipNotice?: string;
  };
}

export interface GalleryItem {
  id: string;
  title: string;
  category: 'juegos' | 'arte-marca' | '3d-foto';
  categoryLabel: string;
  src: string;
  alt: string;
  caption: string;
  wide?: boolean;
  fit?: 'cover' | 'contain';
}

export interface Model3DAsset {
  id: string;
  title: string;
  subtitle: string;
  file: string;
  sourceFile: string;
  originNote: string;
  status: ProjectStatus;
  stats: string;
  cameraPosition: [number, number, number];
  autoScale: number;
  accentColor: string;
  fallbackImage: string;
}
