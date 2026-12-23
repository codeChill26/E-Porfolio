import type {
  LocalizedText,
  NavItem,
  ProfileLinks,
} from '../types/portfolio';

export const PROFILE_LINKS: ProfileLinks = {
  email: '',
  linkedin: 'https://www.linkedin.com/in/phil-huynh-5b8a73317/',
  facebook: 'https://www.facebook.com/kim.phuc.396771',
  zalo: 'https://zalo.me/0902477473',
  github: '',
  resume: '',
  tisobi: '',
};

export const socialLinks = [
  { label: 'LinkedIn', href: PROFILE_LINKS.linkedin },
  { label: 'Facebook', href: PROFILE_LINKS.facebook },
  { label: 'Zalo', href: PROFILE_LINKS.zalo },
  { label: 'GitHub', href: PROFILE_LINKS.github },
].filter(({ href }) => href.trim());

export const hasContact = Boolean(PROFILE_LINKS.email || socialLinks.length);

export const SITE_META = {
  brandName: 'Phil Huynh',
  brandMark: 'PH',
  skipToContent: ['Skip to content', 'Đến nội dung'] as LocalizedText,
  connectCta: ["Let’s connect", 'Kết nối'] as LocalizedText,
  mainNavLabel: ['Main navigation', 'Điều hướng chính'] as LocalizedText,
  footerNavLabel: ['Footer navigation', 'Điều hướng cuối trang'] as LocalizedText,
};

export const NAV_ITEMS: readonly NavItem[] = [
  { hash: 'home', label: ['Home', 'Trang chủ'] },
  { hash: 'projects', label: ['Work', 'Dự án'] },
  { hash: 'about', label: ['My story', 'Chuyện của mình'] },
  { hash: 'approach', label: ['Perspectives', 'Góc nhìn'] },
  { hash: 'expertise', label: ['Toolkit', 'Công cụ'] },
  { hash: 'experience', label: ['Background', 'Hành trình'] },
  { hash: 'contact', label: ['Connect', 'Kết nối'] },
];

export const FOOTER_NAV_HASHES = new Set(['home', 'about', 'projects', 'approach', 'contact']);

export const PROJECTS_UI_COPY = {
  readCaseStudy: ['Read the story', 'Đọc câu chuyện'] as LocalizedText,
  allProjects: ['All projects', 'Tất cả dự án'] as LocalizedText,
  visitTisobi: ['Visit TISOBI', 'Ghé thăm TISOBI'] as LocalizedText,
};
