/**
 * CODE VENTURES — Central Event Configuration
 * ---------------------------------------------------------------------------
 * Edit this file to update the Google Form registration URL, round details,
 * special announcement, student coordinators, and footer contact info.
 */

export const GOOGLE_FORM_URL = 'https://forms.gle/GUKJwiBDAZ9nGD5HA';
export const WHATSAPP_COMMUNITY_URL = 'https://chat.whatsapp.com/GqcQY0l3bbNFqXL1ESwdqJ';

export interface EventMeta {
  name: string;
  date: string;
  institution: string;
  tagline: string;
}

export const EVENT_META: EventMeta = {
  name: 'CODE VENTURES',
  date: 'December 21, 2026',
  institution: 'BIET, Davangere',
  tagline: 'Assemble Your Mindset. Architect the Venture. Command Technology.',
};

export const EVENT_COUNTDOWN = {
  /** Confirmed event date (YYYY-MM-DD) in IST */
  date: '2026-12-21',
  /**
   * Configurable event start time in 24-hour HH:MM:SS (IST / Asia/Kolkata).
   * Leave empty ('') until the official start time is confirmed.
   */
  startTimeIst: '',
  timeZone: 'Asia/Kolkata',
} as const;

export interface RoundLevel {
  number: string;
  label: string;
  icon: 'code' | 'clue' | 'unlock';
}

export interface RoundItem {
  id: number;
  code: string;
  accent: 'blue' | 'purple' | 'red';
  /** Leave empty until round names are finalized */
  name: string;
  /** Leave empty until round descriptions are finalized */
  description: string;
  duration?: string;
  tagline?: string;
  levels?: RoundLevel[];
  howItWorks?: string[];
  skillsTested?: string;
  designedBy?: string;
}

export const COMPETITION_ROUNDS: RoundItem[] = [
  {
    id: 1,
    code: 'ROUND 01',
    accent: 'blue',
    name: 'MINDLOCK – THE ULTIMATE MIND CHALLENGE',
    description: '',
    duration: '90 MINUTES',
    tagline: "Think beyond limits. Crack the challenges. Prove your team's mindset.",
    levels: [
      { number: '01', label: 'LEVEL 01 – CODE DECODER', icon: 'code' },
      { number: '02', label: 'LEVEL 02 – CLUE HUNTER', icon: 'clue' },
      { number: '03', label: 'LEVEL 03 – FINAL ESCAPE', icon: 'unlock' },
    ],
    designedBy: 'Vijay Kumar K N',
  },
  {
    id: 2,
    code: 'ROUND 02',
    accent: 'purple',
    name: 'CORPORATE CHAOS',
    description:
      'Welcome to the world of business! Build your own virtual company, make important decisions, manage money and resources, and compete with other teams. Handle unexpected challenges and see if your company can survive the competition.',
    howItWorks: [
      'Run your own virtual company.',
      'Take on different business challenges.',
      'Manage money, resources and risks.',
      'Make quick decisions and compete with other teams.',
    ],
    skillsTested:
      'Business Strategy, Financial Management, Leadership, Teamwork and Decision-Making.',
    tagline: 'Build your empire. Survive the chaos. Dominate the market.',
    designedBy: 'Umer H U',
  },
  {
    id: 3,
    code: 'ROUND 03',
    accent: 'red',
    name: 'RE:ENGINEER',
    description:
      'Uncover hidden logic, analyse systems, and reverse engineer the unknown. Test your creativity, observation, and problem-solving skills through exciting challenges.',
    tagline: 'Break it down. Decode it. RE:ENGINEER it!',
    designedBy: 'Adarsha B U',
  },
];

export interface SpecialAnnouncement {
  /** Leave empty until an official announcement is ready */
  title: string;
  /** Leave empty until an official announcement is ready */
  message: string;
  /** Optional timestamp or tag (e.g. "Dec 2026") */
  tag: string;
}

export const SPECIAL_ANNOUNCEMENT: SpecialAnnouncement = {
  title: '',
  message: '',
  tag: '',
};

export interface Coordinator {
  id: string;
  /** Replace with coordinator's full name */
  name: string;
  /** Replace with role/designation (e.g. "Student Coordinator") */
  role: string;
  /** Add image URL or path in /public (leave empty for placeholder avatar) */
  photoUrl: string;
  /** Replace with phone number */
  phone: string;
  /** Replace with email address */
  email: string;
  accent: 'blue' | 'purple' | 'red';
}

export const STUDENT_COORDINATORS: Coordinator[] = [
  {
    id: 'coord-1',
    name: 'Umer H U',
    role: 'Student Coordinator',
    photoUrl: '/coordinators/umer.jpg',
    phone: '9148093956',
    email: '',
    accent: 'blue',
  },
  {
    id: 'coord-2',
    name: 'Adarsha B U',
    role: 'Student Coordinator',
    photoUrl: '/coordinators/adarsha.jpg',
    phone: '9482118099',
    email: '',
    accent: 'purple',
  },
  {
    id: 'coord-3',
    name: 'K N Vijay Kumar',
    role: 'Student Coordinator',
    photoUrl: '/coordinators/vijay.png',
    phone: '9008181187',
    email: '',
    accent: 'red',
  },
  {
    id: 'coord-4',
    name: 'Tarun V',
    role: 'Student Coordinator',
    photoUrl: '/coordinators/tarun.jpg',
    phone: '7483988674',
    email: '',
    accent: 'blue',
  },
  {
    id: 'coord-5',
    name: 'Manoj',
    role: 'Student Coordinator',
    photoUrl: '/coordinators/manoj.jpg',
    phone: '8088916995',
    email: '',
    accent: 'purple',
  },
  {
    id: 'coord-6',
    name: 'Bharat',
    role: 'Student Coordinator',
    photoUrl: '/coordinators/bharat.jpg',
    phone: '99458 89076',
    email: '',
    accent: 'red',
  },
  {
    id: 'coord-7',
    name: 'Nisarga G N',
    role: 'Student Coordinator',
    photoUrl: '/coordinators/nisarga.jpg',
    phone: '7483632685',
    email: '',
    accent: 'blue',
  },
];

export interface ChiefGuest {
  /** Leave empty until chief guest is finalized */
  name: string;
  /** Leave empty until chief guest designation is finalized */
  designation: string;
  /** Add image URL or path in /public (leave empty for placeholder avatar) */
  photoUrl: string;
  /** Leave empty until chief guest bio/description is finalized */
  description: string;
}

export const CHIEF_GUEST: ChiefGuest = {
  name: '',
  designation: '',
  photoUrl: '',
  description: '',
};

export interface Dignitary {
  id: string;
  name: string;
  designation: string;
  /** Add image URL or path in /public (leave empty for placeholder avatar) */
  photoUrl: string;
}

export const RESPECTED_DIGNITARIES: Dignitary[] = [
  {
    id: 'dig-4',
    name: 'Prof. Radhika Priya Y R',
    designation: 'Club Coordinator',
    photoUrl: '/faculty/radhika-priya.png',
  },
  {
    id: 'dig-3',
    name: 'Dr. Vinutha H P',
    designation: 'Programme Coordinator',
    photoUrl: '/faculty/vinutha.jpg',
  },
  {
    id: 'dig-1',
    name: 'Prof. Y. Vrushabendrappa',
    designation: 'Director, BIET, Davangere',
    photoUrl: '/faculty/vrushabendrappa.jpg',
  },
  {
    id: 'dig-2',
    name: 'Dr. H. B. Aravind',
    designation: 'Principal, BIET, Davangere',
    photoUrl: '/faculty/aravind.jpg',
  },
];

export interface EventCoordinator {
  id: string;
  name: string;
  designation: string;
  /** Add image URL or path in /public (leave empty for placeholder avatar) */
  photoUrl: string;
}

export const EVENT_COORDINATORS: EventCoordinator[] = [
  {
    id: 'ec-2',
    name: 'Prof. Priyanka R N',
    designation: 'Event Coordinator',
    photoUrl: '/faculty/priyanka.png',
  },
  {
    id: 'ec-1',
    name: 'Prof. Madhu B G',
    designation: 'Event Coordinator',
    photoUrl: '/faculty/madhu.png',
  },
];

export interface FaqItem {
  id: string;
  /** Leave empty until FAQ question is finalized */
  question: string;
  /** Leave empty until FAQ answer is finalized */
  answer: string;
}

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    question: 'Who can participate?',
    answer: 'The Code Ventures is open to all UG students. Inter-college teams are allowed.',
  },
  {
    id: 'faq-2',
    question: 'What is the team size?',
    answer:
      'Teams must have 2 to 4 members. A participant can be part of only one team, and the team leader submits the details of all members.',
  },
  {
    id: 'faq-3',
    question: 'Where do we register?',
    answer: 'Registration happens on this official website. Use the Register buttons on this page.',
  },
  {
    id: 'faq-4',
    question: 'What should we bring to the offline round?',
    answer: 'A valid college ID for every member, laptops, and chargers.',
  },
];

export const FOOTER_CONTACT = {
  emailPlaceholder: 'vijaykumarkn20@gmail.com',
  phonePlaceholder: '+91 90081 81187',
  venue: 'Bapuji Institute of Engineering and Technology, Davangere',
};

