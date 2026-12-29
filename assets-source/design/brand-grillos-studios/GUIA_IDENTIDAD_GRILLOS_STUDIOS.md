# Guía de Identidad Visual — Grillos Studios (Renovación 2026)

## 1. Principio de Renovación (Evolución Fiel, No Reinvención)
La identidad renovada de **Grillos Studios** parte directamente de los dos logotipos originales provistos por el creador (archivados sin modificación en `original-reference/`):
- `original-reference/grillos-banner-original.png`
- `original-reference/grillos-emblem-original.png`

### Elementos de ADN conservados
1. **Mascota Grillo con audífonos de estudio**: silueta geométrica estilizada en perspectiva 3/4 con ojos expresivos y antenas dinámicas rompiendo el círculo.
2. **Símbolo Play (`▶`) integrado**: presente tanto en el auricular del emblema como dentro de la letra **`O`** de **`GRILLOS`**, comunicando interactividad, videojuegos y producción audiovisual.
3. **Tipografía inclinada de estudio**: **`GRILLOS`** en peso geométrico sólido con inclinación cinética (`-9°`) y subtítulo **`— S T U D I O S —`** espaciado con barras afiladas.
4. **Paleta Obsidiana + Lima Grillo**: alto contraste contemporáneo y tecnológico.

### Mejoras ejecutadas en el rediseño
- **Eliminación del halo ahumado y texturas raster**: el emblema original dependía de sombreado difuso que perdía nitidez en tamaños pequeños y sobre fondos claros. Ahora existe como **SVG vectorial puro** 100 % escalable desde `16 px` (favicon) hasta pantallas 4K o impresión.
- **Tipografía trazada a curvas SVG**: cero dependencia de fuentes instaladas en el sistema del visitante.
- **Sistema completo de 5 versiones** listas para web (claro y oscuro), documentos corporativos, CVs, presentaciones y marcas de agua.

---

## 2. Versiones Oficiales Entregadas
Todos los archivos están disponibles tanto en `assets-source/design/brand-grillos-studios/` como en `src/assets/brand/`:

| Archivo | Uso recomendado |
| :--- | :--- |
| `grillos-logo-horizontal-dark.svg` | Versión principal sobre fondos oscuros (`#0D100D` / `#151A15`), hero, presentaciones y redes. |
| `grillos-logo-horizontal.svg` | Versión principal sobre fondos claros (`#F6F7F4` / `#FFFFFF`), propuestas y sitios en modo claro. |
| `grillos-logo-compact.svg` | Emblema circular sin texto para barra de navegación, avatares, íconos de app y `public/favicon.svg`. |
| `grillos-logo-mono-dark.svg` | Versión monocromática negra (`#111511`) para documentos impresos, hojas de vida y sellos. |
| `grillos-logo-mono-light.svg` | Versión monocromática clara (`#F4F6F3`) para pies de página oscuros y marcas de agua sobre fotografía. |
| `public/brand/apple-touch-icon.png` | Ícono `180×180 px` optimizado para dispositivos móviles y marcadores. |

---

## 3. Paleta de Color Reducida (Contraste WCAG AA/AAA)

| Rol | Token CSS | Modo Oscuro (Principal) | Modo Claro | Uso |
| :--- | :--- | :--- | :--- | :--- |
| Fondo principal | `--bg` | `#0D100D` (Obsidiana) | `#F6F7F4` (Marfil técnico) | Lienzo base de la interfaz |
| Superficie / Tarjetas | `--surface` | `#151A15` (Grafito) | `#FFFFFF` | Tarjetas, paneles, modales |
| Superficie sutil | `--surface-subtle` | `#1C221C` | `#ECEFE9` | Bandas alternas y etiquetas |
| Texto principal | `--ink` | `#F4F6F3` | `#111511` | Títulos y lectura principal |
| Texto secundario | `--ink-secondary` | `#BCC5BA` | `#465046` | Subtítulos y metadatos |
| Acento de marca | `--brand` | `#95E01E` (Lima Grillo) | `#356B08` (Lima Bosque AAA) | Botones primarios, focos, links |
| Acento firma | `--spark` | `#B2F238` | `#85CC16` | Detalles puntuales, puntos de estado |

> **Regla de sobriedad visual:** El lima `#95E01E` se usa con precisión quirúrgica (acciones principales, foco de teclado, distintivos y logo). **No** se aplican halos de neón difusos ni fondos saturados.

---

## 4. Tipografía del Sistema Web
- **Titulares (`--font-display`)**: `Space Grotesk` (500 / 600 / 700) — geométrica, contemporánea y expresiva.
- **Cuerpo (`--font-body`)**: `Plus Jakarta Sans` (400 / 500 / 600 / 700) — legibilidad editorial rápida en 5–15 segundos.
- **Metadatos y etiquetas (`--font-mono`)**: `JetBrains Mono` (400 / 500 / 600) — precisión técnica y etiquetas de estado honesto.
