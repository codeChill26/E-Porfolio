import { About } from './components/About';
import { Approach } from './components/Approach';
import { BeyondEngineering } from './components/BeyondEngineering';
import { CaseStudyView } from './components/CaseStudyView';
import { Contact } from './components/Contact';
import { Experience } from './components/Experience';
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
        activeHash={hash}
        hasActiveProject={Boolean(activeProject)}
        language={language}
        theme={theme}
        onToggleLanguage={toggleLanguage}
        onToggleTheme={toggleTheme}
        t={t}
      />

      <main id="main" tabIndex={-1}>
        <div id="overview" hidden={Boolean(activeProject)}>
          <Hero hero={track.hero} role={track.role} t={t} />
          <About about={track.about} t={t} />
          <Expertise
            eyebrow={track.expertiseSection.eyebrow}
            heading={track.expertiseSection.heading}
            items={track.expertiseSection.items}
            language={language}
            t={t}
          />
          <Projects
            eyebrow={track.projectsSection.eyebrow}
            heading={track.projectsSection.heading}
            intro={track.projectsSection.intro}
            items={track.projectsSection.items}
            t={t}
          />
          <Experience
            eyebrow={track.experienceSection.eyebrow}
            heading={track.experienceSection.heading}
            items={track.experienceSection.items}
            t={t}
          />
          <Approach
            eyebrow={track.approachSection.eyebrow}
            heading={track.approachSection.heading}
            steps={track.approachSection.steps}
            t={t}
          />
          <BeyondEngineering beyond={track.beyond} t={t} />
          <Contact contact={track.contact} t={t} />
        </div>

        <CaseStudyView project={activeProject} caseRef={caseRef} t={t} />
      </main>

      <Footer role={track.role} t={t} />
    </>
  );
}

export default App;
