import { StableText } from './StableText';
import { FOOTER_NAV_HASHES, NAV_ITEMS, SITE_META } from '../data/portfolio';
import type { Language, LocalizedText } from '../types/portfolio';
import { Logo } from './Logo';

interface FooterProps {
  role: LocalizedText;
  showNav?: boolean;
  logoHref?: string;
  language: Language;
  t: (text: LocalizedText) => string;
}

export function Footer({ role, showNav = true, logoHref = '#home', language, t }: FooterProps) {
  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      <div className="shell">
        <Logo href={logoHref} />
        {showNav && (
          <nav className="footer-nav" aria-label={t(SITE_META.footerNavLabel)}>
            {NAV_ITEMS.filter((item) => FOOTER_NAV_HASHES.has(item.hash)).map((item) => (
              <a key={item.hash} href={`#${item.hash}`}>
                <StableText language={language} labels={item.label} />
              </a>
            ))}
          </nav>
        )}
        <small>
          © <span id="year">{year}</span> {SITE_META.brandName} · <StableText language={language} labels={role} />
        </small>
      </div>
    </footer>
  );
}
