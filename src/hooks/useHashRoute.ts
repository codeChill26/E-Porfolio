import { useEffect, useMemo, useRef, useState } from 'react';
import { SITE_META } from '../data/portfolio';
import type { LocalizedText, Project } from '../types/portfolio';

type NavigationMode = 'initial' | 'navigate';

interface RouteState {
  readonly hash: string;
  readonly mode: NavigationMode;
}

function readHash(): string {
  const hash = window.location.hash.slice(1);
  if (hash === 'beyond-marketing') return 'expertise';
  return hash || 'home';
}

export function useHashRoute(
  projects: readonly Project[],
  pageTitle: LocalizedText,
  t: (text: LocalizedText) => string,
) {
  const [route, setRoute] = useState<RouteState>(() => ({
    hash: readHash(),
    mode: 'initial',
  }));
  const hadInitialHashRef = useRef<boolean>(Boolean(window.location.hash));
  const caseRef = useRef<HTMLElement | null>(null);

  const activeProject = useMemo(
    () => projects.find((project) => route.hash === `projects/${project.slug}`) ?? null,
    [projects, route.hash],
  );

  useEffect(() => {
    const onHashChange = () => {
      setRoute({ hash: readHash(), mode: 'navigate' });
    };
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => {
    document.title = activeProject
      ? `${activeProject.name} — ${SITE_META.brandName}`
      : t(pageTitle);
  }, [activeProject, pageTitle, t]);

  useEffect(() => {
    if (activeProject) {
      window.scrollTo({ top: 0, behavior: 'instant' });
      if (route.mode === 'navigate') {
        caseRef.current?.focus({ preventScroll: true });
      }
      return;
    }

    const section = document.getElementById(route.hash === 'ai-skills' ? 'expertise' : route.hash);
    if (section && (route.mode === 'navigate' || (route.mode === 'initial' && hadInitialHashRef.current))) {
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      section.scrollIntoView({
        behavior: route.mode === 'initial' || reducedMotion ? 'instant' : 'smooth',
      });
      if (route.mode === 'navigate') {
        section.focus({ preventScroll: true });
      }
    }
  }, [route, activeProject]);

  return { hash: route.hash, activeProject, caseRef };
}
