import { PROJECTS_UI_COPY } from '../data/portfolio';
import type { LocalizedText, Project } from '../types/portfolio';
import { Reveal } from './Reveal';
import { SvgIcon } from './SvgIcon';

interface ProjectsProps {
  eyebrow: LocalizedText;
  heading: LocalizedText;
  intro: LocalizedText;
  items: readonly Project[];
  t: (text: LocalizedText) => string;
}

export function Projects({ eyebrow, heading, intro, items, t }: ProjectsProps) {
  return (
    <section id="projects" className="section" tabIndex={-1}>
      <Reveal className="shell">
        <p className="eyebrow">{t(eyebrow)}</p>
        <h2>{t(heading)}</h2>
        <p>{t(intro)}</p>
        <div id="project-list" className="cards projects">
          {items.map((project) => (
            <a key={project.slug} className="card project" href={`#projects/${project.slug}`}>
              <div className="project-art">
                <SvgIcon path={project.mark} size={48} />
              </div>
              <div className="project-copy">
                <p className="eyebrow">{t(project.category)}</p>
                <h3>{project.name}</h3>
                <p>{t(project.summary)}</p>
                <span className="case-link">{t(PROJECTS_UI_COPY.readCaseStudy)}</span>
              </div>
            </a>
          ))}
        </div>
      </Reveal>
    </section>
  );
}
