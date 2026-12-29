import { useEffect, useRef, useState } from 'react';
import { Pause, Play, SlidersHorizontal, Volume2, VolumeX, X } from 'lucide-react';
import { PROFILE } from '../data/profile';

interface AudioDockProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  muted: boolean;
  onMutedChange: (muted: boolean) => void;
  trackId: 'ambient' | 'emoshift';
  onTrackChange: (trackId: 'ambient' | 'emoshift') => void;
  onPlayingChange: (playing: boolean) => void;
}

export function AudioDock({
  open,
  onOpenChange,
  muted,
  onMutedChange,
  trackId,
  onTrackChange,
  onPlayingChange,
}: AudioDockProps) {
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playing, setPlaying] = useState(false);
  const [volume, setVolume] = useState<number>(() => {
    if (typeof window === 'undefined') return 0.28;
    const saved = Number(window.localStorage.getItem('grillos-audio-volume'));
    return Number.isFinite(saved) && saved >= 0 && saved <= 1 ? saved : 0.28;
  });

  const activeTrack =
    PROFILE.audioTracks.find((t) => t.id === trackId) ?? PROFILE.audioTracks[0];

  useEffect(() => {
    onPlayingChange(playing);
  }, [playing, onPlayingChange]);

  useEffect(() => {
    window.localStorage.setItem('grillos-audio-volume', String(volume));
    const el = audioRef.current;
    if (el) el.volume = volume;
  }, [volume]);

  // Sincroniza estado de audio estrictamente manual (cero autoplay)
  useEffect(() => {
    const el = audioRef.current;
    if (!el) return;
    el.volume = volume;
    el.muted = muted;

    if (muted) {
      el.pause();
      setPlaying(false);
      return;
    }

    let cancelled = false;
    const tryPlay = async () => {
      try {
        await el.play();
        if (!cancelled) setPlaying(true);
      } catch {
        if (!cancelled) setPlaying(false);
      }
    };

    void tryPlay();

    return () => {
      cancelled = true;
    };
  }, [muted, trackId]);

  const togglePlayPause = async () => {
    const el = audioRef.current;
    if (!el) return;
    if (playing && !muted) {
      el.pause();
      setPlaying(false);
    } else {
      onMutedChange(false);
      el.muted = false;
      el.volume = volume;
      try {
        await el.play();
        setPlaying(true);
      } catch {
        setPlaying(false);
      }
    }
  };

  return (
    <>
      <audio
        ref={audioRef}
        src={activeTrack.src}
        preload="metadata"
        loop
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      />

      {!open ? (
        <div className="audio-pill" role="region" aria-label="Control rápido de música ambiental">
          <button
            type="button"
            className="audio-pill-btn"
            data-audio-mute="true"
            onClick={() => onMutedChange(!muted)}
            aria-pressed={!muted && playing}
            aria-label={muted ? 'Activar música ambiental' : 'Mutear música ambiental'}
            title={muted ? 'Activar música ambiental (manual)' : 'Mutear música ambiental'}
          >
            <span className={`audio-dot ${muted || !playing ? 'muted' : ''}`} aria-hidden="true" />
            {muted ? <VolumeX size={15} aria-hidden="true" /> : <Volume2 size={15} aria-hidden="true" />}
            <span>{muted ? 'Música' : playing ? 'Mutear' : 'Audio'}</span>
          </button>

          <button
            type="button"
            className="icon-btn"
            style={{ minWidth: '34px', minHeight: '34px', borderRadius: '999px', padding: 0 }}
            onClick={() => onOpenChange(true)}
            aria-label="Abrir controles de volumen y pistas"
            title="Volumen y pistas"
          >
            <SlidersHorizontal size={14} aria-hidden="true" />
          </button>
        </div>
      ) : (
        <aside className="audio-dock" aria-label="Reproductor de música ambiental">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '0.55rem' }}>
            <span className="kicker" style={{ margin: 0 }}>
              AMBIENTACIÓN · AUDIO
            </span>
            <button
              type="button"
              className="icon-btn"
              style={{ minHeight: '32px', minWidth: '32px' }}
              onClick={() => onOpenChange(false)}
              aria-label="Minimizar reproductor"
            >
              <X size={15} aria-hidden="true" />
            </button>
          </div>

          <div className="track-tabs" role="group" aria-label="Seleccionar pista">
            {PROFILE.audioTracks.map((t) => (
              <button
                key={t.id}
                type="button"
                className="track-tab"
                aria-pressed={trackId === t.id}
                onClick={() => {
                  onTrackChange(t.id);
                  if (muted) onMutedChange(false);
                }}
              >
                {t.id === 'ambient' ? 'Ambientación' : 'EMO-SHIFT'}
              </button>
            ))}
          </div>

          <strong style={{ display: 'block', fontSize: '0.9rem' }}>{activeTrack.title}</strong>
          <span style={{ display: 'block', fontSize: '0.76rem', color: 'var(--ink-muted)', marginBottom: '0.7rem' }}>
            {activeTrack.project}
          </span>

          <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', marginBottom: '0.75rem' }}>
            <button
              type="button"
              className="btn btn-primary"
              style={{ minHeight: '38px', padding: '0.4rem 0.9rem', fontSize: '0.83rem', flex: 1 }}
              onClick={togglePlayPause}
            >
              {playing && !muted ? <Pause size={14} aria-hidden="true" /> : <Play size={14} aria-hidden="true" />}
              {playing && !muted ? 'Pausar' : 'Reproducir'}
            </button>

            <button
              type="button"
              className="btn btn-secondary"
              data-audio-mute="true"
              style={{ minHeight: '38px', padding: '0.4rem 0.85rem', fontSize: '0.82rem' }}
              onClick={() => onMutedChange(!muted)}
              aria-pressed={muted}
              aria-label={muted ? 'Activar sonido' : 'Mutear sonido'}
            >
              {muted ? <VolumeX size={15} aria-hidden="true" /> : <Volume2 size={15} aria-hidden="true" />}
              {muted ? 'Activar' : 'Mutear'}
            </button>
          </div>

          <label style={{ display: 'flex', alignItems: 'center', gap: '0.6rem', fontSize: '0.75rem', fontFamily: 'var(--font-mono)', color: 'var(--ink-muted)' }}>
            <span>VOL</span>
            <input
              type="range"
              className="audio-range"
              min={0}
              max={1}
              step={0.02}
              value={muted ? 0 : volume}
              aria-label="Volumen de la música ambiental"
              onChange={(e) => {
                const next = Number(e.target.value);
                setVolume(next);
                if (next === 0) onMutedChange(true);
                else if (muted) onMutedChange(false);
              }}
            />
            <span style={{ minWidth: '32px', textAlign: 'right' }}>{muted ? '0%' : `${Math.round(volume * 100)}%`}</span>
          </label>
        </aside>
      )}
    </>
  );
}
