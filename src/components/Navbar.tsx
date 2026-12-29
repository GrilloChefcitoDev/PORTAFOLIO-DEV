import { useEffect, useState } from 'react';
import { Download, Menu, Moon, Sun, Volume2, VolumeX, X } from 'lucide-react';
import { BRAND_ASSETS } from '../assets/brand/brandConfig';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  audioMuted: boolean;
  audioPlaying: boolean;
  onToggleMute: () => void;
  onOpenAudioPanel: () => void;
}

const LINKS = [
  { href: '#proyectos', id: 'proyectos', label: 'Proyectos' },
  { href: '#galeria', id: 'galeria', label: 'Galería y 3D' },
  { href: '#trayectoria', id: 'trayectoria', label: 'Trayectoria' },
  { href: '#arcade', id: 'arcade', label: 'Minijuego' },
  { href: '#contacto', id: 'contacto', label: 'CV y Contacto' },
];

export function Navbar({
  theme,
  onToggleTheme,
  audioMuted,
  audioPlaying,
  onToggleMute,
  onOpenAudioPanel,
}: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrollPct, setScrollPct] = useState(0);
  const [activeId, setActiveId] = useState('proyectos');

  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      setScrollPct(max > 0 ? Math.min(100, Math.max(0, (window.scrollY / max) * 100)) : 0);

      // Detectar sección activa sin coste de layout pesado
      let current = 'proyectos';
      for (const link of LINKS) {
        const el = document.getElementById(link.id);
        if (el && el.getBoundingClientRect().top <= 180) {
          current = link.id;
        }
      }
      setActiveId(current);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <header className="site-header">
      <div className="container">
        <div className="header-inner">
          <a href="#inicio" className="brand-lockup" aria-label="Grillos Studios — Inicio">
            <img
              src={BRAND_ASSETS.originalEmblem}
              alt=""
              width={38}
              height={38}
              className="brand-emblem-nav"
            />
            <span className="brand-word">
              GRILLOS <span>STUDIOS</span>
            </span>
          </a>

          <nav className="nav-desktop" aria-label="Navegación principal">
            {LINKS.map((l) => (
              <a
                key={l.href}
                href={l.href}
                className={activeId === l.id ? 'is-active' : undefined}
                aria-current={activeId === l.id ? 'location' : undefined}
              >
                {l.label}
              </a>
            ))}
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="icon-btn"
              data-audio-mute="true"
              onClick={onToggleMute}
              onContextMenu={(e) => {
                e.preventDefault();
                onOpenAudioPanel();
              }}
              aria-pressed={!audioMuted && audioPlaying}
              aria-label={audioMuted ? 'Activar música ambiental' : 'Silenciar música ambiental'}
              title={
                audioMuted
                  ? 'Activar música ambiental (manual)'
                  : 'Silenciar música ambiental (1 clic)'
              }
            >
              {audioMuted ? (
                <VolumeX size={16} aria-hidden="true" />
              ) : (
                <Volume2 size={16} aria-hidden="true" />
              )}
              <span className="desktop-only">{audioMuted ? 'Música' : 'Sonando'}</span>
            </button>

            <button
              type="button"
              className="icon-btn"
              onClick={onToggleTheme}
              aria-label={theme === 'light' ? 'Activar modo oscuro' : 'Activar modo claro'}
              title="Cambiar tema claro/oscuro"
            >
              {theme === 'light' ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
            </button>

            <a
              href="#contacto"
              className="btn btn-primary desktop-only"
              style={{ minHeight: '42px', padding: '0.45rem 0.95rem', fontSize: '0.85rem' }}
            >
              <Download size={15} aria-hidden="true" />
              CV (PDF)
            </a>

            <button
              type="button"
              className="icon-btn mobile-only"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label="Abrir menú"
              onClick={() => setMenuOpen((v) => !v)}
            >
              {menuOpen ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
            </button>
          </div>
        </div>

        <nav id="mobile-nav" className={`mobile-nav ${menuOpen ? 'open' : ''}`} aria-label="Navegación móvil">
          {LINKS.map((l) => (
            <a key={l.href} href={l.href} onClick={() => setMenuOpen(false)}>
              {l.label}
            </a>
          ))}
        </nav>
      </div>
      <div className="scroll-progress-track" aria-hidden="true">
        <div className="scroll-progress-fill" style={{ width: `${scrollPct}%` }} />
      </div>
    </header>
  );
}
