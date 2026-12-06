import type { BeyondCopy, LocalizedText } from '../types/portfolio';
import { Reveal } from './Reveal';

interface BeyondEngineeringProps {
  beyond: BeyondCopy;
  t: (text: LocalizedText) => string;
}

export function BeyondEngineering({ beyond, t }: BeyondEngineeringProps) {
  return (
    <section id={beyond.sectionId} className="section" tabIndex={-1}>
      <Reveal className="shell split">
        <div>
          <p className="eyebrow">{t(beyond.eyebrow)}</p>
          <h2>{t(beyond.heading)}</h2>
        </div>
        <div>
          {beyond.paragraphs.map((paragraph) => (
            <p key={paragraph[0]}>{t(paragraph)}</p>
          ))}
          <ul className="tags">
            {beyond.tags.map((tag) => (
              <li key={tag[0]}>{t(tag)}</li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
