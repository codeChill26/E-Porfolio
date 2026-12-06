import type { AboutCopy, LocalizedText } from '../types/portfolio';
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
          <h2>{t(about.heading)}</h2>
          {about.paragraphs.map((paragraph) => (
            <p key={paragraph[0]}>{t(paragraph)}</p>
          ))}
          <blockquote>{t(about.quote)}</blockquote>
        </div>

        <dl className="profile">
          {about.facts.map((fact) => (
            <div key={fact.label[0]}>
              <dt>{t(fact.label)}</dt>
              <dd>{t(fact.value)}</dd>
            </div>
          ))}
        </dl>
      </Reveal>
    </section>
  );
}
