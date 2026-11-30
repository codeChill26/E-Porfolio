import type { ExpertiseItem, Language, LocalizedText } from '../types/portfolio';
import { Reveal } from './Reveal';

interface ExpertiseProps {
  eyebrow: LocalizedText;
  heading: LocalizedText;
  items: readonly ExpertiseItem[];
  language: Language;
  t: (text: LocalizedText) => string;
}

export function Expertise({ eyebrow, heading, items, language, t }: ExpertiseProps) {
  const tagIndex = language === 'vi' ? 1 : 0;

  return (
    <section id="expertise" className="section" tabIndex={-1}>
      <Reveal className="shell">
        <p className="eyebrow">{t(eyebrow)}</p>
        <h2>{t(heading)}</h2>
        <div id="expertise-list" className="cards expertise">
          {items.map((item) => (
            <article key={item.id} className="card">
              <p className="eyebrow">{t(item.state)}</p>
              <h3>{t(item.title)}</h3>
              <p>{t(item.copy)}</p>
              <ul className="tags">
                {item.tags[tagIndex].map((tag) => (
                  <li key={tag}>{tag}</li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
