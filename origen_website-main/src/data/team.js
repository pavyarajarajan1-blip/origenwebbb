/**
 * ADD YOUR TEAM HERE
 * ------------------
 * 1. Put photos in the `public/team/` folder (e.g. public/team/founder.jpg)
 * 2. Fill in the fields below. Leave a field as "" if you don't need it.
 * 3. For core team, copy the template object and paste it inside the coreTeam array.
 */

export const founder = {
  name: 'Sharan Kumar',
  role: 'Founder & Chairman',
  /** Path from site root, e.g. "/team/founder.jpg" */
  image: '/team/sharan-kumar.jpg',
  quote: 'Great ideas should not remain as ideas—they should become solutions that create real impact.',
  /** Shown on the Team page under the quote */
  bio: 'ORIGEN began with a simple belief: great ideas should not remain as ideas—they should become solutions that create real impact. Founded by Sharan Kumar, ORIGEN was born from a passion for innovation, technology, and problem-solving. Through working with students, communities, and organizations, he recognized that many challenges could be addressed through thoughtful digital solutions. This realization inspired him to establish a platform that transforms ideas into practical products and meaningful initiatives.\n\nWhat started as a vision to create solutions for everyday problems gradually evolved into ORIGEN—a growing brand focused on innovation, creativity, and impact. The journey has been driven by a commitment to learning, experimentation, and continuous improvement, with the goal of developing products that make a positive difference in people\'s lives.\n\nToday, ORIGEN represents more than technology. It embodies a mindset of innovation, collaboration, and purpose-driven growth. As ORIGEN continues to evolve, its mission remains unchanged: to build meaningful solutions that create value and inspire positive change.',
  social: {
    linkedin: '',
    github: '',
  },
}

/**
 * Everyone except the founder. Copy the template below for each person.
 */
export const coreTeam = [
  {
    name: 'Vaishavi Rajmohan',
    role: 'Chief Administrative Officer (CAO)',
    image: '/team/vaishavi-rajmohan.jpg',
    quote: 'Building structured workflows that enable teams to operate efficiently and achieve organizational goals.',
    bio: 'Vaishavi Rajmohan manages organizational administration, internal coordination, and operational support across ORIGEN. She ensures smooth communication, structured workflows, and effective processes that enable teams to operate efficiently and achieve organizational goals.',
    skills: ['Administration', 'Process Management', 'Communication', 'Coordination'],
    social: { linkedin: '', github: '' },
  },
  {
    name: 'Manasa Dhevi H',
    role: 'Chief Operations Officer (COO)',
    image: '/team/manasa-dhevi.jpg',
    quote: 'Executing innovation through seamless collaboration and operational excellence.',
    bio: 'Manasa Dhevi H leads the execution of ORIGEN\'s initiatives by overseeing daily operations, coordinating projects, and ensuring seamless collaboration across teams. With a strong focus on planning, efficiency, and execution, she plays a key role in transforming innovative ideas into impactful outcomes.',
    skills: ['Operations', 'Project Coordination', 'Execution', 'Team Leadership'],
    social: { linkedin: '', github: '' },
  },
]

export function isTeamPersonReady(person) {
  return Boolean(person?.name?.trim())
}

/** Founder + core team, only entries with a name */
export function getAllTeamMembers() {
  const members = []
  if (isTeamPersonReady(founder)) {
    members.push({ ...founder, isFounder: true })
  }
  coreTeam.filter(isTeamPersonReady).forEach((member) => members.push(member))
  return members
}
