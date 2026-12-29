# Riesgos, Limitaciones y Pendientes

**Fecha:** 24 de diciembre de 2026

---

## 1. Riesgos de privacidad y datos sensibles (MITIGADOS en `portfolio-next`)

| Hallazgo en material original | Riesgo | Acción tomada |
|---|---|---|
| `PORTAFOLIO.zip::.../Certificado de Antecedentes Judiciales.pdf` y `Certificado_Procuraduria.pdf` | Exposición de documentos legales privados | **Excluidos completamente** del portafolio y de `resume/`. |
| `cv-jhon-didier-urbano.pdf` y `Hojadevida2.pdf` contienen **Cédula de ciudadanía**, **dirección exacta de residencia**, **fecha de nacimiento exacta**, **estado civil** y **expectativa salarial** | Riesgo de privacidad/suplantación y penalización en estándares internacionales/ATS | **Eliminados** del sitio web público y de todos los CVs nuevos. Solo se conserva ciudad/país (`Cali, Valle del Cauca, Colombia`), correo, teléfono y LinkedIn verificados. |
| `PORTAFOLIO.zip::.../Fotos Jhon Camilo Sevilla Morán/` y plantillas de Camilo y Salomé | Atribución indebida o privacidad de terceros | **Excluidos**; no se usó ninguna foto ni archivo de terceros. |

---

## 2. Riesgos de propiedad intelectual y licencias

| Proyecto / Recurso | Riesgo identificado | Mitigación aplicada |
|---|---|---|
| **DEXORIUM** (Pokémon), **Ben 10 Hand Tracking** y **Ben 10 Minecraft Mod** | Usan franquicias con derechos de autor (Nintendo/The Pokémon Company, Cartoon Network) | Etiquetados explícitamente en todo el portafolio y CV como **proyectos educativos / fan-projects no comerciales**, centrando el valor en arquitectura, código, interacción y 3D. No se redistribuyen efectos de audio de terceros. |
| **Café de Gatos (`src/assets/images/`)** | Contiene imágenes con nombres de origen web (`Redbubble`, `TAC Coffee`, Pinterest IDs) sin licencia verificable | **No se copiaron ni exhibieron** esas imágenes en `portfolio-next`; el proyecto se documenta desde su arquitectura React/Tailwind. |
| **Carteles `ECO`, `TREMOR`, `ZENIT`** | Imágenes generadas con Gemini (`Gemini_Generated_Image_*`) | **Eliminadas completamente de `portfolio-next/public/`** por regla innegociable del usuario (cero imágenes generadas por IA en el portafolio). |
| **`Los pibes Quamtum2.png` y `31d7b7bb...jpg`** | Parodia/redibujo basado en una viñeta de *Invincible* | Se excluyó la viñeta original de terceros; si se menciona el dibujo, se clasifica como práctica/fan-art de estudio. |
| **Pistas MP3 de *EMO-SHIFT TRAVEL*** | El `README.md` del proyecto declara «pistas originales del proyecto en `assets/musica/`» | Se reutilizan solo con reproducción manual voluntaria (nunca autoplay) y atribución explícita al proyecto. Se recomienda confirmar licencia de distribución antes de uso comercial. |

---

## 3. Inconsistencias detectadas en documentos originales (PENDIENTES de confirmación del usuario)

1. **Fechas de formación universitaria (Universidad de San Buenaventura Cali):**
   - El prompt maestro indica **7.º semestre actual** (dato usado como fuente de verdad).
   - `cv-jhon-didier-urbano.pdf` decía *5to semestre*.
   - `Hojadevida2.pdf` (Buscojobs) decía *Febrero 2023 – Actualmente · Técnico Profesional* (erróneo: Ingeniería Multimedia es pregrado profesional).
   - `Profile.pdf` (LinkedIn) decía *diciembre de 2024 – enero de 2028*.
   - **Acción:** En el portafolio y CV se muestra «Ingeniería Multimedia (7.º semestre en curso) — Universidad de San Buenaventura Cali» y se deja marcador `[PENDIENTE: confirmar mes/año exacto de inicio y graduación estimada]` en la guía del CV.
2. **Fechas de bachillerato (Escuela Normal Superior Juan de Ladrilleros):**
   - `cv-jhon-didier-urbano.pdf`: *Enero 2020 – Diciembre 2024*.
   - `Hojadevida2.pdf`: *Enero 2020 – Diciembre 2021*.
   - **Acción:** Se deja `[PENDIENTE: confirmar año exacto de graduación de bachillerato]` en los archivos de CV para evitar publicar una fecha contradictoria.
3. **Nivel real de inglés:**
   - SENA (2022–2023): *Inglés A1–A2*.
   - `cv-jhon-didier-urbano.pdf`: *Inglés B1*.
   - `Hojadevida2.pdf`: *Hablado Avanzado / Leído Intermedio / Escrito Intermedio*.
   - `Script ENG VIII`: cursando *USB English 8 (Evolve 4B)*.
   - **Acción:** Se reporta honestamente como «Inglés intermedio (cursando Nivel 8 universitario; formación previa SENA A1–A2)» y se recomienda certificación EF SET.
4. **Ubicación en portafolio anterior:** `personal-portfolio.zip` decía *Bogotá, Colombia*, mientras todos los CVs y LinkedIn confirman **Cali, Valle del Cauca, Colombia** (oriundo de Buenaventura). Corregido a Cali, Valle del Cauca, Colombia.
5. **Enlaces externos verificados e integrados (RESUELTO):** Se confirmaron por HTTP 200 y se integraron en el portafolio y los 4 CVs: `https://grillosstudio.itch.io/` (incluyendo `https://grillosstudio.itch.io/emo-shift-travel-demo` y `https://grillosstudio.itch.io/chestgoal-gambit`), `https://github.com/GrilloChefcitoDev` (y repos públicos `Emo_shift_travel`, `Dexorium`, `Chestgoal`, `Game-Jam`), `https://www.linkedin.com/in/jhon-didier-urbano-hernandez-2447b439a/`, `https://vercel.com/grillo-studios`, y las demos públicas `https://dexorium.vercel.app`, `https://emo-shift-travel-presskit.vercel.app` y `https://ben10-omnitrix-battle.vercel.app`.

---

## 4. Limitaciones técnicas del entorno (documentadas con transparencia)

1. **Google Flow Music (`flowmusic.google`):** Requiere autenticación con cuenta Google del usuario y gestión de créditos personales. El agente no simuló su uso ni creó música sintética haciéndola pasar por Flow Music. Se creó un **Kit de Producción para Google Flow Music** listo para pegar en `assets-source/audio/` y `docs/AUDIO_CREDITS_AND_ORIGIN.md`, dejando el reproductor del portafolio preparado para reproducir `public/audio/identity-theme.mp3` en cuanto se exporte (y usando mientras tanto pistas originales verificadas de *EMO-SHIFT TRAVEL* con control manual + micro-SFX procedurales opt-in documentados como excepción técnica).
2. **Blockbench, LibreSprite y Adobe Illustrator:** Aunque están instalados en el PC, el agente no dispone de automatización GUI de escritorio para operar sus ventanas. Para respetarlo con honestidad, se generaron **archivos fuente editables nativos** compatibles con cada software (`.bbmodel` + `.glb` para Blockbench, `.svg` vectoriales limpios para Illustrator, sprites `.png` pixel-perfect para LibreSprite) en `assets-source/`.
3. **Git CLI no instalado en PATH:** El repositorio del nuevo portafolio se creó limpio en `c:\Users\jeiro\Documents\Portafolio\portfolio-next`, listo para ejecutar `git init` cuando instales Git.
4. **Carpetas fuera del espacio de trabajo:** Si existieran repositorios recientes de *Bugs A Light*, *El Cerro Invertido*, *Play for Change*, *Turismo Mundial (SQL)* o archivos de *Figma* en otras carpetas del PC (por ejemplo `Documentos/Proyectos`, `GitHub` o `Unity Projects`), añade esas rutas al proyecto en una próxima sesión para incorporarlos.
