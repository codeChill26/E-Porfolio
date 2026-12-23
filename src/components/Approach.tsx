import { StableText } from './StableText';
import type { ApproachStep, Language, LocalizedText } from '../types/portfolio';
import { PaintedHeading } from './PaintedHeading';
import { Reveal } from './Reveal';
import { SvgIcon } from './SvgIcon';

interface ApproachProps {
  eyebrow: LocalizedText;
  heading: LocalizedText;
  steps: readonly ApproachStep[];
  language: Language;
}

export function Approach({ eyebrow, heading, steps, language }: ApproachProps) {
  return (
    <section id="approach" className="section" tabIndex={-1}>
      <Reveal className="shell split">
        <div>
          <p className="eyebrow"><StableText language={language} labels={eyebrow} /></p>
          <PaintedHeading language={language} labels={heading} accent={['questions', 'câu hỏi']} />
        </div>
        <ol id="steps" className="questions">
          {steps.map((step) => (
            <li key={step.id}>
              <details>
                <summary><SvgIcon path={step.iconPath} /><StableText language={language} labels={step.question} /></summary>
                <p><StableText language={language} labels={step.copy} /></p>
              </details>
            </li>
          ))}
        </ol>
      </Reveal>
    </section>
  );
}
