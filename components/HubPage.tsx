import { useEffect } from 'react';
import { HUB_COPY, HUB_TRACKS, SITE_META } from '../data/portfolio';
import { useLanguage } from '../hooks/useLanguage';
import { useTheme } from '../hooks/useTheme';
import { Footer } from './Footer';
import { Header } from './Header';
import { SvgIcon } from './SvgIcon';

export function HubPage() {
  const { theme, toggleTheme } = useTheme();
  const { language, toggleLanguage, t } = useLanguage();

  useEffect(() => {
    document.title = t(HUB_COPY.pageTitle);
  }, [t]);

  return (
    <div id="top">
      <a className="skip" href="#main">
        {t(SITE_META.skipToContent)}
      </a>

      <Header
        minimal
        logoHref="#top"
        language={language}
        theme={theme}
        onToggleLanguage={toggleLanguage}
        onToggleTheme={toggleTheme}
        t={t}
      />

      <main id="main" tabIndex={-1}>
        <section className="hub" aria-labelledby="hub-title">
          <div className="shell">
            <div className="hub-head">
              <p className="eyebrow">{t(HUB_COPY.eyebrow)}</p>
              <h1 id="hub-title">{t(HUB_COPY.heading)}</h1>
              <p className="hub-intro">{t(HUB_COPY.intro)}</p>
            </div>

            <div className="cards hub-grid">
              {HUB_TRACKS.map((track) => (
                <a key={track.id} className="card project" href={track.href}>
                  <div className="project-art">
                    <SvgIcon path={track.iconPath} size={48} />
                  </div>
                  <div className="project-copy">
                    <p className="eyebrow">{t(track.eyebrow)}</p>
                    <h2>{t(track.title)}</h2>
                    <p>{t(track.summary)}</p>
                    <ul className="tags">
                      {track.tags.map((tag) => (
                        <li key={tag[0]}>{t(tag)}</li>
                      ))}
                    </ul>
                    <span className="case-link">{t(track.cta)} →</span>
                  </div>
                </a>
              ))}
            </div>

            <p className="hub-hint">{t(HUB_COPY.hint)}</p>
          </div>
        </section>
      </main>

      <Footer role={HUB_COPY.footerRole} showNav={false} logoHref="#top" t={t} />
    </div>
  );
}

