import { useEffect, useRef, useState } from 'react';
import type { ExpertiseItem, Language, LocalizedText } from '../types/portfolio';
import { PaintedHeading } from './PaintedHeading';
import { Reveal } from './Reveal';
import { SkillSticker } from './SkillSticker';
import { AI_ENGINEER_TRACK } from '../data/tracks/aiEngineer';
import { siReact, siTypescript, siVite, siCss, siGit } from 'simple-icons';

interface ExpertiseProps {
  showAI: boolean;
  eyebrow: LocalizedText;
  heading: LocalizedText;
  items: readonly ExpertiseItem[];
  language: Language;
  t: (text: LocalizedText) => string;
}

export function Expertise({ showAI, eyebrow, heading, items, language, t }: ExpertiseProps) {
  const tagIndex = language === 'vi' ? 1 : 0;
  const skills = showAI ? AI_ENGINEER_TRACK.expertiseSection : { heading, items };
  const strip = useRef<HTMLDivElement>(null);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const node = strip.current;
    if (!node) return;
    let reset: number;
    function speedUp() {
      const animation = node?.getAnimations()[0];
      if (!animation || animation.playState !== 'running') return;
      animation.updatePlaybackRate(2.5);
      window.clearTimeout(reset);
      reset = window.setTimeout(() => animation.updatePlaybackRate(1), 180);
    }
    window.addEventListener('scroll', speedUp, { passive: true });
    return () => {
      window.removeEventListener('scroll', speedUp);
      window.clearTimeout(reset);
    };
  }, []);

  return (
    <section id="expertise" className="section" tabIndex={-1}>
      <Reveal className="shell">
        <p className="eyebrow">{t(eyebrow)}</p>
        <PaintedHeading accent={showAI ? 'AI' : t(['contribute', 'đóng góp'])}>{t(skills.heading)}</PaintedHeading>
        <nav className="skill-tabs" aria-label={t(['Skill sets', 'Nhóm kỹ năng'])}>
          <a href="#expertise" aria-current={!showAI ? 'location' : undefined}>Marketing</a>
          <a href="#ai-skills" aria-current={showAI ? 'location' : undefined}>AI Engineering</a>
        </nav>
        <div id="expertise-list" className="cards expertise">
          {skills.items.map((item) => (
            <article key={item.id} className="card">
              <SkillSticker id={item.id} />
              <h3>{t(item.title)}</h3>
              <p className="skill-state">{t(item.state)}</p>
              <details>
                <summary>{t(['How I use it', 'Cách mình áp dụng'])}</summary>
                <p>{t(item.copy)}</p>
              </details>
              <ul className="tags">
                {item.tags[tagIndex].map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <div className="tool-heading">
          <h3>{t(['Tools & technologies', 'Công cụ và công nghệ'])}</h3>
          <button type="button" onClick={() => setPaused(!paused)}
            aria-label={paused ? t(['Play logos', 'Cho logo chạy']) : t(['Pause logos', 'Tạm dừng logo'])}>
            {paused ? '▶' : 'Ⅱ'}
          </button>
        </div>
        <div className="tool-reel">
          <div ref={strip} className="tool-strip" style={{ animationPlayState: paused ? 'paused' : 'running' }}>
            {[0, 1, 2].map(copy => (
              <ul className="tool-list" key={copy} aria-hidden={copy !== 0}>
                {[siReact, siTypescript, siVite, siCss, siGit].map(icon => (
                  <li key={icon.slug}>
                    <svg aria-hidden="true" width="38" height="38" viewBox="0 0 24 24">
                      <path fill={'#' + icon.hex} d={icon.path} />
                    </svg>
                    {icon.title}
                  </li>
                ))}
              </ul>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}
