import { BRAND_ASSETS } from '../assets/brand/brandConfig';
import { PROFILE } from '../data/profile';

interface FooterProps {
  theme: 'light' | 'dark';
}

export function Footer({ theme }: FooterProps) {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-row">
          <img
            src={theme === 'dark' ? BRAND_ASSETS.logoMonoLight : BRAND_ASSETS.logoMonoDark}
            alt="Grillos Studios — Versión monocromática"
            style={{ height: '38px', width: 'auto' }}
          />
          <div className="footer-copy">
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.76rem', color: 'var(--ink-muted)' }}>
              © 2026 {PROFILE.brandName} · {PROFILE.fullName} · {PROFILE.university}
            </span>
            <span style={{ fontSize: '0.72rem', color: 'var(--ink-muted)' }}>
              Proyectos académicos y fan-projects sin fines comerciales (Pokémon © Nintendo/Game Freak · Ben 10 © Cartoon Network · Minecraft © Mojang AB · Discord © Discord Inc.).
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
