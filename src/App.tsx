import { useCallback, useEffect, useState } from 'react';
import { Footer } from './components/Footer';
import { HeroVisual } from './components/HeroVisual';
import { Navbar } from './components/Navbar';
import { OptionalExtras } from './components/OptionalExtras';
import { ProfileAndContact } from './components/ProfileAndContact';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { StorytellingAndVisuals } from './components/StorytellingAndVisuals';
import { FEATURED_PROJECTS } from './data/projects';
import type { PortfolioProject } from './types/studio';

export function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof window === 'undefined') return 'dark';
    return window.localStorage.getItem('jhon-portfolio-theme') === 'light' ? 'light' : 'dark';
  });
  const [activeProject, setActiveProject] = useState<PortfolioProject | null>(null);
  const [galleryTab, setGalleryTab] = useState<'galeria' | '3d'>('galeria');
  const [selectedModelId, setSelectedModelId] = useState('camioneta-f100');

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    window.localStorage.setItem('jhon-portfolio-theme', theme);
  }, [theme]);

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

  return (
    <>
      <a className="skip-link" href="#contenido-principal">
        Saltar al contenido principal
      </a>

      <Navbar
        theme={theme}
        onToggleTheme={() => setTheme((t) => (t === 'light' ? 'dark' : 'light'))}
      />

      <main id="contenido-principal">
        <HeroVisual onOpenProject={setActiveProject} />

        <ProjectsShowcase onOpenProject={setActiveProject} onOpen3D={handleOpen3D} />

        <StorytellingAndVisuals
          activeTab={galleryTab}
          onTabChange={setGalleryTab}
          selectedModelId={selectedModelId}
          onSelectModel={setSelectedModelId}
        />

        <OptionalExtras />

        <ProfileAndContact />
      </main>

      <Footer />

      <ProjectModal
        project={activeProject}
        onClose={() => setActiveProject(null)}
        onNext={handleNextProject}
        onOpen3D={handleOpen3D}
      />
    </>
  );
}

export default App;
