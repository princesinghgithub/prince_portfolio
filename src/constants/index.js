import {
  mobile,
  backend,
  creator,
  web,
  javascript,
  typescript,
  html,
  css,
  reactjs,
  nextJs,
  redux,
  tailwind,
  angular,
  nodejs,
  mongodb,
  java,
  mysql,
  git,
  aptihealthWeb,
  aptihealthApp,
  zealWeb,
  zealApp,
  rollWeb,
  rollApp,
  linkedIn,
} from "../assets";

const navigationPaths = {
  home: "/",
  about: "about",
  work: "work",
  contact: "contact",
};

export const navLinks = [
  {
    id: navigationPaths.about,
    title: "About",
  },
  {
    id: navigationPaths.work,
    title: "Work",
  },
  {
    id: navigationPaths.contact,
    title: "Contact",
  },
];

const services = [
  {
    title: "React Developer",
    icon: web,
  },
  {
    title: "NestJS Developer",
    icon: creator,
  },
  {
    title: "React Native Developer",
    icon: mobile,
  },
  {
    title: "Node.js Developer",
    icon: backend,
  },
  {
    title: "MEAN Stack Engineer",
    icon: web,
  },
  {
    title: "MERN Stack Engineer",
    icon: mobile,
  },
  {
    title: "AI Engineer",
    icon: creator,
  },
];

const technologies = [
  {
    name: "HTML 5",
    icon: html,
  },
  {
    name: "CSS 3",
    icon: css,
  },
  {
    name: "JavaScript",
    icon: javascript,
  },
  {
    name: "TypeScript",
    icon: typescript,
  },
  {
    name: "React JS",
    icon: reactjs,
  },
  {
    name: "Next JS",
    icon: nextJs,
  },
  {
    name: "Nest JS",
    icon: nextJs,
  },
  {
    name: "Redux Toolkit",
    icon: redux,
  },
  {
    name: "Tailwind CSS",
    icon: tailwind,
  },
  {
    name: "Angular",
    icon: angular,
  },
  {
    name: "Node JS",
    icon: nodejs,
  },
  {
    name: "MongoDB",
    icon: mongodb,
  },
  {
    name: "Java",
    icon: java,
  },
  {
    name: "MySQL",
    icon: mysql,
  },
  {
    name: "Git",
    icon: git,
  },
];

const experiences = [
  {
    title: "Lead Software Engineer",
    company_name: "Lawyerd",
    company_website: "https://www.linkedin.com/",
    icon: creator,
    iconBg: "#E6DEDD",
    date: "Mar 2026 - Present",
    points: [
      "Leading end-to-end design and delivery of scalable software modules.",
      "Driving architecture decisions, code quality standards, and team mentoring.",
      "Collaborating with product and engineering stakeholders for roadmap execution.",
      "Improving reliability, performance, and development velocity across projects.",
    ],
  },
  {
    title: "Full Stack Developer",
    company_name: "WAISL Limited",
    company_website: "https://www.linkedin.com/company/waisl/",
    icon: web,
    iconBg: "#E6DEDD",
    date: "Feb 2024 - Feb 2026",
    points: [
      "Designed and implemented microservices-based backend for airport operations.",
      "Developed REST APIs for AODB, GRMS, and FRMS integrations.",
      "Implemented secure RBAC and JWT authentication across modules.",
      "Managed deployments using PM2 and NGINX with high availability.",
    ],
  },
  {
    title: "Software Engineer",
    company_name: "dox2U",
    company_website: "https://www.linkedin.com/company/dox-2u/",
    icon: mobile,
    iconBg: "#E6DEDD",
    date: "Apr 2023 - Jan 2024",
    points: [
      "Built responsive UI using Angular and Material UI.",
      "Developed backend APIs with Node.js and JWT authentication.",
      "Implemented RBAC, folder-level permissions, and session management.",
      "Improved backend performance with asynchronous processing.",
    ],
  },
  {
    title: "Software Developer",
    company_name: "Techpanda",
    company_website: "https://www.linkedin.com/company/techpandasia/",
    icon: creator,
    iconBg: "#E6DEDD",
    date: "Jun 2022 - Mar 2023",
    points: [
      "Developed reusable React components and API integrations.",
      "Built responsive UI and ensured cross-browser compatibility.",
      "Worked with backend teams following Agile methodology.",
      "Supported reliable delivery through code reviews and iterative improvements.",
    ],
  },
  {
    title: "Software Engineer",
    company_name: "Cylsys Software Solution Pvt Ltd.",
    company_website:
      "https://www.linkedin.com/company/cylsys-software-solution-pvt-ltd/",
    icon: backend,
    iconBg: "#E6DEDD",
    date: "Aug 2021 - May 2022",
    points: [
      "Worked on application modules across frontend and backend layers.",
      "Implemented feature enhancements and bug fixes for production systems.",
      "Collaborated with teams to deliver stable releases under tight timelines.",
      "Strengthened development practices through testing and code quality reviews.",
    ],
  },
];

const projects = [
  {
    name: "GRMS",
    description:
      "Airport project focused on ground resource management with operational visibility, role-based workflows, and efficient task coordination.",
    tags: [
      {
        name: "reactjs",
        color: "blue-text-gradient",
      },
      {
        name: "nodejs",
        color: "green-text-gradient",
      },
      {
        name: "mongodb",
        color: "pink-text-gradient",
      },
    ],
    image: aptihealthWeb,
    hosted_link: "https://www.linkedin.com/in/prince-patel-48554b204/",
  },
  {
    name: "AODB",
    description:
      "Airport Operational Database solution to centralize and distribute critical airport events and operational data across systems.",
    tags: [
      {
        name: "angular",
        color: "blue-text-gradient",
      },
      {
        name: "java",
        color: "green-text-gradient",
      },
      {
        name: "mysql",
        color: "pink-text-gradient",
      },
    ],
    image: aptihealthApp,
    hosted_link: "https://www.linkedin.com/in/prince-patel-48554b204/",
  },
  {
    name: "Nukkadshops POS",
    description:
      "Point-of-sale system for retail operations covering billing, inventory flow, and transaction management with a fast UI.",
    tags: [
      {
        name: "reactjs",
        color: "blue-text-gradient",
      },
      {
        name: "typescript",
        color: "green-text-gradient",
      },
      {
        name: "nodejs",
        color: "pink-text-gradient",
      },
    ],
    image: zealWeb,
    hosted_link: "https://www.linkedin.com/in/prince-patel-48554b204/",
  },
  {
    name: "Lost and Found Property",
    description:
      "Airport passenger support platform to track lost-and-found items, claimant details, status updates, and closure workflows.",
    tags: [
      {
        name: "reactjs",
        color: "blue-text-gradient",
      },
      {
        name: "mongodb",
        color: "green-text-gradient",
      },
      {
        name: "aws",
        color: "pink-text-gradient",
      },
    ],
    image: zealApp,
    hosted_link: "https://www.linkedin.com/in/prince-patel-48554b204/",
  },
  {
    name: "FRMS",
    description:
      "Flight Resource Management System module for airport operations with API-driven workflows, role-based access, and real-time operational coordination.",
    tags: [
      {
        name: "reactjs",
        color: "blue-text-gradient",
      },
      {
        name: "expressjs",
        color: "green-text-gradient",
      },
      {
        name: "mysql",
        color: "pink-text-gradient",
      },
    ],
    image: rollWeb,
    hosted_link: "https://www.linkedin.com/in/prince-patel-48554b204/",
  },
  {
    name: "WAISL Admin Portal",
    description:
      "Internal admin platform for airport and digital operations management, including user controls, permissions, and monitoring dashboards.",
    tags: [
      {
        name: "reactjs",
        color: "blue-text-gradient",
      },
      {
        name: "redux",
        color: "green-text-gradient",
      },
      {
        name: "nodejs",
        color: "pink-text-gradient",
      },
    ],
    image: rollApp,
    hosted_link: "https://www.linkedin.com/in/prince-patel-48554b204/",
  },
];

const personalInfo = {
  name: "Prince",
  fullName: "Prince Patel",
  email: "patelprince314@gmail.com",
  mobile: "+91-9589892555",
  role: "Lead Software Engineer | AI Engineer",
  about: `Passionate full-stack developer with 4+ years of experience building
  scalable, secure, and high-performance web applications. I work across
  React.js, Angular, Node.js, NestJS, Express.js, MongoDB, MySQL, JWT, RBAC,
  REST APIs, microservices, and AI-enabled solutions with MEAN and MERN stack
  expertise. I have worked extensively on airport management projects like
  AODB, GRMS, and FRMS, with focus on reliability and operational
  continuity. I enjoy solving real-world
  problems through clean architecture, strong collaboration, and continuous
  learning.`,
  projectsIntro: `The following projects showcase my skills through real-world
  examples of my work. Each project is briefly described with a clear focus
  on problem-solving, technology choices, and execution quality.`,
};

const publicUrls = {
  resume: "/prince_patel_resume.pdf",
  socialProfiles: {
    linkedin: {
      title: "linkedin",
      link: "https://www.linkedin.com/in/prince-patel-48554b204/",
      icon: linkedIn,
    },
  },
};

export {
  services,
  technologies,
  experiences,
  projects,
  navigationPaths,
  personalInfo,
  publicUrls,
};
