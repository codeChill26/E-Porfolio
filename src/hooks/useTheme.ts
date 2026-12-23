import { useCallback, useEffect, useRef, useState } from 'react';
import { flushSync } from 'react-dom';
import type { Theme } from '../types/portfolio';

const STORAGE_KEY = 'phil-theme';
const THEME_COLORS: Record<Theme, string> = {
  dark: '#0B0E17',
  light: '#F5F6FC',
};

type DocumentWithViewTransition = Document & {
  startViewTransition?: (callback: () => void) => {
    ready: Promise<void>;
    finished: Promise<void>;
  };
};

function readInitialTheme(): Theme {
  return document.documentElement.dataset.theme === 'light' ? 'light' : 'dark';
}

function applyThemeToDocument(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  const metaTheme = document.querySelector<HTMLMetaElement>('meta[name="theme-color"]');
  if (metaTheme) metaTheme.content = THEME_COLORS[theme];
}

export function useTheme() {
  const [theme, setTheme] = useState<Theme>(readInitialTheme);
  const isSwitchingRef = useRef(false);

  useEffect(() => {
    applyThemeToDocument(theme);
  }, [theme]);

  const explicitChoice = useRef(false);
  useEffect(() => {
    const system = window.matchMedia('(prefers-color-scheme: dark)');
    const sync = () => {
      if (explicitChoice.current) return;
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved === 'dark' || saved === 'light') return;
      } catch { /* Storage is optional. */ }
      setTheme(system.matches ? 'dark' : 'light');
    };
    system.addEventListener('change', sync);
    return () => system.removeEventListener('change', sync);
  }, []);

  const toggleTheme = useCallback(
    async (triggerEl: HTMLElement | null) => {
      const next: Theme = theme === 'dark' ? 'light' : 'dark';
      const commit = () => {
        explicitChoice.current = true;
        flushSync(() => setTheme(next));
        applyThemeToDocument(next);
        try {
          localStorage.setItem(STORAGE_KEY, next);
        } catch {
          // Ignore storage quota or privacy restrictions.
        }
      };

      const doc = document as DocumentWithViewTransition;
      const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
      if (!doc.startViewTransition || reducedMotion) {
        commit();
        return;
      }

      const root = document.documentElement;
      if (isSwitchingRef.current || root.classList.contains('switching')) return;

      const bounds = triggerEl?.getBoundingClientRect();
      const x = bounds ? bounds.x + bounds.width / 2 : window.innerWidth / 2;
      const y = bounds ? bounds.y + bounds.height / 2 : window.innerHeight / 2;
      const radius = Math.hypot(
        Math.max(x, window.innerWidth - x),
        Math.max(y, window.innerHeight - y),
      );

      isSwitchingRef.current = true;
      root.classList.add('switching');
      const transition = doc.startViewTransition(commit);

      try {
        await transition.ready;
        root.animate(
          {
            clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`],
          },
          {
            duration: 350,
            easing: 'cubic-bezier(.25,.75,.2,1)',
            pseudoElement: '::view-transition-new(root)',
          },
        );
        await transition.finished;
      } catch {
        // Ignore aborted transition animations.
      } finally {
        root.classList.remove('switching');
        isSwitchingRef.current = false;
      }
    },
    [theme],
  );

  return { theme, toggleTheme };
}

