import { StableText } from './StableText';
import type { BeyondCopy, Language } from '../types/portfolio';
import { PaintedHeading } from './PaintedHeading';
import { Reveal } from './Reveal';

interface BeyondEngineeringProps {
  beyond: BeyondCopy;
  language: Language;
}

export function BeyondEngineering({ beyond, language }: BeyondEngineeringProps) {
  return (
    <section id={beyond.sectionId} className="section" tabIndex={-1}>
      <Reveal className="shell split">
        <div>
          <p className="eyebrow"><StableText language={language} labels={beyond.eyebrow} /></p>
          <PaintedHeading language={language} labels={beyond.heading} accent={['Tech', 'công nghệ']} />
        </div>
        <div>
          {beyond.paragraphs.map((paragraph) => (
            <p key={paragraph[0]}><StableText language={language} labels={paragraph} /></p>
          ))}
          <ul className="tags">
            {beyond.tags.map((tag) => (
              <li key={tag[0]}><StableText language={language} labels={tag} /></li>
            ))}
          </ul>
        </div>
      </Reveal>
    </section>
  );
}
