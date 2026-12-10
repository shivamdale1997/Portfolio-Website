export interface NavItem {
  id: string;
  label: string;
}

export interface MetricItem {
  value: string;
  label: string;
  detail: string;
}

export interface ImpactItem {
  metric: string;
  description: string;
}

export interface SkillGroup {
  title: string;
  subtitle: string;
  items: string[];
}

export interface ExperienceProject {
  name?: string;
  bullets: string[];
}

export interface ExperienceItem {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  isCurrent?: boolean;
  projects: ExperienceProject[];
  techStack: string[];
}

export interface EducationItem {
  degree: string;
  shortDegree: string;
  institution: string;
  location: string;
  year: string;
}

export const PERSONAL_INFO = {
  name: 'Shivam Dale',
  initials: 'SD',
  role: 'Software Engineer | Ruby on Rails Developer',
  experienceYears: '4+ Years',
  phoneDisplay: '+91 7697569911',
  phoneHref: 'tel:+917697569911',
  email: 'sid451111@gmail.com',
  emailHref: 'mailto:sid451111@gmail.com',
  linkedinUrl: 'https://linkedin.com/in/shivam-dale-5b2499225',
  location: 'Noida / Indore, India (open to Relocate)',
  resumePath: `${import.meta.env.BASE_URL}Shivam_Dale_Resume.pdf`,
  resumeFilename: 'Shivam_Dale_Resume.pdf',
} as const;

export const NAV_ITEMS: NavItem[] = [
  { id: 'about', label: 'About' },
  { id: 'skills', label: 'Skills' },
  { id: 'experience', label: 'Experience' },
  { id: 'education', label: 'Education' },
  { id: 'resume', label: 'Resume' },
  { id: 'contact', label: 'Contact' },
];

export const HERO_METRICS: MetricItem[] = [
  {
    value: '4+ yrs',
    label: 'Engineering Experience',
    detail: 'Ruby on Rails & JS systems',
  },
  {
    value: '',
    label: 'API Integrations',
    detail: 'Onboarding, payments & shipping',
  },
  {
    value: '',
    label: 'Backend Features',
    detail: 'Consistent production delivery',
  },
  {
    value: '',
    label: 'Jobs Automated',
    detail: 'Reusable Sidekiq services',
  },
];

export const SUMMARY_PARAGRAPHS: string[] = [
  'Software Engineer specializing in building scalable, high-performance applications using Ruby on Rails and JavaScript. Experienced in backend architecture, RESTful API development, and complex third-party integrations across onboarding, rewards, and service-booking platforms.',
  'I focus on engineering solutions that improve system reliability, streamline business operations, and optimize application performance through efficient background processing, reusable services, and database optimization.',
  'My work is driven by measurable impact, continuous improvement, and engineering excellence.',
];

export const ENGINEERING_IMPACT: ImpactItem[] = [
  {
    metric: '30%+',
    description:
      'improvement in application performance through query optimization and efficient database operations.',
  },
  {
    metric: '40%+',
    description:
      'reduction in manual operational effort through workflow automation and asynchronous job processing.',
  },
  {
    metric: '99%+',
    description:
      'API reliability through robust error handling, optimized integrations, and resilient backend services.',
  },
  {
    metric: '25%+',
    description:
      'improvement in development efficiency through reusable services, code quality practices, and streamlined workflows.',
  },
];

export const SKILL_GROUPS: SkillGroup[] = [
  {
    title: 'Languages & Frameworks',
    subtitle: 'Backend services, admin interfaces, and automated test suites',
    items: [
      'Ruby on Rails',
      'JavaScript',
      'RESTful APIs',
      'ActiveAdmin',
      'RSpec',
      'React JS'
    ],
  },
  {
    title: 'Data & Infrastructure',
    subtitle: 'Persistence, caching, async job processing, and object storage',
    items: [
      'PostgreSQL',
      'Redis',
      'Sidekiq',
      'AWS-S3',
      'CI/CD Pipelines',
      'GitHub',
      'Gitlab',
      'Docker'
    ],
  },
  {
    title: 'Engineering Practices',
    subtitle: 'Architecture, reliability, quality assurance, and team mentorship',
    items: [
      'API Integration',
      'System Analysis',
      'System Design',
      'Performance Optimization',
      'Debugging & Troubleshooting',
      'Code Reviews',
      'Unit/Integration/End-to-End Testing',
    ],
  },
];

export const EXPERIENCES: ExperienceItem[] = [
  {
    id: 'prismberry',
    role: 'Software Engineer',
    company: 'Prismberry Technologies',
    location: 'Noida, India',
    period: 'Apr 2025 – Present',
    isCurrent: true,
    projects: [
      {
        name: 'Zaggle Propel — Employee Rewards & Channel Partner Incentive Platform',
        bullets: [
          'Architected scalable user onboarding workflows using Sidekiq background jobs to boost throughput and scalability.',
          'Built a reusable, centralized onboarding service for multi-client user onboarding and reward allocation.',
          'Enhanced stock procurement and inventory management systems, resolved production issues and performance bottlenecks, collaborated with Product, QA, Business, and Engineering teams, led stakeholder and customer demos, supported multi-client adaptability, and mentored interns and freshers.',
        ],
      },
    ],
    techStack: [
      'Ruby on Rails',
      'Sidekiq',
      'Redis',
      'PostgreSQL',
      'RESTful APIs',
      'JavaScript',
      'React JS'
    ],
  },
  {
    id: 'zelite',
    role: 'Software Engineer',
    company: 'Zelite Solutions Pvt. Ltd.',
    location: 'Indore, India',
    period: 'Aug 2024 – Jan 2025',
    projects: [
      {
        name: 'Student Internship Discovery & Application Platform',
        bullets: [
          'Built core Rails features for student registration, profile management, searchable and filterable internship discovery, application workflows, authentication, and an ActiveAdmin management dashboard.',
        ],
      },
      {
        name: 'Multi-Region Service Booking & Appointment Management Platform (UAE, India, UK)',
        bullets: [
          'Designed RESTful APIs for web and mobile clients and integrated third-party payment and communication APIs.',
          'Built end-to-end booking, rescheduling, cancellation, and payment workflows.',
          'Optimized database queries, wrote unit/integration/E2E tests, performed full-stack debugging, led code reviews, and mentored junior developers and interns.',
        ],
      },
    ],
    techStack: [
      'Ruby on Rails',
      'RESTful APIs',
      'ActiveAdmin',
      'PostgreSQL',
      'JavaScript',
      'Third-Party APIs',
    ],
  },
  {
    id: 'yuvasoft',
    role: 'Software Engineer - Ruby on Rails Developer',
    company: 'Yuvasoft Solutions Pvt. Ltd.',
    location: 'Indore, India',
    period: 'Jun 2022 – May 2024',
    projects: [
      {
        name: 'Comprehensive Multi-Country E-commerce Platform',
        bullets: [
          'Built a configurable admin panel for website content, mobile app behavior, homepage layouts, and email templates without code changes.',
          'Implemented centralized media management with MinIO and integrated shipping and courier providers (Shiprocket for India, Shiprocket Meena for Dubai, EasyPost for USA).',
          'Built discount and promo code management, optimized SQL and database performance, maintained clean Rails architecture and RSpec unit tests, and collaborated on debugging and code reviews.',
        ],
      },
    ],
    techStack: [
      'Ruby on Rails',
      'PostgreSQL',
      'MinIO',
      'RSpec',
      'Shiprocket',
      'EasyPost',
      'SQL Optimization',
    ],
  },
];

export const EDUCATION: EducationItem[] = [
  {
    degree: 'Master of Computer Application (MCA)',
    shortDegree: 'MCA',
    institution: 'SAGE University',
    location: 'Indore, Madhya Pradesh, India',
    year: '2022',
  },
  {
    degree: 'Bachelor of Computer Application (BCA)',
    shortDegree: 'BCA',
    institution: 'Dr. A.P.J. Abdul Kalam University',
    location: 'Indore, Madhya Pradesh, India',
    year: '2019',
  },
];
