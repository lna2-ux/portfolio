export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  image: string;
  description: string;
  highlights: string[];
  link: string;
  techList: string[];
}

export interface SkillGroup {
  summary: string;
  categories: {
    title: string;
    items: string[];
  }[];
}

export interface ResourceItem {
  id: string;
  title: string;
  badge: string;
  summary: string;
  link: string;
}

export interface DeveloperSetupInfo {
  vscodeSetup: string;
  terminalSetup: string;
  preferredFont: string;
  workflowNotes: string;
}

export const BASIC_INFO = {
  name: "Lovepreet Singh",
  role: "Full Stack Web Development Student",
  institution: "Red River College Polytechnic",
  location: "Winnipeg, Manitoba, Canada",
  avatar: "/images/avatar.svg",
  summary:
    "Full Stack Web Development student at Red River College Polytechnic with hands-on experience building Ruby on Rails and React/TypeScript applications, Python analytics dashboards, SQL databases, automated testing/linting pipelines, and Dockerized production builds.",
  githubUrl: "https://github.com/lovepreet-singh-dev",
  focusAreas: [
    "Full-Stack Web Applications",
    "REST APIs & Relational Databases",
    "Component Libraries & UI Testing",
    "Docker & CI/CD Workflows",
  ],
};

export const WORK_ITEMS: ProjectItem[] = [
  {
    id: "red-river-roasters",
    title: "Red River Roasters",
    category: "Ruby on Rails E-Commerce",
    image: "/images/red-river-roasters.svg",
    description:
      "Specialty coffee e-commerce platform built with Ruby on Rails and Bulma, featuring category navigation, Devise authentication with address details, shopping cart workflows, and an ActiveAdmin management dashboard.",
    highlights: [
      "Devise user accounts with shipping address support",
      "Shopping cart & order flow with ActiveAdmin backend",
    ],
    link: "https://github.com/lovepreet-singh-dev/red-river-roasters",
    techList: ["Ruby on Rails", "PostgreSQL", "Devise", "ActiveAdmin", "Bulma"],
  },
  {
    id: "ui-garden-showcase",
    title: "UI Garden Showcase",
    category: "React & TypeScript Design System",
    image: "/images/ui-garden-showcase.svg",
    description:
      "Modular React and TypeScript UI component library styled with Styled Components, documented in Storybook, verified with Jest unit tests, and containerized with Docker.",
    highlights: [
      "Interactive component documentation in Storybook",
      "Jest unit test suite & containerized deployment",
    ],
    link: "https://github.com/lovepreet-singh-dev/ui-garden-showcase",
    techList: ["React", "TypeScript", "Styled Components", "Storybook", "Jest", "Docker"],
  },
  {
    id: "winnipeg-libraries-dashboard",
    title: "Winnipeg Libraries Open Data Dashboard",
    category: "Python Data & Web App",
    image: "/images/winnipeg-libraries.svg",
    description:
      "Interactive Flask and Dash application combining image format conversion via Pillow, human-readable numeric formatting, and dynamic Plotly and Dash AG Grid views of City of Winnipeg library open data.",
    highlights: [
      "Interactive Plotly visualizations & AG Grid tables",
      "Pillow image conversion & clean numeric formatting",
    ],
    link: "https://github.com/lovepreet-singh-dev/winnipeg-libraries-dashboard",
    techList: ["Python", "Flask", "Dash", "Plotly", "Pandas", "Pillow"],
  },
  {
    id: "prairiebuild-cms",
    title: "PrairieBuild CMS",
    category: "PHP & Relational SQL CMS",
    image: "/images/prairiebuild-cms.svg",
    description:
      "Content management system built with PHP, JavaScript, and relational SQL databases featuring role-based access control and parameterized queries for data integrity.",
    highlights: [
      "Role-based access & parameterized SQL queries",
      "Structured CRUD workflows for site content",
    ],
    link: "https://github.com/lovepreet-singh-dev/prairiebuild-cms",
    techList: ["PHP", "JavaScript", "MySQL / MariaDB", "HTML5", "CSS3"],
  },
];

export const SKILLS_DATA: SkillGroup = {
  summary:
    "Practical experience across modern frontend interfaces, server-side frameworks, relational databases, automated code quality tooling, and container deployments.",
  categories: [
    {
      title: "Frontend & UI Engineering",
      items: [
        "JavaScript (ES6+) & TypeScript",
        "React & Styled Components",
        "HTML5, CSS3, Bootstrap 5 & Bulma",
        "Storybook Component Documentation",
      ],
    },
    {
      title: "Backend & Data",
      items: [
        "Ruby on Rails & ActiveRecord",
        "Python (Flask, Dash, Pandas)",
        "PHP & REST APIs",
        "PostgreSQL, MySQL / MariaDB & SQLite",
      ],
    },
    {
      title: "DevOps, Testing & Tooling",
      items: [
        "Docker & Multi-Stage Nginx Builds",
        "Git & GitHub Actions CI",
        "Jest & React Testing Library",
        "ESLint, Prettier & Husky",
      ],
    },
  ],
};

export const RESOURCES_DATA: ResourceItem[] = [
  {
    id: "react-docs",
    title: "React Documentation",
    badge: "Frontend",
    summary: "Official guide for React hooks, component composition, state management, and testing.",
    link: "https://react.dev/",
  },
  {
    id: "storybook-docs",
    title: "Storybook Docs",
    badge: "UI System",
    summary: "Documentation for building, testing, and documenting isolated UI components.",
    link: "https://storybook.js.org/docs",
  },
  {
    id: "docker-docs",
    title: "Docker Documentation",
    badge: "Containers",
    summary: "Reference for multi-stage Dockerfiles, image optimization, and container networking.",
    link: "https://docs.docker.com/",
  },
  {
    id: "github-actions-docs",
    title: "GitHub Actions",
    badge: "Automation",
    summary: "Workflow reference for running automated builds, linters, and test suites on pull requests.",
    link: "https://docs.github.com/en/actions",
  },
];

export const DEVELOPER_SETUP_DATA: DeveloperSetupInfo = {
  vscodeSetup:
    "Visual Studio Code configured with ESLint, Prettier, Docker, and GitLens extensions with format-on-save enabled for consistent code style.",
  terminalSetup:
    "Windows Terminal paired with WSL 2 (Debian) and Git Bash for running Node, Python, Ruby, Git, and Docker commands smoothly.",
  preferredFont:
    "JetBrains Mono / Cascadia Code with programming ligatures enabled for clear readability across TypeScript, JSX, SQL, and config files.",
  workflowNotes:
    "Local test and production build verification via npm before building multi-stage Docker images served through Nginx.",
};
