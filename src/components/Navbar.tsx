import { useEffect, useState } from 'react';
import { Download, Menu, Moon, Sun, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface NavbarProps {
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
}

const LINKS = [
  { href: '#proyectos', id: 'proyectos', label: 'Proyectos' },
  { href: '#storytelling', id: 'storytelling', label: 'Storytelling y Arte' },
  { href: '#formacion', id: 'formacion', label: 'Formación' },
  { href: '#contacto', id: 'contacto', label: 'Contacto' },
];

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeId, setActiveId] = useState('proyectos');

  useEffect(() => {
    const onScroll = () => {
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
          <a href="#inicio" className="brand-name-link" aria-label={`${PROFILE.fullName} — Inicio`}>
            {PROFILE.shortName}
            <span>PORTAFOLIO</span>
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
              onClick={onToggleTheme}
              aria-label={theme === 'light' ? 'Activar modo oscuro' : 'Activar modo claro'}
              title="Cambiar tema claro/oscuro"
            >
              {theme === 'light' ? <Moon size={16} aria-hidden="true" /> : <Sun size={16} aria-hidden="true" />}
            </button>

            <a
              href="#contacto"
              className="btn btn-primary desktop-only"
              style={{ minHeight: '40px', padding: '0.4rem 0.9rem', fontSize: '0.84rem' }}
            >
              <Download size={15} aria-hidden="true" />
              CV (PDF)
            </a>

            <button
              type="button"
              className="icon-btn mobile-only"
              aria-expanded={menuOpen}
              aria-controls="mobile-nav"
              aria-label={menuOpen ? 'Cerrar menú' : 'Abrir menú'}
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
    </header>
  );
}
