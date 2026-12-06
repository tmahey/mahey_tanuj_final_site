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
  role: 'Full Stack Web Development Student at Red River College Polytechnic',
  location: 'Winnipeg, Manitoba, Canada',
  email: 'tanujmahey7@gmail.com',
  github: 'https://github.com/tmahey',
  bio: 'Full Stack Web Development student (Jan 2026 – Apr 2027) with 6 years of prior experience in educational technology and digital operations. Building accessible, tested, and containerized web applications.',
};

export const workItems: WorkItem[] = [
  {
    id: 1,
    title: 'Web Development 1 Portfolio & Layouts (Assignments 1–7)',
    course: 'WEBD-1009',
    description:
      'Built responsive multi-page websites, semantic HTML5 structures, CSS Grid/Flexbox layouts, and interactive client-side JavaScript features across seven progressive assignments.',
    image: 'https://via.placeholder.com/600x340?text=WEBD-1009+Web+Dev+1',
    link: 'https://drive.google.com/drive/folders/1ZLG9kitfxto0L8a5uUxcozWafPwMv-kb',
    techList: ['HTML5', 'CSS3', 'JavaScript', 'Responsive Design'],
  },
  {
    id: 2,
    title: 'UI Garden Component Library & Build Pipeline',
    course: 'WEBD-3012',
    description:
      'Created 13 reusable TypeScript React components documented in Storybook with automated Prettier, ESLint, Husky pre-commit hooks, GitHub Actions CI/CD, and Docker.',
    image:
      'https://via.placeholder.com/600x340?text=WEBD-3012+Component+Library',
    link: 'https://github.com/tmahey/mahey_tanuj_ui_garden_build_checks',
    techList: ['React', 'TypeScript', 'Storybook', 'Docker', 'GitHub Actions'],
  },
  {
    id: 3,
    title: 'Blog CMS & Session Authentication',
    course: 'WEBD-2013',
    description:
      'Developed server-side web applications featuring CRUD blog functionality, cookies, and session-based authentication.',
    image:
      'https://via.placeholder.com/600x340?text=WEBD-2013+Blog+%26+Sessions',
    link: 'https://drive.google.com/drive/folders/1ZLG9kitfxto0L8a5uUxcozWafPwMv-kb',
    techList: ['PHP', 'SQL', 'Cookies & Sessions', 'CRUD'],
  },
  {
    id: 4,
    title: 'OO Design Patterns & Service Desk Case Study',
    course: 'WEBD-2011 / WEBD-2012',
    description:
      'Applied the Single Responsibility Principle, Singleton Pattern, and layered/microservice architectures alongside formal functional and non-functional requirements.',
    image: 'https://via.placeholder.com/600x340?text=WEBD-2011+%26+2012+Design',
    link: 'https://drive.google.com/drive/folders/1ZLG9kitfxto0L8a5uUxcozWafPwMv-kb',
    techList: ['UML', 'Design Patterns', 'Agile User Stories', 'System Design'],
  },
];

export const skillGroups: SkillGroup[] = [
  {
    category: 'Languages & Frameworks',
    description:
      'Core languages and UI frameworks used across coursework and projects.',
    items: [
      'HTML5',
      'CSS3',
      'JavaScript (ES6+)',
      'TypeScript',
      'React',
      'Ruby on Rails',
      'SQL',
    ],
  },
  {
    category: 'Tools & DevOps',
    description:
      'Testing, linting, containerization, and CI/CD tools for reliable delivery.',
    items: [
      'Docker',
      'Storybook',
      'Git & GitHub Actions',
      'ESLint',
      'Prettier',
      'Husky',
      'Jest',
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
