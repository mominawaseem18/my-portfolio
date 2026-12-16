import {
  Code2,
  LayoutTemplate,
  Rocket,
  Gauge,
  ServerCog,
  Smartphone,
  Search,
  PenTool,
  Hammer,
  Send,
} from 'lucide-react'

export const NAV_LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'services', label: 'Services' },
  { id: 'projects', label: 'Projects' },
  { id: 'about', label: 'About' },
  { id: 'contact', label: 'Contact' },
]

export const CONTACT = {
  name: 'Alex Morgan',
  email: 'hello@alexmorgan.dev',
  phone: '+1 (415) 555-0142',
  location: 'San Francisco, CA — working worldwide',
  availability: 'Booking projects for Q1 2027',
}

export const TECH_STACK = [
  'React',
  'Next.js',
  'JavaScript',
  'Node.js',
  'Tailwind CSS',
  'PostgreSQL',
  'Figma',
  'Vercel',
]

export const SERVICES = [
  {
    icon: LayoutTemplate,
    title: 'Product Design & UX',
    summary: 'Interfaces that feel obvious from the first click, grounded in research and tested with real users.',
    points: ['User flows & wireframes', 'High-fidelity UI in Figma', 'Design systems & tokens'],
  },
  {
    icon: Code2,
    title: 'Web App Development',
    summary: 'Fast, accessible React and Next.js applications built to scale with your team and your users.',
    points: ['React & Next.js apps', 'Component libraries', 'Accessibility (WCAG 2.2)'],
  },
  {
    icon: Rocket,
    title: 'Launch & Growth',
    summary: 'From MVP to market — performance tuning, analytics, and iteration once real traffic arrives.',
    points: ['Performance audits', 'SEO foundations', 'A/B testing & analytics'],
  },
]

export const EXTRA_SERVICES = [
  {
    icon: ServerCog,
    title: 'API & Backend Integration',
    summary: 'Connecting your frontend to payments, CMSs, and third-party APIs in a clean, maintainable way.',
    points: ['REST & GraphQL', 'Auth flows', 'Headless CMS setup'],
  },
  {
    icon: Smartphone,
    title: 'Responsive & Mobile-First',
    summary: 'Every layout considered from a 320px phone up to a 4K display — no afterthought breakpoints.',
    points: ['Mobile-first CSS', 'Touch interactions', 'Progressive enhancement'],
  },
  {
    icon: Gauge,
    title: 'Performance Optimization',
    summary: 'Faster load times mean higher conversion. I find the bottlenecks and remove them.',
    points: ['Core Web Vitals', 'Bundle analysis', 'Image & font strategy'],
  },
]

export const PROCESS = [
  {
    step: '01',
    icon: Search,
    title: 'Discover',
    text: 'We define goals, audiences, and constraints so every decision later has a reason behind it.',
  },
  {
    step: '02',
    icon: PenTool,
    title: 'Design',
    text: 'Wireframes become polished prototypes you can click through and give feedback on early.',
  },
  {
    step: '03',
    icon: Hammer,
    title: 'Build',
    text: 'Clean, tested, component-driven code delivered in weekly increments you can see live.',
  },
  {
    step: '04',
    icon: Send,
    title: 'Launch',
    text: 'We ship, measure, and refine. Handover includes docs so your team owns it confidently.',
  },
]

export const PROJECT_CATEGORIES = ['All', 'Fintech', 'Healthcare', 'E-commerce', 'SaaS', 'Mobile', 'Logistics']

export const PROJECTS = [
  {
    id: 'ledgerly',
    title: 'Ledgerly Finance Dashboard',
    category: 'Fintech',
    image: '/projects/fintech.png',
    description: 'A real-time cash-flow dashboard that helped 4,000+ small businesses forecast 90 days ahead.',
    details:
      'Ledgerly needed to turn messy bank feeds into clear decisions. I designed and built a modular dashboard with live charts, smart categorization, and exportable reports. The result cut monthly reconciliation time by 60%.',
    tags: ['React', 'Next.js', 'Recharts'],
    result: '60% faster reconciliation',
    year: '2026',
  },
  {
    id: 'carebook',
    title: 'CareBook Patient Portal',
    category: 'Healthcare',
    image: '/projects/health.png',
    description: 'Accessible appointment booking for a network of 30 clinics, built mobile-first.',
    details:
      'Patients were abandoning phone queues. CareBook introduced self-serve booking, reminders, and secure messaging with a focus on accessibility for older users. Online bookings grew 3x within the first quarter.',
    tags: ['React', 'Tailwind', 'A11y'],
    result: '3x online bookings',
    year: '2025',
  },
  {
    id: 'nordform',
    title: 'Nordform Storefront',
    category: 'E-commerce',
    image: '/projects/commerce.png',
    description: 'A headless storefront for a Scandinavian furniture brand with sub-second page loads.',
    details:
      'Nordform moved off a slow template theme to a custom headless storefront. Optimized imagery, instant search, and a streamlined checkout lifted conversion by 28% year over year.',
    tags: ['Next.js', 'Shopify', 'Vercel'],
    result: '+28% conversion',
    year: '2025',
  },
  {
    id: 'taskflow',
    title: 'Taskflow Workspace',
    category: 'SaaS',
    image: '/projects/saas.png',
    description: 'Kanban-based project management with drag-and-drop and keyboard-first workflows.',
    details:
      'Taskflow wanted a tool power users would love. I built a fast kanban interface with optimistic updates, keyboard shortcuts, and a shared design system used across three product teams.',
    tags: ['React', 'Node.js', 'PostgreSQL'],
    result: '12k weekly active users',
    year: '2024',
  },
  {
    id: 'pulse',
    title: 'Pulse Fitness Companion',
    category: 'Mobile',
    image: '/projects/mobile.png',
    description: 'A progressive web app for tracking workouts, streaks, and recovery goals.',
    details:
      'Pulse is an installable PWA with offline support, animated progress rings, and gentle nudges. Seven-day retention rose to 46%, well above the category average.',
    tags: ['PWA', 'React', 'IndexedDB'],
    result: '46% 7-day retention',
    year: '2024',
  },
  {
    id: 'routewise',
    title: 'RouteWise Fleet Tracker',
    category: 'Logistics',
    image: '/projects/logistics.png',
    description: 'Live fleet visibility and delivery ETAs for a regional logistics operator.',
    details:
      'Dispatchers juggled spreadsheets and phone calls. RouteWise brought live vehicle positions, ETA predictions, and exception alerts into one screen, reducing late deliveries by 35%.',
    tags: ['Next.js', 'Mapbox', 'WebSockets'],
    result: '35% fewer late deliveries',
    year: '2023',
  },
]

export const TESTIMONIALS = [
  {
    quote:
      'Alex took a vague idea and turned it into a product our customers genuinely enjoy using. Communication was clear every single week.',
    name: 'Priya Raman',
    role: 'Founder, Ledgerly',
  },
  {
    quote:
      'Rare combination of design taste and engineering rigor. Our storefront is faster than it has ever been and conversion proves it.',
    name: 'Erik Lindqvist',
    role: 'Head of Digital, Nordform',
  },
  {
    quote:
      'Accessibility was non-negotiable for us. Alex treated it as a core feature, not a checklist — our patients noticed immediately.',
    name: 'Dr. Maya Okafor',
    role: 'COO, CareBook Clinics',
  },
]

export const FAQS = [
  {
    q: 'What does a typical project timeline look like?',
    a: 'Most marketing sites take 3–5 weeks and product MVPs take 6–12 weeks. After our discovery call I share a detailed timeline with weekly milestones.',
  },
  {
    q: 'Do you work with existing teams and codebases?',
    a: 'Absolutely. I often join in-house teams to lead frontend architecture, build design systems, or unblock a critical launch.',
  },
  {
    q: 'How do you price projects?',
    a: 'Fixed-scope projects are priced per milestone. Ongoing work is billed on a monthly retainer. You always know the cost before work begins.',
  },
  {
    q: 'What happens after launch?',
    a: 'Every project includes 30 days of post-launch support, documentation, and a handover session. Optional maintenance plans are available.',
  },
]

export const SKILLS = [
  { group: 'Frontend', items: ['React', 'Next.js', 'JavaScript (ES2024)', 'HTML5', 'CSS3', 'Tailwind CSS'] },
  { group: 'Design', items: ['Figma', 'Design Systems', 'Prototyping', 'User Research'] },
  { group: 'Tooling', items: ['Git', 'Vite', 'Vercel', 'Jest', 'Playwright', 'Storybook'] },
]
