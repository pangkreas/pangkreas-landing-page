import type { TranslationSchema } from './types'

export const en: TranslationSchema = {
    nav: {
      home: 'Home',
      services: 'Services',
      about: 'About',
      blog: 'Blog',
      contact: 'Contact',
    },
    hero: {
      brandKicker: 'PANGKREAS',
      headline: 'Technology that works.',
      supportingCopy:
        'Connectivity, devices, infrastructure, software, media, and research — built around practical needs.',
      exploreCta: 'Explore our services',
      talkCta: 'Talk about your needs',
      photoAlt:
        'Engineering workstation with laptops, diagnostic test instruments, and practical electronics tools',
    },
    whatWeDo: {
      kicker: 'Capabilities',
      title: 'What we do',
      subtitle: 'Six focused operations built around practical needs.',
      exploreUnit: 'Open page',
      units: {
        connectivity: {
          id: 'connectivity',
          name: 'Connectivity',
          category: 'Connectivity & Devices',
          shortDesc: 'Pulsa, data, top-up and other digital connectivity services.',
          summary:
            'Reliable daily digital connectivity for individual users and business operations across mobile networks.',
          keyCapabilities: [
            'Mobile airtime & top-up distribution',
            'Multi-carrier data provisioning',
            'Digital distribution APIs',
            'Recurring & bulk fulfillment',
          ],
          typicalEngagement: 'Consumers, small businesses, and retail partners.',
          operatingFocus: 'Fast, automated fulfillment across major carriers.',
        },
        'device-center': {
          id: 'device-center',
          name: 'Device Center',
          category: 'Connectivity & Devices',
          shortDesc:
            'Buy, sell, service and maintain laptops, PCs, networking equipment, and other devices.',
          summary:
            'Full hardware lifecycle care: diagnostics, component-level repair, refurbishment, and equipment procurement.',
          keyCapabilities: [
            'Board-level diagnostics & repair',
            'Verified refurbishment & resale',
            'Office laptop & PC fleet maintenance',
            'Thermal servicing & component replacement',
          ],
          typicalEngagement: 'Individuals, creative studios, and office teams.',
          operatingFocus: 'Careful benchwork and tested replacement parts.',
        },
        'digital-infrastructure': {
          id: 'digital-infrastructure',
          name: 'Digital Infrastructure',
          category: 'Infrastructure & Software',
          shortDesc:
            'Device infrastructure, phone infrastructure, networking, and our direction toward Infrastructure as a Service.',
          summary:
            'Physical and network foundations: structured cabling, office telephony, local servers, and steady progression toward IaaS.',
          keyCapabilities: [
            'Structured cabling & network racks',
            'Office phone & VoIP infrastructure',
            'Local servers, firewalls, and switches',
            'Progression toward Infrastructure as a Service',
          ],
          typicalEngagement: 'Offices, commercial spaces, and multi-room facilities.',
          operatingFocus: 'Clean topology, tidy cabling, and reliable uptime.',
        },
        'digital-media-agency': {
          id: 'digital-media-agency',
          name: 'Digital Media Agency',
          category: 'Media & Research',
          shortDesc: 'Digital content, media production, creative services, and digital presence.',
          summary:
            'Understated digital content, documentary product photography, video production, and clear digital presence.',
          keyCapabilities: [
            'Product & technical photography',
            'Commercial & explainer video',
            'Visual identity & editorial design',
            'Digital presence management',
          ],
          typicalEngagement: 'Organizations seeking clear, authentic visual communication.',
          operatingFocus: 'Restrained design and documentary authenticity.',
        },
        'it-solutions': {
          id: 'it-solutions',
          name: 'IT Solutions',
          category: 'Infrastructure & Software',
          shortDesc:
            'Software development and technology solutions for businesses and organizations.',
          summary:
            'A consultative technology partner: understanding your problem first before recommending, building, or supporting systems.',
          keyCapabilities: [
            'Workflow & bottleneck assessment',
            'System integration & legacy updates',
            'Process automation & internal tools',
            'Targeted applications & ongoing support',
          ],
          typicalEngagement:
            'Businesses with manual bottlenecks or disconnected tools.',
          operatingFocus:
            'Understand → Assess → Recommend → Build → Support. No unnecessary software.',
        },
        'research-lab': {
          id: 'research-lab',
          name: 'Research Lab',
          category: 'Media & Research',
          shortDesc:
            'Research, experimentation, prototyping, and exploration of emerging practical technologies.',
          summary:
            'An applied engineering bench for hardware prototyping, sensor testing, and exploring practical emerging technologies.',
          keyCapabilities: [
            'Embedded & PCB prototyping',
            'Sensor & telemetry testing',
            'Edge connectivity experiments',
            'Practical feasibility studies',
          ],
          typicalEngagement: 'Internal R&D and early-stage practical prototypes.',
          operatingFocus: 'Hands-on prototyping and real-world validation.',
        },
      },
    },
    itSolutionsSection: {
      kicker: 'IT Solutions',
      headline: 'Technology should solve a problem.',
      supportingCopy:
        'We help businesses understand their technology needs, determine the right approach, and turn that approach into practical systems.',
      mindsetTitle: 'We start by asking: "What are you trying to achieve?"',
      mindsetDesc:
        'The answer is not always building new software. Often it means improving an existing system or connecting what you already have.',
      problemTitle: 'Where conversations usually begin',
      commonHurdle: 'Common situation',
      ourApproach: 'Our approach',
      scenarios: [
        {
          question: 'Have a process that still depends on manual work?',
          typicalRoot: 'Repetitive spreadsheets or manual daily messaging.',
          practicalApproach:
            'Lightweight workflow automation or focused internal tools without a costly overhaul.',
        },
        {
          question: "Systems that don't communicate with each other?",
          typicalRoot: 'Disconnected inventory, billing, or operations tools.',
          practicalApproach:
            'Direct API integrations so existing systems stay in sync.',
        },
        {
          question: 'Technology that has grown harder to maintain?',
          typicalRoot: 'Aging custom code or patchwork scripts.',
          practicalApproach:
            'Stabilize the core and replace only fragile components while keeping what works.',
        },
        {
          question: 'Not sure what should be built, replaced, or integrated?',
          typicalRoot: 'Clear business goals without certainty on the right technical path.',
          practicalApproach:
            'We audit your workflow with you and lay out honest options before building anything.',
        },
      ],
      methodologyTitle: 'Understand → Assess → Recommend → Build → Support',
      steps: [
        {
          title: 'Understand',
          description: 'Learn your workflow, constraints, and current tools.',
        },
        {
          title: 'Assess',
          description: 'Identify bottlenecks, gaps, and technical limits.',
        },
        {
          title: 'Recommend',
          description: 'Propose an approach matched to real needs and budget.',
        },
        {
          title: 'Build',
          description: 'Develop, integrate, or configure what is needed.',
        },
        {
          title: 'Support',
          description: 'Maintain and evolve the system as work changes.',
        },
      ],
      recommendationsTitle: 'The right answer is not always new software',
      recommendationsSubtitle: 'Depending on the assessment, the solution may be:',
      possibleOutcomes: [
        'Improving an existing system',
        'Integrating several systems',
        'Automating a manual process',
        'Replacing a legacy component',
        'Improving infrastructure',
        'Building a new application',
        'Creating internal tools',
        'Operating or maintaining the solution',
      ],
      ctaTitle: "Tell us what you're trying to solve.",
      ctaSubtitle: 'No sales pitch. Just a practical conversation about your workflow.',
      ctaButton: 'Talk about your needs',
      learnApproach: 'Read our IT Solutions approach',
    },
    philosophy: {
      kicker: 'Philosophy',
      heading: 'Built from practical needs.',
      supportingCopy:
        'Pangkreas works across physical technology, digital infrastructure, software, media, and research — connecting different capabilities to solve practical problems.',
    },
    ecosystem: {
      kicker: 'Ecosystem',
      title: 'Connected capabilities',
      subtitle: 'Each capability supports the next in one practical chain.',
      viewUnit: 'Open page',
      steps: [
        {
          id: 'connectivity',
          name: 'Connectivity',
          role: 'Access & Telecom',
          enables: 'Provides daily data and communication channels so devices stay reachable.',
        },
        {
          id: 'device-center',
          name: 'Device Center',
          role: 'Hardware & Service',
          enables: 'Maintains and provisions the laptops, PCs, and equipment teams rely on.',
        },
        {
          id: 'digital-infrastructure',
          name: 'Digital Infrastructure',
          role: 'Networks & Systems',
          enables: 'Connects devices into structured networks, telephony, and server setups.',
        },
        {
          id: 'it-solutions',
          name: 'IT Solutions',
          role: 'Software & Integration',
          enables: 'Builds and connects operational software on top of reliable infrastructure.',
        },
        {
          id: 'digital-media-agency',
          name: 'Digital Media Agency',
          role: 'Media & Presence',
          enables: 'Communicates real products and technical work with clarity.',
        },
        {
          id: 'research-lab',
          name: 'Research Lab',
          role: 'Applied Exploration',
          enables: 'Prototypes and tests practical emerging technologies for future work.',
        },
      ],
    },
    contact: {
      kicker: 'Conversation',
      title: "Tell us what you're trying to solve",
      subtitle:
        'We start by understanding your workflow and constraints before proposing any technology — no push for unnecessary software.',
      directEmail: 'Email',
      location: 'Location',
      locationCity: 'Jakarta Selatan, Indonesia',
      operatingHours: 'Hours',
      hoursTime: 'Monday — Friday, 09:00 – 18:00 WIB',
      form: {
        nameLabel: 'Name',
        namePlaceholder: 'Alex Chandra',
        emailPhoneLabel: 'Email or phone',
        emailPhonePlaceholder: 'alex@example.com / +62...',
        areaLabel: 'Focus area',
        generalOption: 'General Inquiry',
        messageLabel: 'What are you trying to solve?',
        messagePlaceholder: 'Briefly share your workflow, issue, or goal...',
        submitButton: 'Send message',
        errorName: 'Please enter your name.',
        errorContact: 'Please enter your email or phone.',
        errorMessage: 'Please enter a brief note.',
        errorContactFormat: 'Please enter a valid email address or phone number.',
        errorTooLong: 'That is a bit long. Please keep your name under 100 characters and your message under 5,000.',
        successTitle: 'Message received',
        successMessage:
          'Thank you, {name}. Our team for {unit} will review your note and reply directly.',
        successMessageEmail:
          'Your email app has opened with a note for {unit}. Send it and our team will reply directly.',
        submitting: 'Sending...',
        submitError:
          'Your message could not be sent. Please try again or email us directly at contact@pangkreas.com.',
        resetButton: 'Send another message',
      },
    },
    servicesPage: {
      kicker: 'Services',
      title: 'Six units, one practical way of working.',
      intro:
        'From connectivity and devices to infrastructure, software, media, and research. Pick the unit closest to your need, or tell us the problem and we will point you to the right one.',
    },
    aboutPage: {
      kicker: 'About Pangkreas',
      title: 'A technology and business group built around practical needs.',
      intro:
        'Pangkreas operates across connectivity, devices, infrastructure, software, media, and research. Each unit stands on its own and supports the others, so a single need can be handled end to end.',
    },
    blogPage: {
      kicker: 'Blog',
      title: 'Notes from the field.',
      intro: 'Writing about technology that works: projects, lessons learned, and how we approach problems.',
      emptyTitle: 'Our first post is on its way',
      emptyDesc: 'Nothing has been published yet. In the meantime, browse our services or talk to the team directly.',
      emptyCta: 'Browse services',
    },
    unitPage: {
      backToHome: 'Back to home',
      overview: 'Overview',
      capabilities: 'Key Capabilities',
      whoItServes: 'Typical Engagement',
      approach: 'Operating Focus',
      otherUnits: 'Other Business Units',
      inquireUnit: 'Talk about your needs',
    },
    footer: {
      tagline: 'Technology that works.',
      businessUnitsTitle: 'Business Units',
      locationTitle: 'Location',
      contactTitle: 'Contact',
      socialTitle: 'Network',
      copyright: 'Pangkreas. All rights reserved.',
      privacy: 'Privacy Policy',
      cookies: 'Cookie Policy',
      cookiePreferences: 'Cookie preferences',
    },
    consent: {
      bannerLabel: 'Cookie preferences',
      bannerText:
        'We use cookies and similar technologies to understand how visitors interact with our website and improve our services. You can choose whether to allow analytics cookies.',
      acceptAll: 'Accept All',
      rejectOptional: 'Reject Optional',
      preferences: 'Preferences',
      policyLink: 'Cookie Policy',
      dialogTitle: 'Cookie preferences',
      dialogIntro:
        'Choose which optional technologies we may use. You can change this at any time from the link in the footer.',
      necessaryTitle: 'Necessary',
      necessaryDesc:
        'Required for the website to work, such as remembering your language and these choices. Always on.',
      analyticsTitle: 'Analytics',
      analyticsDesc:
        'Helps us understand how visitors use the website (pages viewed, how far pages are scrolled, which contact links are used) so we can improve it. No form contents or contact details are collected.',
      marketingTitle: 'Marketing',
      marketingDesc: 'We do not use any marketing or advertising technologies.',
      alwaysOn: 'Always on',
      notUsed: 'Not used',
      save: 'Save preferences',
      close: 'Close',
    },
}
