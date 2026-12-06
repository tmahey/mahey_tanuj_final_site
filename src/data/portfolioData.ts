export interface WorkItem {
  id: number;
  title: string;
  course: string;
  description: string;
  image: string;
  link: string;
  techList: string[];
}

export interface SkillGroup {
  category: string;
  description: string;
  items: string[];
}

export interface ResourceItem {
  id: number;
  title: string;
  icon: string;
  summary: string;
  link: string;
}

export const basicInfo = {
  name: 'Tanuj Mahey',
  role: 'Full Stack Web Developer | Red River College Polytechnic',
  location: 'Winnipeg, Manitoba, Canada',
  email: 'tanujmahey7@gmail.com',
  github: 'https://github.com/tmahey',
  bio: 'Full-stack web developer trained at Red River College Polytechnic, building responsive frontend interfaces with React, TypeScript, and modern JavaScript (ES6+), alongside scalable backends using Python (Django, REST APIs, ORM), PHP, Ruby on Rails, PostgreSQL, and MySQL. Experienced with Git/Linux terminal workflows, OOP design patterns, Docker containerization, and CI/CD pipelines.',
};

export const workItems: WorkItem[] = [
  {
    id: 1,
    title: 'BreweryApp (Rails Data & API Explorer)',
    course: 'WEBD-3011',
    description:
      'Ruby on Rails web application that imports and integrates brewery data into relational ActiveRecord models with search, filtering, and association views.',
    image: 'https://via.placeholder.com/600x340?text=BreweryApp+(WEBD-3011)',
    link: 'https://github.com/tmahey/BreweryApp',
    techList: ['Ruby on Rails', 'ActiveRecord', 'SQLite / SQL', 'Bootstrap'],
  },
  {
    id: 2,
    title: 'Peg City Coffee Roasters (E-Commerce Store)',
    course: 'WEBD-3011',
    description:
      'Full-stack Ruby on Rails e-commerce store featuring product categories, keyword search, session shopping cart, provincial tax calculation, and admin product management.',
    image: 'https://via.placeholder.com/600x340?text=Peg+City+Coffee+Roasters',
    link: 'https://github.com/tmahey/peg_city_coffee_roasters',
    techList: ['Ruby on Rails', 'ActiveAdmin', 'Devise / Auth', 'E-Commerce'],
  },
  {
    id: 3,
    title: 'UI Garden Component Library & Build Pipeline',
    course: 'WEBD-3012',
    description:
      'Created 13 reusable TypeScript React components documented in Storybook with automated Prettier, ESLint, Husky pre-commit hooks, GitHub Actions CI/CD, and Docker.',
    image:
      'https://via.placeholder.com/600x340?text=WEBD-3012+Component+Library',
    link: 'https://github.com/tmahey/mahey_tanuj_ui_garden_build_checks',
    techList: ['React', 'TypeScript', 'Storybook', 'Docker', 'GitHub Actions'],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: 'Backend & Database Development',
    description:
      'Building RESTful APIs, relational database schemas, and full CRUD server-side applications.',
    items: [
      'Python',
      'Django',
      'REST APIs',
      'ORM',
      'Ruby on Rails',
      'PHP',
      'PostgreSQL',
      'MySQL',
    ],
  },
  {
    category: 'Frontend Development & Version Control',
    description:
      'Creating responsive, accessible user interfaces and managing clean Git workflows via the Linux terminal.',
    items: [
      'React',
      'TypeScript',
      'JavaScript (ES6+)',
      'HTML5',
      'CSS3',
      'Responsive Web Design',
      'Git & GitHub',
    ],
  },
  {
    category: 'Tools, Testing & DevOps',
    description:
      'Containerization, component documentation, automated code quality checks, and OOP architecture.',
    items: [
      'Docker',
      'Storybook',
      'GitHub Actions (CI/CD)',
      'ESLint & Prettier',
      'Husky',
      'Jest',
      'OOP & Design Patterns',
    ],
  },
];

export const resourceItems: ResourceItem[] = [
  {
    id: 1,
    title: 'How To Build A Simple Portfolio Blog With Next.js',
    icon: 'https://via.placeholder.com/80?text=FCC',
    summary:
      'freeCodeCamp guide demonstrating JSON-driven data separation, reusable cards, and tag filtering.',
    link: 'https://www.freecodecamp.org/news/how-to-build-a-simple-portfolio-blog-with-nextjs',
  },
  {
    id: 2,
    title: 'Build a Stunning Portfolio Website with React JS',
    icon: 'https://via.placeholder.com/80?text=DEV',
    summary:
      'CodeBucks tutorial on structuring modular React portfolio pages with React Router and styled-components.',
    link: 'https://dev.to/codebucks/build-a-stunning-portfolio-with-react-js-p1',
  },
  {
    id: 3,
    title: 'Storybook Documentation',
    icon: 'https://via.placeholder.com/80?text=SB',
    summary:
      'Official reference for documenting, testing, and organizing reusable UI component stories.',
    link: 'https://storybook.js.org/docs',
  },
  {
    id: 4,
    title: 'Docker Documentation',
    icon: 'https://via.placeholder.com/80?text=DK',
    summary:
      'Reference for multi-stage builds, Nginx static hosting, and port mapping.',
    link: 'https://docs.docker.com/',
  },
];

export const developerSetup = [
  {
    area: 'VS Code Setup',
    details:
      'Visual Studio Code with ESLint, Prettier, Docker, GitLens, and vscode-styled-components extensions.',
  },
  {
    area: 'Terminal Setup',
    details:
      'Windows Terminal with Git Bash / PowerShell for running npm scripts, Husky hooks, and Docker CLI.',
  },
  {
    area: 'Preferred Editor Font',
    details:
      'Fira Code / JetBrains Mono (14px, font ligatures enabled for clean arrow and operator readability).',
  },
];
