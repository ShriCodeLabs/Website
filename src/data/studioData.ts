export const LOGO_IMAGE_PATH = '/assets/aistudio/image_74dca544__1__d378e145.jpg';
export const STUDIO_WORKSPACE_IMAGE = '/src/assets/images/shricode_studio_workspace_1797093164388.jpg';

export const STUDIO_DETAILS = {
  founder: 'Rishi Shrivastav',
  founderRole: 'Founder & Principal Engineer',
  email: 'shricodelabs@zohomail.in',
  location: 'Indiranagar, Bengaluru · Remote Worldwide',
  timezones: 'Available across US, EU & APAC timezones',
  established: 'Est. 2021',
};

export const STUDIO_HIGHLIGHTS = [
  { value: '42', label: 'Shipped client systems since 2021' },
  { value: '99.95%', label: 'Measured uptime across client APIs' },
  { value: '6 wks', label: 'Median time from kickoff to launch' },
  { value: '100%', label: 'Direct senior engineering ownership' },
];

export interface ServiceItem {
  index: string;
  title: string;
  description: string;
}

export const SERVICES: ServiceItem[] = [
  {
    index: '01.',
    title: 'Web & App Development',
    description:
      'Custom websites, customer portals, and interactive web applications built to load fast and scale smoothly.',
  },
  {
    index: '02.',
    title: 'Product & UI Design',
    description:
      'Clean, intuitive interfaces and cohesive visual systems crafted around real user clarity.',
  },
  {
    index: '03.',
    title: 'APIs & Cloud Infrastructure',
    description:
      'Dependable backends, databases, and automated deployments so your software runs without friction.',
  },
];

export interface EngagementOption {
  id: string;
  title: string;
  timeline: string;
  description: string;
}

export const ENGAGEMENT_OPTIONS: EngagementOption[] = [
  {
    id: 'mvp',
    title: 'Focused Product MVP',
    timeline: '6–8 Weeks',
    description: 'Take a validated idea from clear plan to live production launch.',
  },
  {
    id: 'pod',
    title: 'Dedicated Engineering Pod',
    timeline: 'Monthly Retainer',
    description: 'Work directly with senior engineers embedded alongside your product roadmap.',
  },
  {
    id: 'audit',
    title: 'Code & UI Review',
    timeline: '2 Weeks',
    description: 'Practical performance, architecture, and interface improvements with clean fixes.',
  },
];
