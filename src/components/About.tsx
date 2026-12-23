import { StableText } from './StableText';
import type { AboutCopy, Language } from '../types/portfolio';
import { PaintedHeading } from './PaintedHeading';
import { Reveal } from './Reveal';

interface AboutProps {
  about: AboutCopy;
  language: Language;
}

export function About({ about, language }: AboutProps) {
  return (
    <section id="about" className="section" tabIndex={-1}>
      <Reveal className="shell split">
        <div>
          <p className="eyebrow"><StableText language={language} labels={about.eyebrow} /></p>
          <PaintedHeading language={language} labels={about.heading} accent="marketing" />
        </div>
        <div className="story-copy">
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph[0]}><StableText language={language} labels={paragraph} /></p>
          ))}
          <blockquote><StableText language={language} labels={about.quote} /></blockquote>
          <a href="#approach"><StableText language={language} labels={['How I think', 'Khám phá góc nhìn của mình']} /> ↓</a>
        </div>
      </Reveal>
    </section>
  );
}
