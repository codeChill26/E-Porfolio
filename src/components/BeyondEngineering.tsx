import type { BeyondCopy, LocalizedText } from '../types/portfolio';
import { PaintedHeading } from './PaintedHeading';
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
          <PaintedHeading accent={t(['Tech', 'công nghệ'])}>{t(beyond.heading)}</PaintedHeading>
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
