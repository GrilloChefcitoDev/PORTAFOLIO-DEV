# Auditoría Detallada de Proyectos

**Fecha:** 24 de diciembre de 2026  
**Metodología:** Inspección de código fuente, metadatos, pruebas automatizadas en copias aisladas (sin modificar originales), revisión visual de renders/capturas/sprites y verificación de documentación interna.

---

## 1. EMO-SHIFT TRAVEL — El Andén Cero

- **Origen:** `Demo EmoShiftTravel.zip` · `PORTAFOLIO.zip::ONE PAGE EMO-SHIFT TRAVEL.docx` · `PORTAFOLIO.zip::Que es.pdf`
- **Estado:** `EN DESARROLLO` (Demo Beta jugable de 3 niveles + 1 jefe) · **Prioridad:** `A — Destacado`
- **Propuesta / Fantasía central:** Videojuego 2D narrativo de plataformas, acción y puzles donde Nara recorre el *Andén Cero* cambiando entre cuatro estados emocionales (**Ira/Brasa, Calma/Marea, Miedo/Voltaje, Alegría/Brisa**) que modifican las reglas físicas del entorno y permiten combinaciones de *Resonancia Emocional*.
- **Tecnología verificada:** HTML5 Canvas (`960 × 540` lógico, tiles `28 × 28 px`, simulación fija `60 Hz`), JavaScript vanilla modular (56 módulos en `js/` + `server_beta.mjs`), 369 sprites PNG pixel art, 22 retratos de expresiones, 4 pistas MP3 originales (`menu.mp3`, `ira.mp3`, `boss.mp3`, `ending.mp3`), tipografía `Silkscreen` (SIL OFL 1.1).
- **Verificación técnica ejecutada:** `node --check` sobre los **57 archivos `.js`/`.mjs` → 57/57 aprobados sin errores de sintaxis**.
- **Fortalezas:** Propiedad intelectual 100 % original (*Grillo Studio*), dirección narrativa sólida, gran coherencia entre documento de diseño (`ONE PAGE`), estética pixel art y ejecución técnica real.
- **Limitaciones honestas:** La versión disponible es una Demo Beta (niveles L1–L3 + jefe *Eco Menor*); los niveles L4–L24, 6 niveles secretos, tienda, vestuario y cooperativo local pertenecen a la hoja de ruta de la versión completa y no deben presentarse como ya implementados.

---

## 2. DEXORIUM (v4.21 Responsive Móvil)

- **Origen:** `personal-portfolio (2).zip::DEXORIUM_v4.21_responsive_movil.zip` · `Dexorium-main.zip` · `PORTAFOLIO.zip::recursos-originales/diseno/logos/Logos_Dexorium/`
- **Estado:** `COMPLETADO` (Proyecto web funcional / Fan-project educativo) · **Prioridad:** `A — Destacado`
- **Propuesta:** Juego web multijugador táctico de combate por turnos estilo cartas Pokémon con modos 1v1, Dúos y Espectador, creación de equipos de 6 criaturas, transformaciones especiales (Mega, Dinamax, Gigamax, Teracristalización) y chat en tiempo real.
- **Tecnología verificada:** React 18, Vite 5, Node.js, WebSockets (`ws`), arquitectura cliente-servidor con validación autoritativa en servidor (`server/server.js`, 59 KB), 8 módulos de reglas compartidas (`shared/`), integración PokéAPI con catálogo offline de respaldo, 9 suites de pruebas (`tests/*.test.js`), configuración para Vercel y Render.
- **Verificación técnica ejecutada:** `node --test` en copia aislada → **58/58 pruebas unitarias aprobadas (0 fallos, 778 ms)** cubriendo objetivos de combate, barras de salud, fallback offline de PokéAPI, reglas de revancha, marcador de espectador y transformaciones.
- **Diferencia entre versiones:** Se comparó `Dexorium-main.zip` vs `DEXORIUM_v4.21_responsive_movil.zip`; difieren en 6 archivos (`index.html`, `favicon.svg`, `App.jsx`, `PokedexIntro.jsx`, `index.css`, `vite.config.js`), evidenciando iteración responsive real.
- **Fortalezas:** Demuestra ingeniería de software verificable (pruebas automatizadas, validación en servidor, resiliencia offline, documentación `GUIA_DEL_CODIGO.md`) y proceso de marca (evolución de logotipo V1 → V2 → V3).
- **Riesgos / Honestidad:** Usa propiedad intelectual de terceros (Pokémon) y algunos efectos de sonido tomados de videojuegos conocidos en `public/Musica/Punch/`. Debe exhibirse como proyecto educativo/fan-project no comercial sin redistribuir audios con copyright en el portafolio.

---

## 3. Striker's Gambit / Chestgoal Gambit

- **Origen:** `Chestgoal-main.zip`
- **Estado:** `FUNCIONAL / MEJORABLE` (Incluye compilación web estática lista en `github-release/chestgoal-gambit-web-itchio-ghpages.zip`) · **Prioridad:** `A — Destacado`
- **Propuesta:** Híbrido táctico 3D de ajedrez y fútbol donde los jugadores se desplazan en patrones de ajedrez sobre un estadio iluminado para construir jugadas de alta probabilidad de gol (xG).
- **Tecnología verificada:** React 19, TypeScript, Vite 8, Tailwind CSS v4, **Three.js** (`StadiumScene.ts`, `models.ts`, `pitchWear.ts`), Express + WebSockets (`server.ts`, 32 KB), Firebase/Firestore con reglas de seguridad documentadas (`firestore.rules` + `security_spec.md` con 12 vectores adversariales), integración servidor-side con `@google/genai` (`Broadcaster.ts`), script de empaquetado para itch.io (`scripts/package-itch.mjs`).
- **Fortalezas:** Concepto original muy memorable; arquitectura moderna en TypeScript; combina gráficos 3D, diseño sistémico (formaciones, analítica táctica, mapa de calor, disciplina/faltas) y conciencia de seguridad en backend.
- **Limitaciones honestas:** Las funciones online/IA requieren servidor Express + configuración de Firebase y clave `GEMINI_API_KEY`; la build estática empaquetada funciona de forma autónoma para juego local/cliente.

---

## 4. Ben 10: Omnitrix Battle (Hand Tracking)

- **Origen:** `Ben-10-hand-tracking-main.zip`
- **Estado:** `COMPLETADO` (v12.1 — Proyecto universitario USB Cali, uso educativo no comercial) · **Prioridad:** `A — Destacado`
- **Propuesta:** Juego web controlado en tiempo real con gestos de mano vía cámara web (girar dial con índice, transformar con pinza, golpe fuerte con puño, especial con señal V, defensa con palma abierta, esquiva lateral y pausa con pulgar abajo) más soporte completo de teclado y 5 combates contra jefes.
- **Tecnología verificada:** React 18, Vite 5, **MediaPipe Tasks Vision (`HandLandmarker`)**, Three.js + `@react-three/fiber` + `@react-three/drei`, modelo 3D `ben10.glb` (980 KB, 42 nodos, 1 animación), máquina de estados finitos de gestos (`gestureStateMachine.js`) con histéresis y rearme neutral, *GestureLab* interactivo, `node --test`.
- **Verificación técnica ejecutada:** `node --test` en copia aislada → **13/13 pruebas unitarias aprobadas (0 fallos, 396 ms)** incluyendo validación del header GLB y la máquina de estados de gestos.
- **Fortalezas:** Excelente pieza de interacción humano-computador (HCI), documentación clara de corrección de bugs (`v12.1`) y fallback completo por teclado para accesibilidad.
- **Riesgos / Honestidad:** IP de terceros (Ben 10 © Cartoon Network); claramente declarado en el propio `README.md` como proyecto educativo no comercial.

---

## 5. Ben 10: Omnitrix Mod (Minecraft 1.20.1 Fabric)

- **Origen:** `Steven10-fabric-1.20.1.zip::ben10-omnitrix-fabric-1.20.1.jar`
- **Estado:** `COMPLETADO` (Build compilado `.jar` v1.2.0 con dependencias Fabric/GeckoLib/Trinkets) · **Prioridad:** `A — Destacado`
- **Propuesta:** Mod de Minecraft 1.20.1 (Fabric) que integra el Omnitrix como ranura permanente de muñeca vía Trinkets, escáner de ADN, sistema Failsafe, progresión, mesa de edición, NPCs y transformaciones en más de 18 aliens con modelos y animaciones personalizadas.
- **Evidencia inspeccionada dentro del `.jar`:** **172 clases Java compiladas** organizadas en **30 paquetes** (`alien`, `block`, `client/gui`, `client/render`, `client/ui/*`, `dna`, `entity/npc`, `gameplay`, `network`, `omnitrix`, `progression`, `world`), **27 modelos 3D GeckoLib `.geo.json`** (19 aliens/formas, 4 NPCs, 4 variantes de Omnitrix: clásico, recalibrado, omniverse, ultimatrix), **24 archivos `.animation.json`**, **69 texturas PNG** y **6 archivos de idioma** (`en_us`, `es_es`, `es_ar`, `es_cl`, `es_ec`, etc.).
- **Fortalezas:** Demuestra manejo de pipelines de assets voxel/Blockbench-GeckoLib y arquitectura modular compleja en Java 17.
- **Limitaciones honestas:** En la carpeta auditada se encuentra el paquete compilado `.jar` listo para jugar, no el repositorio fuente `.java`; se debe declarar así y señalar su naturaleza de fan-project educativo no comercial.

---

## 6. Cali Game Jam (Bugs A Light & El Cerro Invertido) y Play for Change

- **Origen:** Fotografías `IMG-20250405-WA0170..0193.*`, `IMG20250405171132..48.jpg`, `Profile.pdf` (LinkedIn), `cv-jhon-didier-urbano.pdf`, `Hojadevida2.pdf`
- **Estado:** `COMPLETADO` (Participaciones documentadas 2024–2025) · **Prioridad:** `A — Destacado`
- **Evidencia verificada:**
  - Fotografías del evento **Cali Game Jam (Powered by Qvar Technology)** del 5 de abril de 2025 mostrando la pantalla de inicio de **Bugs A Light**, al equipo completo y la tarjeta oficial de premio **«Creatividad By Word Games»**.
  - Registro en LinkedIn (`Profile.pdf`) de dos ediciones de Cali Game Jam (*Bugs A Light* y *El Cerro Invertido*, 1.er puesto en Creatividad en ambas y 3.º y 5.º lugar en tabla general) con rol enfocado en **arte y narrativa**.
  - Registro en CV y LinkedIn del proyecto/bootcamp internacional **Play for Change (2025)** entre Universidad de San Buenaventura Cali y Universidad del Valle de México (UVM), apoyando diseño visual, narrativa y mecánicas bajo metodologías ágiles.
- **Limitaciones honestas:** Los ejecutables o repositorios de *Bugs A Light*, *El Cerro Invertido* y *Play for Change* no están incluidos en esta carpeta; se presenta con evidencia fotográfica real y separación estricta entre el aporte personal (arte, narrativa y diseño) y el trabajo del equipo.

---

## 7. Proyectos de Laboratorio y Exploraciones (Prioridad B y C)

| Proyecto | Estado | Evidencia comprobada | Qué demuestra | Pendiente / Limitación |
|---|---|---|---|---|
| **Camioneta Ford F-100 & Estudios Blender** | `EXPERIMENTO` | `CAMIONETA.blend`, `CAMIONETA.glb` (306 KB, 20 mallas, 10 materiales), `FordF100.png`, `Pollo.png`, referencia F-100 | Modelado 3D hard-surface/low-poly, materiales e iluminación en Blender con exportación glTF lista para web | Topología/iluminación de estudio mejorables; ideal como exploración 3D interactiva |
| **Galería de Tiro (Unity 6 C#) & Movement** | `PROTOTIPO` | 8 scripts C# (`GameManager`, `ShootingController`, `Projectile`, `Target`, `TargetZone`, `MovingTarget`, `PenaltyTarget`, `UIManager`) + `README.txt` + build `Movement.exe` | Programación modular en C# para Unity 6 (`Input System`, `Rigidbody.linearVelocity`, puntaje por anillos y combos) | No se incluyó la carpeta `Assets/` completa del proyecto Unity ni capturas del juego ejecutándose |
| **Café de Gatos (Web React + Tailwind v4)** | `PROTOTIPO` | React 18, Tailwind v4, Vite, 16 componentes, persistencia `localStorage`, exportación JSON | Prototipado rápido de interfaces comerciales y gestión de estado en frontend | Usa algunas imágenes de referencia descargadas en `src/assets/images/`; no redistribuir imágenes de terceros sin licencia |
| **Conceptos de Mundos (ECO · TREMOR · ZENIT) & Banco de Ideas** | `CONCEPTO` | 3 carteles conceptuales generados con IA (`Gemini_Generated_Image_*`), `Banco de ideas para proyectos.docx` (5 propuestas detalladas), wireframes a mano (`Pluma Stories`) | Ideación original, game design conceptual, sensibilidad social/cultural (Museo de Buenaventura, lengua de señas 3D) y bocetación UX | Sin implementación jugable aún; se etiquetan explícitamente como `CONCEPTO` y se declara el apoyo de IA visual |
| **Ilustración 2D, Vectorial y Diseño Gráfico** | `COMPLETADO` (piezas) | `Character Turin Museum Odyssey.kra`, `Los pibes Quamtum2.png`/`.clip`, `MrHero Y Grillo_Chefcito.jpg`, `mariposa colombiana.ai`, `Now.ai`/`.png`, afiche camiseta Colombia | Versatilidad visual entre dibujo a mano, ilustración digital y vectorización | Piezas sueltas de diferentes estilos; mejor agruparlas en galería curada de exploración visual |
| **Turismo Mundial (SQL + API JWT)** | `CONCEPTO` / Doc. académica | `Explicación del Proyecto Turismo Mundial.docx` (11 tablas, relación N:M `sitio_platos`, `schema.sql`, `seed.sql`, `queries.sql`) | Comprensión de modelado relacional, claves foráneas y autenticación JWT | El código SQL/backend no está incluido en el archivo ZIP, solo el documento explicativo |
| **Animación 2D & Fotografía DSLR** | `COMPLETADO` (académico) | Videos MP4 (`2D_P1_DGUBEN10...`, `Submundos.mp4`), 251 fotos RAW/JPG (`Colombia fotos`, `Pastelito Bimbo`, `Fotografias tomadas`), `Plantilla segundo parcial Jhon.docx` | Formación integral en producción audiovisual y fotografía con cámara manual | Archivos muy pesados (2.2 GB en RAW/video) y algunas carpetas corresponden a compañeros (`Fotos Jhon Camilo...`); solo se usan muestras propias optimizadas |
| **Portafolios Anteriores & Demos GitHub Pages** | `PROTOTIPO` | `personal-portfolio.zip`, `portafoli.zip`, enlaces previos a `Finn-Saltarin` y `Chapita_Club` | Evolución progresiva en React, CSS Grid y publicación web | Superados por el nuevo portafolio; enlaces externos marcados como pendientes de verificación en vivo |
