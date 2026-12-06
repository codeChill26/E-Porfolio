import { PROFILE_LINKS } from '../data/portfolio';
import type { ContactCopy, LocalizedText } from '../types/portfolio';
import { Reveal } from './Reveal';

interface ContactProps {
  contact: ContactCopy;
  t: (text: LocalizedText) => string;
}

interface ContactLinkItem {
  readonly href: string;
  readonly label: string;
  readonly className: string;
  readonly download?: boolean;
  readonly external?: boolean;
}

export function Contact({ contact, t }: ContactProps) {
  const links: ContactLinkItem[] = [];

  if (PROFILE_LINKS.email) {
    links.push({
      href: `mailto:${PROFILE_LINKS.email}`,
      label: t(contact.emailLabel),
      className: 'btn primary',
    });
  }
  if (PROFILE_LINKS.linkedin) {
    links.push({
      href: PROFILE_LINKS.linkedin,
      label: 'LinkedIn',
      className: 'btn',
      external: true,
    });
  }
  if (PROFILE_LINKS.github) {
    links.push({
      href: PROFILE_LINKS.github,
      label: 'GitHub',
      className: 'btn',
      external: true,
    });
  }
  if (PROFILE_LINKS.resume) {
    links.push({
      href: PROFILE_LINKS.resume,
      label: t(contact.resumeLabel),
      className: 'btn',
      download: true,
    });
  }

  const hasLinks = links.length > 0;

  return (
    <section id="contact" className="section contact" tabIndex={-1}>
      <Reveal className="shell">
        <p className="eyebrow">{t(contact.eyebrow)}</p>
        <h2>{t(contact.heading)}</h2>
        <p>{t(contact.description)}</p>

        <div id="contact-links" className="buttons" hidden={!hasLinks}>
          {links.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={item.className}
              download={item.download ? '' : undefined}
              target={item.external ? '_blank' : undefined}
              rel={item.external ? 'noreferrer' : undefined}
            >
              {item.label}
            </a>
          ))}
        </div>

        <p id="contact-note" hidden={hasLinks}>
          {t(contact.note)}
        </p>
      </Reveal>
    </section>
  );
}
