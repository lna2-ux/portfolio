export interface ProjectItem {
  id: string;
  title: string;
  category: string;
  stackType: "Rails" | "React & TS" | "Python & Data" | "PHP & SQL";
  image: string;
  summary: string;
  highlights: string[];
  repoUrl: string;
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
  topic: "Frontend" | "Backend & Data" | "DevOps & CI";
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
  role: "Full Stack Web Developer & Diploma Candidate",
  institution: "Red River College Polytechnic",
  program: "Full Stack Web Development Diploma (WEBD-3012)",
  location: "Winnipeg, Manitoba, Canada",
  avatar: "/images/avatar.svg",
  headline:
    "Building reliable full-stack applications, component systems, data dashboards, and containerized deployments.",
  summary:
    "Full Stack Web Development student at Red River College Polytechnic experienced with Ruby on Rails, React and TypeScript, Python data/web tools, and relational SQL databases. Focused on clean architecture, automated testing, CI pipelines, and reproducible Docker deployments.",
  githubUrl: "https://github.com/lna2-ux",
  highlights: [
    { label: "Core Stack", value: "Rails • React/TS • Python • SQL" },
    { label: "Quality & CI", value: "Jest • ESLint • Prettier • GitHub Actions" },
    { label: "Delivery", value: "Docker Multi-Stage + Nginx" },
  ],
};

export const WORK_ITEMS: ProjectItem[] = [
  {
    id: "red-river-roasters",
    title: "Red River Roasters",
    category: "Full-Stack E-Commerce",
    stackType: "Rails",
    image: "/images/red-river-roasters.svg",
    summary:
      "Specialty coffee storefront built with Ruby on Rails and Bulma featuring category navigation, shopping cart workflows, Devise authentication with address fields, and an ActiveAdmin dashboard.",
    highlights: [
      "Devise user authentication with saved shipping address details",
      "Shopping cart flow and ActiveAdmin catalog/order management",
    ],
    repoUrl: "https://github.com/lna2-ux/Red-River-Roasters",
    techList: ["Ruby on Rails", "PostgreSQL", "Devise", "ActiveAdmin", "Bulma"],
  },
  {
    id: "ui-garden-showcase",
    title: "UI Garden Showcase",
    category: "Design System & UI Library",
    stackType: "React & TS",
    image: "/images/ui-garden-showcase.svg",
    summary:
      "Reusable React and TypeScript UI component library styled with Styled Components, documented with Storybook stories, verified by Jest unit tests, and containerized with Docker.",
    highlights: [
      "Interactive component states documented in Storybook",
      "Jest unit tests and multi-stage Docker container delivery",
    ],
    repoUrl: "https://github.com/lna2-ux/singh-lovepreet-ui-garden",
    techList: ["React", "TypeScript", "Styled Components", "Storybook", "Jest", "Docker"],
  },
  {
    id: "winnipeg-libraries-dashboard",
    title: "Winnipeg Libraries Open Data App",
    category: "Data Visualization & Web Tooling",
    stackType: "Python & Data",
    image: "/images/winnipeg-libraries.svg",
    summary:
      "Flask and Dash application featuring interactive Plotly charts and Dash AG Grid tables for City of Winnipeg public library open data, paired with Pillow image format conversion and human-readable formatting.",
    highlights: [
      "Interactive Plotly & Dash AG Grid views over public open data",
      "Pillow image format conversion and clean numeric formatting",
    ],
    repoUrl: "https://github.com/lna2-ux/Project",
    techList: ["Python", "Flask", "Dash", "Plotly", "Pandas", "Pillow"],
  },
  {
    id: "prairiebuild-cms",
    title: "PrairieBuild CMS",
    category: "Content Management System",
    stackType: "PHP & SQL",
    image: "/images/prairiebuild-cms.svg",
    summary:
      "Web content management system built with PHP, JavaScript, and relational SQL databases implementing role-based access control and parameterized queries for safe data persistence.",
    highlights: [
      "Role-based access permissions and structured content CRUD",
      "Parameterized SQL queries to protect database integrity",
    ],
    repoUrl: "https://github.com/lna2-ux",
    techList: ["PHP", "JavaScript", "MySQL / MariaDB", "HTML5", "CSS3"],
  },
];

export const SKILLS_DATA: SkillGroup = {
  summary:
    "Practical experience shipping web applications, relational schemas, automated test/lint checks, and containerized production builds.",
  categories: [
    {
      title: "Frontend & UI Systems",
      items: [
        "JavaScript (ES6+) & TypeScript",
        "React & Styled Components",
        "HTML5, CSS3, Bootstrap 5 & Bulma",
        "Storybook Component Documentation",
      ],
    },
    {
      title: "Backend, APIs & Databases",
      items: [
        "Ruby on Rails & ActiveRecord",
        "Python (Flask, Dash, Pandas)",
        "PHP & RESTful Endpoints",
        "PostgreSQL, MySQL / MariaDB & SQLite",
      ],
    },
    {
      title: "DevOps, Testing & Tooling",
      items: [
        "Docker & Multi-Stage Nginx Builds",
        "Git & GitHub Actions CI/CD",
        "Jest & React Testing Library",
        "ESLint, Prettier & Husky",
      ],
    },
  ],
};

export const RESOURCES_DATA: ResourceItem[] = [
  {
    id: "react-docs",
    title: "React Official Documentation",
    badge: "Frontend",
    topic: "Frontend",
    summary: "Core patterns for components, hooks, state management, and UI testing in React.",
    link: "https://react.dev/",
  },
  {
    id: "storybook-docs",
    title: "Storybook Documentation",
    badge: "UI Library",
    topic: "Frontend",
    summary: "Guide for developing, isolating, and documenting reusable interface components.",
    link: "https://storybook.js.org/docs",
  },
  {
    id: "rails-guides",
    title: "Ruby on Rails Guides",
    badge: "Backend",
    topic: "Backend & Data",
    summary: "Reference for MVC architecture, ActiveRecord models, migrations, and authentication.",
    link: "https://guides.rubyonrails.org/",
  },
  {
    id: "docker-docs",
    title: "Docker Documentation",
    badge: "Containers",
    topic: "DevOps & CI",
    summary: "Official documentation for Dockerfiles, image layers, port mapping, and containers.",
    link: "https://docs.docker.com/",
  },
  {
    id: "github-actions-docs",
    title: "GitHub Actions CI/CD",
    badge: "Automation",
    topic: "DevOps & CI",
    summary: "Automated workflows for running linting, formatting checks, unit tests, and builds.",
    link: "https://docs.github.com/en/actions",
  },
];

export const DEVELOPER_SETUP_DATA: DeveloperSetupInfo = {
  vscodeSetup:
    "Visual Studio Code configured with ESLint, Prettier, Docker, and GitLens extensions, with format-on-save enabled for consistent formatting.",
  terminalSetup:
    "Windows Terminal integrated with WSL 2 (Debian) and Git Bash for running Node.js, Python, Ruby, Git, and Docker workflows.",
  preferredFont:
    "JetBrains Mono / Cascadia Code with programming ligatures enabled for clear legibility across TypeScript, JSX, SQL, and YAML.",
  workflowNotes:
    "Run unit tests and production builds locally, verify CI checks, and serve static production builds inside a multi-stage Docker container via Nginx.",
};
