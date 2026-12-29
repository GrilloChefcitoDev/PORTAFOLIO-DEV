# Inventario General — Auditoría de Material del Portafolio

**Fecha de auditoría:** 24 de diciembre de 2026  
**Espacio de trabajo auditado:** `c:\Users\jeiro\Documents\Portafolio`  
**Documento rector:** `c:\Users\jeiro\Downloads\Prompt_Maestro_Portafolio_Antigravity.md`  
**Regla de preservación aplicada:** 100 % de los archivos originales permanecen intactos (solo lectura y verificación en copias temporales aisladas fuera del repositorio de origen).

> **Alcance verificado:** Esta auditoría cubre únicamente los archivos y paquetes comprimidos presentes en `c:\Users\jeiro\Documents\Portafolio`. No se inspeccionaron otras carpetas del computador (como `Escritorio`, `Descargas` salvo el prompt enlazado, u otros discos) porque no fueron añadidas al espacio de trabajo.

---

## 1. Resumen cuantitativo del material encontrado

| Tipo de recurso | Cantidad encontrada | Peso aproximado | Observaciones |
|---|---:|---:|---|
| Paquetes comprimidos raíz (`.zip`) | 7 | ~3.01 GB | Incluyen 14 ZIPs anidados y 1 `.jar` de Minecraft Fabric |
| Hojas de vida / Perfil profesional (`.pdf`) | 3 | 585 KB | `cv-jhon-didier-urbano.pdf`, `Hojadevida2.pdf`, `Profile.pdf` (LinkedIn) |
| Imágenes sueltas en raíz (`.jpg`, `.jpeg`, `.png`) | 25 | ~49.7 MB | Fotos Cali Game Jam, VR SENA, arte digital, bocetos, carteles conceptuales |
| Proyectos/piezas diferenciables identificados | 22 | — | Agrupados en 6 destacados (A), 7 laboratorio/complementarios (B/C) y 9 descartados/duplicados/privados (D) |

---

## 2. Listado completo de proyectos y conjuntos de archivos

| # | Proyecto / Conjunto | Ruta de origen | Disciplina principal | Motor / Stack / Herramientas | Fecha verificable | Estado | Prioridad |
|---|---|---|---|---|---|---|---|
| 1 | **EMO-SHIFT TRAVEL — El Andén Cero** | `Demo EmoShiftTravel.zip` + `PORTAFOLIO.zip::ONE PAGE EMO-SHIFT TRAVEL.docx` + `PORTAFOLIO.zip::Que es.pdf` | Videojuegos 2D · Narrativa · Pixel Art | HTML5 Canvas, JS modular (56 módulos), Node.js, pixel art, audio MP3 | Abr–Dic 2026 | `EN DESARROLLO` (Demo Beta jugable) | **A — Destacado** |
| 2 | **DEXORIUM (v4.21 Responsive / v3.16)** | `personal-portfolio (2).zip::DEXORIUM_v4.21_responsive_movil.zip` + `Dexorium-main.zip` + `PORTAFOLIO.zip::recursos-originales/diseno/logos/Logos_Dexorium/` | Web Full-Stack · Videojuego Multijugador | React 18, Vite 5, Node.js, WebSockets (`ws`), PokéAPI + offline fallback, `node --test` (58 tests) | Oct 2026 | `COMPLETADO` (Fan-project educativo) | **A — Destacado** |
| 3 | **Striker's Gambit / Chestgoal Gambit** | `Chestgoal-main.zip` | Videojuegos 3D Web · Full-Stack | React 19, TypeScript, Three.js, Tailwind v4, Express, WebSockets, Firebase/Firestore, Gemini API | Nov–Dic 2026 | `FUNCIONAL / MEJORABLE` | **A — Destacado** |
| 4 | **Ben 10: Omnitrix Battle (Hand Tracking)** | `Ben-10-hand-tracking-main.zip` | Tecnología Creativa (CV/HCI) · Videojuegos | React 18, Vite 5, MediaPipe HandLandmarker, Three.js (`@react-three/fiber`), `ben10.glb`, `node --test` (13 tests) | Nov 2026 | `COMPLETADO` (Proyecto universitario USB) | **A — Destacado** |
| 5 | **Ben 10: Omnitrix Mod (Minecraft Fabric 1.20.1)** | `Steven10-fabric-1.20.1.zip::ben10-omnitrix-fabric-1.20.1.jar` | Modding Videojuegos · Voxel 3D | Java 17, Fabric 1.20.1, GeckoLib 4.8.6 (27 modelos `.geo.json`, 24 animaciones), Trinkets 3.7.2 | Dic 2026 | `COMPLETADO` (Build `.jar` v1.2.0) | **A — Destacado** |
| 6 | **Cali Game Jam (Bugs A Light & El Cerro Invertido) + Play for Change** | `IMG-20250405-WA0170..0193.*`, `IMG20250405171132..48.jpg`, `Profile.pdf`, `cv-jhon-didier-urbano.pdf`, `Hojadevida2.pdf` | Game Jam · Arte 2D · Narrativa | Trabajo colaborativo ágil, arte 2D, diseño narrativo y mecánicas | Jun 2024 – Oct 2025 | `COMPLETADO` (Con reconocimiento documentado) | **A — Destacado** |
| 7 | **Camioneta Ford F-100 & Estudios 3D (Blender)** | `PORTAFOLIO.zip::recursos-originales/proyectos/blender/Blender/CAMIONETA.zip` + `692791a9-37e3-4d0b-aa36-49d6cfb936ca.jpg` | Modelado 3D | Blender (`.blend`), glTF/GLB (`CAMIONETA.glb`, 20 mallas, 10 materiales), renders PNG | Ago–Sep 2026 | `EXPERIMENTO` | **B — Complementario (Lab)** |
| 8 | **Galería de Tiro (Scripts Unity 6) & Prototipo Movement** | `PORTAFOLIO.zip::.../GaleriaTiro_Scripts_v2.zip` + `.../juegoDidier.zip` | Videojuegos 3D (Unity) | Unity 6, C# (8 scripts modulares, Input System, Rigidbody), build `Movement.exe` | Sep 2026 | `PROTOTIPO` | **B — Complementario (Lab)** |
| 9 | **Café de Gatos (Aplicación Web de Marca y Gestión)** | `personal-portfolio (2).zip::Cafe de gatos.zip` | Web · UI/UX · Producto | React 18, Tailwind CSS v4, Vite, `localStorage`, diseño responsive | Sep 2026 | `PROTOTIPO` | **B — Complementario (Lab)** |
| 10 | **Conceptos de Mundos: ECO · TREMOR · ZENIT & Banco de Ideas** | `Gemini_Generated_Image_*.jpg`, `PORTAFOLIO.zip::Banco de ideas para proyectos.docx`, `IMG20250324133734..3922.jpg` (`Pluma Stories`), `IMG20250228104221.jpg` | Narrativa · Game Design · Dirección Conceptual | Ideación conceptual, wireframes manuales, exploración visual asistida por IA | Feb 2025 – Sep 2026 | `CONCEPTO` | **B — Complementario (Lab)** |
| 11 | **Ilustración Digital, Arte Vectorial y Composición Visual** | `Los pibes Quamtum2.png`, `Sin título-1.png`, `image.png`, `IMG-20250912-WA0058.jpeg`, `IMG20250221080427.jpg`, `PORTAFOLIO.zip::recursos-originales/diseno/editables/*`, `projects/vectorial-optimized.jpg`, `projects/vector-character.jpg`, `Now.png` | Arte 2D · Diseño Gráfico | Adobe Illustrator (`.ai`), Krita (`.kra`), Clip Studio Paint (`.clip`), dibujo tradicional | Dic 2025 – Sep 2026 | `COMPLETADO` (Piezas individuales) | **B — Complementario (Lab)** |
| 12 | **Turismo Mundial (Base de Datos Relacional SQL + API)** | `PORTAFOLIO.zip::recursos-originales/documentos/Explicación del Proyecto Turismo Mundial.docx` | Backend / Bases de Datos | SQL (11 tablas, relaciones N:M), documentación de API JWT (`/api/auth/register`) | Jun 2026 | `CONCEPTO` / Documentación verificable (código SQL no adjunto) | **C — Archivo (Lab)** |
| 13 | **Animación 2D & Prácticas Audiovisuales** | `PORTAFOLIO.zip::recursos-originales/multimedia/videos/*` (`2D_P1_DGUBEN10...mp4`, `Submundos.mp4`, etc.) + `2D C18A 2026-1 - PARCIAL 3.docx` | Animación 2D · Audiovisual | Animación 2D académica (USB Cali), edición de video MP4 | Ene–Jun 2026 | `COMPLETADO` (Entregas académicas; videos pesados sin comprimir para web) | **C — Archivo (Lab)** |
| 14 | **Fotografía DSLR y Producto (Universidad)** | `PORTAFOLIO.zip::recursos-originales/fotografia/*` (251 archivos, ~2.2 GB, RAW `.CR2`/`.ARW` + JPG) + `Plantilla segundo parcial Jhon.docx` | Fotografía · Composición | Cámara DSLR Canon/Sony, composición comercial (camiseta Colombia, Pastelito Bimbo), profundidad de campo | Abr–Jun 2026 | `COMPLETADO` (Académico; contiene carpetas de compañeros) | **C — Archivo (solo muestra propia curada)** |
| 15 | **Portafolios Web Anteriores y Demos GitHub Pages (`Finn Saltarín`, `Chapita Club`)** | `personal-portfolio (2).zip::personal-portfolio.zip` + `portafoli.zip` | Evolución Web / Frontend | React, Vite, CSS Grid, animación scroll; referencias a `grillochefcito.github.io` | Ago–Oct 2026 | `PROTOTIPO` (Superado por `portfolio-next`) | **C — Referencia de evolución** |
| 16 | **Retratos personales y fotos de eventos (VR SENA)** | `IMG-20251023-WA0134..35.jpg` + `PORTAFOLIO.zip::.../Fotos Fondo Blanco/*` | Identidad / Sobre mí | Fotografía de retrato y evento tecnológico | Oct 2025 – Jun 2026 | `COMPLETADO` | **Uso en sección Sobre mí** |
| 17 | **Documentos de antecedentes legales** | `PORTAFOLIO.zip::recursos-originales/documentos/Certificado de Antecedentes Judiciales.pdf`, `Certificado_Procuraduria.pdf` | Privado / Legal | PDF oficial personal | Jun 2026 | `NO VERIFICABLE` para portafolio | **D — No publicar (PII sensible)** |
| 18 | **Hojas de vida anteriores** | `cv-jhon-didier-urbano.pdf`, `Hojadevida2.pdf`, `Profile.pdf`, `Hoja de Vida Ingeniero.pdf` | Perfil profesional | PDFs previos (con duplicados, erratas y datos sensibles como C.C. y dirección) | Mar–Jun 2026 | Desactualizado (5.º sem.) | **D — Reemplazado por `resume/`** |
| 19 | **Duplicados exactos detectados** | `Dexorium-main.zip` vs `DEXORIUM_v3.16_Vercel_responsive_dex.zip`; `Cafe de gatos.zip`, `juegoDidier.zip`, `GaleriaTiro_Scripts_v2.zip`, `personal-portfolio.zip`, `portafoli.zip` repetidos entre `PORTAFOLIO.zip` y `personal-portfolio (2).zip`; `31d7b7bb...jpg` (imagen de referencia de cómic de terceros) | Duplicados / Referencias | Varios | 2025–2026 | Duplicado / Referencia externa | **D — No publicar (conservado sin borrar)** |
| 20 | **Material fotográfico/documental de terceros (compañeros)** | `PORTAFOLIO.zip::.../Fotos Jhon Camilo Sevilla Morán/`, `Plantilla segundo parcial Camilo/Salome.docx` | Trabajo de terceros | Fotografía / DOCX | Abr–Jun 2026 | Propiedad de terceros | **D — No publicar** |
| 21 | **Plantilla académica vacía / guion de inglés** | `formato-presentacion-documentos-normas-ieee.doc`, `Script ENG VIII - 2784 - Natalia Arciniegas y Jhon Didier Urbano.docx` | Académico auxiliar | Word | May–Sep 2026 | Auxiliar académico | **D — No publicar** |
| 22 | **Carpetas de dependencias empaquetadas** | `node_modules/` dentro de `Cafe de gatos.zip`, `personal-portfolio.zip`, `portafoli.zip` | Generado | npm / pnpm | 2026 | Generado | **Excluido de análisis profundo** |

---

## 3. Verificación de herramientas del entorno

| Herramienta | Estado en el sistema | Observación práctica |
|---|---|---|
| Node.js / npm | **Disponible** (`v26.14.0` / `npm 11.21.3`) | Usado para verificación de tests (`node --test`), sintaxis (`node --check`) y build del portafolio |
| Python (`py`) / `uv` | **Disponible** (`Python 3.14.6`, `Pillow`, `Playwright`) | Usado para auditoría no destructiva, optimización de imágenes, generación de DOCX/PDF y QA automatizado |
| Chrome / Edge | **Disponible** | Usado vía Playwright para renderizado PDF limpio (ATS) y pruebas visuales en desktop, tablet y móvil |
| Blockbench | **Instalado localmente** (`AppData\Local\Programs\Blockbench\Blockbench.exe`) | Sin automatización GUI disponible para el agente; se entregan fuentes `.bbmodel` y `.glb` compatibles |
| LibreSprite | **Instalado localmente** (`Downloads\libresprite-development-windows-x86_64\libresprite.exe`) | Sin automatización GUI disponible; sprites pixel art se entregan optimizados y editables en PNG/SVG |
| Adobe Illustrator 2026 / Suite Adobe | **Instalado localmente** (`Program Files\Adobe\...`) | Sin automatización GUI disponible; identidad visual y vectores se entregan en `.svg` editables directamente en Illustrator |
| Google Flow Music | **Servicio web externo autenticado (`flowmusic.google`)** | Requiere inicio de sesión con cuenta Google del usuario; **no se simuló su uso ni se consumieron créditos**. Se entrega kit de prompts y briefing sonoro completo en `docs/AUDIO_CREDITS_AND_ORIGIN.md` y `assets-source/audio/` |
| Git CLI | **No encontrado en PATH** | No impide auditoría ni construcción local; se registra en `RIESGOS_Y_PENDIENTES.md` |
