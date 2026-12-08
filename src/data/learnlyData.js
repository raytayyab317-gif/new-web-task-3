export const COURSES = [
  {
    id: 'frontend-architecture',
    title: 'Modern Frontend Engineering with React & Tailwind',
    category: 'Web Development',
    level: 'Intermediate',
    duration: '8 weeks',
    lessons: 32,
    rating: '4.9',
    students: '4,280',
    instructor: 'Hannah Lin',
    price: '$49',
    image:
      'https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=900&q=80',
    description:
      'Build accessible, component-driven web applications from scratch using React 19, Vite, and utility-first design systems.',
  },
  {
    id: 'product-design-systems',
    title: 'UI/UX Foundations & Practical Design Systems',
    category: 'Product Design',
    level: 'Beginner',
    duration: '6 weeks',
    lessons: 24,
    rating: '4.8',
    students: '3,150',
    instructor: 'Tariq Mahmood',
    price: '$39',
    image:
      'https://images.unsplash.com/photo-1561070791-2526d30994b5?auto=format&fit=crop&w=900&q=80',
    description:
      'Master typography, spacing rhythm, interactive prototyping, and reusable component libraries for real product teams.',
  },
  {
    id: 'data-analytics-python',
    title: 'Applied Data Analytics & Visual Storytelling',
    category: 'Data & Analytics',
    level: 'Beginner',
    duration: '7 weeks',
    lessons: 28,
    rating: '4.9',
    students: '5,040',
    instructor: 'Dr. Elena Rostova',
    price: '$54',
    image:
      'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=900&q=80',
    description:
      'Turn messy datasets into clear decisions through structured exploration, metrics design, and executive-ready visual reports.',
  },
  {
    id: 'backend-apis-node',
    title: 'RESTful APIs, Auth & Cloud Deployment',
    category: 'Backend Systems',
    level: 'Intermediate',
    duration: '8 weeks',
    lessons: 30,
    rating: '4.7',
    students: '2,890',
    instructor: 'Marcus Vance',
    price: '$59',
    image:
      'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&w=900&q=80',
    description:
      'Design resilient server endpoints, input validation pipelines, authentication patterns, and automated deployment workflows.',
  },
];

export const HIGHLIGHTS = [
  {
    title: 'Project-First Curriculum',
    description:
      'Every module ends with a shippable portfolio artifact reviewed against real-world engineering and design rubrics.',
    icon: 'Layers',
  },
  {
    title: 'Practitioner Mentorship',
    description:
      'Learn directly from builders shipping software, design systems, and data products across modern tech teams.',
    icon: 'Users',
  },
  {
    title: 'Flexible Weekly Cadence',
    description:
      'Bite-sized video walkthroughs, interactive checklists, and self-paced labs designed around busy university and work schedules.',
    icon: 'Clock',
  },
  {
    title: 'Verified Skill Certificates',
    description:
      'Earn shareable completion credentials tied to the exact projects you built and published during each track.',
    icon: 'Award',
  },
];

export const STATS = [
  { label: 'Active Learners', value: '24,000+' },
  { label: 'Practical Courses', value: '48' },
  { label: 'Completion Rate', value: '91%' },
  { label: 'Average Course Rating', value: '4.9/5' },
];

export const TESTIMONIALS = [
  {
    name: 'Aisha Khan',
    role: 'CS Undergraduate & Frontend Intern',
    quote:
      'Learnly helped me move past tutorial fatigue. Within six weeks I had two clean React projects and the confidence to talk through architecture in interviews.',
    course: 'Modern Frontend Engineering',
  },
  {
    name: 'Daniel Brooks',
    role: 'Junior Product Designer',
    quote:
      'The design systems track broke down spacing, contrast, and component states in a way my university lectures never did. I use those templates daily.',
    course: 'UI/UX Foundations',
  },
  {
    name: 'Sofia Alvarez',
    role: 'Operations Analyst',
    quote:
      'Short lessons, clear exercises, and zero fluff. Being able to practice directly on realistic datasets made switching into an analytics role straightforward.',
    course: 'Applied Data Analytics',
  },
];

export const FAQS = [
  {
    question: 'Do I need prior coding or design experience to start?',
    answer:
      'No prior industry experience is required for our beginner tracks. Each course lists exact prerequisites upfront so you can pick the right starting point.',
  },
  {
    question: 'How much time should I set aside each week?',
    answer:
      'Most learners spend 4 to 6 hours per week watching lessons and completing hands-on labs. All materials stay available on-demand so you can pause or accelerate anytime.',
  },
  {
    question: 'What kind of projects will I build?',
    answer:
      'You will build multi-page responsive web apps, validated form workflows, reusable UI component kits, and data-backed dashboards ready for GitHub and Netlify.',
  },
  {
    question: 'Are certificates included after finishing a course?',
    answer:
      'Yes. Once you complete the core lessons and capstone checklist, you receive a digital completion summary detailing the practical skills you demonstrated.',
  },
  {
    question: 'Can university teams or study groups join together?',
    answer:
      'Absolutely. Reach out through our Contact page and we can share cohort guides and syllabus outlines for student clubs or campus workshops.',
  },
];

export const TEAM_MEMBERS = [
  {
    name: 'Hannah Lin',
    role: 'Co-Founder & Curriculum Lead',
    bio: 'Former staff frontend engineer passionate about turning complex web standards into clear, approachable studio labs.',
    image:
      'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Tariq Mahmood',
    role: 'Head of Design & Accessibility',
    bio: 'Product designer focused on inclusive typography, responsive layout systems, and human-centered learning interfaces.',
    image:
      'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Dr. Elena Rostova',
    role: 'Director of Data & Assessment',
    bio: 'University lecturer and applied statistician designing project rubrics that measure genuine problem-solving ability.',
    image:
      'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=600&q=80',
  },
  {
    name: 'Marcus Vance',
    role: 'Lead Platform Engineer',
    bio: 'Full-stack architect dedicated to fast tooling, clean developer workflows, and reliable cloud-native education infrastructure.',
    image:
      'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=600&q=80',
  },
];

export const ROUTE_META = {
  '/': {
    title: 'Learnly — Make room for what’s next',
    favicon: '/favicon-home.svg',
  },
  '/about': {
    title: 'About — Learnly',
    favicon: '/favicon-about.svg',
  },
  '/contact': {
    title: 'Contact — Learnly',
    favicon: '/favicon-contact.svg',
  },
  '/login': {
    title: 'Sign in — Learnly',
    favicon: '/favicon-login.svg',
  },
  '/register': {
    title: 'Sign up — Learnly',
    favicon: '/favicon-register.svg',
  },
};
