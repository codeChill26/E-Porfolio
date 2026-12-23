import { Chat } from './components/Chat';
import { Experience } from './components/Experience';
import { About } from './components/About';
import { Approach } from './components/Approach';
import { CaseStudyView } from './components/CaseStudyView';
import { Contact } from './components/Contact';
import { Expertise } from './components/Expertise';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Projects } from './components/Projects';
import { SITE_META } from './data/portfolio';
import { useHashRoute } from './hooks/useHashRoute';
import { useLanguage } from './hooks/useLanguage';
import { useTheme } from './hooks/useTheme';
import type { PortfolioTrackData } from './types/portfolio';

interface AppProps {
  track: PortfolioTrackData;
}

export function App({ track }: AppProps) {
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage, t } = useLanguage();
  const { hash, activeProject, caseRef } = useHashRoute(
    track.projectsSection.items,
    track.pageTitle,
    t,
  );

  return (
    <>
      <a className="skip" href="#main">
        {t(SITE_META.skipToContent)}
      </a>

      <Header
        activeHash={hash === 'ai-skills' ? 'expertise' : hash}
        hasActiveProject={Boolean(activeProject)}
        language={language}
        theme={theme}
        onToggleLanguage={toggleLanguage}
        onToggleTheme={toggleTheme}
        t={t}
      />

      <main id="main" tabIndex={-1}>
        <div id="overview" hidden={Boolean(activeProject)}>
          <Hero language={language} hero={track.hero} role={track.role} t={t} />
          <Projects
            eyebrow={track.projectsSection.eyebrow}
            heading={track.projectsSection.heading}
            intro={track.projectsSection.intro}
            items={track.projectsSection.items}
            language={language}
          />
          <About about={track.about} language={language} />
          <Approach
            eyebrow={track.approachSection.eyebrow}
            heading={track.approachSection.heading}
            steps={track.approachSection.steps}
            language={language}
          />
          <Expertise
            showAI={hash === 'ai-skills'}
            eyebrow={track.expertiseSection.eyebrow}
            heading={track.expertiseSection.heading}
            items={track.expertiseSection.items}
            language={language}
            t={t}
          />
          <Experience {...track.experienceSection} language={language} />
          <Contact contact={track.contact} language={language} t={t} />
        </div>

        <CaseStudyView project={activeProject} caseRef={caseRef} language={language} />
      </main>

      <Footer role={track.role} language={language} t={t} />
      <Chat track={track} t={t} />
    </>
  );
}

export default App;
