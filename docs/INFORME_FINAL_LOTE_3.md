# Informe Final de Validación Técnica y Revisión Comercial — **LOTE 3**

**Proyecto:** Portafolio Profesional **Grillos Studios** (`PORTAFOLIO-DEV`)  
**Candidato:** Jhon Didier Urbano Hernández — Ingeniería Multimedia (7.º semestre en curso, Universidad de San Buenaventura Cali)  
**Estado:** **VALIDADO Y LISTO PARA PUBLICACIÓN** (sin despliegue ni push automático hasta autorización explícita)  
**Peso limpio del repositorio (sin `node_modules/`, `dist/` ni `.git/`):** `17.68 MB`

---

## 1. Matriz de Pruebas Técnicas, Visuales y de Accesibilidad (Sección 3.1)

Todas las pruebas se ejecutaron sobre un build limpio de producción (`npm run check:content` → `npm run typecheck` → `npm run build`) servido bajo la **subruta exacta de GitHub Pages** (`/PORTAFOLIO-DEV/`) en Chromium real.

| Área verificada | Resultado | Evidencia medida |
|---|---|---|
| **Integridad de activos e imágenes IA** (`npm run check:content`) | **APROBADO** | `51/51` recursos públicos verificados (`index.html`, `brandConfig`, `profile`, `projects`, `gallery`, `experiences`). **0 imágenes generadas por IA** en `public/` y en el DOM. |
| **Compilación y tipado estricto** (`tsc --noEmit && vite build`) | **APROBADO** | `0` errores TypeScript/Vite (`7.46 s`). Bundle principal `104.88 KB` gzip (`CSS 6.54 KB` gzip); Three.js (`135.66 KB` gzip) y visor 3D (`20.10 KB` gzip) cargados de forma diferida (*lazy*). |
| **Subruta GitHub Pages** (`/PORTAFOLIO-DEV/`) | **APROBADO** | `20/20` activos clave (`favicon.svg`, `robots.txt`, `og-preview.jpg`, `apple-touch-icon.png`, 4 PDFs CV, 3 `.glb`, 2 `.mp3`, `palenko-clip.mp4`, render UV del mod, capturas Flextech) respondieron **HTTP 200**. |
| **Imágenes en DOM** | **APROBADO** | `38/38` imágenes cargadas (`naturalWidth > 0`, `0` rotas, `0` filtraciones de imágenes IA). |
| **Consola, excepciones y red local** | **APROBADO** | `0` errores de consola, `0` `pageerror`, `0` respuestas locales `>= 400`. |
| **Rutas hash directas y recarga** | **APROBADO** | Carga directa + `reload()` verificado en `#proyectos`, `#trayectoria`, `#arcade` y `#contacto` bajo subruta. |
| **Diseño responsive y overflow horizontal** | **APROBADO** | Escritorio `1440×900` (`0 px` overflow), Tablet `768×1024` (`0 px`), Móvil `375×812` (`0 px`, menú móvil operativo sin saltos de layout). |
| **Contraste WCAG (Oscuro por defecto & Claro)** | **APROBADO (AA+/AAA)** | **Oscuro:** texto `18.19:1`, subtítulo `11.16:1`, meta `5.78:1`, botón primario `12.64:1`, alerta error `9.65:1`. **Claro:** texto `17.27:1`, subtítulo `8.60:1`, meta `5.96:1`, botón primario `6.94:1`. |
| **Navegación por teclado y accesibilidad** | **APROBADO** | Primer `Tab` enfoca `.skip-link` (contraste corregido con `var(--ink-inverse)`); `ProjectModal` avanza galería con `ArrowRight`/`ArrowLeft` y cierra con `Escape`; lightbox de Galería y modal de Trayectoria bloquean scroll y cierran con `Escape`. |
| **Movimiento reducido (`prefers-reduced-motion: reduce`)** | **APROBADO** | Fondo canvas del Hero estático, secciones `.reveal` visibles (`opacity: 1`), sin *screen shake* en el minijuego y sin giro automático 3D. |
| **Audio y video (cero reproducción automática)** | **APROBADO** | `<audio>` inicia pausado y silenciado (`paused: true`, `muted: true`); video de *Palenko* (`3.82 MB`) inicia pausado y silenciado y mutea la música ambiental si se reproduce; SFX del minijuego apagados por defecto (`aria-pressed="false"`). |
| **Minijuego completo (*Grillo Pulse v2*)** | **APROBADO** | Guía visual de 3 tarjetas fiel a los controles reales; doble salto (`Space`/`↑`/`W`/touch), cambio de pulso `Lima (L)` / `Calma (C)` (`Shift`/`E`/`↓`/touch), 2 escudos, 3 fases, meta 1000 pts (Victoria + Modo Infinito), pausa (`P`), reinicio (`R`) y puntuación activa verificados. No secuestra el scroll de la página. |
| **Visor 3D interactivo (`ModelCanvas3D`)** | **APROBADO** | Canvas WebGL (`768×430`) renderizando los 3 `.glb` reales (*Camioneta Ford F-100*, *Andén Cero Casete Voxel*, *Ben 10 Omnitrix*) con controles de giro, malla, centrado y fallback estático si falta WebGL. |
| **Formulario de contacto (sin simulación falsa)** | **APROBADO** | Validación en vacío con alerta accesible `role="alert"`; envío válido muestra *"Borrador preparado (sin envío automático)"*, genera enlace `mailto:jeiron122@outlook.es?...` real y añade botón **Copiar borrador** para usuarios de correo web. |
| **Metadatos, favicon y vista previa al compartir** | **APROBADO** | `lang="es"`, `<title>`, `description`, `og:title`, `og:description`, `og:image` (`./brand/og-preview.jpg` `1200×630` derivado del banner oficial real), `twitter:card="summary_large_image"`, `favicon.svg` y `apple-touch-icon.png`. |
| **Enlaces externos públicos (verificados en vivo)** | **APROBADO (`11/11`)** | Todos respondieron **HTTP 200**: GitHub (`GrilloChefcitoDev` + 4 repos), itch.io (`grillosstudio.itch.io`, `emo-shift-travel-demo`, `chestgoal-gambit`) y Vercel (`dexorium`, `emo-shift-travel-presskit`, `ben10-omnitrix-battle`). |
| **Privacidad, secretos y atribuciones** | **APROBADO** | `0` secretos, `0` tokens, `0` rutas privadas en producción, `0` cédula/dirección/código estudiantil en el sitio o CVs. Atribuciones de IP claras en pie de página, fichas de proyectos y `docs/AUDIO_CREDITS_AND_ORIGIN.md`. |
| **4 CVs sincronizados (PDF + DOCX + HTML)** | **APROBADO** | Las 4 variantes en `public/cv/` y `resume/` verificadas visualmente en **1 sola página exacta** (`page_count = 1`) y alineadas con las métricas reales del mod Minecraft y Flextech 7.0. |

---

## 2. Errores Detectados y Corregidos en el Lote 3

1. **Formulario de contacto transparente:** Se reemplazó el texto ambiguo *"Enviar mensaje"* / *"Mensaje listo para enviar"* por *"Preparar borrador de correo"* y *"Borrador preparado (sin envío automático)"*, agregando además botón de **Copiar borrador** para reclutadores en Gmail/Outlook web.
2. **Contraste WCAG en error de formulario y `.skip-link`:**
   - Error en modo oscuro pasó de `#c23b22` (`3.27:1`, fallaba AA) a `var(--danger-ink)` (`#fca5a5`, **`9.65:1` AAA**).
   - `.skip-link` cambió `color: #ffffff` (`1.5:1` sobre lima en oscuro) a `var(--ink-inverse)` (**`12.64:1` AAA**).
3. **Menú móvil sin saltos de layout:** `.mobile-nav` pasó a posicionamiento absoluto desplegable bajo el header sticky, evitando desplazamientos al cerrar el menú tras tocar un enlace en `375 px`.
4. **Espaciado inferior del pie de página:** Se incrementó el `padding-bottom` de `.site-footer` (`5.25rem`) y se añadió `.footer-copy` responsive para que la píldora flotante de audio nunca tape los créditos legales al llegar al final.
5. **Accesibilidad de modales y botones del minijuego:**
   - Se añadió cierre con `Escape`, bloqueo de scroll del fondo y foco inicial en el botón cerrar al lightbox de `VisualGallery.tsx` y al modal de `CreativeJourney.tsx`.
   - Se habilitó activación por teclado (`Enter`/`Space` con `e.detail === 0`) en los botones `Saltar (×2)` y `Cambiar pulso` de `GrilloArcadeGame.tsx` sin duplicar pulsaciones táctiles.
   - Se eliminó código muerto (`awaitingGesture`) en `AudioDock.tsx`.
6. **Vista previa social (`Open Graph` / `Twitter Card`):** Se generó `public/brand/og-preview.jpg` (`1200×630` JPEG desde el banner oficial real) y se añadieron etiquetas completas `og:site_name`, `og:image:width`, `og:image:height`, `og:image:alt` y `twitter:*`, incorporando `index.html` al validador `scripts/validate-content.mjs`.
7. **Sincronización exacta de los 4 CVs y documentación:**
   - Corregida la métrica del mod Minecraft en `CV_Videojuegos` y `CV_ATS` para reflejar el hallazgo real de `javap` (`119 clases Java (172 .class), 18 aliens, 7 pantallas GUI, 27 modelos voxel GeckoLib, 47 sonidos .ogg, 8 idiomas, Omniverse pendiente`).
   - Integrado **Flextech 7.0 (Prototipo en desarrollo, no lanzado)** en `CV_Web_Creativo` y habilidades en desarrollo del `CV_General`/`CV_ATS`, manteniendo las **4 variantes en 1 página exacta**.
   - Retirada la referencia interna `resume/editable/` del texto público de la sección de contacto y actualizados `docs/AUDIO_CREDITS_AND_ORIGIN.md`, `docs/GUIA_DE_EJECUCION.md` y `resume/DIAGNOSTICO_Y_CAMBIOS_CV.md` para eliminar menciones antiguas a `portfolio-next`.

---

## 3. Pendientes Honestos (Opcionales para el Usuario)

Estos puntos no bloquean la publicación y se dejan documentados con transparencia para cuando desees completarlos:

1. **Capturas in-game y código fuente Gradle del mod Minecraft:** Actualmente se muestra un render 3D real con texturas UV extraídas del `.jar` v1.2.0. Si respaldas el código fuente `.java` y tomas 2–3 capturas reales dentro de Minecraft Fabric 1.20.1, la tarjeta subirá aún más de nivel.
2. **Fechas por confirmar en los `.docx` editables (`resume/editable/`):** Mes/año exacto de inicio y graduación estimada de Ingeniería Multimedia y año exacto de graduación del bachillerato.
3. **Certificación opcional de inglés (ej. EF SET):** Recomendada para respaldar formalmente el nivel intermedio en vacantes remotas.
4. **URL pública definitiva tras desplegar:** Una vez decidas si tu URL oficial será GitHub Pages o Vercel, añade esa URL en el encabezado de tus CVs y opcionalmente actualiza `og:image` / `og:url` en `index.html` a URL absoluta para garantizar compatibilidad con todos los rastreadores sociales.
5. **Sincronizar LinkedIn:** Corregir erratas menores del perfil exportado y enlazar la URL pública del portafolio y las demos vivas.

---

## 4. Revisión Final desde Tres Perspectivas de Reclutamiento (Secciones 3.2 y 3.3)

### Perspectiva 1 — Reclutador (escaneo rápido de 5–15 segundos)
- **¿Se entiende quién es y qué busca?** Sí: en el primer pantallazo aparecen marca oficial (*Grillos Studios*), nombre completo (*Jhon Didier Urbano Hernández*), nivel real (*7.º sem. Ing. Multimedia · USB Cali*), disponibilidad (*prácticas y proyectos*), propuesta de valor en 2 líneas, mosaico visual real con 4 proyectos y 4 indicadores verificables (`7.º sem.`, `2× 1.er puesto`, `71 tests OK`, `5 demos vivas`).
- **¿El CV y el contacto son inmediatos?** Sí: botón `CV (PDF)` fijo en la barra superior, CTA `Descargar CV (PDF)` en el Hero y sección final con 4 variantes PDF de 1 página, correo con botón copiar, teléfono y enlaces verificados (LinkedIn, GitHub, itch.io, Vercel).

### Perspectiva 2 — Líder Técnico (verificación de capacidad real)
- **Evidencia comprobable, no promesas:** Enlaces directos a repositorios en GitHub (`Emo_shift_travel`, `Chestgoal`, `Dexorium`, `Game-Jam`), demos desplegadas (`itch.io` y `Vercel`), suites de pruebas reales (`58/58` + `13/13`), auditoría bytecode del `.jar` Fabric (`119` clases / `30` paquetes), prototipo escritorio híbrido (`Node.js >=22 + C# + Discord OAuth2 + DPAPI`) y visor WebGL real con 3 modelos `.glb`.
- **Criterio de ingeniería:** Separación limpia entre datos, componentes y utilidades (`assetUrl()` para subrutas), carga diferida de Three.js, validador automático de activos (`check:content`), manejo honesto del estado de cada proyecto (`COMPLETADO`, `FUNCIONAL / MEJORABLE`, `EN DESARROLLO`, `PROTOTIPO`) y cero promesas infladas.

### Perspectiva 3 — Director Creativo / Representante Empresarial
- **Identidad y atención al detalle:** Paleta consistente derivada del logotipo oficial de Grillos Studios (Obsidiana + Lima en modo oscuro por defecto, con modo claro AAA), composición editorial sin estética genérica ni exceso de neón, galería con evolución real de marcas (*Grillos Studios*, *DEXORIUM V1→V3*, *Plumasia Stories*) y trayectoria cultural honesta (*Entre Viñetas*, microrrelato publicado, *Palenko*, *PlayForChange*).
- **Diferenciación controlada:** El minijuego *Grillo Pulse* demuestra ejecución interactiva en Canvas 2D con instrucciones claras, pero es opcional y no interrumpe la exploración de proyectos ni el contacto.

### Verificación de Veracidad (Sección 3.3)
- **Flextech 7.0:** Marcado explícitamente como **`PROTOTIPO`** en desarrollo no lanzado al mercado (Hero, tarjeta, ficha modal, galería y CVs).
- **Mod Minecraft Ben 10:** Descrito estrictamente según su estado `v1.2.0` comprobado por bytecode (`FUNCIONAL / MEJORABLE`, Omniverse bloqueado/pendiente, sin recetas JSON estándar, sin capturas in-game).
- **Proyectos académicos y colaborativos:** *DEXORIUM* (educativo), *Ben 10 Hand Tracking* (universitario USB Cali), *Cali Game Jam* y *PlayForChange* distinguen con claridad el aporte individual de Jhon (arte 2D, narrativa, mecánicas) del trabajo de los programadores del equipo.
- **Cero inventos y cero IA visual:** Ningún cliente, métrica, premio ni imagen generada por IA en todo el sitio.

---

## 5. Instrucciones para Publicar (Sin Publicación Automática)

Por política de seguridad y control del proyecto, **no se ha ejecutado `git push`, ni creado repositorios remotos, ni configurado credenciales ni conectado dominios**. Cuando decidas publicar:

### Opción A — GitHub Pages (Recomendada · flujo automático incluido)
1. Abre **GitHub Desktop** en el repositorio `PORTAFOLIO-DEV` (`C:\Users\jeiro\Documents\PORTAFOLIO-DEV`).
2. Haz clic en **Push origin** para subir el commit limpio a `https://github.com/GrilloChefcitoDev/PORTAFOLIO-DEV`.
3. En GitHub abre el repositorio → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
4. El workflow `.github/workflows/deploy-pages.yml` ejecutará automáticamente `npm ci`, `npm run check:content`, `npm run build` y publicará tu sitio en:  
   `https://grillochefcitodev.github.io/PORTAFOLIO-DEV/`

### Opción B — Vercel (`vercel.com/grillo-studios`)
1. Una vez publicado el repositorio en GitHub, entra a [vercel.com/grillo-studios](https://vercel.com/grillo-studios) → **Add New → Project** e importa `PORTAFOLIO-DEV`.
2. Mantén los ajustes detectados automáticamente para **Vite**:
   - **Build Command:** `npm run build`
   - **Output Directory:** `dist`
3. Haz clic en **Deploy**.

---

## 6. Confirmación de Paridad tras la Publicación

La versión revisada y validada localmente corresponde al build compilado desde el árbol limpio de `C:\Users\jeiro\Documents\PORTAFOLIO-DEV` (rama `main` — consulta `git rev-parse --short HEAD` en tu carpeta local).

Una vez publiques el sitio en GitHub Pages o Vercel, puedes confirmar en 30 segundos que la versión publicada coincide 100 % con la versión auditada:
1. Comprueba que el commit desplegado en **GitHub Actions** o **Vercel Deployments** coincida con el último commit de `main` en `PORTAFOLIO-DEV`.
2. Abre la URL pública y verifica en la consola del navegador (`F12 → Console / Network`) que existan **0 errores**, que carguen el emblema oficial de Grillos Studios, el render 3D UV del mod, las capturas de Flextech 7.0 (`PROTOTIPO`) y la descarga de los 4 CVs PDF.
3. Prueba abrir `/#proyectos` y recargar la página (`F5`) para confirmar el enrutamiento en producción.
