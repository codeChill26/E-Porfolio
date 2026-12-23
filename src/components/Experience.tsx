import type { ExperienceItem, LocalizedText } from '../types/portfolio';
import { PaintedHeading } from './PaintedHeading';
import { Reveal } from './Reveal';

interface ExperienceProps {
  eyebrow: LocalizedText;
  heading: LocalizedText;
  items: readonly ExperienceItem[];
  t: (text: LocalizedText) => string;
}

export function Experience({ eyebrow, heading, items, t }: ExperienceProps) {
  return (
    <section id="experience" className="section" tabIndex={-1}>
      <Reveal className="shell split">
        <div>
          <p className="eyebrow">{t(eyebrow)}</p>
          <PaintedHeading accent={t(['background', 'trải nghiệm'])}>{t(heading)}</PaintedHeading>
        </div>
        <ol id="timeline" className="timeline">
          {items.map((item) => (
            <li key={item.id}>
              <h3>{t(item.organization)}</h3>
              <strong>{t(item.title)}</strong>
              <p>{t(item.copy)}</p>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
