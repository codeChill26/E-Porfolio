import { StableText } from './StableText';
import { PROJECTS_UI_COPY } from '../data/portfolio';
import type { Language, LocalizedText, Project } from '../types/portfolio';
import { PaintedHeading } from './PaintedHeading';
import { Reveal } from './Reveal';
import { SvgIcon } from './SvgIcon';

interface ProjectsProps {
  eyebrow: LocalizedText;
  heading: LocalizedText;
  intro: LocalizedText;
  items: readonly Project[];
  language: Language;
}

export function Projects({ eyebrow, heading, intro, items, language }: ProjectsProps) {
  return (
    <section id="projects" className="section" tabIndex={-1}>
      <Reveal className="shell">
        <p className="eyebrow"><StableText language={language} labels={eyebrow} /></p>
        <PaintedHeading language={language} labels={heading} accent={['projects', 'dự án']} />
        <p><StableText language={language} labels={intro} /></p>
        <div id="project-list" className="cards projects stories">
          {items.map((project) => (
            <a key={project.slug} className="card project" href={`#projects/${project.slug}`}>
              <div className="project-art">
                <SvgIcon path={project.mark} size={48} />
              </div>
              <div className="project-copy">
                <p className="eyebrow"><StableText language={language} labels={project.role} /></p>
                <h3>{project.name}</h3>
                <p><StableText language={language} labels={project.summary} /></p>
                <span className="case-link"><StableText language={language} labels={PROJECTS_UI_COPY.readCaseStudy} /><span className="sr-only"> — {project.name}</span></span>
              </div>
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
