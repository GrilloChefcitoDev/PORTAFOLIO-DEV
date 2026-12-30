import { BRAND_ASSETS } from '../assets/brand/brandConfig';
import { PROFILE } from '../data/profile';

export function Footer() {
  return (
    <footer className="site-footer">
      <div className="container">
        <div className="footer-row">
          <div className="footer-seal">
            <img
              src={BRAND_ASSETS.originalEmblem}
              alt="Logo oficial de Grillos Studios"
              width={40}
              height={40}
              loading="lazy"
            />
            <div>
              <strong>{PROFILE.brandName}</strong>
              <small>Sello creativo secundario</small>
            </div>
          </div>

          <div className="footer-copy">
            <span style={{ fontFamily: 'var(--font-mono)', fontSize: '0.75rem', color: 'var(--ink-muted)' }}>
              © 2026 {PROFILE.fullName} · {PROFILE.university}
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
