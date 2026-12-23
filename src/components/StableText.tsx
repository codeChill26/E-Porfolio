import type { Language, LocalizedText } from '../types/portfolio';

interface StableTextProps {
  labels: LocalizedText;
  language: Language;
  accent?: string | LocalizedText;
}

function highlight(text: string, accent?: string) {
  if (!accent) return text;
  const start = text.indexOf(accent);
  if (start < 0) return text;
  return <>{text.slice(0, start)}<em className="paint">{accent}</em>{text.slice(start + accent.length)}</>;
}

export function StableText({ labels, language, accent }: StableTextProps) {
  // Both translations size the same grid cell, so switching preserves the layout.
  return (
    <span className="stable-text">
      <span aria-hidden={language !== 'en'}>{highlight(labels[0], typeof accent === 'string' ? accent : accent?.[0])}</span>
      <span aria-hidden={language !== 'vi'}>{highlight(labels[1], typeof accent === 'string' ? accent : accent?.[1])}</span>
    </span>
  );
}
