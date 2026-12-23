export const profile = {
  name: 'Bharathy Y',
  email: 'bbharathy762@gmail.com',
  phone: '+91 73054 22081',
  location: 'Thiruvallur, Tamil Nadu',
  linkedin: 'https://www.linkedin.com/in/bharathy-y-970280335',
  github: 'https://github.com/bbharathy762-ai',
  resume: '/Bharathy_Y_Resume.pdf',
}

const repo = (name) => `${profile.github}/${name}`

export const skills = [
  { group: 'Programming Languages', icon: '⌨️', items: ['Python (Basic)', 'JavaScript'] },
  { group: 'Frontend', icon: '🎨', items: ['HTML', 'CSS', 'JavaScript', 'React.js', 'Vite'] },
  { group: 'Backend', icon: '⚙️', items: ['Node.js', 'Express.js', 'REST APIs'] },
  { group: 'Database', icon: '🗄️', items: ['MongoDB'] },
  { group: 'Tools', icon: '📊', items: ['Power BI'] },
  { group: 'Concepts', icon: '💡', items: ['Data Analytics', 'Frontend Development'] },
]

export const projects = [
  {
    title: 'EcoTrack', tag: 'Capstone Project', icon: '🌿', art: 'eco',
    tech: ['React.js', 'Vite', 'JavaScript', 'Node.js', 'Express.js', 'MongoDB'],
    points: [
      'Developed a full-stack web application with user registration and login functionality.',
      'Integrated the frontend and backend using REST APIs, with MongoDB for database management.',
      'Deployed the frontend on Vercel and the backend on Render.',
    ],
    links: [
      { label: 'Live Demo', url: 'https://ecotrack-frontend-xi.vercel.app' },
      { label: 'Backend API', url: 'https://ecotrack-backend-2026.onrender.com' },
      { label: 'GitHub', url: repo('Capstone_Project_EcoTrack') },
    ],
  },
  {
    title: 'Income & Expense Tracker', tag: 'Milestone Project', icon: '💰', art: 'money',
    tech: ['HTML', 'CSS', 'JavaScript'],
    points: [
      'Developed a web application to track and manage daily income and expenses.',
      'Created an organized interface for recording and monitoring financial transactions.',
    ],
    links: [
      { label: 'Live Demo', url: 'https://bbharathy762-ai.github.io/income-expense-tracker/' },
      { label: 'GitHub', url: repo('income-expense-tracker') },
    ],
  },
  {
    title: 'E-Commerce Storefront', tag: 'Milestone Project', icon: '🛍️', art: 'shop',
    tech: [],
    points: ['Developed an e-commerce storefront with a user-friendly interface for browsing and displaying products.'],
    links: [
      { label: 'Live Demo', url: 'https://ecommerce-storefront-pearl.vercel.app' },
      { label: 'GitHub', url: repo('ecommerce-storefront') },
    ],
  },
  {
    title: 'Task Management System', tag: 'Milestone Project', icon: '✅', art: 'task',
    tech: [],
    points: ['Worked on a task management system, including REST API testing as part of milestone work.'],
    links: [{ label: 'GitHub', url: repo('task-management-system') }],
  },
]
