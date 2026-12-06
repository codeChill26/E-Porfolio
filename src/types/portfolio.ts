export type Language = 'en' | 'vi';
export type Theme = 'dark' | 'light';
export type LocalizedText = readonly [en: string, vi: string];

export interface ProfileLinks {
  readonly email: string;
  readonly linkedin: string;
  readonly github: string;
  readonly resume: string;
  readonly tisobi: string;
}

export interface NavItem {
  readonly hash: string;
  readonly label: LocalizedText;
}

export interface SparkSpec {
  readonly x: string;
  readonly y: string;
  readonly turn: string;
  readonly delay: string;
}

export interface ProfileFact {
  readonly label: LocalizedText;
  readonly value: LocalizedText;
}

export interface ExpertiseItem {
  readonly id: string;
  readonly title: LocalizedText;
  readonly state: LocalizedText;
  readonly copy: LocalizedText;
  readonly tags: readonly [readonly string[], readonly string[]];
}

export interface ProjectSection {
  readonly title: LocalizedText;
  readonly copy: LocalizedText;
}

export interface Project {
  readonly slug: string;
  readonly name: string;
  readonly category: LocalizedText;
  readonly role: LocalizedText;
  readonly title: LocalizedText;
  readonly mark: string;
  readonly summary: LocalizedText;
  readonly sections: readonly ProjectSection[];
}

export interface ExperienceItem {
  readonly id: string;
  readonly title: LocalizedText;
  readonly copy: LocalizedText;
}

export interface ApproachStep {
  readonly id: string;
  readonly title: LocalizedText;
  readonly copy: LocalizedText;
  readonly question: LocalizedText;
  readonly iconPath: string;
}

export interface HeroCopy {
  readonly greeting: LocalizedText;
  readonly portraitAlt: LocalizedText;
  readonly descriptionLead: LocalizedText;
  readonly descriptionBody: LocalizedText;
  readonly exploreProjects: LocalizedText;
  readonly focusTitle: LocalizedText;
  readonly focusItems: readonly LocalizedText[];
  readonly location: LocalizedText;
  readonly scrollExplore: LocalizedText;
}

export interface AboutCopy {
  readonly eyebrow: LocalizedText;
  readonly heading: LocalizedText;
  readonly paragraphs: readonly LocalizedText[];
  readonly quote: LocalizedText;
  readonly facts: readonly ProfileFact[];
}

export interface BeyondCopy {
  readonly sectionId: string;
  readonly eyebrow: LocalizedText;
  readonly heading: LocalizedText;
  readonly paragraphs: readonly LocalizedText[];
  readonly tags: readonly LocalizedText[];
}

export interface ContactCopy {
  readonly eyebrow: LocalizedText;
  readonly heading: LocalizedText;
  readonly description: LocalizedText;
  readonly note: LocalizedText;
  readonly emailLabel: LocalizedText;
  readonly resumeLabel: LocalizedText;
}

export interface PortfolioTrackData {
  readonly id: 'ai-engineer' | 'strategic-marketer';
  readonly pageTitle: LocalizedText;
  readonly role: LocalizedText;
  readonly hero: HeroCopy;
  readonly about: AboutCopy;
  readonly expertiseSection: {
    readonly eyebrow: LocalizedText;
    readonly heading: LocalizedText;
    readonly items: readonly ExpertiseItem[];
  };
  readonly projectsSection: {
    readonly eyebrow: LocalizedText;
    readonly heading: LocalizedText;
    readonly intro: LocalizedText;
    readonly items: readonly Project[];
  };
  readonly experienceSection: {
    readonly eyebrow: LocalizedText;
    readonly heading: LocalizedText;
    readonly items: readonly ExperienceItem[];
  };
  readonly approachSection: {
    readonly eyebrow: LocalizedText;
    readonly heading: LocalizedText;
    readonly steps: readonly ApproachStep[];
  };
  readonly beyond: BeyondCopy;
  readonly contact: ContactCopy;
}

export interface HubTrackCard {
  readonly id: 'ai-engineer' | 'strategic-marketer';
  readonly href: string;
  readonly eyebrow: LocalizedText;
  readonly title: LocalizedText;
  readonly summary: LocalizedText;
  readonly tags: readonly LocalizedText[];
  readonly cta: LocalizedText;
  readonly iconPath: string;
}
