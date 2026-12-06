import { SITE_META } from '../data/portfolio';

interface LogoProps {
  href?: string;
}

export function Logo({ href = '#home' }: LogoProps) {
  return (
    <a className="logo" href={href}>
      <span className="logo-mark" aria-hidden="true">
        {SITE_META.brandMark}
      </span>
      {SITE_META.brandName}
    </a>
  );
}
