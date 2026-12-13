export const LOGO_IMAGE_PATH = '/assets/aistudio/image_74dca544__1__d378e145.jpg';

export const STUDIO_DETAILS = {
  brand: 'ShriCode Labs',
  handle: '@shricodelabs',
  email: 'shricodelabs@zohomail.in',
  founderNote: 'Founded at 17 by a Class 12 Developer & Designer',
  founderName: 'Rishi Shrivastav',
  currentProject: 'Coaching Institute Platform',
};

export interface ServiceItem {
  id: 'web-apps' | 'brand-design';
  index: string;
  label: string;
  title: string;
  points: string[];
}

export const SERVICES: ServiceItem[] = [
  {
    id: 'web-apps',
    index: '01.',
    label: 'Web & Apps',
    title: 'Websites & Mobile Apps',
    points: [
      'Fast, mobile-responsive websites',
      'Custom web & Android apps',
      'Currently building: Coaching Institute Platform',
    ],
  },
  {
    id: 'brand-design',
    index: '02.',
    label: 'Brand Design',
    title: 'Logos & Posters',
    points: [
      'Minimalist & modern logo identity',
      'Promotional posters & event banners',
      'Social media kits & brand assets',
    ],
  },
];

export const INQUIRE_STEPS = [
  {
    step: '01.',
    title: 'DM or Email Your Idea',
    description: 'Reach out via email or @shricodelabs with what you want to build.',
  },
  {
    step: '02.',
    title: 'Discuss Goals & Timeline',
    description: 'We align on features, design direction, and realistic delivery milestones.',
  },
  {
    step: '03.',
    title: 'Design, Build & Launch',
    description: 'We design, develop, test across devices, and ship your product cleanly.',
  },
];
