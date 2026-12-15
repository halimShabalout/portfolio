export const profile = {
  name: "Halim Shabalout",
  title: "Software Engineer",
  subtitle: "Full-Stack Developer",
  location: "Jeddah, Saudi Arabia",
  email: "halim.codes@gmail.com",
  phone: "+966 504 615 016",
  yearsOfExperience: "4+ years",
  github: "https://github.com/halimShabalout",
  linkedin: "https://www.linkedin.com/in/halim-shabalout-372a24215/",
  summary:
    "Full-Stack Software Engineer with 4+ years of experience building scalable web applications using TypeScript, Next.js, React, Node.js, and NestJS. Experienced in designing RESTful APIs, implementing clean architecture, and developing modern, high-performance web applications. Passionate about AI-powered solutions, developer tools, and delivering production-ready software. Currently seeking Full-Stack Software Engineer or AI-focused development opportunities.",
  tagline:
    "Building modern web applications with Next.js, NestJS & TypeScript.",
  heroBio:
    "Software engineer passionate about building scalable web applications, AI-powered products, and intuitive user experiences. From backend architecture to modern frontend interfaces, I enjoy transforming ideas into production-ready software.",
  status: "Open to work",
};

export const skills = [
  {
    category: "Frontend",
    items: [
      "TypeScript",
      "JavaScript (ES6+)",
      "React.js",
      "Next.js",
      "Redux",
      "Tailwind CSS",
      "shadcn/ui",
      "SSR",
      "SSG",
    ],
  },
  {
    category: "Backend",
    items: [
      "Node.js",
      "NestJS",
      "Laravel",
      "RESTful APIs",
      "Python",
    ],
  },
  {
    category: "Database & ORM",
    items: [
      "PostgreSQL",
      "MySQL",
      "MongoDB",
      "Redis",
      "Prisma",
      "TypeORM",
    ],
  },
  {
    category: "DevOps & Cloud",
    items: [
      "Docker",
      "CI/CD",
      "Vercel",
      "Git",
      "GitHub",
    ],
  },
  {
    category: "Practices",
    items: [
      "Clean Architecture",
      "SOLID Principles",
      "Jest",
      "React Testing Library",
      "Agile / Scrum",
    ],
  },
  {
    category: "Other",
    items: [
      "WordPress",
      "AI-Augmented Development",
      "Prompt Engineering",
    ],
  },
];

export const experience = [
  {
    id: "freelance",
    role: "Freelance Software Developer & Independent Projects",
    company: "Freelance",
    website: null,
    location: "Jeddah, Saudi Arabia",
    dates: "September 2024 – Present",
    projects: [],
    points: [
      "Designed and developed full-stack web applications, from requirements analysis and technical architecture design to development, testing, and deployment.",
      "Used AI tools, large language models (LLMs), and prompt engineering to improve software development workflows, accelerate feature development, and assist with debugging and technical research.",
      "Developed Imaginov, an independent AI-powered SaaS project, using NestJS for the backend and Next.js for the frontend.",
    ],
  },
  {
    id: "aarti",
    role: "Software Engineer",
    company: "Aarti Muhendislik",
    website: "https://aartimuhendislik.com/index-en.html",
    location: "Mersin, Türkiye",
    dates: "October 2023 – September 2024",
    projects: [
      {
        name: "Intel 50001",
        description:
          "An energy management software system based on the ISO 50001 standard, enabling organizations to monitor energy consumption, analyze data, and identify opportunities to improve efficiency and reduce costs.",
        url: null,
        type: "private",
      },
    ],
    points: [
      "Developed an energy management system for Esan, a subsidiary of the Eczacıbaşı Group, by building RESTful APIs with Laravel and interactive dashboards using React.js and Redux.",
      "Configured the development environment with Docker, helping reduce environment setup issues and accelerate the onboarding of new developers.",
      "Designed and implemented new features that improved monitoring system performance and the reliability of industrial energy data.",
    ],
  },
  {
    id: "paracim",
    role: "Software Project Manager",
    company: "Paracim",
    website: "https://paracim.com.tr/",
    location: "Konya, Türkiye",
    dates: "May 2023 – September 2023",
    projects: [
      {
        name: "Tahsilate",
        description:
          "An electronic payment collection platform providing online payment solutions, including Virtual POS.",
        url: "https://tahsilate.com/",
        type: "product",
      },
    ],
    points: [
      "Led the software development effort and contributed to rebuilding the Virtual POS platform from the ground up using Laravel and Vue.js, through to the launch of the new version.",
      "Organized and distributed development tasks among team members and monitored their execution, while coordinating technical requirements and project development milestones.",
      "Contributed to developing APIs and integrating them with payment services, as well as testing the system and resolving issues to ensure stability.",
    ],
  },
  {
    id: "logicalDefense",
    role: "Full-Stack Developer",
    company: "Logical Defense",
    website: "https://www.logdef.com/",
    location: "Elazığ, Türkiye",
    dates: "April 2022 – April 2023",
    projects: [],
    points: [
      "Designed and developed a comprehensive e-learning platform for managing lessons, exams, and assignments, using Laravel 8 for the backend and Angular 14 for the frontend.",
      "Designed and documented RESTful APIs to support real-time content delivery and track user progress.",
      "Delivered website projects for clients using WordPress, developing custom themes and integrating the required plugins.",
    ],
  },
];

export const projects = [
  {
    name: "Jeddah Marble",
    description:
      "A digital platform for a marble supply company, built with Next.js, NestJS, PostgreSQL, and Prisma. It features a custom content and product management system, responsive interfaces, and communication integrations for handling customer inquiries.",
    tags: ["Next.js", "NestJS", "PostgreSQL", "Prisma"],
    href: "https://jeddahmarble.com/",
    status: "Live",
  },
  {
    name: "Etimad Point",
    description:
      "A business platform designed and developed with Next.js, NestJS, and MySQL, featuring responsive user interfaces, RESTful APIs, and a backend architecture supporting digital content and business workflows.",
    tags: ["Next.js", "NestJS", "MySQL", "REST API", "Arabic / English"],
    href: "https://etimadpoint.cloud/ar",
    status: "Live",
  },
  {
    name: "Makkah Orthodontist",
    description:
      "A website for a specialized orthodontic center, developed with Next.js and supporting Arabic and English. It features service and doctor information pages, visual content, and SEO and performance optimizations.",
    tags: ["Next.js", "Responsive Design", "SEO", "Arabic / English"],
    href: "https://makkahorthodontist.com/ar",
    status: "Live",
  },
  {
    name: "Bonian Alfakhamah",
    description:
      "A website for a company operating in the construction and real estate sectors, covering website design and development, with an integrated content management system for managing website content.",
    tags: ["WordPress", "CMS", "Responsive Design"],
    href: "https://bonianalfakhamah.com/",
    status: "Live",
  },
  {
    name: "PixelForge",
    description:
      "An open-source image editor that runs directly in the browser, built with Next.js and the HTML Canvas API. It enables client-side image processing and interactive editing without requiring images to be uploaded to an external server.",
    tags: ["Next.js", "HTML Canvas API", "Open Source"],
    href: "https://pixelforge-eta-gray.vercel.app/",
    status: "Active Development",
  },
];

export const achievements = [
  {
    text: "Gained practical experience developing software solutions across multiple sectors, including education, energy management, and electronic payment systems.",
  },
  {
    text: "Contributed to the development and rebuilding of existing systems and applications, improving their technical architecture to meet business requirements.",
  },
  {
    text: "Worked on software projects and technical collaborations in Saudi Arabia and Türkiye, addressing diverse business requirements.",
  },
  {
    text: "Built experience across multiple technologies and frameworks, including JavaScript, TypeScript, React, Next.js, Node.js, NestJS, and Laravel.",
  },
  {
    text: "Expanded experience in applying AI tools and large language models (LLMs) to software development workflows and application development.",
  },
];

export const education = {
  school: "Firat University — Elazig, Turkiye",
  degree: "Bachelor of Science in Software Engineering",
  dates: "2018 – 2022",
};

export const languages = [
  { name: "Arabic", level: "Native" },
  { name: "Turkish", level: "Fluent" },
  { name: "English", level: "Professional" },
  { name: "German", level: "Basic (A1)" },
];
