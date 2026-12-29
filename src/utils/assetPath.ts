/**
 * Resuelve rutas de activos en `public/` de forma compatible tanto con dominios raíz
 * (Vercel / Netlify / local) como con subrutas de GitHub Pages (`usuario.github.io/repo/`).
 */
export function assetUrl(relativePath: string): string {
  const clean = relativePath.replace(/^\/+/, '');
  const base = import.meta.env.BASE_URL || './';
  return `${base.endsWith('/') ? base : `${base}/`}${clean}`;
}
