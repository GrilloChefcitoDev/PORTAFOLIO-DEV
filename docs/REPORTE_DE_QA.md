# Reporte de QA — **Grillos Studios** (`PORTAFOLIO-DEV`)

Este reporte resume la validación vigente del repositorio limpio `PORTAFOLIO-DEV`. Para el desglose completo de auditoría técnica, contraste WCAG, pruebas de teclado, revisión comercial desde tres perspectivas de reclutamiento y pasos de despliegue, consulta el **[Informe Final de Lote 3](./INFORME_FINAL_LOTE_3.md)**.

## Resumen de estado verificado

- **Activos públicos (`npm run check:content`):** `51/51` recursos reales presentes · **0 imágenes generadas por IA**.
- **Build de producción (`npm run build`):** `tsc --noEmit` + `vite build` aprobados con `0` errores (`104.88 KB` gzip crítico, Three.js en chunk diferido).
- **Subruta GitHub Pages (`/PORTAFOLIO-DEV/`):** `20/20` activos clave HTTP 200 · `38/38` imágenes DOM cargadas · `0` errores de consola · `0` peticiones locales fallidas.
- **Responsive y accesibilidad:** `0 px` de overflow en `1440px`, `768px` y `375px`; contraste WCAG AA+/AAA en oscuro y claro; navegación por teclado (`.skip-link`, `Escape`, flechas) y `prefers-reduced-motion: reduce` verificados.
- **Audio, video, minijuego y formulario:** Cero autoplay; *Grillo Pulse v2* con 3 tarjetas de guía, 2 escudos, 3 fases, victoria/modo infinito, pausa y reinicio; formulario honesto (*Borrador preparado sin envío automático* + `mailto:` + copiar borrador).
- **Enlaces públicos y CVs:** `11/11` URLs públicas HTTP 200 (GitHub, itch.io, Vercel) y `4/4` CVs PDF/DOCX sincronizados de **1 página exacta**.
