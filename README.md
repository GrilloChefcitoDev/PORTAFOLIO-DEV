# **Grillos Studios** — Portafolio Profesional de Jhon Didier Urbano Hernández

Portafolio visual e interactivo de **Jhon Didier Urbano Hernández** (**Grillos Studios**), estudiante de **7.º semestre de Ingeniería Multimedia** en la Universidad de San Buenaventura Cali.

Construido con **React 19, TypeScript, Vite 6 y Three.js** (carga diferida) usando **100 % activos reales** de los proyectos (capturas WebGL y Canvas, pixel art original, modelos 3D `.glb`, video real optimizado, fotografía, ilustraciones y logotipos vectoriales — **cero imágenes generadas por IA**).

---

## Compatibilidad de publicación (100 % estático)

Este sitio es una SPA estática sin backend obligatorio: funciona de forma nativa en **GitHub Pages** (en `https://grillochefcitodev.github.io/PORTAFOLIO-DEV/` gracias a `base: './'` y `assetUrl()`), **Vercel** y **Netlify**.

- No requiere variables de entorno obligatorias ni claves API (`.env.example` es solo referencia futura).
- Incluye flujo listo de **GitHub Actions** en `.github/workflows/deploy-pages.yml`.

---

## Stack técnico

- **Frontend:** React 19, TypeScript 5.7, Vite 6.4
- **3D / Interacción:** Three.js 0.170 (lazy-loaded en visor `.glb`), HTML5 Canvas 2D (`Grillo Pulse`), Lucide React
- **Validación:** `scripts/validate-content.mjs` (verifica integridad de activos públicos y 0 imágenes IA) + `tsc --noEmit`

---

## Estructura del repositorio

```text
PORTAFOLIO-DEV/
├── .github/workflows/       # deploy-pages.yml (GitHub Actions para GitHub Pages)
├── public/
│   ├── audio/               # ambient-grillos.mp3, emoshift-menu.mp3
│   ├── brand/               # apple-touch-icon.png, grillos-banner/emblem/evolution
│   ├── cv/                  # 4 CVs PDF (1 página exacta · ATS)
│   ├── images/              # projects/, gallery/, experiences/, profile/
│   ├── models/              # camioneta-f100.glb, anden-cassette-voxel.glb, ben10-omnitrix.glb
│   ├── videos/              # palenko-clip.mp4 (3.82 MB H.264)
│   ├── favicon.svg
│   └── robots.txt
├── src/
│   ├── assets/brand/        # 5 SVGs oficiales de Grillos Studios + brandConfig.ts
│   ├── components/          # Navbar, HeroVisual, ProjectsShowcase, ProjectModal, VisualGallery,
│   │                        # ModelCanvas3D, CreativeJourney, GrilloArcadeGame, ProfileAndContact, AudioDock, Footer
│   ├── data/                # profile.ts, projects.ts, gallery.ts, experiences.ts
│   ├── styles/              # tokens.css, global.css
│   ├── types/               # studio.ts
│   └── utils/               # assetPath.ts, statusStyle.ts, useScrollReveal.ts
├── assets-source/           # Fuentes editables (.svg, .bbmodel, logos originales de referencia)
├── resume/                  # 4 PDFs + 4 DOCX editables + 4 HTML + diagnóstico
├── research/                # Auditorías, inventario Lote 1 y auditoría forense del mod Minecraft
├── docs/                    # Créditos de audio y reportes de QA
├── scripts/                 # validate-content.mjs
├── .env.example
├── .gitignore
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

---

## Comandos locales

```bash
npm install             # Instalar dependencias
npm run dev             # Servidor de desarrollo local
npm run check:content   # Validar activos reales y 0 imágenes IA
npm run typecheck       # Verificación estricta TypeScript
npm run build           # Compilación de producción en dist/
npm run preview         # Vista previa local en http://localhost:4173
```

---

## Despliegue en GitHub Pages o Vercel

### Opción A — GitHub Pages (automático con GitHub Actions)
1. En **GitHub Desktop**, abre este repositorio (`C:\Users\jeiro\Documents\PORTAFOLIO-DEV`) y haz clic en **Push origin** hacia `https://github.com/GrilloChefcitoDev/PORTAFOLIO-DEV`.
2. En GitHub abre el repositorio **PORTAFOLIO-DEV** → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
3. El workflow `.github/workflows/deploy-pages.yml` validará activos, compilará `dist/` y publicará tu sitio automáticamente en `https://grillochefcitodev.github.io/PORTAFOLIO-DEV/`.

### Opción B — Vercel (`grillo-studios`)
1. Importa el repositorio `PORTAFOLIO-DEV` en [Vercel](https://vercel.com/grillo-studios) con preset **Vite**.
2. `Build Command`: `npm run build` · `Output Directory`: `dist`.

---

## Enlaces del creador

- **GitHub:** [github.com/GrilloChefcitoDev](https://github.com/GrilloChefcitoDev)
- **itch.io:** [grillosstudio.itch.io](https://grillosstudio.itch.io/)
- **LinkedIn:** [Jhon Didier Urbano Hernández](https://www.linkedin.com/in/jhon-didier-urbano-hernandez-2447b439a/)
- **Vercel Studio:** [vercel.com/grillo-studios](https://vercel.com/grillo-studios)
