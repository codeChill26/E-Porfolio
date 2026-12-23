import { StableText } from './StableText';
import { hasContact, PROFILE_LINKS, socialLinks } from '../data/portfolio';
import type { ContactCopy, Language, LocalizedText } from '../types/portfolio';
import { PaintedHeading } from './PaintedHeading';
import { Reveal } from './Reveal';

interface ContactProps {
  contact: ContactCopy;
  language: Language;
  t: (text: LocalizedText) => string;
}

function SocialIcon({ label }: { label: string }) {
  return (
    <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true">
      {label === 'Facebook' && <>
        <circle cx="12" cy="12" r="12" fill="#1877f2" />
        <path fill="white" d="M14 24V14h3l.5-4H14V8c0-1 .4-1.5 1.7-1.5H18V3.2C12 2 10 4 10 8v2H7v4h3v10z" />
      </>}
      {label === 'LinkedIn' && <>
        <rect width="24" height="24" rx="4" fill="#0a66c2" />
        <circle cx="5.5" cy="5.5" r="2" fill="white" />
        <path fill="white" d="M4 9h3.2v11H4zm6 0h3v1.5C15 7.4 21 8 21 14v6h-3.4v-6c0-3.2-4.3-3.2-4.3.4V20H10z" />
      </>}
      {label === 'Zalo' && <>
        <rect width="24" height="24" rx="6" fill="#0866ff" />
        <path fill="white" d="M5 1H19Q23 1 23 6V17Q17 23 8 20L3 21L5 18Q-2 9 5 1" />
        <text x="12" y="14" textAnchor="middle" fontFamily="Arial" fontWeight="bold" fontSize="9" fill="#075be2">Zalo</text>
      </>}
    </svg>
  );
}

export function Contact({ contact, language, t }: ContactProps) {
  return (
    <section id="contact" className="section contact" tabIndex={-1}>
      <Reveal className="shell">
        <p className="eyebrow"><StableText language={language} labels={contact.eyebrow} /></p>
        <PaintedHeading language={language} labels={contact.heading} accent={['connect', 'kết nối']} />
        <p><StableText language={language} labels={contact.description} /></p>

        <div id="contact-links" className="buttons" hidden={!hasContact}>
          {PROFILE_LINKS.email && (
            <a className="btn primary" href={`mailto:${PROFILE_LINKS.email}`}><StableText language={language} labels={contact.emailLabel} /></a>
          )}
          {socialLinks.map(({ label, href }) => (
            <a key={label} className="btn social-link" href={href} target="_blank" rel="noopener noreferrer">
              <SocialIcon label={label} />{label}
              <span aria-hidden="true">↗</span>
              <span className="sr-only">{t([' (opens in a new tab)', ' (mở trong tab mới)'])}</span>
            </a>
          ))}
        </div>
        <div className="buttons contact-secondary">
          <a className={hasContact ? 'work-link' : 'btn primary'} href="#projects">
            <StableText language={language} labels={['Explore my work', 'Khám phá dự án']} />
            {hasContact && <span aria-hidden="true">↑</span>}
          </a>
          {PROFILE_LINKS.resume && <a className="btn" href={PROFILE_LINKS.resume} download><StableText language={language} labels={contact.resumeLabel} /></a>}
          {!hasContact && <a className="btn" href="#projects/tisobi"><StableText language={language} labels={contact.note} /> ↗</a>}
        </div>
      </Reveal>
    </section>
  );
}
