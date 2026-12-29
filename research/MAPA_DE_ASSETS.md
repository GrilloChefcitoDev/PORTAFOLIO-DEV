# Mapa de Assets Reutilizables y Recursos Generados

**Fecha:** 24 de diciembre de 2026  
**Regla aplicada:** Los archivos originales en `c:\Users\jeiro\Documents\Portafolio` no fueron movidos ni modificados. Únicamente los recursos seleccionados y optimizados para web se copiaron a `portfolio-next/public/` y las fuentes editables creadas para el portafolio viven en `portfolio-next/assets-source/`.

---

## 1. Assets reales reutilizados de proyectos auditados

| Recurso en `portfolio-next/public/` | Origen exacto verificado | Proyecto asociado | Optimización aplicada |
|---|---|---|---|
| `images/projects/emoshift-crest.webp` | `Demo EmoShiftTravel.zip::htlm servers/assets/logos/logo-512.png` | EMO-SHIFT TRAVEL | Conversión a WebP optimizado |
| `images/projects/emoshift-sheet.webp` | `PORTAFOLIO.zip::Que es.pdf` (renderizado) + composición retratos de Nara (`assets/portraits/nara_*.png`) | EMO-SHIFT TRAVEL | Sprite showcase + WebP ligero |
| `images/projects/emoshift-portraits.webp` | `Demo EmoShiftTravel.zip::htlm servers/assets/portraits/nara_*.png` (8 emociones) | EMO-SHIFT TRAVEL | Grilla pixel-art nítida (nearest-neighbor) |
| `images/projects/dexorium-logo.webp` | `PORTAFOLIO.zip::projects/dexorium.png` | DEXORIUM | Conversión a WebP |
| `images/projects/dexorium-brand-evolution.webp` | `PORTAFOLIO.zip::.../Logos_Dexorium/V1/Prototipo.jpg`, `V2/Logo 1.jpg`, `V3/Logo 2.jpg` | DEXORIUM | Comparativa V1 → V2 → V3 optimizada |
| `images/projects/chestgoal-cover.webp` | `Chestgoal-main.zip::public/assets/aistudio/55ba4b8f-600c-4a10-9dcd-dc4a5994ce88_c79eb0b4.png` | Striker's Gambit / Chestgoal | Redimensionado + WebP |
| `images/projects/ben10-aliens-grid.webp` | `Ben-10-hand-tracking-main.zip::public/aliens/*` + `omnitrix-symbol.png` | Ben 10 Hand Tracking | Composición curada + WebP |
| `images/projects/gamejam-award.webp` | `IMG-20250405-WA0170.jpeg` | Cali Game Jam (Bugs A Light) | Redimensionado 1280px + WebP |
| `images/projects/gamejam-team.webp` | `IMG-20250405-WA0189.jpg` | Cali Game Jam | Redimensionado 1280px + WebP |
| `images/projects/gamejam-trophy-card.webp` | `IMG-20250405-WA0193.jpg` | Cali Game Jam (Premio Creatividad) | Redimensionado + WebP |
| `images/projects/blender-ford-f100.webp` | `PORTAFOLIO.zip::.../CAMIONETA.zip::FordF100.png` | Blender 3D (Ford F-100) | Redimensionado + WebP |
| `images/projects/blender-pollo.webp` | `PORTAFOLIO.zip::.../CAMIONETA.zip::Pollo.png` | Blender 3D (Low-poly) | Redimensionado + WebP |
| `images/projects/concept-eco.webp`, `concept-tremor.webp`, `concept-zenit.webp` | `Gemini_Generated_Image_*.jpg` | Laboratorio — Conceptos de Mundos (con aviso IA) | Redimensionado + WebP |
| `images/projects/art-vector-colombia.webp` | `PORTAFOLIO.zip::projects/vectorial-optimized.jpg` | Laboratorio — Diseño Gráfico y Fotografía | Redimensionado + WebP |
| `images/projects/art-sketch-character.webp` | `IMG-20250912-WA0058.jpeg` | Laboratorio — Arte 2D / Sketchbook | Redimensionado + WebP |
| `images/projects/art-wireframe-pluma.webp` | `IMG20250324133917.jpg` | Laboratorio — Wireframing UI/UX | Redimensionado + WebP |
| `images/projects/art-characters-vector.webp` | `PORTAFOLIO.zip::projects/vector-character.jpg` | Laboratorio — Ilustración 2D | Redimensionado + WebP |
| `images/projects/minecraft-mod-preview.webp` | `Steven10-fabric-1.20.1.zip::ben10-omnitrix-fabric-1.20.1.jar` (render proyectado / diagrama técnico de modelos `.geo.json` reales) | Ben 10 Minecraft Fabric Mod | Visualización técnica fiel de geometría real del JAR |
| `images/profile/jhon-portrait.webp` | `PORTAFOLIO.zip::.../Fotos Fondo Blanco/WhatsApp Image 2026-06-05 at 2.45.45 PM.jpeg` | Sobre mí | Recorte limpio + corrección sutil de contraste + WebP |
| `images/profile/jhon-vr-event.webp` | `IMG-20251023-WA0134.jpg` | Sobre mí (contexto interactivo) | Redimensionado + WebP |
| `models/camioneta-f100.glb` | `PORTAFOLIO.zip::.../CAMIONETA.zip::CAMIONETA.glb` (306 KB) | Visor 3D interactivo — Blender | Archivo GLB optimizado original (20 mallas, 10 materiales) |
| `models/ben10-omnitrix.glb` | `Ben-10-hand-tracking-main.zip::public/models/ben10.glb` (980 KB) | Visor 3D interactivo — Ben 10 Hand Tracking | Archivo GLB original con animación |
| `audio/emoshift-menu.mp3` | `Demo EmoShiftTravel.zip::htlm servers/assets/musica/menu.mp3` (1.28 MB) | Muestra sonora manual (*EMO-SHIFT TRAVEL*) | Pista original del proyecto; carga diferida (`preload="none"`), solo reproducción manual |

---

## 2. Recursos originales creados específicamente para `portfolio-next`

| Recurso final (`public/`) | Archivo fuente editable (`assets-source/`) | Software compatible | Propósito en el portafolio |
|---|---|---|---|
| `icons/brand-monogram.svg` & `favicon.svg` | `assets-source/design/jduh-brand-system.svg` | Adobe Illustrator 2026 | Monograma editorial `JDUH // GRILLO`, favicon y retícula de identidad |
| `models/anden-cassette-voxel.glb` | `assets-source/3d/anden-cassette-voxel.bbmodel` | **Blockbench** | Artefacto 3D voxel original inspirado en el casete/emblema del *Andén Cero* y el taller creativo del portafolio (geometría de baja complejidad, listo para rotación interactiva 3D) |
| `images/sprites/grillo-emblem-pixel.png` | `assets-source/2d/grillo-emblem-pixel.svg` + `grillo-emblem-pixel.png` | **LibreSprite** / Illustrator | Emblema pixel-art original `32×32` (escalado nítido) para la insignia del Laboratorio y micro-firma interactiva |
| `docs/AUDIO_CREDITS_AND_ORIGIN.md` | `assets-source/audio/GOOGLE_FLOW_MUSIC_BRIEF.md` | **Google Flow Music** | Ficha sonora y prompts listos para generar el tema musical propio en Google Flow Music + documentación de excepción técnica para micro-SFX Web Audio |
