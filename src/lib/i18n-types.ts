export const LOCALES = ['en', 'id'] as const;
export type Locale = (typeof LOCALES)[number];

export function isLocale(value: string): value is Locale {
  return value === 'en' || value === 'id';
}

export interface Messages {
  brand: {
    name: string;
    fullName: string;
    role: string;
    location: string;
    statusTicker: string;
  };
  nav: {
    about: string;
    experience: string;
    toolkit: string;
    work: string;
    connect: string;
    archive: string;
    studio: string;
    menu: string;
    close: string;
  };
  hero: {
    greeting: string;
    eyebrow: string;
    headline: string;
    subcopy: string;
    downloadCv: string;
    generatingCv: string;
    quickBio: string;
    studioLink: string;
    scrollHint: string;
  };
  about: {
    eyebrow: string;
    heading: string;
    credentialTag: string;
  };
  experience: {
    eyebrow: string;
    heading: string;
    subcopy: string;
    workTitle: string;
    educationTitle: string;
    toolkitEyebrow: string;
    toolkitHeading: string;
    toolkitSubcopy: string;
  };
  showcase: {
    eyebrow: string;
    heading: string;
    subcopy: string;
    allFilter: string;
    viewAll: string;
    backHome: string;
  };
  connect: {
    eyebrow: string;
    heading: string;
    subcopy: string;
    leftHeader: string;
    leftTag: string;
    rightHeader: string;
    rightTag: string;
    copyEmail: string;
    copiedEmail: string;
    whatsappLabel: string;
    locationLabel: string;
    availabilityLabel: string;
    availabilityValue: string;
    resumeTitle: string;
    resumeBody: string;
    downloadResume: string;
    studioTitle: string;
    studioBody: string;
    visitStudio: string;
  };
  readmeModal: {
    trigger: string;
    title: string;
    subtitle: string;
  };
  footer: {
    navigationLabel: string;
    directLabel: string;
    ecosystemLabel: string;
    replySla: string;
    builtNote: string;
  };
}
