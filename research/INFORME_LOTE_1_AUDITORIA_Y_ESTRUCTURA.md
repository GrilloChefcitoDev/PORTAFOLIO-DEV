# INFORME LOTE 1 — Auditoría Integral y Reestructuración para GitHub (`Grillos Studios`)

**Fecha:** 29 de diciembre de 2026  
**Carpeta limpia preparada para GitHub:** `c:\Users\jeiro\Documents\Portafolio\grillos-studios-portfolio\`  
**Respaldos preservados intactos:** todos los `52` archivos originales en `c:\Users\jeiro\Documents\Portafolio\` y la versión previa completa en `c:\Users\jeiro\Documents\Portafolio\portfolio-next\`.  
**Estado de fase:** **LOTE 1 completado. Sin cambios visuales, sin tocar el minijuego y sin publicar en GitHub hasta tu aprobación.**

---

## 1. Carpeta raíz única preparada para GitHub

Se consolidó una única carpeta autocontenida y lista para convertirse en repositorio independiente en:
`c:\Users\jeiro\Documents\Portafolio\grillos-studios-portfolio\`

- **Peso total limpio (sin `node_modules` ni `dist`):** **~17.3 MB** (vs. >10.2 GB de archivos brutos en la carpeta padre).
- **Compatibilidad GitHub Pages resuelta sin rediseño visual:**
  - `vite.config.ts` configurado con `base: './'`.
  - Nuevo helper `src/utils/assetPath.ts` (`assetUrl()`) aplicado a todas las rutas de `public/` (`images`, `models`, `audio`, `videos`, `cv`, `brand`) y rutas relativas en `index.html`.
  - Workflow automático `.github/workflows/deploy-pages.yml` creado (sin credenciales ni publicación ejecutada).
  - `.gitignore` revisado para excluir `node_modules/`, `dist/`, `.vite/`, `.env*`, respaldos y archivos de sistema.

---

## 2. Inventario y clasificación completa de la carpeta `Portafolio`

| Elemento / Grupo en `c:\Users\jeiro\Documents\Portafolio` | Clasificación | Estado / Evidencia | Destino en `grillos-studios-portfolio` |
|---|---|---|---|
| Código React/TS/Vite (`src/`, `index.html`, `package.json`, `vite.config.ts`, `tsconfig.json`) | **Esencial para que el sitio funcione** | Build verificado sin errores (`tsc` + `vite build`) | Incluido y adaptado para GitHub Pages (`base: './'`) |
| Logos oficiales de Grillos Studios (`original-reference/grillos-banner-original.png`, `grillos-emblem-original.png` + 5 SVGs vectoriales) | **Contenido público + Fuente editable** | Conservados exactamente desde tus logos reales | `src/assets/brand/`, `public/brand/` y `assets-source/design/brand-grillos-studios/` |
| Activos web optimizados (`public/images/`, `public/models/`, `public/audio/`, `public/videos/`, `public/cv/`) | **Contenido público del portafolio** | 48 activos reales verificados (`0` imágenes IA) | Incluidos; 5 copias huérfanas sin uso eliminadas de `public/` |
| **NUEVO: `Flextech-7.0-Windows.zip` (`40.25 MB`, `28/12/2026`)** | **Fuente externa / Nuevo proyecto detectado** | Prototipo de escritorio Windows + Node.js (`discord-server-studio v7.0.0`) con instalador/launcher C#, panel OAuth2 Discord, planificador IA local/OpenAI, estudio de stickers/emojis y copias de seguridad. **Incluye `runtime/node.exe` (97 MB descomprimido).** | **NO subido como ZIP al repo.** Evaluado como **prototipo en desarrollo (no lanzado)**; recomendado integrar su tarjeta/evidencia visual (`icon.png` + capturas limpias de interfaz) en el **LOTE 2** si apruebas. |
| `Steven10-fabric-1.20.1.zip` (`4.5 MB`) | **Fuente / Build de proyecto** | Build compilado `ben10-omnitrix-fabric-1.20.1.jar` (`v1.2.0`) + dependencias | Auditado a nivel de bytecode en `research/AUDITORIA_MOD_MINECRAFT.md`; ZIP binario excluido del repo web |
| `Demo EmoShiftTravel.zip`, `Chestgoal-main.zip`, `Dexorium-main.zip`, `Ben-10-hand-tracking-main.zip` | **Fuentes de proyectos separados** | Ya poseen repositorios/demos propias en GitHub/Vercel/itch.io | Excluidos del repo del portafolio (enlazados por URL pública verificada) |
| `Versiones.zip` (`6.08 GB`), `PORTAFOLIO.zip` (`2.72 GB`), `personal-portfolio (2).zip` (`318 MB`) | **Archivo histórico / Versiones antiguas / Duplicados** | Contienen respaldos antiguos, `node_modules` empaquetados y GIFs/MP4 de terceros (FNAF/hashes) | **Excluidos completamente** (conservados intactos en raíz como archivo histórico local) |
| `IMG_7964.MOV` (`968 MB`), `34d2c1ea...mp4` (`61.8 MB`), `copy_8A7D...mov` (`40.5 MB`) | **Brutos audiovisuales** | Ya transcodificados a copia web `public/videos/palenko-clip.mp4` (`3.82 MB`) + póster real | Originales conservados en raíz; solo la copia web optimizada entra al repo |
| `Informe_Microrelato_*.pdf`, `informacion_convocatoria_dtf_entrevinetas.pdf`, `img-dV6Pb2...png`, `IMG20250324*.jpg`, `Proyecto Bomberos Game.docx`, `Preguntale_a_Pepe_*.docx`, `Ajuste de Cartas*.xlsx`, `Explicación del Proyecto Turismo Mundial.pdf`, `Causita Estudiantes Table.docx.pdf` | **Material de experiencias / Fuentes** | Evidencia real ya procesada a WebP y documentada en `src/data/experiences.ts` | Documentos originales conservados en raíz; evidencias web optimizadas en `public/images/experiences/` |
| `cv-jhon-didier-urbano.pdf`, `Hojadevida2.pdf`, `Profile.pdf`, `Certificado de Antecedentes*.pdf` (en `PORTAFOLIO.zip`), `2D C6A 2026-1 - PARCIAL 1.docx` | **Privado / Sensible / Obsoleto — NO publicar** | Contienen cédula, dirección exacta, fecha de nacimiento, expectativa salarial, código estudiantil o datos desactualizados (5.º sem.) | **Excluidos**; reemplazados por los 4 CVs limpios ATS en `resume/` y `public/cv/` |
| `Gemini_Generated_Image_*.jpg` (`3` archivos), `31d7b7bb...jpg`, `Los pibes Quamtum2.png`, `Sin título-1.png`, `0856b25875ae613d.png`, `Parcial 2 Juego Cartas.zip` | **Descartados / IA / Referencia terceros / Proceso menor** | Prohibición estricta de imágenes IA o material de terceros sin licencia | **Excluidos del repositorio público** |
| `portfolio-next/` y `portfolio-next/_backup_v2/` | **Versión anterior / Respaldo** | Respaldo íntegro previo al Lote 1 | Conservados fuera de `grillos-studios-portfolio/` |
| `.git/` en la raíz de `c:\Users\jeiro\Documents\Portafolio\` | **Repositorio padre mal acotado** | Apunta a `Portafolio.git` mezclando ZIPs de 6 GB, videos de 1 GB y archivos privados | **No se tocó**; se recomienda publicar únicamente la carpeta limpia `grillos-studios-portfolio/` |

---

## 3. Archivos excluidos del repositorio limpio y motivo

1. **Dependencias y builds regenerables (`.gitignore`):** `node_modules/`, `dist/`, `.vite/`, logs, `.env*`.
2. **Archivos gigantes y respaldos históricos (>10 GB):** `Versiones.zip`, `PORTAFOLIO.zip`, `personal-portfolio (2).zip`, `IMG_7964.MOV`, `Flextech-7.0-Windows.zip` (incluye `node.exe` de 97 MB).
3. **Duplicado interno eliminado en la copia limpia:** `assets-source/audio/ambient-grillos-original.mp3` (`3.68 MB`, idéntico byte a byte a `public/audio/ambient-grillos.mp3`) y **5 archivos huérfanos sin uso en `public/`** (`brand-monogram.svg`, `grillo-emblem-pixel.png`, `art-characters-vector.webp`, `art-wireframe-pluma.webp`, `sketch-dragon-ink.webp`).
4. **Datos privados y material de terceros:** CVs viejos con cédula/dirección, certificados judiciales, fotos de compañeros, GIFs de terceros y las 3 imágenes `Gemini_Generated_Image_*`.

---

## 4. Evaluación como reclutador y proyectos recomendados (Lote 2)

| Proyecto / Experiencia | Qué demuestra a una empresa | Estado real verificado | Recomendación de ubicación |
|---|---|---|---|
| **EMO-SHIFT TRAVEL** | Dirección creativa, motor Canvas 2D modular (56 módulos), pixel art, demo jugable real en itch.io y 13+ iteraciones | `EN DESARROLLO` (Demo jugable) | **Portada / Destacado #1** |
| **Striker's Gambit (Chestgoal Gambit)** | TypeScript, React 19, Three.js 3D, arquitectura Express/Firestore y juego publicado en itch.io | `FUNCIONAL / MEJORABLE` | **Portada / Destacado #2** |
| **DEXORIUM (v4.21)** | Full-Stack tiempo real (React + Node WebSockets), pruebas unitarias (`58/58`) y fallback offline | `COMPLETADO` (Educativo) | **Portada / Destacado #3** |
| **Flextech 7.0 (NUEVO)** | Ingeniería de software multiplataforma (Node.js + C# Launcher/Updater + OAuth2 Discord + seguridad local DPAPI + UX de configuración) — **abre puertas fuera de videojuegos** | **`PROTOTIPO EN DESARROLLO`** *(no lanzado al mercado)* | **Recomendado añadir en LOTE 2** como proyecto destacado de *Software & Producto* o tarjeta principal en *Web & Producto*, dejando explícito que es **prototipo en desarrollo no lanzado** |
| **Ben 10: Omnitrix Battle (Hand Tracking)** | Visión por computador (MediaPipe), React Three Fiber, FSM y testing (`13/13`) | `COMPLETADO` (Académico) | **Destacado** |
| **Cali Game Jam & PlayForChange** | Creatividad validada externamente (2× 1.er puesto Creatividad) y trabajo ágil internacional | `COMPLETADO` | **Destacado** |
| **Ben 10: Omnitrix Mod (Minecraft Fabric)** | Java 17, arquitectura modular (119 clases), 18 aliens, 7 pantallas GUI, 27 modelos GeckoLib | **`FUNCIONAL / EN DESARROLLO`** (`v1.2.0`, corregido desde `COMPLETADO`) | **Destacado (con nueva imagen en LOTE 2)** o sección técnica si priorizas *Flextech* en portada |
| **Trayectoria Creativa** *(Entre Viñetas, Plumasia, Microrrelato «Pasantía en delirio», Palenko, Serious Games)* | Versatilidad, criterio de marca, narrativa publicada y trabajo en equipo | Verificado con notas honestas de alcance | **Sección secundaria (Línea de tiempo)** |

---

## 5. Auditoría del minijuego actual (diagnóstico para LOTE 2 — sin modificar aún)

Se revisó `src/components/GrilloArcadeGame.tsx` para dejar claras las correcciones pendientes del **LOTE 2**:
- **Instrucciones incompletas/confusas hoy:** la barra muestra solo `Espacio / Clic = Saltar · Shift / E = Cambiar pulso`, sin explicar visualmente **qué hacen los bloques blancos vs. los portales verdes `L` y azules `C`**, ni que al tocar un portal del mismo color ganas combo (`+45×combo`) y al tocar uno de color distinto pierdes al instante, ni cómo saltar doble (`×2`).
- **Mejoras planificadas para LOTE 2:** guía visual interactiva clara antes de iniciar (leyenda de bloques/portales/tokens), mejor respuesta táctil (botón dedicado visible en móvil para salto y pulso sin solapar), ajuste de curva de dificultad, feedback visual de escudo/combo y estados claros de inicio/pausa/fin.

---

## 6. Riesgos para publicación y datos por confirmar

1. **Archivos >1 MB en el repo limpio:** `palenko-clip.mp4` (`3.82 MB`), `ambient-grillos.mp3` (`3.68 MB`), `grillos-banner-original.png` (`1.93 MB`), `grillos-emblem-original.png` (`1.39 MB`), `emoshift-menu.mp3` (`1.22 MB`). Todos están muy por debajo del límite de GitHub (100 MB), pero conviene no subir los ZIPs de proyectos ni videos 4K.
2. **Propiedad intelectual (IP):** *DEXORIUM* (Pokémon) y *Ben 10* (Hand Tracking + Minecraft Mod) son proyectos académicos/fan-projects no comerciales — mantener siempre su aviso explícito de IP.
3. **Privacidad y secretos:** **0 secretos, 0 tokens, 0 rutas Windows locales y 0 CVs antiguos con PII** dentro de `grillos-studios-portfolio/`.
4. **Riesgo de repositorio padre `Portafolio/.git`:** Tu carpeta padre `c:\Users\jeiro\Documents\Portafolio` tiene un `.git` conectado a `Portafolio.git` que contiene ZIPs de 6 GB. **Nunca hagas `git add .` en la carpeta padre**; sube exclusivamente la carpeta limpia `grillos-studios-portfolio/`.
5. **Confirmaciones solicitadas antes del LOTE 2:**
   - ¿Confirmas qué **logo exacto** de Grillos Studios prefieres como principal en el sitio: el **sistema vectorial renovado** derivado de tus originales (`grillos-logo-horizontal-dark.svg` / `grillos-logo-compact.svg`) o mostrar directamente tus PNG originales (`grillos-banner-original.png` / `grillos-emblem-original.png`)?
   - ¿Para el **mod de Minecraft**, quieres subir 2–3 capturas reales dentro del juego o prefieres que en el LOTE 2 generemos un render 3D texturizado con las texturas UV reales del `.jar`?
   - ¿Deseas incluir **Flextech 7.0** (marcado estrictamente como *prototipo en desarrollo no lanzado*) dentro de los proyectos destacados en el LOTE 2?
   - ¿Confirmas si quieres usar `grillos-studios-portfolio` como nombre del repositorio en GitHub?
