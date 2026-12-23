import type { AboutCopy, LocalizedText } from '../types/portfolio';
import { PaintedHeading } from './PaintedHeading';
import { Reveal } from './Reveal';

interface AboutProps {
  about: AboutCopy;
  t: (text: LocalizedText) => string;
}

export function About({ about, t }: AboutProps) {
  return (
    <section id="about" className="section" tabIndex={-1}>
      <Reveal className="shell split">
        <div>
          <p className="eyebrow">{t(about.eyebrow)}</p>
          <PaintedHeading accent="marketing">{t(about.heading)}</PaintedHeading>
        </div>
        <div className="story-copy">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph[0]}>{t(paragraph)}</p>
          ))}
          <blockquote>{t(about.quote)}</blockquote>
          <a href="#approach">{t(['How I think', 'Khám phá góc nhìn của mình'])} ↓</a>
        </div>
      </Reveal>
    </section>
  );
}
