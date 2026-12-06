import type { ApproachStep, LocalizedText } from '../types/portfolio';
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
      <Reveal className="shell">
        <p className="eyebrow">{t(eyebrow)}</p>
        <h2>{t(heading)}</h2>
        <ol id="steps" className="cards steps">
          {steps.map((step) => (
            <li key={step.id}>
              <SvgIcon path={step.iconPath} />
              <h3>{t(step.title)}</h3>
              <p>{t(step.copy)}</p>
              <q>{t(step.question)}</q>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
