import portraitImg from '../phil-portrait.webp';
import { SITE_META } from '../data/portfolio';
import type { HeroCopy, LocalizedText } from '../types/portfolio';

interface HeroProps {
  hero: HeroCopy;
  role: LocalizedText;
  t: (text: LocalizedText) => string;
}

export function Hero({ hero, role, t }: HeroProps) {
  return (
    <section id="home" className="hero" aria-labelledby="name" tabIndex={-1}
      onPointerMove={event => {
        if (event.pointerType !== 'mouse') return;
        const el = event.currentTarget;
        const box = el.getBoundingClientRect();
        el.style.setProperty('--mx', ((event.clientX - box.left) / box.width - .5) * 18 + 'px');
        el.style.setProperty('--my', ((event.clientY - box.top) / box.height - .5) * 12 + 'px');
      }}
      onPointerLeave={({ currentTarget }) => {
        currentTarget.style.removeProperty('--mx');
        currentTarget.style.removeProperty('--my');
      }}
    >
      <div className="shell hero-inner">
        <svg className="hero-word" aria-hidden="true" viewBox="0 0 1000 248" preserveAspectRatio="none">
          <defs>
            <linearGradient id="word-gradient" x2="0" y2="1">
              <stop stopColor="var(--hero-top)" />
              <stop offset="1" stopColor="var(--hero-top)" stopOpacity="0.30" />
            </linearGradient>
          </defs>
          <text
            id="portfolio-word"
            x="0"
            y="211"
            textLength="1000"
            lengthAdjust="spacingAndGlyphs"
            fill="url(#word-gradient)"
          >
            PORTFOLIO
          </text>
          <use href="#portfolio-word" className="word-glint" />
        </svg>

        <div className="portrait-collage">
          <svg className="portrait-art" aria-hidden="true" viewBox="0 0 600 528">
            <path fill="currentColor" d="M354 333Q465 264 580 254L551 264 591 261 582 267 590 269 567 279 584 276Q447 326 387 378L390 361 369 371Z"/>
            <path fill="none" stroke="currentColor" strokeWidth="3" d="M382 318Q475 260 570 252M424 356Q508 302 579 283"/>
            <defs>
              <pattern id="dot-grid" width="15" height="15" patternUnits="userSpaceOnUse">
                <circle cx="7" cy="7" r="3" fill="currentColor"/>
              </pattern>
            </defs>
            <path fill="url(#dot-grid)" d="M510 345h75v75h-75z"/>
          </svg>
          <img
            className="hero-portrait"
            src={portraitImg}
            width={1338}
            height={1176}
            alt={t(hero.portraitAlt)}
            decoding="async"
            fetchPriority="high"
          />
        </div>

        <div className="hero-copy">
          <p className="greeting">{t(hero.greeting)}</p>
          <h1 id="name" aria-label={SITE_META.brandName}>
            {SITE_META.brandName.split(' ').map((word, row) => (
              <b className="name-word" key={word}>
                {row > 0 && <br />}
                {Array.from(word, (letter, index) => (
                  <i key={index} style={{ animationDelay: (row * 4 + index) * 48 + 'ms' }}>{letter}</i>
                ))}
              </b>
            ))}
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
            <a className="btn" href="#about">
              {t(['My story', 'Chuyện của mình'])}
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
          <a href="#projects">{t(hero.scrollExplore)}</a>
        </div>
      </div>
    </section>
  );
}
