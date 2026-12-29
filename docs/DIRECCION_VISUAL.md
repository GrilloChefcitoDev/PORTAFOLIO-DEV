# Dirección Visual y Design System — **Grillo’s Studio**

## 1. Concepto visual: Naturaleza Viva + Alta Tecnología

Fusión armónica entre el entorno natural del Valle del Cauca (valle montañoso, agua cristalina, fauna y cabaña creativa) y la ingeniería multimedia moderna (circuitos cian sutiles, interfaces glassmorphism limpias, microinteracciones con *game feel* estilo Nintendo × PlayStation Studios).

## 2. Sistema dual de atmósferas (CSS Variables en `src/styles/tokens.css`)

| Token | Modo Día — *Valle Vivo* | Modo Noche — *Cabaña & Luciérnagas* |
|---|---|---|
| `--bg-primary` | `#F4F7F4` (Crema natural) | `#0B1310` (Bosque nocturno) |
| `--bg-surface` / Glass | `#FFFFFF` / `rgba(255,255,255,0.80)` | `#121F1A` / `rgba(18,31,26,0.84)` |
| `--text-primary` | `#1B4332` (Verde bosque AAA) | `#EAF4EE` (Marfil luminoso) |
| Acento orgánico | `#2D6A4F` · `#52B788` · `#95D5B2` | `#74C69D` · `#52B788` |
| Acento tecnológico | `#00B4D8` (Cian circuito) | `#48CAE4` (Glow luciérnagas/circuito) |

## 3. Activos de marca centralizados (`src/assets/brand/brandConfig.ts`)

- **Logo Principal (`logo-primary.svg`)** e **Isotipo (`isotipo-grillo.svg`)**: emblema geométrico del grillo con antenas de nodos de circuito y alas en hoja.
- **Favicon (`public/favicon.svg`)** y **Apple Touch Icon (`public/brand/apple-touch-icon.png`, 180×180)**.
- **Avatar Ilustrado del Creador (`public/brand/avatar-creator.webp`)**: retrato estilizado con audífonos y antenas de grillo en el valle, con conmutador para ver la fotografía real del fundador (`jhon-portrait.webp`) dentro de una tarjeta *tilt 3D* en desktop.

## 4. Tipografía y Game Feel

- **Display:** `Space Grotesk` / `Outfit` (escala fluida con `clamp()`).
- **Cuerpo:** `Plus Jakarta Sans`.
- **Datos técnicos / Motores:** `JetBrains Mono`.
- **Físicas y accesibilidad:** Curvas orgánicas (`cubic-bezier(0.22, 1, 0.36, 1)`), resortes táctiles (`scale(1.02)` / `scale(0.97)`), cursor personalizado solo en desktop con puntero fino, targets táctiles `>= 44×44px`, respeto por `prefers-reduced-motion`, audio SFX silenciado por defecto y Easter Egg interactivo de 3 clics en el grillo del footer.
