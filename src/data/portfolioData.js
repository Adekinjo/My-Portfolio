import kinjoMarketImage from '../assets/kinjomarket.svg'
import cuttyPawsImage from '../assets/Loogo.png'

export const navigationItems = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Experience', href: '#experience' },
  { label: 'Contact', href: '#contact' },
]

export const heroData = {
  name: 'Adekunle Muritala',
  title: 'Full Stack Java Developer',
  tagline: 'Building scalable web applications with Spring Boot and React',
}

export const aboutData = {
  background:
    'Computer Science student and software developer focused on backend architecture, performance, and maintainable systems.',
  skills:
    'Experienced with Java, Spring Boot, React, REST APIs, relational databases, and cloud deployment workflows.',
  goals:
    'Career goal is to engineer resilient platforms that serve real users at scale while delivering clean developer experience and reliable APIs.',
  education:
    'Computer Science student with strong interest in distributed systems, API security, and full stack product development.',
}

export const skillCategories = [
  {
    title: 'Backend',
    items: ['Java', 'Spring Boot', 'Spring Security', 'REST APIs', 'Hibernate / JPA'],
    icon: 'BE',
  },
  {
    title: 'Frontend',
    items: ['React', 'Tailwind CSS', 'JavaScript', 'HTML', 'CSS'],
    icon: 'FE',
  },
  {
    title: 'Database',
    items: ['MySQL', 'PostgreSQL', 'MSSQL', 'Redis'],
    icon: 'DB',
  },
  {
    title: 'DevOps & Tools',
    items: ['Docker', 'Git', 'CI/CD', 'AWS', 'Render'],
    icon: 'OPS',
  },
  {
    title: 'Architecture',
    items: ['Monolithic systems', 'Microservices concepts', 'API design', 'Caching strategies'],
    icon: 'ARC',
  },
]

export const projects = [
  {
    name: 'KinjoMarket',
    description:
      'A multi-vendor e-commerce platform similar to Amazon where users can buy and sell products through a secure, scalable architecture.',
    technologies: ['Spring Boot', 'React', 'MySQL', 'JWT Authentication', 'Docker', 'CI/CD'],
    features: [
      'Multi vendor system',
      'Secure authentication',
      'Product management',
      'Order processing',
      'Scalable backend architecture',
    ],
    image: kinjoMarketImage,
    githubUrl: '#',
    liveUrl: 'https://www.kinjomarket.com',
  },
  {
    name: 'CuttyPaws',
    description:
      'A pet-focused social and marketplace platform where users share pet content, connect with other owners, and discover curated products.',
    technologies: ['Spring Boot', 'React', 'Redis caching', 'REST APIs', 'Cloud deployment'],
    features: [
      'Pet profiles',
      'Social interactions',
      'Marketplace features',
      'High performance caching',
      'Modern UI',
    ],
    image: cuttyPawsImage,
    githubUrl: '#',
    liveUrl: 'https://www.cuttypaws.com/',
  },
]

export const experience = {
  role: 'Full Stack Developer (Personal Projects)',
  highlights: [
    'Designed and developed full-stack web applications',
    'Implemented secure authentication using JWT and BCrypt',
    'Built scalable REST APIs with Spring Boot',
    'Developed responsive frontends with React',
    'Integrated Redis caching to improve performance',
    'Deployed applications to cloud platforms',
  ],
}

export const contact = {
  email: 'adekunlemuritala01@gmail.com',
  linkedin: 'https://www.linkedin.com/in/adekunle-muritala-24473431b',
  github: 'https://github.com/Adekinjo',
}
