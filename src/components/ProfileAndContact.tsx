import { useState } from 'react';
import {
  Check,
  CheckCircle2,
  Copy,
  Download,
  ExternalLink,
  FileText,
  GraduationCap,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
} from 'lucide-react';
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

  const draftSubject = `Contacto Portafolio — ${name.trim()}`;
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
      {/* FORMACIÓN Y HABILIDADES */}
      <section className="section" id="formacion" aria-labelledby="education-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="kicker">FORMACIÓN Y HABILIDADES</p>
              <h2 id="education-heading" className="section-title">
                Estudios confirmados y herramientas aplicadas
              </h2>
            </div>
          </div>

          <div className="two-col">
            <div className="panel">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.9rem' }}>
                <GraduationCap size={20} color="var(--copper)" aria-hidden="true" />
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.1rem', margin: 0 }}>
                  Formación académica y programas
                </h3>
              </div>
              <ul className="edu-list">
                {PROFILE.education.map((ed) => (
                  <li key={ed.title}>
                    <strong>{ed.title}</strong>
                    <span>{ed.institution}</span>
                    <small>{ed.period}</small>
                  </li>
                ))}
              </ul>
            </div>

            <div className="cap-grid" aria-label="Habilidades agrupadas por disciplina">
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

      {/* HOJA DE VIDA Y CONTACTO DIRECTO (CON WHATSAPP DESTACADO) */}
      <section className="section section-alt" id="contacto" aria-labelledby="contact-heading">
        <div className="container">
          <div className="section-head">
            <div>
              <p className="kicker">HOJA DE VIDA Y CONTACTO</p>
              <h2 id="contact-heading" className="section-title">
                Hablemos sobre prácticas, vacantes o proyectos
              </h2>
            </div>
          </div>

          <div className="two-col">
            <div className="panel">
              <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.4rem' }}>
                <FileText size={20} color="var(--brand)" aria-hidden="true" />
                <h3 style={{ fontFamily: 'var(--font-display)', fontSize: '1.12rem', margin: 0 }}>
                  Hoja de Vida (1 página · ATS)
                </h3>
              </div>
              <p style={{ margin: '0 0 1rem', fontSize: '0.88rem', color: 'var(--ink-secondary)' }}>
                Descarga la versión general o la enfocada al área de tu equipo (formato PDF).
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
                      <span style={{ display: 'block', fontSize: '0.73rem', fontWeight: 500, opacity: 0.85 }}>
                        {cv.meta}
                      </span>
                    </span>
                    <Download size={17} aria-hidden="true" />
                  </a>
                ))}
              </div>
            </div>

            <div className="panel" style={{ display: 'flex', flexDirection: 'column', gap: '1rem' }}>
              <a
                href={PROFILE.whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
                style={{ width: '100%' }}
              >
                <MessageCircle size={17} aria-hidden="true" />
                Escribir por WhatsApp ({PROFILE.phoneDisplay})
              </a>

              <div style={{ display: 'flex', flexDirection: 'column', gap: '0.45rem', fontSize: '0.9rem' }}>
                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', flexWrap: 'wrap' }}>
                  <Mail size={16} color="var(--brand)" aria-hidden="true" />
                  <a href={`mailto:${PROFILE.email}`} className="accent-link">
                    {PROFILE.email}
                  </a>
                  <button
                    type="button"
                    className="btn btn-ghost"
                    style={{ minHeight: '32px', padding: '0.2rem 0.6rem', fontSize: '0.78rem' }}
                    onClick={handleCopy}
                  >
                    {copied ? <><Check size={13} aria-hidden="true" /> Copiado</> : <><Copy size={13} aria-hidden="true" /> Copiar</>}
                  </button>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                  <Phone size={16} color="var(--brand)" aria-hidden="true" />
                  <a href={PROFILE.phoneHref} className="accent-link">{PROFILE.phoneDisplay}</a>
                </div>

                <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--ink-secondary)' }}>
                  <MapPin size={16} color="var(--copper)" aria-hidden="true" />
                  <span>{PROFILE.location}</span>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.4rem 1rem', marginTop: '0.25rem' }}>
                  <a href={PROFILE.linkedin} target="_blank" rel="noopener noreferrer" className="accent-link">
                    LinkedIn <ExternalLink size={13} aria-hidden="true" />
                  </a>
                  <a href={PROFILE.github} target="_blank" rel="noopener noreferrer" className="accent-link">
                    GitHub <ExternalLink size={13} aria-hidden="true" />
                  </a>
                  <a href={PROFILE.itchio} target="_blank" rel="noopener noreferrer" className="accent-link">
                    itch.io <ExternalLink size={13} aria-hidden="true" />
                  </a>
                  <a href={PROFILE.vercel} target="_blank" rel="noopener noreferrer" className="accent-link">
                    Vercel <ExternalLink size={13} aria-hidden="true" />
                  </a>
                </div>
              </div>

              <div style={{ borderTop: '1px solid var(--border)', paddingTop: '0.95rem' }}>
                {draftReady ? (
                  <div role="status" aria-live="polite" style={{ display: 'flex', flexDirection: 'column', gap: '0.65rem' }}>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.45rem', color: 'var(--brand)', fontWeight: 700 }}>
                      <CheckCircle2 size={19} aria-hidden="true" />
                      <span>Borrador preparado (sin envío automático)</span>
                    </div>
                    <p style={{ margin: 0, fontSize: '0.84rem', color: 'var(--ink-secondary)' }}>
                      Este portafolio es estático. Abre el borrador en tu cliente de correo o cópialo para enviarlo desde Gmail u Outlook:
                    </p>
                    <div style={{ display: 'flex', gap: '0.5rem', flexWrap: 'wrap' }}>
                      <a href={mailtoUrl} className="btn btn-primary">
                        <Send size={15} aria-hidden="true" />
                        Abrir cliente de correo
                      </a>
                      <button type="button" className="btn btn-secondary" onClick={handleCopyDraft}>
                        {draftCopied ? <><Check size={14} aria-hidden="true" /> Copiado</> : <><Copy size={14} aria-hidden="true" /> Copiar borrador</>}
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
                        style={{ minHeight: '84px' }}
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
                    <button type="submit" className="btn btn-secondary" style={{ width: '100%' }}>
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
