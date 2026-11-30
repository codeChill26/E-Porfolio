import type { CSSProperties } from 'react';
import portraitImg from '../../phil-portrait.png';
import { HERO_SPARKS, SITE_META } from '../data/portfolio';
import type { HeroCopy, LocalizedText } from '../types/portfolio';

interface HeroProps {
  hero: HeroCopy;
  role: LocalizedText;
  t: (text: LocalizedText) => string;
}

export function Hero({ hero, role, t }: HeroProps) {
  return (
    <section id="home" className="hero" aria-labelledby="name" tabIndex={-1}>
      <div className="shell hero-inner">
        <svg className="hero-word" aria-hidden="true" viewBox="0 0 1000 248" preserveAspectRatio="none">
          <defs>
            <linearGradient id="word-gradient" x2="0" y2="1">
              <stop stopColor="var(--hero-top)" />
              <stop offset="1" stopColor="var(--hero-top)" stopOpacity="0" />
            </linearGradient>
          </defs>
          <text
            x="0"
            y="211"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fill="url(#word-gradient)"
          >
            PORTFOLIO
          </text>
        </svg>

        <img
          className="hero-portrait"
          src={portraitImg}
          width={1338}
          height={1176}
          alt={t(hero.portraitAlt)}
          fetchPriority="high"
        />

        <div className="hero-sparks" aria-hidden="true">
          {HERO_SPARKS.map((spark, index) => (
            <i
              key={index}
              style={
                {
                  '--x': spark.x,
                  '--y': spark.y,
                  '--turn': spark.turn,
                  '--delay': spark.delay,
                } as CSSProperties
              }
            />
          ))}
        </div>

        <div className="hero-copy">
          <p className="greeting">{t(hero.greeting)}</p>
          <h1 id="name">
            {SITE_META.brandName}
            <span>.</span>
          </h1>
          <p className="role">{t(role)}</p>
          <p className="hero-description">
            <strong>{t(hero.descriptionLead)}</strong>
            <span>{t(hero.descriptionBody)}</span>
          </p>
          <div className="buttons">
            <a className="btn primary" href="#projects">
              {t(hero.exploreProjects)}
            </a>
            <a className="btn" href="#contact">
              {t(SITE_META.connectCta)}
            </a>
          </div>
        </div>

        <aside className="hero-focus" aria-label={t(hero.focusTitle)}>
          <span className="eyebrow">{t(hero.focusTitle)}</span>
          {hero.focusItems.map((item) => (
            <b key={item[0]}>{t(item)}</b>
          ))}
        </aside>

        <div className="hero-meta">
          <span>{t(hero.location)}</span>
          <a href="#about">{t(hero.scrollExplore)}</a>
        </div>
      </div>
    </section>
  );
}
