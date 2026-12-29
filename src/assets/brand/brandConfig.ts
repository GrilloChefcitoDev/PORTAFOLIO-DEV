import { assetUrl } from '../../utils/assetPath';
// Activos oficiales centralizados de Grillos Studios (100 % recursos reales + SVG vectoriales).
// Derivados directamente de los logotipos originales del estudio. CERO imágenes generadas por IA.

import logoHorizontal from './grillos-logo-horizontal.svg';
import logoHorizontalDark from './grillos-logo-horizontal-dark.svg';
import logoCompact from './grillos-logo-compact.svg';
import logoMonoDark from './grillos-logo-mono-dark.svg';
import logoMonoLight from './grillos-logo-mono-light.svg';

export const BRAND_ASSETS = {
  studioName: 'Grillos Studios',
  logoHorizontal,
  logoHorizontalDark,
  logoCompact,
  logoMonoDark,
  logoMonoLight,
  favicon: assetUrl('favicon.svg'),
  appleTouchIcon: assetUrl('brand/apple-touch-icon.png'),
  brandEvolutionBoard: assetUrl('brand/grillos-brand-evolution.webp'),
  originalBanner: assetUrl('brand/grillos-banner-original.webp'),
  originalEmblem: assetUrl('brand/grillos-emblem-original.webp'),
  // Fotografía real del creador (sin avatares generados por IA)
  creatorPhoto: assetUrl('images/profile/jhon-portrait.webp'),
  creatorVrPhoto: assetUrl('images/profile/jhon-vr-event.webp'),
  // Ilustración original hecha a mano en Clip Studio (Icongrillo2.clip)
  originalMascotArt: assetUrl('images/gallery/grillo-mascot-original.webp'),
} as const;
