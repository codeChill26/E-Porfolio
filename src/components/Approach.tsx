import type { ApproachStep, LocalizedText } from '../types/portfolio';
import { PaintedHeading } from './PaintedHeading';
import { Reveal } from './Reveal';
import { SvgIcon } from './SvgIcon';

interface ApproachProps {
  eyebrow: LocalizedText;
  heading: LocalizedText;
  steps: readonly ApproachStep[];
  t: (text: LocalizedText) => string;
}

export function Approach({ eyebrow, heading, steps, t }: ApproachProps) {
  return (
    <section id="approach" className="section" tabIndex={-1}>
      <Reveal className="shell split">
        <div>
          <p className="eyebrow">{t(eyebrow)}</p>
          <PaintedHeading accent={t(['questions', 'câu hỏi'])}>{t(heading)}</PaintedHeading>
        </div>
        <ol id="steps" className="questions">
          {steps.map((step) => (
            <li key={step.id}>
              <details>
                <summary><SvgIcon path={step.iconPath} />{t(step.question)}</summary>
                <p>{t(step.copy)}</p>
              </details>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
