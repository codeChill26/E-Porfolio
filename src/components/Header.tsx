import { useEffect, useRef, useState } from 'react';
import { NAV_ITEMS, SITE_META } from '../data/portfolio';
import type { Language, LocalizedText, Theme } from '../types/portfolio';
import { Logo } from './Logo';

interface HeaderProps {
  activeHash?: string;
  hasActiveProject?: boolean;
  minimal?: boolean;
  logoHref?: string;
  language: Language;
  theme: Theme;
  onToggleLanguage: () => void;
  onToggleTheme: (triggerEl: HTMLElement | null) => void;
  t: (text: LocalizedText) => string;
}

export function Header({
  activeHash = 'home',
  hasActiveProject = false,
  minimal = false,
  logoHref = '#home',
  language,
  theme,
  onToggleLanguage,
  onToggleTheme,
  t,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement | null>(null);
  const themeButtonRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    setMenuOpen(false);
  }, [activeHash]);

  useEffect(() => {
    if (!menuOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, [menuOpen]);

  const currentNavHash = hasActiveProject ? 'projects' : activeHash;
  const isLight = theme === 'light';

  return (
    <header className="header">
      <div className="shell header-inner">
        <Logo href={logoHref} />

        {!minimal && (
          <nav
            id="navigation"
            className={menuOpen ? 'nav open' : 'nav'}
            aria-label={t(SITE_META.mainNavLabel)}
            onClick={(event) => {
              if ((event.target as HTMLElement).closest('a')) setMenuOpen(false);
            }}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.hash}
                href={`#${item.hash}`}
                aria-current={item.hash === currentNavHash ? 'location' : undefined}
              >
                {t(item.label)}
              </a>
            ))}
          </nav>
        )}

        <div className="header-actions">
          <button
            className="icon-btn"
            id="language"
            type="button"
            aria-label={language === 'vi' ? 'Switch to English' : 'Đổi sang tiếng Việt'}
            onClick={onToggleLanguage}
          >
            {language === 'vi' ? (
              <>
                <strong>VI</strong>
                <span>/</span>
                EN
              </>
            ) : (
              <>
                VI
                <span>/</span>
                <strong>EN</strong>
              </>
            )}
          </button>

          <button
            ref={themeButtonRef}
            className="icon-btn"
            id="theme"
            type="button"
            aria-label={
              isLight
                ? t(['Switch to dark theme', 'Chuyển sang chế độ tối'])
                : t(['Switch to light theme', 'Chuyển sang chế độ sáng'])
            }
            onClick={() => onToggleTheme(themeButtonRef.current)}
          >
            {isLight ? '☾' : '☼'}
          </button>

          {!minimal && (
            <>
              <button
                ref={menuButtonRef}
                className="icon-btn menu"
                id="menu"
                type="button"
                aria-controls="navigation"
                aria-expanded={menuOpen}
                aria-label={menuOpen ? t(['Close menu', 'Đóng menu']) : t(['Open menu', 'Mở menu'])}
                onClick={() => setMenuOpen((prev) => !prev)}
              >
                {menuOpen ? '×' : '≡'}
              </button>

              <a className="btn" href="#contact">
                {t(SITE_META.connectCta)}
              </a>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
