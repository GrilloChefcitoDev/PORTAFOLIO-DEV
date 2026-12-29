import { useState } from 'react';
import { Check, CheckCircle2, Copy, Download, ExternalLink, FileText, Mail, MapPin, Phone, Send } from 'lucide-react';
import { BRAND_ASSETS } from '../assets/brand/brandConfig';
import { PROFILE } from '../data/profile';

export function ProfileAndContact() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [error, setError] = useState('');
  const [draftReady, setDraftReady] = useState(false);
  const [copied, setCopied] = useState(false);
  const [draftCopied, setDraftCopied] = useState(false);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${PROFILE.email}`;
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name.trim().length < 2 || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()) || message.trim().length < 8) {
      setError('Completa tu nombre, correo válido y un mensaje de al menos 8 caracteres.');
      return;
    }
    setError('');
    setDraftReady(true);
  };

  const draftSubject = `Contacto Portafolio Grillos Studios — ${name.trim()}`;
  const draftBody = `Hola Jhon Didier,\n\nSoy ${name.trim()} (${email.trim()}).\n\n${message.trim()}`;
  const mailtoUrl = `mailto:${PROFILE.email}?subject=${encodeURIComponent(draftSubject)}&body=${encodeURIComponent(draftBody)}`;

  const handleCopyDraft = async () => {
    try {
      await navigator.clipboard.writeText(`Para: ${PROFILE.email}\nAsunto: ${draftSubject}\n\n${draftBody}`);
      setDraftCopied(true);
      setTimeout(() => setDraftCopied(false), 2400);
    } catch {
      window.location.href = mailtoUrl;
    }
  };

  return (
    <>
      {/* 05 / PERFIL Y HABILIDADES (Compacto, sin texto innecesario) */}
      <section className="section section-subtle" id="perfil" aria-labelledby="profile-heading">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <p className="kicker">05 / PERFIL Y HABILIDADES</p>
              <h2 id="profile-heading" className="section-title">
                Creatividad aplicada a código, arte y producto
              </h2>
            </div>
          </div>

          <div className="profile-grid">
            <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div className="photo-duo">
                <figure className="photo-card">
                  <img src={BRAND_ASSETS.creatorPhoto} alt="Fotografía de Jhon Didier Urbano Hernández" loading="lazy" />
                  <figcaption>Jhon Didier Urbano · USB Cali</figcaption>
                </figure>
                <figure className="photo-card">
                  <img src={BRAND_ASSETS.creatorVrPhoto} alt="Jhon Didier Urbano probando visor de realidad virtual" loading="lazy" />
                  <figcaption>Exploración interactiva XR</figcaption>
                </figure>
              </div>
              <p style={{ margin: 0, fontSize: '0.94rem', color: 'var(--ink-secondary)' }}>
                {PROFILE.bioCompact}
              </p>
            </div>

            <div className="cap-grid" aria-label="Habilidades principales organizadas por área">
              {PROFILE.capabilities.map((group) => (
                <div key={group.title} className="cap-card">
                  <h3>{group.title}</h3>
                  <ul className="tag-list">
                    {group.items.map((item) => (
                      <li key={item} className="tag">
                        {item}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* 06 / HOJA DE VIDA Y CONTACTO */}
      <section className="section" id="contacto" aria-labelledby="contact-heading">
        <div className="container">
          <div className="section-head reveal">
            <div>
              <p className="kicker">06 / HOJA DE VIDA (ATS) &amp; CONTACTO</p>
              <h2 id="contact-heading" className="section-title">
                Descarga mi CV o hablemos directamente
              </h2>
            </div>
          </div>

          <div className="two-col">
            <div className="panel">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                <FileText size={20} color="var(--brand)" aria-hidden="true" />
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.18rem', margin: 0 }}>
                  Hoja de Vida Actualizada (7.º sem.)
                </h3>
              </div>
              <p style={{ margin: '0 0 1rem', fontSize: '0.89rem', color: 'var(--ink-secondary)' }}>
                Hojas de vida de 1 página optimizadas para filtros ATS (PDF). Elige la versión general o la adaptada al rol que buscas.
              </p>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.6rem' }}>
                {PROFILE.cvFiles.map((cv) => (
                  <a
                    key={cv.id}
                    href={cv.href}
                    download
                    className={cv.primary ? 'btn btn-primary' : 'btn btn-secondary'}
                    style={{ justifyContent: 'space-between', textAlign: 'left' }}
                  >
                    <span>
                      <span style={{ display: 'block', lineHeight: 1.2 }}>{cv.label}</span>
                      <span style={{ display: 'block', fontSize: '0.73rem', fontWeight: 500, opacity: 0.84 }}>
                        {cv.meta}
                      </span>
                    </span>
                    <Download size={17} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <div className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.5rem', fontSize: '0.92rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem', flexWrap: 'wrap' }}>
                  <Mail size={17} color="var(--brand)" aria-hidden="true" />
                  <a href={`mailto:${PROFILE.email}`} style={{ fontWeight: 700 }}>
                    {PROFILE.email}
                  </a>
                  <button type="button" className="btn btn-ghost" style={{ minHeight: '34px', padding: '0.25rem 0.65rem' }} onClick={handleCopy}>
                    {copied ? <><Check size={14} aria-hidden="true" /> Copiado</> : <><Copy size={14} aria-hidden="true" /> Copiar</>}
                  </button>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <Phone size={17} color="var(--brand)" aria-hidden="true" />
                  <a href={PROFILE.phoneHref}>{PROFILE.phoneDisplay}</a>
                </div>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.55rem' }}>
                  <MapPin size={17} color="var(--brand)" aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </div>
                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.5rem', marginTop: '0.25rem' }}>
                  <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ minHeight: '40px' }}>
                    LinkedIn
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                  <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ minHeight: '40px' }}>
                    GitHub
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                  <a href={PROFILE.itchio} target="_blank" rel="noopener noreferrer" className="btn btn-secondary" style={{ minHeight: '40px' }}>
                    itch.io
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                  <a href={PROFILE.vercel} target="_blank" rel="noopener noreferrer" className="btn btn-ghost" style={{ minHeight: '40px' }}>
                    Vercel Studio
                    <ExternalLink size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div style={{ borderTop: '1px solid var(--border)', paddingTop: '1rem' }}>
                {draftReady ? (
                  <div role="status" aria-live="polite" style={{ display: 'flex', flexDirection: 'column', gap: '0.7rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--brand)', fontWeight: 700 }}>
                      <CheckCircle2 size={20} aria-hidden="true" />
                      <span>Borrador preparado (sin envío automático)</span>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                      Este sitio es estático y no transmite correos desde el navegador. Abre tu cliente de correo o copia el borrador para enviarlo desde Gmail u Outlook:
                    </p>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <a href={mailtoUrl} className="btn btn-primary">
                        <Send size={15} aria-hidden="true" />
                        Abrir cliente de correo
                      </a>
                      <button type="button" className="btn btn-secondary" onClick={handleCopyDraft}>
                        {draftCopied ? <><Check size={14} aria-hidden="true" /> Borrador copiado</> : <><Copy size={14} aria-hidden="true" /> Copiar borrador</>}
                      </button>
                      <button type="button" className="btn btn-ghost" onClick={() => setDraftReady(false)}>
                        Editar
                      </button>
                    </div>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} noValidate>
                    <div className="field">
                      <label htmlFor="c-name">Nombre o empresa</label>
                      <input
                        id="c-name"
                        className="input"
                        value={name}
                        onChange={(e) => setName(e.target.value)}
                        placeholder="Tu nombre o equipo"
                        aria-invalid={Boolean(error && name.trim().length < 2)}
                        required
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="c-email">Correo</label>
                      <input
                        id="c-email"
                        type="email"
                        className="input"
                        value={email}
                        onChange={(e) => setEmail(e.target.value)}
                        placeholder="correo@empresa.com"
                        aria-invalid={Boolean(error && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim()))}
                        required
                      />
                    </div>
                    <div className="field">
                      <label htmlFor="c-msg">Mensaje</label>
                      <textarea
                        id="c-msg"
                        rows={3}
                        className="input"
                        style={{ minHeight: '86px' }}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Cuéntame sobre la vacante o proyecto..."
                        aria-invalid={Boolean(error && message.trim().length < 8)}
                        required
                      />
                    </div>
                    {error && (
                      <p role="alert" style={{ margin: '0 0 0.65rem', fontSize: '0.82rem', color: 'var(--danger-ink)', fontWeight: 600 }}>
                        {error}
                      </p>
                    )}
                    <button type="submit" className="btn btn-primary" style={{ width: '100%' }}>
                      <Send size={15} aria-hidden="true" />
                      Preparar borrador de correo
                    </button>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
