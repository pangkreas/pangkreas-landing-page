import type { UnitId } from '@/constants/units'

export type Language = 'id' | 'en'

export interface UnitTranslation {
  id: UnitId;
  name: string;
  category: string;
  shortDesc: string;
  summary: string;
  keyCapabilities: string[];
  typicalEngagement: string;
  operatingFocus: string;
}

export interface TranslationSchema {
  nav: {
    home: string;
    services: string;
    about: string;
    blog: string;
    contact: string;
  };
  hero: {
    brandKicker: string;
    headline: string;
    supportingCopy: string;
    exploreCta: string;
    talkCta: string;
    photoAlt: string;
  };
  whatWeDo: {
    kicker: string;
    title: string;
    subtitle: string;
    exploreUnit: string;
    units: Record<UnitId, UnitTranslation>;
  };
  itSolutionsSection: {
    kicker: string;
    headline: string;
    supportingCopy: string;
    mindsetTitle: string;
    mindsetDesc: string;
    problemTitle: string;
    commonHurdle: string;
    ourApproach: string;
    scenarios: Array<{
      question: string;
      typicalRoot: string;
      practicalApproach: string;
    }>;
    methodologyTitle: string;
    steps: Array<{
      title: string;
      description: string;
    }>;
    recommendationsTitle: string;
    recommendationsSubtitle: string;
    possibleOutcomes: string[];
    ctaTitle: string;
    ctaSubtitle: string;
    ctaButton: string;
    learnApproach: string;
  };
  philosophy: {
    kicker: string;
    heading: string;
    supportingCopy: string;
  };
  ecosystem: {
    kicker: string;
    title: string;
    subtitle: string;
    viewUnit: string;
    steps: Array<{
      id: UnitId;
      name: string;
      role: string;
      enables: string;
    }>;
  };
  contact: {
    kicker: string;
    title: string;
    subtitle: string;
    directEmail: string;
    location: string;
    locationCity: string;
    operatingHours: string;
    hoursTime: string;
    form: {
      nameLabel: string;
      namePlaceholder: string;
      emailPhoneLabel: string;
      emailPhonePlaceholder: string;
      areaLabel: string;
      generalOption: string;
      messageLabel: string;
      messagePlaceholder: string;
      submitButton: string;
      errorName: string;
      errorContact: string;
      errorMessage: string;
      errorContactFormat: string;
      errorTooLong: string;
      successTitle: string;
      successMessage: string;
      successMessageEmail: string;
      submitting: string;
      submitError: string;
      resetButton: string;
    };
  };
  servicesPage: {
    kicker: string;
    title: string;
    intro: string;
  };
  aboutPage: {
    kicker: string;
    title: string;
    intro: string;
  };
  blogPage: {
    kicker: string;
    title: string;
    intro: string;
    emptyTitle: string;
    emptyDesc: string;
    emptyCta: string;
  };
  unitPage: {
    backToHome: string;
    overview: string;
    capabilities: string;
    whoItServes: string;
    approach: string;
    otherUnits: string;
    inquireUnit: string;
  };
  footer: {
    tagline: string;
    businessUnitsTitle: string;
    locationTitle: string;
    contactTitle: string;
    socialTitle: string;
    copyright: string;
    privacy: string;
    cookies: string;
    cookiePreferences: string;
  };
  consent: {
    bannerLabel: string;
    bannerText: string;
    acceptAll: string;
    rejectOptional: string;
    preferences: string;
    policyLink: string;
    dialogTitle: string;
    dialogIntro: string;
    necessaryTitle: string;
    necessaryDesc: string;
    analyticsTitle: string;
    analyticsDesc: string;
    marketingTitle: string;
    marketingDesc: string;
    alwaysOn: string;
    notUsed: string;
    save: string;
    close: string;
  };
}
