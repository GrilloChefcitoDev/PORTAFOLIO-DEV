import { useEffect, useRef } from 'react';

interface StudioHeroBackdropProps {
  theme: 'light' | 'dark';
}

/**
 * Fondo interactivo ligero en Canvas 2D: malla arquitectónica de nodos que reacciona
 * sutilmente al puntero y dibuja pulsos de señal. Se pausa automáticamente fuera de
 * pantalla y queda estático bajo `prefers-reduced-motion: reduce`.
 */
export function StudioHeroBackdrop({ theme }: StudioHeroBackdropProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let rafId = 0;
    let visible = true;
    let width = 0;
    let height = 0;
    const pointer = { x: -9999, y: -9999, active: false };

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      width = parent.clientWidth;
      height = parent.clientHeight;
      const dpr = Math.min(window.devicePixelRatio || 1, 1.75);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener('resize', resize);

    const onMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      if (e.clientY >= rect.top && e.clientY <= rect.bottom) {
        pointer.x = e.clientX - rect.left;
        pointer.y = e.clientY - rect.top;
        pointer.active = true;
      } else {
        pointer.active = false;
      }
    };
    window.addEventListener('pointermove', onMove, { passive: true });

    const observer =
      typeof IntersectionObserver !== 'undefined'
        ? new IntersectionObserver((entries) => {
            visible = entries[0]?.isIntersecting ?? true;
          })
        : null;
    observer?.observe(canvas);

    const renderFrame = (timeMs: number) => {
      if (!visible) {
        if (!reduced) rafId = requestAnimationFrame(renderFrame);
        return;
      }
      ctx.clearRect(0, 0, width, height);
      const t = reduced ? 0 : timeMs * 0.0008;
      const spacing = width < 640 ? 44 : 52;
      const cols = Math.ceil(width / spacing) + 1;
      const rows = Math.ceil(height / spacing) + 1;

      const isDark = theme === 'dark';
      const baseDot = isDark ? 'rgba(244, 246, 243, 0.11)' : 'rgba(17, 21, 17, 0.1)';
      const accentRgb = isDark ? '152, 230, 30' : '47, 102, 6';
      const lineBase = isDark ? 'rgba(152, 230, 30, 0.08)' : 'rgba(47, 102, 6, 0.07)';

      // Subtle architectural wave line across background
      ctx.strokeStyle = lineBase;
      ctx.lineWidth = 1.2;
      ctx.beginPath();
      for (let x = 0; x <= width; x += 20) {
        const y = height * 0.56 + Math.sin(x * 0.008 + t * 1.4) * 28 + Math.cos(x * 0.003 - t) * 14;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // Interactive blueprint dot grid with subtle pointer proximity glow & pull
      for (let r = 0; r < rows; r++) {
        for (let c = 0; c < cols; c++) {
          const gx = c * spacing;
          const gy = r * spacing;
          const wave = Math.sin(c * 0.45 + r * 0.35 + t * 1.6);
          let dx = 0;
          let dy = wave * (reduced ? 0 : 1.5);
          let boost = 0;

          if (pointer.active && !reduced) {
            const dist = Math.hypot(gx - pointer.x, gy - pointer.y);
            if (dist < 170) {
              boost = 1 - dist / 170;
              dx += ((pointer.x - gx) / (dist || 1)) * boost * 6;
              dy += ((pointer.y - gy) / (dist || 1)) * boost * 6;
            }
          }

          if (boost > 0.04) {
            ctx.fillStyle = `rgba(${accentRgb}, ${(0.22 + boost * 0.65).toFixed(2)})`;
            ctx.beginPath();
            ctx.arc(gx + dx, gy + dy, 1.6 + boost * 2.1, 0, Math.PI * 2);
            ctx.fill();
          } else {
            ctx.fillStyle = baseDot;
            ctx.fillRect(gx + dx - 1, gy + dy - 1, 2, 2);
          }
        }
      }

      if (!reduced) {
        rafId = requestAnimationFrame(renderFrame);
      }
    };

    rafId = requestAnimationFrame(renderFrame);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      observer?.disconnect();
    };
  }, [theme]);

  return <canvas ref={canvasRef} className="hero-signal-canvas" aria-hidden="true" />;
}
