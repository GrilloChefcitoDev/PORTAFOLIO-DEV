# Diagnóstico y Cambios de la Hoja de Vida (CV)

**Candidato:** Jhon Didier Urbano Hernández  
**Fecha de actualización:** 24 de diciembre de 2026  
**Archivos originales auditados:**
1. `c:\Users\jeiro\Documents\Portafolio\cv-jhon-didier-urbano.pdf` (1 página)
2. `c:\Users\jeiro\Documents\Portafolio\Hojadevida2.pdf` (2 páginas, exportado de Buscojobs)
3. `c:\Users\jeiro\Documents\Portafolio\Profile.pdf` (1 página, exportado de LinkedIn)

---

## 1. Diagnóstico crítico de los CVs originales

| Aspecto evaluado | Hallazgos concretos en originales | Impacto negativo frente a reclutadores / ATS |
|---|---|---|
| **Desactualización académica** | `cv-jhon-didier-urbano.pdf` indicaba *5.º semestre*; `Hojadevida2.pdf` indicaba *Técnico Profesional (3 años)*; `Profile.pdf` indicaba *dic 2024 – ene 2028*. | Contradice la formación real actual (**7.º semestre de pregrado en Ingeniería Multimedia**) y puede descalificar en filtros de prácticas. |
| **Exposición de datos sensibles (PII)** | Incluían **Cédula de ciudadanía**, **dirección residencial exacta**, **fecha de nacimiento exacta**, **estado civil** y **aspiración salarial** (en Buscojobs). | Riesgo de privacidad/suplantación; innecesario y contraproducente para estándares internacionales y ATS modernos. |
| **Enfoque defensivo en experiencia** | Frases como *«Sin trayectoria Laboral Comprobable hasta el momento»*, *«El candidato busca su primer empleo»* y *«demostrar que mi tiempo y mi trabajo valen la pena»*. | Debilita la primera impresión cuando el candidato **sí tiene proyectos verificables, 71 pruebas unitarias, 2 premios de creatividad en Cali Game Jam y un proyecto internacional (Play for Change)**. |
| **Erratas y duplicados** | `con strucción`, `Edición Edición de video`, `Curos de Corel draw`, `Buenvantura`, `CHange`, `asesoría con expertos se México`, columna repetida con `Coreldraw / Diseño digital / Diseño gráfico` duplicada dos veces, y mezcla desordenada `three js social media, Ingles B1`. | Afecta severamente la credibilidad en un perfil de diseño, comunicación y tecnología. |
| **Desconexión entre CV y proyectos reales** | Ninguno de los CVs mencionaba *EMO-SHIFT TRAVEL*, *DEXORIUM* (WebSockets + 58 tests), *Striker's Gambit* (TypeScript + Three.js + Firestore), *Ben 10 Hand Tracking* (MediaPipe + 13 tests), el mod de *Minecraft Fabric* (119 clases Java / 18 aliens / 27 modelos) ni el prototipo *Flextech 7.0*. | El reclutador veía solo una lista genérica de herramientas y se perdía la mejor evidencia del candidato. |
| **Incompatibilidad ATS** | `Hojadevida2.pdf` usa barra lateral, barras gráficas de idioma, fotografía casual con gafas oscuras y encabezados de portal externo (`buscojobs`). | Los parsers ATS pierden texto o lo mezclan al leer dos columnas y barras visuales. |
| **Habilidades no profesionales mezcladas** | `Hojadevida2.pdf` listaba *«Buena disposición»*, *«Canto»*, *«Guitarra acústica»*, *«Dibujo manual | Dibujo a mano»* (duplicado). | Diluye palabras clave técnicas y creativas relevantes para vacantes. |

---

## 2. Cambios realizados y decisiones editoriales

1. **Actualización fiel al nivel real:** Se presenta explícitamente como **Estudiante de Ingeniería Multimedia (7.º semestre en curso)** en la Universidad de San Buenaventura Cali — sin exagerar seniority ni omitir su condición de estudiante.
2. **Eliminación total de datos sensibles innecesarios:** Se retiraron cédula, dirección exacta, fecha de nacimiento, estado civil, fotografía informal y rangos salariales. Se mantienen únicamente nombre completo, ciudad/país (`Cali, Colombia`), teléfono (`+57 322 540 2024`), correo (`jeiron122@outlook.es`), itch.io (`grillosstudio.itch.io`), GitHub (`github.com/GrilloChefcitoDev`), LinkedIn verificado y demos públicas en Vercel (`dexorium.vercel.app`, `emo-shift-travel-presskit.vercel.app`, `ben10-omnitrix-battle.vercel.app`).
3. **Reestructuración orientada a evidencia (Acción + Responsabilidad + Tecnología + Resultado verificable):** Se reemplazó la sección vacía *«Sin trayectoria laboral»* por **Proyectos Destacados y Experiencia Colaborativa**, respaldando cada afirmación con pruebas reales de la auditoría (`58/58` y `13/13` tests, 57 módulos JS, 2× 1.er puesto Creatividad, colaboración USB × UVM).
4. **Separación honesta de dominio técnico:** Las tecnologías se agrupan diferenciando **Experiencia aplicada** de **En desarrollo / Fundamentos**, sin barras de porcentaje ni afirmaciones infladas (*«experto»*, *«senior»*).
5. **Creación de 4 entregas complementarias** (todas en `resume/pdf/`, `resume/editable/` en `.docx` + `.html`, y copiadas a `public/cv/` para descarga directa desde el portafolio):
   - **CV General (`CV_Jhon_Didier_Urbano_General`)**: Perfil integral de Ingeniería Multimedia (prácticas y roles híbridos).
   - **CV ATS 1 Columna (`CV_Jhon_Didier_Urbano_ATS`)**: Formato estrictamente monocromático, una sola columna, sin gráficos ni tablas complejas, optimizado para Workday, Greenhouse, Lever, Elempleo y Computrabajo.
   - **Variante Videojuegos & Prototipado (`CV_Jhon_Didier_Urbano_Videojuegos`)**: Prioriza *EMO-SHIFT TRAVEL*, *Cali Game Jam*, *Play for Change*, *Striker's Gambit*, *Ben 10 Hand Tracking*, *Minecraft Fabric* (119 clases Java, 18 aliens, 7 GUI, 27 modelos, en desarrollo) y *Unity 6 C#*.
   - **Variante Web & Desarrollo Creativo (`CV_Jhon_Didier_Urbano_Web_Creativo`)**: Prioriza *DEXORIUM*, *Striker's Gambit*, *Ben 10 Hand Tracking*, *Flextech 7.0* (prototipo en desarrollo no lanzado), *Café de Gatos*, *Turismo Mundial (SQL/JWT)* y prototipado web con React/TypeScript/Three.js.

---

## 3. Información pendiente de confirmar por el usuario antes de postular

Se evitaron invenciones en fechas contradictorias o enlaces no verificados. Revisa y actualiza estos campos en los archivos `.docx` de `resume/editable/`:

1. **`[PENDIENTE: fecha exacta de inicio y graduación estimada del pregrado]`** — Los archivos anteriores presentaban fechas contradictorias (`Feb 2023` en Buscojobs vs. `Dic 2024 – Ene 2028` en LinkedIn). Actualmente aparece como `7.º semestre en curso`.
2. **`[PENDIENTE: año exacto de bachillerato]`** — `cv-jhon-didier-urbano.pdf` indica `2020–2024` y `Hojadevida2.pdf` indica `2020–2021` (Escuela Normal Superior Juan de Ladrilleros). Se omitió la fecha contradictoria hasta tu confirmación.
3. **`[PENDIENTE: URL pública del portafolio desplegado]`** — GitHub (`github.com/GrilloChefcitoDev`), itch.io (`grillosstudio.itch.io`) y las demos públicas en Vercel ya fueron verificados e integrados en los 4 CVs. Solo falta añadir la URL final cuando publiques `PORTAFOLIO-DEV` en GitHub Pages (`https://grillochefcitodev.github.io/PORTAFOLIO-DEV/`) o Vercel.
4. **`[PENDIENTE: certificación de nivel real de inglés]`** — Se registró honestamente *«Inglés intermedio (Nivel 8 universitario en curso; formación SENA A1–A2)»*. Se recomienda completar una prueba verificable como **EF SET** para respaldar B1/B2 en vacantes remotas.
5. **Actualizar tu perfil de LinkedIn (`Profile.pdf`):** Corrige las erratas (*«game jama»*, *«expertos se México»*), actualiza las fechas del pregrado y agrega tus proyectos destacados (*EMO-SHIFT TRAVEL*, *DEXORIUM*, *Striker's Gambit*, *Ben 10 Hand Tracking*) para que coincida 100 % con el nuevo portafolio y CV.
