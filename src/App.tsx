import { useCallback, useEffect, useState } from 'react';
import { AudioDock } from './components/AudioDock';
import { CreativeJourney } from './components/CreativeJourney';
import { Footer } from './components/Footer';
import { GrilloArcadeGame } from './components/GrilloArcadeGame';
import { HeroVisual } from './components/HeroVisual';
import { Navbar } from './components/Navbar';
import { ProfileAndContact } from './components/ProfileAndContact';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { VisualGallery } from './components/VisualGallery';
import { FEATURED_PROJECTS } from './data/projects';
import type { PortfolioProject } from './types/studio';
import { useScrollMotion } from './utils/useScrollReveal';

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'dark';
    return window.localStorage.getItem('grillos-theme-v4') === 'light' ? 'light' : 'dark';
  });
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const [galleryTab, setGalleryTab] = useState<'galeria' | '3d'>('galeria');
  const [selectedModelId, setSelectedModelId] = useState('camioneta-f100');

  const [audioOpen, setAudioOpen] = useState(false);
  const [audioPlaying, setAudioPlaying] = useState(false);
  // Sin reproducción automática: inicia silenciado por defecto y el visitante la activa en 1 clic
  const [audioMuted, setAudioMuted] = useState<boolean>(true);
  const [activeTrackId, setActiveTrackId] = useState<'ambient' | 'emoshift'>('ambient');

  useScrollMotion();

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('grillos-theme-v4', theme);
  }, [theme]);

  useEffect(() => {
    window.localStorage.setItem('grillos-audio-muted', String(audioMuted));
  }, [audioMuted]);

  const handleOpen3D = useCallback((modelId: string) => {
    setSelectedModelId(modelId);
    setGalleryTab('3d');
    document.getElementById('galeria')?.scrollIntoView({ behavior: 'smooth' });
  }, []);

  const handleNextProject = useCallback(() => {
    if (!activeProject) return;
    const idx = FEATURED_PROJECTS.findIndex((p) => p.slug === activeProject.slug);
    setActiveProject(FEATURED_PROJECTS[(idx + 1) % FEATURED_PROJECTS.length]);
  }, [activeProject]);

  const handleOpenProjectAudio = useCallback(() => {
    setActiveTrackId('emoshift');
    setAudioMuted(false);
    setAudioOpen(true);
  }, []);

  return (
    <>
      <a className="skip-link" href="#contenido-principal">
        Saltar al contenido principal
      </a>

      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
        audioMuted={audioMuted}
        audioPlaying={audioPlaying}
        onToggleMute={() => setAudioMuted((m) => !m)}
        onOpenAudioPanel={() => setAudioOpen((v) => !v)}
      />

      <main id="contenido-principal">
        <HeroVisual theme={theme} onOpenProject={setActiveProject} />

        <ProjectsShowcase onOpenProject={setActiveProject} onOpen3D={handleOpen3D} />

        <VisualGallery
          activeTab={galleryTab}
          onTabChange={setGalleryTab}
          selectedModelId={selectedModelId}
          onSelectModel={setSelectedModelId}
        />

        <CreativeJourney onVideoPlay={() => setAudioMuted(true)} />

        <GrilloArcadeGame />

        <ProfileAndContact />
      </main>

      <Footer theme={theme} />

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onNext={handleNextProject}
        onOpen3D={handleOpen3D}
        onOpenAudio={handleOpenProjectAudio}
      />

      <AudioDock
        open={audioOpen}
        onOpenChange={setAudioOpen}
        muted={audioMuted}
        onMutedChange={setAudioMuted}
        trackId={activeTrackId}
        onTrackChange={setActiveTrackId}
        onPlayingChange={setAudioPlaying}
      />
    </>
  );
}

export default App;
