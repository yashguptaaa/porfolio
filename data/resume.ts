/**
 * Single source of truth for portfolio copy and structured content.
 * Update URLs, metrics, and experience here — components consume these exports only.
 */

import { profileImage } from "./profile-image";

export interface NavLink {
  label: string;
  href: string;
}

export interface SocialLink {
  label: string;
  href: string;
  platform: "github" | "linkedin" | "gmail";
}

export interface HeroContent {
  name: string;
  tagline: string;
  roles: string[];
  primaryCta: { label: string; href: string };
  secondaryCta: { label: string; href: string };
  socials: SocialLink[];
}

export interface AboutStat {
  id: string;
  value: number;
  prefix: string;
  suffix: string;
  decimals?: number;
  label: string;
}

export interface AboutContent {
  sectionId: string;
  heading: string;
  bio: string;
  stats: AboutStat[];
  /** Resolved from `data/profile-image.ts` — do not set manually here. */
  avatarSrc: string | null;
  avatarAlt: string;
}

/** Keys mapped in `SkillIcon.tsx` — add new keys there when extending. */
export type SkillIconKey = string;

export interface SkillBadge {
  name: string;
  iconKey: SkillIconKey;
}

export interface SkillCategory {
  title: string;
  items: SkillBadge[];
}

export interface ExperienceEntry {
  id: string;
  role: string;
  company: string;
  location: string;
  period: string;
  bullets: string[];
  align: "left" | "right";
}

export type ProjectLinkType = "live" | "github";

export interface ProjectLink {
  type: ProjectLinkType;
  label: string;
  href: string;
}

export interface ProjectCard {
  id: string;
  title: string;
  subtitle: string;
  stack: string[];
  bullets: string[];
  links: ProjectLink[];
}

export interface MetricHighlight {
  id: string;
  value: number;
  prefix: string;
  suffix: string;
  decimals?: number;
  label: string;
}

export interface ContactContent {
  sectionId: string;
  heading: string;
  subtext: string;
  email: string;
  /** Value for `href="tel:..."` (include country code), e.g. +919251284654 */
  phoneTel: string;
  /** Human-readable phone line in the UI */
  phoneLabel: string;
  /** Set `NEXT_PUBLIC_FORMSPREE_ID` in `.env.local` — form posts to Formspree. */
  formspreeFormId: string | null;
}

export interface FooterContent {
  attribution: string;
}

export interface SiteProfile {
  fullName: string;
  shortName: string;
  roleSummary: string;
}

export interface SeoConfig {
  title: string;
  description: string;
  /** Used for metadataBase — set in production, e.g. https://yashgupta.dev */
  siteUrl: string;
  twitterSite: string;
  twitterCreator: string;
}

export const siteProfile: SiteProfile = {
  fullName: "Yash Gupta",
  shortName: "YG",
  roleSummary: "Backend Engineer · 2+ years",
};

export const seo: SeoConfig = {
  title: "Yash Gupta | Backend Engineer",
  description:
    "Backend Engineer building secure, cloud-native microservices and event-driven systems with Java, Spring Boot, TypeScript, and Node.js.",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  twitterSite: "@yashgupta",
  twitterCreator: "@yashgupta",
};

export const navLinks: NavLink[] = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Experience", href: "#experience" },
  { label: "Projects", href: "#projects" },
  { label: "Contact", href: "#contact" },
];

export const hero: HeroContent = {
  name: siteProfile.fullName,
  tagline: siteProfile.roleSummary,
  roles: [
    "Backend Engineer",
    "Distributed Systems Builder",
    "Cloud-Native Developer",
    "Java & Spring Boot Expert",
  ],
  primaryCta: { label: "View My Work", href: "#projects" },
  secondaryCta: { label: "Download Resume", href: "/resume.pdf" },
  socials: [
    {
      label: "GitHub",
      href: "https://github.com/yashguptaaa",
      platform: "github",
    },
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/yash-gupta-81b45b235/",
      platform: "linkedin",
    },
    {
      label: "Email Yash Gupta",
      href: "mailto:ygupta9414@gmail.com",
      platform: "gmail",
    },
  ],
};

export const about: AboutContent = {
  sectionId: "about",
  heading: "About",
  bio: "Results-driven Backend Engineer with 2+ years building secure, cloud-native microservices and event-driven distributed systems in Java, Spring Boot, TypeScript, and Node.js. CGPA 9.59/10.",
  avatarSrc: profileImage.src,
  avatarAlt: profileImage.alt,
  stats: [
    {
      id: "api-boost",
      value: 60,
      prefix: "",
      suffix: "x",
      label: "API Performance Boost",
    },
    {
      id: "mttr",
      value: 65,
      prefix: "",
      suffix: "%",
      label: "MTTR Reduction",
    },
    {
      id: "uptime",
      value: 99.7,
      prefix: "",
      suffix: "%",
      decimals: 1,
      label: "System Uptime",
    },
    {
      id: "releases",
      value: 20,
      prefix: "",
      suffix: "+",
      label: "Production Releases",
    },
  ],
};

export const skillsSection = {
  sectionId: "skills",
  heading: "Tech Stack",
} as const;

export const skillCategories: SkillCategory[] = [
  {
    title: "Languages",
    items: [
      { name: "Java", iconKey: "java" },
      { name: "TypeScript", iconKey: "typescript" },
      { name: "JavaScript", iconKey: "javascript" },
      { name: "Go", iconKey: "go" },
    ],
  },
  {
    title: "Backend",
    items: [
      { name: "Spring Boot", iconKey: "springboot" },
      { name: "Node.js", iconKey: "nodejs" },
      { name: "Express.js", iconKey: "express" },
      { name: "gRPC", iconKey: "grpc" },
      { name: "REST APIs", iconKey: "rest" },
    ],
  },
  {
    title: "Cloud & DevOps",
    items: [
      { name: "AWS Lambda", iconKey: "lambda" },
      { name: "DynamoDB", iconKey: "dynamodb" },
      { name: "S3", iconKey: "s3" },
      { name: "SNS", iconKey: "sns" },
      { name: "SQS", iconKey: "sqs" },
      { name: "Step Functions", iconKey: "stepfunctions" },
      { name: "Docker", iconKey: "docker" },
      { name: "Kubernetes", iconKey: "kubernetes" },
      { name: "Jenkins", iconKey: "jenkins" },
      { name: "Argo CD", iconKey: "argo" },
      { name: "CDK", iconKey: "cdk" },
    ],
  },
  {
    title: "Databases",
    items: [
      { name: "PostgreSQL", iconKey: "postgresql" },
      { name: "MongoDB", iconKey: "mongodb" },
      { name: "DynamoDB", iconKey: "dynamodb" },
      { name: "Redis", iconKey: "redis" },
      { name: "MySQL", iconKey: "mysql" },
      { name: "Oracle SQL", iconKey: "oracle" },
    ],
  },
  {
    title: "Messaging",
    items: [
      { name: "RabbitMQ", iconKey: "rabbitmq" },
      { name: "BullMQ", iconKey: "bullmq" },
      { name: "AWS SQS/SNS", iconKey: "sqssns" },
    ],
  },
  {
    title: "Observability",
    items: [
      { name: "New Relic", iconKey: "newrelic" },
      { name: "Distributed Tracing", iconKey: "tracing" },
      { name: "Log Analysis", iconKey: "logs" },
    ],
  },
  {
    title: "Tools",
    items: [
      { name: "Git", iconKey: "git" },
      { name: "Postman", iconKey: "postman" },
      { name: "SonarQube", iconKey: "sonarqube" },
      { name: "Sequelize", iconKey: "sequelize" },
      { name: "Prisma", iconKey: "prisma" },
    ],
  },
];

export const experienceSection = {
  sectionId: "experience",
  heading: "Experience",
} as const;

export const experience: ExperienceEntry[] = [
  {
    id: "gkm-be",
    role: "Backend Engineer",
    company: "GKM IT",
    location: "Udaipur",
    period: "April 2025 – Present",
    align: "left",
    bullets: [
      "Boosted API performance 60x (3.2s → 53ms) via Redis + async queues",
      "Reduced MTTR by 65% (2h → 42min) using New Relic + distributed tracing",
      "Multi-tenancy RBAC for 2000+ users across 5+ environments",
      "99.9% transaction success on 500+ recurring payment subscriptions",
    ],
  },
  {
    id: "gkm-intern",
    role: "Backend Engineering Intern",
    company: "GKM IT",
    location: "Udaipur",
    period: "Sep 2024 – Mar 2025",
    align: "right",
    bullets: [
      "Serverless pipelines: 40K+ daily events at sub-second latency (AWS CDK)",
      "Zero security breaches across 30+ RESTful APIs (JWT + SonarQube)",
      "95% pre-production regression prevention via automated test suites",
    ],
  },
  {
    id: "celebal",
    role: "Node.js Backend Intern",
    company: "Celebal Technologies",
    location: "Jaipur",
    period: "Apr 2024 – Aug 2024",
    align: "left",
    bullets: [
      "95% query efficiency improvement on 100K+ record MongoDB dataset",
      "Maintained 10+ Node.js services handling 50K+ daily requests",
    ],
  },
];

export const projectsSection = {
  sectionId: "projects",
  heading: "Things I've Built",
} as const;

export const projects: ProjectCard[] = [
  {
    id: "med-platform",
    title: "Med Platform",
    subtitle: "Healthcare Appointment System",
    stack: [
      "Next.js",
      "Spring Boot",
      "PostgreSQL",
      "Redis",
      "AWS Lambda",
      "DynamoDB",
      "CDK",
    ],
    bullets: [
      "Geolocation-based hospital search",
      "RBAC for Admins, Doctors, Patients",
      "Serverless backend via AWS Lambda + DynamoDB (TypeScript CDK)",
      "Redis-backed session management",
    ],
    links: [
      {
        type: "live",
        label: "Live Demo",
        href: "https://med-platform-frontend-3hd2.vercel.app/",
      },
      {
        type: "github",
        label: "GitHub",
        href: "https://github.com/yashguptaaa/med-platform-backend",
      },
    ],
  },
  {
    id: "job-mart",
    title: "Job Mart",
    subtitle: "Full Stack Job Portal",
    stack: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Cloudinary",
      "REST APIs",
    ],
    bullets: [
      "JWT auth, real-time search with filters",
      "Cloudinary resume storage",
      "Paginated MongoDB queries with OOP + LLD design",
    ],
    links: [
      {
        type: "github",
        label: "GitHub",
        href: "https://github.com/yashguptaaa/Job_Portal",
      },
    ],
  },
];

export const metricsSection = {
  sectionId: "metrics",
  heading: "Impact at a Glance",
} as const;

export const metrics: MetricHighlight[] = [
  {
    id: "m1",
    value: 60,
    prefix: "",
    suffix: "x",
    label: "API performance lift",
  },
  {
    id: "m2",
    value: 65,
    prefix: "",
    suffix: "%",
    label: "MTTR reduction",
  },
  {
    id: "m3",
    value: 99.7,
    prefix: "",
    suffix: "%",
    decimals: 1,
    label: "System uptime",
  },
  {
    id: "m4",
    value: 40,
    prefix: "",
    suffix: "K+",
    label: "Daily events processed",
  },
  {
    id: "m5",
    value: 2000,
    prefix: "",
    suffix: "+",
    label: "Users under RBAC",
  },
];

export const contact: ContactContent = {
  sectionId: "contact",
  heading: "Let's Build Something Together",
  subtext: "Open to full-time backend engineering roles",
  email: "ygupta9414@gmail.com",
  phoneTel: "+919251284654",
  phoneLabel: "+91 92512 84654",
  formspreeFormId: process.env.NEXT_PUBLIC_FORMSPREE_ID ?? null,
};

export const footer: FooterContent = {
  attribution: "Designed & Built by Yash Gupta",
};
