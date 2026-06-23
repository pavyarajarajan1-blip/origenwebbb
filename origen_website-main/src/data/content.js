export const navLinks = [
  { label: 'Home', path: '/' },
  { label: 'About', path: '/about' },
  { label: 'Team', path: '/team' },
  { label: 'Services', path: '/services' },
  { label: 'Impact', path: '/impact' },
  { label: 'Careers & Contact', path: '/careers-contact' },
]

export const services = [
  {
    id: 'app-dev',
    title: 'App Development',
    description: 'Android apps, community apps, and NGO systems built for real-world impact.',
    icon: 'smartphone',
  },
  {
    id: 'web-dev',
    title: 'Website Development',
    description: 'NGO websites, business sites, and event platforms that engage audiences.',
    icon: 'monitor',
  },
  {
    id: 'ngo-systems',
    title: 'NGO Digital Systems',
    description: 'Volunteer coordination, event management, and operational dashboards.',
    icon: 'users',
  },
  {
    id: 'student-platforms',
    title: 'Student Platforms',
    description: 'Internship systems, learning platforms, and Community Connect initiatives.',
    icon: 'graduation',
  },
  {
    id: 'social-impact',
    title: 'Social Impact Solutions',
    description: 'Volunteer systems, donation platforms, and awareness applications.',
    icon: 'heart',
  },
]

export const impactStats = [
  { value: 2500, suffix: '+', label: 'Students Supported', icon: 'users' },
  { value: 120, suffix: '+', label: 'NGOs Supported', icon: 'handshake' },
  { value: 180, suffix: '+', label: 'Projects Delivered', icon: 'rocket' },
  { value: 25, suffix: '+', label: 'Communities Reached', icon: 'globe' },
]

export const departments = [
  {
    name: 'Technology & Product Development',
    emoji: '💻',
    description: 'Designs, engineers, and ships scalable products and technical platforms that power ORIGEN services.',
  },
  {
    name: 'Operations',
    emoji: '⚙️',
    description: 'Coordinates delivery, processes, and infrastructure to keep projects running smoothly and reliably.',
  },
  {
    name: 'Marketing & Branding',
    emoji: '📣',
    description: 'Builds brand strategy, outreach campaigns, and communications to amplify ORIGEN’s mission and impact.',
  },
  {
    name: 'Human Resources (HR)',
    emoji: '👥',
    description: 'Recruits, develops, and supports talent while fostering a healthy, inclusive workplace culture.',
  },
  {
    name: 'Finance & Legal',
    emoji: '💼',
    description: 'Manages budgeting, accounting, compliance, and legal guidance to support sustainable growth.',
  },
  {
    name: 'Research & Innovation',
    emoji: '🔬',
    description: 'Explores new technologies, prototypes solutions, and advances R&D to drive future impact.',
  },
  {
    name: 'Business Development & Partnerships',
    emoji: '🤝',
    description: 'Forms strategic partnerships, identifies growth opportunities, and drives collaborations with NGOs and stakeholders.',
  },
  {
    name: 'Media & Creative',
    emoji: '🎨',
    description: 'Produces visual, multimedia, and storytelling assets to engage audiences and communicate impact.',
  },
  {
    name: 'Community & Impact',
    emoji: '🌍',
    description: 'Engages communities, measures social outcomes, and ensures programs deliver meaningful results.',
  },
]

export const projects = [
  {
    title: 'Leo Hopeville',
    category: 'Community Website',
    description: 'Website built for the Leo Hopeville community — www.leohopeville.org',
    stack: ['Website'],
    url: 'https://www.leohopeville.org',
  },
  {
    title: 'NGO Management System',
    category: 'NGO Digital Systems',
    description: 'Platform built for volunteer coordination and event management.',
    stack: ['React', 'Node.js', 'PostgreSQL'],
  },
  {
    title: 'Student Internship Platform',
    category: 'Student Platforms',
    description: 'Digital system connecting students with opportunities and mentorship.',
    stack: ['Next.js', 'Firebase'],
  },
  {
    title: 'Community Awareness Website',
    category: 'Social Impact Solutions',
    description: 'Interactive awareness platform designed for public engagement.',
    stack: ['React', 'Tailwind'],
  },
  
]

export const impactStories = [
  {
    title: 'Student Growth',
    description: 'Over 2,500 students gained access to mentorship and internship opportunities through our platforms.',
    tag: 'Education',
  },
  {
    title: 'NGO Transformation',
    description: '120+ NGOs streamlined operations with digital volunteer and event management systems.',
    tag: 'Partnerships',
  },
  {
    title: 'Community Initiatives',
    description: 'Awareness campaigns reached 25+ communities, driving meaningful local engagement.',
    tag: 'Community',
  },
]

export const impactTimeline = [
  { year: '2022', title: 'ORIGEN Founded', description: 'Started with a mission to build technology for social good.' },
  { year: '2023', title: 'First NGO Partnerships', description: 'Launched digital systems for Lions and Leo club initiatives.' },
  { year: '2024', title: 'Student Platform Launch', description: 'Connected thousands of students to mentorship opportunities.' },
  { year: '2025', title: 'Regional Expansion', description: 'Extended impact across Sri Lanka and international communities.' },
  { year: '2026', title: 'Global Vision', description: 'Scaling digital impact tools for NGOs worldwide.' },
]

export const testimonials = [
  {
    quote: 'ORIGEN transformed how we coordinate volunteers. Their platform saved us countless hours.',
    author: 'Lions Club District Lead',
    role: 'NGO Partner',
  },
  {
    quote: 'The internship platform connected our students with real opportunities. Truly life-changing.',
    author: 'University Program Director',
    role: 'Education Partner',
  },
  {
    quote: 'Purpose-driven technology that actually understands community needs.',
    author: 'Community Organizer',
    role: 'Local Initiative',
  },
]

export const careerOpportunities = [
  { title: 'Internships', description: 'Hands-on experience building real social impact projects.' },
  { title: 'Volunteer Programs', description: 'Contribute your skills to meaningful community initiatives.' },
  { title: 'Developer Roles', description: 'Build apps, platforms, and systems that change lives.' },
  { title: 'Design Opportunities', description: 'Shape beautiful, accessible experiences for global users.' },
]

export const whyJoin = [
  'Purpose-driven work',
  'Social impact at scale',
  'Innovation culture',
  'Growth opportunities',
]

export const footerLinks = {
  quick: [
    { label: 'Home', path: '/' },
    { label: 'About', path: '/about' },
    { label: 'Team', path: '/team' },
    { label: 'Services', path: '/services' },
    { label: 'Impact', path: '/impact' },
    { label: 'Careers & Contact', path: '/careers-contact' },
  ],
  services: services.map((s) => ({ label: s.title, path: '/services' })),
}

export const contactInfo = {
  email: 'origen.enterprise@gmail.com',
  phone: '+91 81228 71550',
  whatsapp: 'https://wa.me/918122871550',
  instagram: 'https://www.instagram.com/origen.inc',
}
