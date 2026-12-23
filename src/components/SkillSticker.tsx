import { SvgIcon } from './SvgIcon';

const icons: Record<string, string> = {
  'customer-discovery': 'M17 10a7 7 0 1 1-14 0 7 7 0 1 1 14 0M15 15l6 6M12 8a2 2 0 1 1-4 0 2 2 0 1 1 4 0M6 14q4-6 8 0',
  'positioning-value': 'M20 11a8.5 8.5 0 1 1-7-7M16 12a4.5 4.5 0 1 1-5-4M12 12l6-6V3l3-2v3h2l-2 2h-3',
  'market-validation': 'M3 3v18h18M7 17v-3m5 3v-6m5 6V9M6 9l5-4 3 2 7-5m-4 0h4v4',
  'ai-marketing-ops': 'M10 4q0 8 8 9-8 1-8 9-1-8-8-9 7-1 8-9ZM19 2v6m-3-3h6M19 17v4m-2-2h4',
  'ai-agents': 'M4 6h16v13H4zM12 6V2M8 11v1m8-1v1m-7 3h6M1 10v5m22-5v5',
  'workflow-automation': 'M2 3h7v7H2zM15 14h7v7h-7zM12 6h7v5m-3-3 3 3 3-3M12 18H5v-5m-3 3 3-3 3 3',
  'full-stack': 'M7 6l-6 6 6 6m10-12 6 6-6 6M14 3l-4 18',
  'system-architecture': 'M12 2l10 5-10 5L2 7zM2 12l10 5 10-5M2 17l10 5 10-5',
};

export function SkillSticker({ id }: { id: string }) {
  return <span className="skill-sticker"><SvgIcon path={icons[id]} /></span>;
}
