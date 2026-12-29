# Guía de Ejecución y Despliegue — **Grillos Studios**

## Requisitos previos

- **Node.js 20+** y **npm**.
- Navegador moderno (Chrome, Edge, Firefox o Safari). No requiere base de datos, servidor backend ni claves API.

## 1. Instalar dependencias

```powershell
cd C:\Users\jeiro\Documents\PORTAFOLIO-DEV
npm install
```

## 2. Ejecutar en modo desarrollo

```powershell
npm run dev
```

Abre `http://localhost:5173` en tu navegador. Los cambios en `src/` se recargan en vivo.

## 3. Validar activos reales, tipos y compilar producción

```powershell
npm run check:content
npm run typecheck
npm run build
npm run preview
```

- `npm run check:content` verifica que todos los recursos públicos citados en `src/data/` y `src/assets/brand/` existan realmente y que no haya imágenes generadas por IA.
- `npm run typecheck` valida TypeScript en modo estricto (`tsc --noEmit`).
- `npm run build` compila el sitio estático listo para publicación en `dist/` (con rutas relativas `base: './'` compatibles con GitHub Pages y Vercel).
- `npm run preview` levanta la versión compilada en `http://localhost:4173`.

## 4. Publicación en GitHub Pages o Vercel (cuando decidas publicar)

Consulta el paso a paso completo en [README.md](../README.md) y en [INFORME_FINAL_LOTE_3.md](./INFORME_FINAL_LOTE_3.md). Ningún archivo ni credencial se publica automáticamente sin tu autorización.
