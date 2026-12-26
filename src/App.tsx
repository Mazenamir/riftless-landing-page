import { useCallback, useEffect, useState } from 'react';
import { AutomationPlayground } from './components/AutomationPlayground';
import { ContactAutomationHub } from './components/ContactAutomationHub';
import { CustomCursor } from './components/CustomCursor';
import { HeroSection } from './components/HeroSection';
import { LoadingIntro } from './components/LoadingIntro';
import { Navbar } from './components/Navbar';
import { ProjectModal } from './components/ProjectModal';
import { ProjectsShowcase } from './components/ProjectsShowcase';
import { ReelShowcase } from './components/ReelShowcase';
import { SmileySticker } from './components/SmileySticker';
import { useScrollEffects } from './hooks/useScrollEffects';
import { useScrollReveal } from './hooks/useScrollReveal';
import type { RealProjectCase } from './data/projects';

export function App() {
  const [introDone, setIntroDone] = useState(false);
  const [activeProject, setActiveProject] = useState<RealProjectCase | null>(null);
  const [toastMessage, setToastMessage] = useState<string | null>(null);

  const handleIntroFinish = useCallback(() => {
    setIntroDone(true);
  }, []);

  useScrollReveal();
  useScrollEffects();

  useEffect(() => {
    if (!toastMessage) return;
    const timer = window.setTimeout(() => setToastMessage(null), 5000);
    return () => window.clearTimeout(timer);
  }, [toastMessage]);

  return (
    <div className="app-shell" data-intro-done={introDone ? 'true' : 'false'}>
      {!introDone && <LoadingIntro onFinish={handleIntroFinish} />}
      <div className="scroll-progress-bar" aria-hidden="true" />
      <Navbar />

      <main>
        <HeroSection />
        <ProjectsShowcase onSelectProject={setActiveProject} />
        <AutomationPlayground />
        <ReelShowcase />
      </main>

      <ContactAutomationHub onNotify={setToastMessage} />

      <SmileySticker />
      <CustomCursor />

      <ProjectModal
        project={activeProject}
        onSelectProject={setActiveProject}
        onClose={() => setActiveProject(null)}
      />

      {toastMessage && (
        <div className="clau-toast" role="status" aria-live="polite">
          <span>{toastMessage}</span>
          <button
            type="button"
            className="clau-link"
            onClick={() => setToastMessage(null)}
            aria-label="إغلاق الإشعار"
          >
            إغلاق
          </button>
        </div>
      )}
    </div>
  );
}

export default App;
