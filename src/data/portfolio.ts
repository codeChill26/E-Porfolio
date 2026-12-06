import type {
  HubTrackCard,
  LocalizedText,
  NavItem,
  ProfileLinks,
  SparkSpec,
} from '../types/portfolio';

export const PROFILE_LINKS: ProfileLinks = {
  email: '',
  linkedin: '',
  github: '',
  resume: '',
  tisobi: '',
};

export const SITE_META = {
  brandName: 'Phil Huỳnh',
  brandMark: 'PH',
  skipToContent: ['Skip to content', 'Đến nội dung'] as LocalizedText,
  connectCta: ["Let's Connect", 'Kết nối với mình'] as LocalizedText,
  mainNavLabel: ['Main navigation', 'Điều hướng chính'] as LocalizedText,
  footerNavLabel: ['Footer navigation', 'Điều hướng cuối trang'] as LocalizedText,
};

export const NAV_ITEMS: readonly NavItem[] = [
  { hash: 'home', label: ['Home', 'Trang chủ'] },
  { hash: 'about', label: ['About', 'Giới thiệu'] },
  { hash: 'expertise', label: ['Expertise', 'Chuyên môn'] },
  { hash: 'projects', label: ['Projects', 'Dự án'] },
  { hash: 'experience', label: ['Experience', 'Kinh nghiệm'] },
  { hash: 'contact', label: ['Contact', 'Liên hệ'] },
];

export const FOOTER_NAV_HASHES = new Set(['home', 'about', 'expertise', 'projects', 'contact']);

export const HERO_SPARKS: readonly SparkSpec[] = [
  { x: '27%', y: '12%', turn: '8deg', delay: '-1s' },
  { x: '40%', y: '36%', turn: '28deg', delay: '-3s' },
  { x: '49%', y: '65%', turn: '-20deg', delay: '-2s' },
  { x: '77%', y: '17%', turn: '-19deg', delay: '-1s' },
  { x: '82%', y: '61%', turn: '10deg', delay: '-2.8s' },
  { x: '69%', y: '76%', turn: '32deg', delay: '-3.2s' },
];

export const PROJECTS_UI_COPY = {
  readCaseStudy: ['Read case study', 'Xem chi tiết'] as LocalizedText,
  allProjects: ['All projects', 'Tất cả dự án'] as LocalizedText,
  visitTisobi: ['Visit TISOBI', 'Ghé thăm TISOBI'] as LocalizedText,
};

export const HUB_COPY = {
  pageTitle: ['Phil Huỳnh — Portfolio Hub', 'Phil Huỳnh — Chọn hồ sơ chuyên môn'] as LocalizedText,
  eyebrow: ['Portfolio directory', 'Danh mục hồ sơ'] as LocalizedText,
  heading: ['Two Tracks. One Builder.', 'Hai hướng đi. Một tư duy giải pháp.'] as LocalizedText,
  intro: [
    'Select the dedicated portfolio tailored to the role you are hiring for. Each page stands alone with focused skills, projects, and case studies.',
    'Chọn trang hồ sơ chuyên biệt tương ứng với vị trí tuyển dụng. Mỗi trang hoạt động độc lập với bộ kỹ năng, dự án và case study riêng.',
  ] as LocalizedText,
  hint: [
    'Direct application URLs: /ai-engineer/ · /strategic-marketer/',
    'Đường dẫn gửi CV trực tiếp: /ai-engineer/ · /strategic-marketer/',
  ] as LocalizedText,
  footerRole: ['AI Engineer · Strategic Marketer', 'AI Engineer · Strategic Marketer'] as LocalizedText,
};

export const HUB_TRACKS: readonly HubTrackCard[] = [
  {
    id: 'ai-engineer',
    href: './ai-engineer/',
    eyebrow: ['Engineering track', 'Hồ sơ kỹ thuật'],
    title: ['AI Engineer', 'AI Engineer'],
    summary: [
      'Conversational AI, AI agents, workflow automation, and full-stack software architecture built around practical business problems.',
      'AI hội thoại, AI Agent, tự động hóa quy trình và kiến trúc phần mềm full-stack giải quyết bài toán thực tế.',
    ],
    tags: [
      ['AI Agents · Automation · Full-stack', 'AI Agent · Tự động hóa · Full-stack'],
      ['HC-Robot · TISOBI · SnapOn', 'HC-Robot · TISOBI · SnapOn'],
    ],
    cta: ['Open AI Engineer Portfolio', 'Mở trang AI Engineer'],
    iconPath: 'M8 10h32v27H8z M16 21h3m10 0h3m-14 8h12 M24 10V4m-5 39h10 M4 19v10m40-10v10',
  },
  {
    id: 'strategic-marketer',
    href: './strategic-marketer/',
    eyebrow: ['Strategy & growth track', 'Hồ sơ chiến lược'],
    title: ['Strategic Marketer', 'Strategic Marketer'],
    summary: [
      'Customer discovery, market positioning, value proposition design, and product validation backed by technical & AI literacy.',
      'Nghiên cứu khách hàng, định vị thị trường, thiết kế tuyên ngôn giá trị và kiểm chứng sản phẩm trên nền tảng am hiểu công nghệ & AI.',
    ],
    tags: [
      ['Positioning · Discovery · GTM', 'Định vị · Khách hàng · Chiến lược'],
      ['TISOBI · SnapOn · HC-Robot', 'TISOBI · SnapOn · HC-Robot'],
    ],
    cta: ['Open Strategic Marketer Portfolio', 'Mở trang Strategic Marketer'],
    iconPath: 'M24 6a18 18 0 1 0 0 36 18 18 0 0 0 0-36z M24 15a9 9 0 1 0 0 18 9 9 0 0 0 0-18z M24 24l15-15 M32 9h7v7',
  },
];
