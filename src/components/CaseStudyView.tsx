import { StableText } from './StableText';
import type { RefObject } from 'react';
import { PROFILE_LINKS, PROJECTS_UI_COPY } from '../data/portfolio';
import type { Language, Project } from '../types/portfolio';

interface CaseStudyViewProps {
  project: Project | null;
  caseRef: RefObject<HTMLElement | null>;
  language: Language;
}

export function CaseStudyView({ project, caseRef, language }: CaseStudyViewProps) {
  return (
    <article ref={caseRef} id="case" className="case shell" tabIndex={-1} hidden={!project}>
      {project && (
        <>
          <a className="btn back" href="#projects">
            <StableText language={language} labels={PROJECTS_UI_COPY.allProjects} />
          </a>
          <p className="eyebrow">
            <StableText language={language} labels={[
              `${project.category[0]} · ${project.role[0]}`,
              `${project.category[1]} · ${project.role[1]}`,
            ]} />
          </p>
          <h1><StableText language={language} labels={project.title} /></h1>
          <p className="case-summary"><StableText language={language} labels={project.summary} /></p>
          <div className="case-sections">
            {project.sections.map((section) => (
              <section key={section.title[0]} className="card">
                <h2><StableText language={language} labels={section.title} /></h2>
                <p><StableText language={language} labels={section.copy} /></p>
              </section>
            ))}
          </div>
          <div className="buttons">
            <a className="btn" href="#experience"><StableText language={language} labels={['My background', 'Hành trình của mình']} /></a>
            <a className="btn" href="#approach"><StableText language={language} labels={['How I think', 'Góc nhìn của mình']} /> →</a>
            <a className="btn" href="#contact"><StableText language={language} labels={['Let’s connect', 'Kết nối']} /></a>
          </div>
          {project.slug === 'tisobi' && PROFILE_LINKS.tisobi && (
            <a className="btn primary" href={PROFILE_LINKS.tisobi} target="_blank" rel="noreferrer">
              <StableText language={language} labels={PROJECTS_UI_COPY.visitTisobi} />
            </a>
          )}
        </>
      )}
    </article>
  );
}
