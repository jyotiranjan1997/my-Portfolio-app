export const profile = {
  name: "Jyotiranjan Mohanty",
  title: "Full Stack Developer (MERN)",
  tagline: "MERN Stack • REST APIs • Payments & Automation",
  location: "New Delhi, India · Open to relocation",
  phone: "+91-6371660063",
  email: "mohanty.ryzen@gmail.com",
  linkedin: "https://www.linkedin.com/in/jyotiranjan0",
  github: "https://github.com/jyotiranjan1997/",
  resumeFile: "/JyotiranjanMohanty.pdf",
  photo: "/JyotiranjanMohanty.png",

  summary:
    "Full Stack Developer with 3+ years of experience building CRM systems, admissions portals and REST APIs with the MERN stack. Within 18 months I took on lead responsibility for the company's platforms — handling architecture, deployment, servers and production support end to end. I've built PhonePe payment flows, WhatsApp automation with Interakt, email workflows and a CRM handling 100,000+ leads. I also use AI tools (ChatGPT, Claude) to prototype faster, then integrate, test and optimise the code myself. Available to join immediately.",
  heroHighlights: [
    { label: "Years of Experience", value: "3+" },
    { label: "Leads Managed in CRM", value: "100K+" },
    { label: "REST APIs Built", value: "200+" },
    { label: "Avg. API Response", value: "<350ms" },
  ],
};

export const skillGroups = [
  {
    title: "Languages",
    icon: "code",
    skills: [
      { name: "JavaScript (ES6+)", icon: "javascript" },
      { name: "TypeScript (Basic)", icon: "typescript" },
      { name: "HTML5", icon: "html5" },
      { name: "CSS3", icon: "css3" },
      { name: "SQL", icon: "database" },
    ],
  },
  {
    title: "Frontend",
    icon: "layout",
    skills: [
      { name: "React.js", icon: "react" },
      { name: "Next.js", icon: "react" },
      { name: "React Native (Basic)", icon: "react" },
      { name: "Redux Toolkit", icon: "redux" },
      { name: "Context API", icon: "layers" },
      { name: "Tailwind CSS", icon: "tailwind" },
      { name: "Bootstrap", icon: "bootstrap" },
      { name: "Responsive Design", icon: "responsive" },
    ],
  },
  {
    title: "Backend",
    icon: "server",
    skills: [
      { name: "Node.js", icon: "node" },
      { name: "Express.js", icon: "express" },
      { name: "REST APIs", icon: "api" },
      { name: "JWT Authentication", icon: "jwt" },
      { name: "Role-Based Access Control", icon: "key" },
      { name: "bcrypt", icon: "lock" },
    ],
  },
  {
    title: "Databases",
    icon: "database",
    skills: [
      { name: "MongoDB", icon: "mongodb" },
      { name: "Mongoose", icon: "leaf" },
      { name: "MySQL", icon: "mysql" },
      { name: "Aggregation Pipelines", icon: "diagram" },
      { name: "Indexing & Query Optimization", icon: "gauge" },
      { name: "Caching", icon: "list" },
    ],
  },
  {
    title: "DevOps & Cloud",
    icon: "cloud",
    skills: [
      { name: "IIS Server (Windows)", icon: "server" },
      { name: "PM2", icon: "cogs" },
      { name: "SSL/TLS Configuration", icon: "shield" },
      { name: "Domain & DNS Setup", icon: "globe" },
    ],
  },
  {
    title: "Integrations & Automation",
    icon: "automation",
    skills: [
      { name: "PhonePe Payment Gateway", icon: "payment" },
      { name: "Interakt (WhatsApp API)", icon: "whatsapp" },
      { name: "SMTP / Nodemailer", icon: "mail" },
      { name: "AI Chatbot Integration", icon: "chatbot" },
      { name: "Slack Bot Automation", icon: "slack" },
    ],
  },
  {
    title: "AI-Assisted Development",
    icon: "brain",
    skills: [
      { name: "ChatGPT / OpenAI API", icon: "openai" },
      { name: "Claude (Anthropic)", icon: "claude" },
      { name: "Rapid Prototyping", icon: "bolt" },
      { name: "AI-Assisted Debugging", icon: "bug" },
    ],
  },
];

export const extraSkills = [
  { name: "Git", icon: "git" },
  { name: "GitHub", icon: "github" },
  { name: "Postman", icon: "postman" },
  { name: "VS Code", icon: "vscode" },
];

export const experience = [
  {
    role: "Full Stack Developer",
    company: "Search Education Global Pvt. Ltd.",
    period: "Apr 2023 — Sep 2026",
    note: "Within 18 months, took on lead responsibility for the company's CRM and web platforms — owning architecture, deployment, server management and production support independently.",
    bullets: [
      "Built and maintained a custom CRM handling 100,000+ student leads, used daily by sales and counselling teams from enquiry to enrolment.",
      "Developed a partner admissions portal managing 12,000+ student applications, with JWT authentication, role-based access, document views, dashboards and search filters; cut application processing time by 28%.",
      "Built 200+ REST APIs and optimised them with caching, indexing and query tuning, bringing average response time under 350 ms.",
      "Integrated the PhonePe payment gateway end to end: payment initiation, redirect, server-side callback verification and status checks.",
      "Automated student communication with Interakt WhatsApp campaigns and Nodemailer email workflows for lead updates, meetings and notifications.",
      "Improved MongoDB and MySQL performance with compound indexes, aggregation pipelines and schema improvements, cutting reporting query latency by 35%.",
      "Managed IIS production servers, PM2, SSL/TLS, domain configuration and monitoring across multiple applications; delivered 12 production releases.",
      "Built AI chatbot and Slack bot automations for internal support workflows, reducing manual follow-ups.",
    ],
  },
  {
    role: "Quality Engineer (Mechanical)",
    company:
      "Garmia Global · Krishna Maruti Ltd · Lumax Mannoh Allied Technologies Ltd",
    period: "2020 — 2022 · about 1.8 years",
    note: "Earlier career in automotive component manufacturing before switching to software in 2022.",
    bullets: [
      "Quality inspection, process control and root-cause analysis of production defects — a discipline I now apply to debugging and testing software.",
    ],
  },
];

export const projects = [
  {
    title: "Search Education — Company Website",
    domain: "searcheducation.in",
    link: "https://www.searcheducation.in/",
    linkLabel: "Visit Live Site",
    image: "/projects/search-education.jpg",
    theme: "emerald",
    mockIcon: "globe",
    stack: ["Next.js", "Technical SEO", "Responsive Design", "Lead Forms"],
    points: [
      "Built and maintain the company's public website — its main lead-generation channel.",
      "Implemented SEO-optimised Next.js pages with dynamic metadata, canonical URLs and hreflang, contributing to a 27% increase in organic traffic.",
      "Built responsive landing pages and consultation booking forms connected to the CRM.",
    ],
  },
  {
    title: "B2B Partners Portal",
    domain: "partner.searcheducation.in",
    link: "https://partner.searcheducation.in/login",
    linkLabel: "Visit Live Site",
    image: "/projects/partner-portal.jpg",
    theme: "violet",
    mockIcon: "briefcase",
    stack: ["MERN", "JWT & RBAC", "Interakt API", "Nodemailer", "IIS"],
    points: [
      "Built the partner admissions portal used by global partners to manage students, applications and documents — 12,000+ applications.",
      "Role-based access, dashboards and advanced search and filters; improved query performance with indexing and pagination.",
      "Integrated WhatsApp and email automation for application updates, follow-ups and notifications.",
    ],
  },
  {
    title: "Testifyi — Web Application",
    domain: "testifyi.com",
    link: "https://www.testifyi.com/",
    linkLabel: "Visit Live Site",
    image: "/projects/testifyi-web.jpg",
    theme: "cyan",
    mockIcon: "graduation",
    stack: ["MERN", "REST APIs", "JWT", "MongoDB"],
    points: [
      "Developed and maintained a full-stack EdTech web application for IELTS/PTE preparation, with authentication, dashboards and content management.",
      "Built backend APIs and responsive frontend modules, and handled deployment and hosting.",
    ],
  },
  {
    title: "Testifyi — Mobile Application",
    domain: "App Store & Google Play",
    link: "https://apps.apple.com/us/app/testifyi/id6748741811",
    linkLabel: "App Store",
    playLink:
      "https://play.google.com/store/apps/details?id=com.testifyi&hl=en_IN",
    image: "/projects/testifyi-app.jpg",
    theme: "amber",
    mockIcon: "mobile",
    stack: ["React Native", "REST APIs", "Push Notifications", "Android & iOS"],
    points: [
      "Built a lightweight React Native app around the Testifyi web platform, with app-style navigation, authentication handling and API connectivity.",
      "Integrated push notifications.",
      "Published and managed releases on the Google Play Store and Apple App Store.",
    ],
  },
];

export const achievements = [
  "Took on lead responsibility for the company's platforms within 18 months — architecture, deployment and production support handled independently.",
  "Built a CRM handling 100,000+ leads and a partner portal managing 12,000+ student applications.",
  "Cut reporting query latency by 35% and kept average API response under 350 ms through indexing, aggregation and caching.",
  "Integrated PhonePe payments, Interakt WhatsApp automation and email workflows into live business processes.",
  "Published a React Native app on the Google Play Store and Apple App Store.",
  "Switched careers from mechanical quality engineering to software development in 2022 and grew into end-to-end ownership of production systems.",
];

export const education = [
  {
    degree: "B.Tech in Mechanical Engineering",
    school: "NM Institute of Engineering and Technology (NMIET), Bhubaneswar",
    period: "2016 — 2019",
  },
  {
    degree: "Diploma in Mechanical Engineering",
    school: "DRIEMS Polytechnic, Cuttack",
    period: "2013 — 2016",
  },
];

export const certifications = [
  {
    title: "Full Stack Web Development (MERN)",
    issuer: "Masai School, Bengaluru",
    detail:
      "Full-time program (Apr 2022 – Mar 2023): JavaScript, React.js, Node.js, Express.js, MongoDB, REST APIs and data structures & algorithms; built full-stack projects in team sprints.",
  },
  {
    title: "AutoCAD",
    issuer: "CTTC (Central Tool Room & Training Centre), Bhubaneswar",
    detail: "Computer-aided design and technical drawing.",
  },
];

export const languages = [
  { name: "English", level: "Professional" },
  { name: "Hindi", level: "Fluent" },
  { name: "Odia", level: "Native" },
];

export const navLinks = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Achievements", href: "#achievements" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];
