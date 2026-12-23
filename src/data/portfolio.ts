import posture from '@/assets/posture.webp'
import aural from '@/assets/aural.webp'
import campus from '@/assets/campus.webp'
import stockflow from '@/assets/stockflow.webp'
import profilePhoto from '@/assets/sai-about.webp'

export const profile = {
  name: 'Sai Sithu Phyo',
  avatar: profilePhoto,
  title: 'Software Engineer & Web Developer',
  location: 'Chiang Rai, Thailand',
  address: 'Fa-thi soi-8',
  phone: '0618095740',
  email: 'saisithuphyo123@gmail.com',
  github: 'https://github.com/VIKHADR1',
  summary: [
    'I’m based in Chiang Rai, Thailand, where I studied software engineering at Mae Fah Luang University. I got my start as a freelance frontend developer in 2023.',
    'What draws me to animation is the timing. It reminds me of playing guitar, where a brief pause can change the feel of an entire phrase.',
    'In my free time, I’m usually listening to music or getting lost in a game. When I want a break from screens, I go for a swim.',
  ],
}

export const experience = [
  {
    role: 'Software Engineering Intern',
    company: 'GenTech House',
    period: '2025 – 2026',
    highlights: [
      'Built the Laravel backend for an inventory system that connects product records, customer orders and service teams.',
      'Designed the MySQL schema and REST endpoints for creating, editing and retrieving orders with multiple line items.',
      'Kept order totals consistent by saving line items and recalculating prices within a single database transaction.',
      'Traced defects across the API and database, tested fixes and refined queries with the development team.',
    ],
  },
  {
    role: 'Freelance Frontend Developer',
    company: 'InAct Tech',
    period: '2023 – 2025 (Remote)',
    highlights: [
      'Worked directly with clients to turn business requirements into page layouts and interactive workflows.',
      'Built responsive interfaces in JavaScript and Bootstrap, adapting navigation and content to desktop and mobile screens.',
      'Reviewed usability with clients and refined the interfaces through successive rounds of feedback.',
    ],
  },
]

export const projects = [
  {
    id: 'aural',
    title: 'Aural',
    type: 'Interactive ear training',
    poster: aural,
    site: 'https://aural-practice.onrender.com/',
    repo: profile.github + '/EarTrainingApp',
    technologies: ['React', 'Tone.js', 'Spring Boot', 'PostgreSQL'],
    description:
      'I turned listening practice into seven progressive training tracks. Musicians can compare notes, recognize chords and revisit the intervals they find hardest.',
  },
  {
    id: 'campuspulse',
    title: 'CampusPulse',
    type: 'Campus events platform',
    poster: campus,
    site: 'https://campuspulse-discover.onrender.com/',
    repo: profile.github + '/Event-Finder',
    technologies: ['Next.js', 'TypeScript', 'Drizzle', 'PostgreSQL'],
    description:
      'Students can find events and join a waitlist when seats fill up. I built the registration, check-in and attendance tools that keep organizers and students in sync.',
  },
  {
    id: 'stockflow',
    title: 'Stockflow',
    type: 'Inventory management system',
    poster: stockflow,
    site: 'https://stockflow-vikhadr.onrender.com/',
    repo: profile.github + '/Inventory-Management-Web-App',
    technologies: ['Laravel', 'Vue.js', 'PostgreSQL'],
    description:
      'I built the API and relational data model that connect stock, customer orders and service teams. Each account has its own inventory, with a public tour for trying the workflow.',
  },
  {
    id: 'posture-pal',
    title: 'Posture Pal',
    type: 'Desktop companion',
    poster: posture,
    site: 'https://vikhadr1.github.io/Posture-Pal/',
    repo: profile.github + '/Posture-Pal',
    technologies: ['TypeScript', 'Electron', 'MediaPipe'],
    description:
      'I built a desktop fox that nudges you when you slouch, cheers when you sit up, and naps when you step away. Pose detection runs locally so camera footage stays on your device.',
  },
] as const

export type Project = (typeof projects)[number]
export type ProjectId = Project['id']

export const skills = [
  {
    title: 'Agentic coding',
    description:
      'Break features into tasks for coding agents, define acceptance criteria, review diffs and verify changes with tests.',
  },
  {
    title: 'AI development',
    description:
      'Connect language models to relevant data with retrieval-augmented generation and run computer vision models on device.',
  },
  {
    title: 'System design',
    description:
      'Map how services exchange data, separate responsibilities and design relational schemas that protect data integrity.',
  },
  {
    title: 'Full-stack engineering',
    description:
      'Build responsive interfaces, authenticated REST APIs and the business logic behind them.',
  },
  {
    title: 'Performance & reliability',
    description:
      'Trace bugs across the stack, optimize SQL queries and test critical paths before shipping.',
  },
]

export const stack = [
  'PHP',
  'Laravel',
  'Java',
  'Spring Boot',
  'JavaScript',
  'TypeScript',
  'Vue.js',
  'React',
  'Next.js',
  'Bootstrap',
  'Python',
  'LangChain',
  'Dart',
  'Flutter',
  'MySQL',
  'PostgreSQL',
  'Firebase',
]

export const education = [
  {
    degree: 'Bachelor of Engineering in Software Engineering',
    school: 'Mae Fah Luang University',
    period: '2022 – 2026',
  },
  {
    degree: 'Harvard CS50 Certification',
    school: 'Harvard University (Online)',
    period: '2023',
  },
]

export const activities = [
  {
    title: 'MFU Coding Club',
    description: 'Participated in coding competitions and collaborative software projects.',
  },
  {
    title: 'Hackathon Participant',
    description:
      'Developed a full-stack web application within 48 hours using Spring Boot and Bootstrap.',
  },
]

export const navLinks = [
  { id: 'home', label: 'Intro' },
  { id: 'projects', label: 'Projects' },
  { id: 'experience', label: 'Experience' },
  { id: 'skills', label: 'Skills' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

export const numberLabel = (value: number) => String(value).padStart(2, '0')
