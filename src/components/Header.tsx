import { useEffect, useRef, useState } from 'react';
import { hasContact, NAV_ITEMS, SITE_META } from '../data/portfolio';
import type { Language, LocalizedText, Theme } from '../types/portfolio';
import { StableText } from './StableText';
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

  useEffect(() => {
    if (menuOpen) document.querySelector<HTMLAnchorElement>('#navigation a')?.focus();
  }, [menuOpen]);

  const [visibleSection, setVisibleSection] = useState(activeHash);
  useEffect(() => {
    if (hasActiveProject || !('IntersectionObserver' in window)) return;
    setVisibleSection(activeHash);
    const observer = new IntersectionObserver((entries) => {
      for (const entry of entries) {
        if (entry.isIntersecting) setVisibleSection(entry.target.id);
      }
    }, { rootMargin: '-15% 0px -65% 0px' });
    for (const { hash } of NAV_ITEMS) {
      const section = document.getElementById(hash);
      if (section) observer.observe(section);
    }
    return () => observer.disconnect();
  }, [activeHash, hasActiveProject]);

  const currentNavHash = hasActiveProject ? 'projects' : visibleSection;
  const isLight = theme === 'light';

  return (
    <header className="header" onBlur={(event) => {
      if (!event.currentTarget.contains(event.relatedTarget)) setMenuOpen(false);
    }}>
      <div className="shell header-inner">
        <Logo href={logoHref} />

        {!minimal && (
          <nav
            id="navigation"
            className={menuOpen ? 'nav open' : 'nav'}
            aria-label={t(SITE_META.mainNavLabel)}
            onClick={(event) => {
              const link = (event.target as HTMLElement).closest('a');
              if (!link) return;
              setMenuOpen(false);
              if (link.hash === window.location.hash) document.getElementById(link.hash.slice(1))?.focus();
            }}
          >
            {NAV_ITEMS.map((item) => (
              <a
                key={item.hash}
                href={`#${item.hash}`}
                aria-current={item.hash === currentNavHash ? 'location' : undefined}
              >
                <StableText labels={item.label} language={language} />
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

              <a className="btn" href={hasContact ? "#contact" : "#projects"}>
                <StableText language={language} labels={hasContact ? SITE_META.connectCta : ['Explore my work', 'Khám phá dự án']} />
              </a>
            </>
          )}
        </div>
      </div>
    </header>
  );
}
