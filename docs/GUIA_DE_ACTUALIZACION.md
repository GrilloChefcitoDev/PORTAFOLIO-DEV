# Guía de Actualización y Mantenimiento del Portafolio

El contenido está separado de la interfaz para que puedas actualizar proyectos, cambiar textos o añadir nuevos casos de estudio sin tocar componentes visuales.

---

## 1. Añadir o editar un proyecto destacado

Abre `content/projects/projects.ts` y agrega o modifica un objeto dentro de `FEATURED_PROJECTS`:

- `slug`: identificador único sin espacios (ej. `'mi-nuevo-proyecto'`).
- `status`: elige uno de los estados honestos definidos (`'COMPLETADO'`, `'FUNCIONAL / MEJORABLE'`, `'EN DESARROLLO'`, `'PROTOTIPO'`, `'EXPERIMENTO'`, `'CONCEPTO'`).
- `routes`: rutas donde debe aparecer al filtrar (`'videojuegos'`, `'tecnologia-creativa'`, `'web-producto'`, `'arte-3d'`, `'narrativa'`).
- `coverImage` y `gallery`: guarda imágenes optimizadas en WebP (`<= 1280px` de ancho, `< 200 KB`) dentro de `public/images/projects/`.
- `caseStudy`: completa problema, rol exacto, proceso, decisiones, resultado verificable, limitaciones y aprendizajes.
- `visible`: ponlo en `false` si deseas ocultarlo temporalmente sin borrarlo.

Después ejecuta `npm run check:content` y `npm run typecheck` para verificar que no haya rutas rotas ni campos faltantes.

---

## 2. Añadir un experimento al Laboratorio

Edita `content/projects/lab.ts` y añade un elemento en `LAB_ITEMS`. Indica siempre `whatItDemonstrates` y `whatIsPending` para mantener transparencia profesional.

---

## 3. Añadir o actualizar un modelo 3D interactivo

1. Exporta el modelo optimizado en formato `.glb` (idealmente `< 1.5 MB`) dentro de `public/models/`.
2. Conserva el archivo fuente editable (`.blend` o `.bbmodel`) en `assets-source/3d/`.
3. Registra la nueva entrada en `content/projects/models3d.ts` indicando su `cameraPosition` y `fallbackImage`.

---

## 4. Conectar tu pista generada con Google Flow Music

1. Genera tu pista de identidad en [flowmusic.google](https://flowmusic.google) usando los prompts de `assets-source/audio/GOOGLE_FLOW_MUSIC_BRIEF.md`.
2. Exporta una versión optimizada MP3 (`< 2.5 MB`) a `public/audio/identity-theme.mp3`.
3. En `content/profile/profile.ts` dentro de `AUDIO_TRACKS`, cambia `available: false` a `available: true` en la entrada `identity-theme` y ponla primera en la lista si deseas que sea el tema principal.
4. Actualiza la tabla en `docs/AUDIO_CREDITS_AND_ORIGIN.md`.

---

## 5. Actualizar tus hojas de vida (CV)

1. Edita el archivo Word correspondiente en `resume/editable/*.docx` (o las plantillas `.html` en la misma carpeta).
2. Reemplaza los marcadores `[PENDIENTE: ...]` en cuanto confirmes fechas exactas y enlaces públicos.
3. Exporta a PDF y reemplaza tanto en `resume/pdf/` como en `public/cv/` conservando el mismo nombre de archivo para que los botones de descarga del portafolio apunten automáticamente a la nueva versión.

---

## 6. Cambiar la marca o el nombre del portafolio

Toda la información personal, enlaces, correo, teléfono, alias (*Grillo Studio*) y biografía viven centralizados en `content/profile/profile.ts`. Los colores y tipografías viven en `src/styles/tokens.css`, y el monograma vectorial editable está en `assets-source/design/jduh-brand-system.svg`.
