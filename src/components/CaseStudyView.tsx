import type { RefObject } from 'react';
import { PROFILE_LINKS, PROJECTS_UI_COPY } from '../data/portfolio';
import type { LocalizedText, Project } from '../types/portfolio';

interface CaseStudyViewProps {
  project: Project | null;
  caseRef: RefObject<HTMLElement | null>;
  t: (text: LocalizedText) => string;
}

export function CaseStudyView({ project, caseRef, t }: CaseStudyViewProps) {
  return (
    <article ref={caseRef} id="case" className="case shell" tabIndex={-1} hidden={!project}>
      {project && (
        <>
          <a className="btn back" href="#projects">
            {t(PROJECTS_UI_COPY.allProjects)}
          </a>
          <p className="eyebrow">
            {t(project.category)} · {t(project.role)}
          </p>
          <h1>{t(project.title)}</h1>
          <p className="case-summary">{t(project.summary)}</p>
          <div className="case-sections">
            {project.sections.map((section) => (
              <section key={section.title[0]} className="card">
                <h2>{t(section.title)}</h2>
                <p>{t(section.copy)}</p>
              </section>
            ))}
          </div>
          <div className="buttons">
            <a className="btn" href="#experience">{t(['My background', 'Hành trình của mình'])}</a>
            <a className="btn" href="#approach">{t(['How I think', 'Góc nhìn của mình'])} →</a>
            <a className="btn" href="#contact">{t(['Let’s connect', 'Kết nối'])}</a>
          </div>
          {project.slug === 'tisobi' && PROFILE_LINKS.tisobi && (
            <a className="btn primary" href={PROFILE_LINKS.tisobi} target="_blank" rel="noreferrer">
              {t(PROJECTS_UI_COPY.visitTisobi)}
            </a>
          )}
        </>
      )}
    </article>
  );
}
