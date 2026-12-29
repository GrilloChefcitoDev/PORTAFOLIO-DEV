# Créditos de Audio, Licencias y Atribuciones — **Grillos Studios**

**Repositorio:** `PORTAFOLIO-DEV` (Jhon Didier Urbano Hernández)  
**Última actualización:** Lote 3 — Validación final comercial y técnica

---

## 1. Inventario de recursos sonoros y de video

| Archivo | Origen verificado | Uso en el portafolio | Comportamiento |
|---|---|---|---|
| `public/audio/ambient-grillos.mp3` | Pista acústica ambiental provista directamente por el creador (respaldo en `assets-source/audio/ambient-grillos-original.mp3`) | Música de ambientación opcional | **Sin reproducción automática.** Inicia pausada y silenciada por defecto; el visitante la activa o mutea en 1 clic desde la barra superior o la píldora inferior derecha (volumen por defecto `28 %`). |
| `public/audio/emoshift-menu.mp3` | Pista original del videojuego *EMO-SHIFT TRAVEL* (`Demo EmoShiftTravel.zip`) | Pista seleccionable en el reproductor o desde la ficha de *EMO-SHIFT TRAVEL* | Reproducción bajo demanda únicamente tras acción explícita del usuario. |
| `public/videos/palenko-clip.mp4` | Video real del creador en presentación de percusión con *Palenko* (transcodificado a H.264 720p, `3.82 MB`, `29 s`) | Sección *Trayectoria y experiencias creativas* | Inicia pausado y silenciado (`muted`); al darle play silencia automáticamente la música ambiental para evitar solapamientos. |
| Efectos WebAudio (`GrilloArcadeGame.tsx`) | Osciladores Web Audio API sintetizados en tiempo real (sin archivos de terceros) | Minijuego opcional *Grillo Pulse* | **Apagados por defecto (`SFX OFF`)**; activables manualmente con el botón `SFX`. |

---

## 2. Licencias de librerías y recursos externos

| Recurso | Licencia | Uso en el proyecto |
|---|---|---|
| **React 19** & **React DOM** | MIT | Interfaz de usuario |
| **Vite 6** & **@vitejs/plugin-react** | MIT | Empaquetado y desarrollo estático |
| **Three.js 0.170** (`OrbitControls`, `GLTFLoader`) | MIT | Visor 3D diferido (`.glb`) |
| **Lucide React** | ISC | Iconografía UI limpia |
| **Google Fonts** (`Space Grotesk`, `Plus Jakarta Sans`, `JetBrains Mono`) | SIL Open Font License 1.1 | Tipografía del estudio (con fallback a fuentes del sistema si se carga offline) |

---

## 3. Avisos de propiedad intelectual de fan-projects y proyectos educativos

Todos los proyectos de terceros referenciados son estrictamente académicos, experimentales o fan-projects comunitarios **sin fines comerciales ni afiliación oficial**:

- **DEXORIUM:** Proyecto educativo sin fines comerciales. *Pokémon* © Nintendo / Game Freak / Creatures.
- **Ben 10: Omnitrix Battle (Hand Tracking):** Proyecto universitario (USB Cali) sin fines comerciales. *Ben 10* © Cartoon Network.
- **Ben 10: Omnitrix Mod (Minecraft Fabric):** Fan-project comunitario (licencia MIT en `fabric.mod.json`) sin fines comerciales. *Ben 10* © Cartoon Network; *Minecraft* © Mojang AB.
- **Flextech 7.0 (Prototipo):** Prototipo experimental independiente en desarrollo (no lanzado comercialmente), no afiliado ni respaldado por Discord Inc. *Discord* © Discord Inc.
