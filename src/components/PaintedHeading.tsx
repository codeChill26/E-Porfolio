import type { Language, LocalizedText } from '../types/portfolio';
import { StableText } from './StableText';

interface HeadingProps {
  labels: LocalizedText;
  language: Language;
  accent: string | LocalizedText;
}

export function PaintedHeading(props: HeadingProps) {
  return <h2><StableText {...props} /></h2>;
}
