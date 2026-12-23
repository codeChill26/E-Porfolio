import { StableText } from './StableText';
import type { ExperienceItem, Language, LocalizedText } from '../types/portfolio';
import { PaintedHeading } from './PaintedHeading';
import { Reveal } from './Reveal';

interface ExperienceProps {
  eyebrow: LocalizedText;
  heading: LocalizedText;
  items: readonly ExperienceItem[];
  language: Language;
}

export function Experience({ eyebrow, heading, items, language }: ExperienceProps) {
  return (
    <section id="experience" className="section" tabIndex={-1}>
      <Reveal className="shell split">
        <div>
          <p className="eyebrow"><StableText language={language} labels={eyebrow} /></p>
          <PaintedHeading language={language} labels={heading} accent={['background', 'trải nghiệm']} />
        </div>
        <ol id="timeline" className="timeline">
          {items.map((item) => (
            <li key={item.id}>
              <h3><StableText language={language} labels={item.organization} /></h3>
              <strong><StableText language={language} labels={item.title} /></strong>
              <p><StableText language={language} labels={item.copy} /></p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
