import {
  Database, Terminal, GitBranch, Layout, Server, Cpu, Globe,
  Award, Trophy, Star, Code, Layers,
} from "lucide-react";

export const NAV_LINKS = [
  { label: "about", href: "#about", key: "1" },
  { label: "skills", href: "#skills", key: "2" },
  { label: "experience", href: "#experience", key: "3" },
  { label: "achievements", href: "#achievements", key: "4" },
  { label: "blog", href: "#blog", key: "5" },
  { label: "projects", href: "#projects", key: "6" },
  { label: "contact", href: "#contact", key: "7" },
];

export const HERO_COMMANDS = [
  { cmd: "whoami", output: "Pintu Kumar" },
  { cmd: "cat role.txt", output: "Full Stack Software Developer · Hackathon Winner · AI Product Builder" },
  { cmd: "pwd", output: "/india/mumbai/andheri" },
];

export const PROFILE = {
  name: "Pintu Kumar",
  location: "Andheri, Mumbai, Maharashtra, India",
  photo: "/photo.jpg",
  linkedin: "https://linkedin.com/in/pintukumar12",
  github: "https://github.com/pintu544",
  about: "Full Stack Software Developer with 3.5 years of experience building scalable web applications using React, TypeScript, Node.js, and PostgreSQL. Skilled in API design, secure authentication (OAuth 2.0/JWT), cloud deployment, and performance optimization for production systems across healthcare, logistics, e-commerce, and security domains.",
  followers: "3K",
  connections: "500+",
  projects: 13,
};

export const EDUCATION = [
  { degree: "B.Tech in Computer Science and Engineering", school: "Kurukshetra University", year: "2018 – 2022", hash: "b7c3e41" },
  { degree: "Higher Secondary (XII) — Science", school: "P.N. College, Parsa, Bihar", year: "2017", hash: "d9f2a18" },
  { degree: "Secondary (X)", school: "High School, Parsa, Bihar", year: "2015", hash: "e4b6c03" },
];

export const SKILLS = [
  { name: "React", level: 95, icon: Code, category: "Frontend", relatedProjects: ["Realtime Notes", "Blog Platform", "AI Chat Fusion", "Stock Tracker", "StayFinder"] },
  { name: "TypeScript", level: 90, icon: Code, category: "Frontend", relatedProjects: ["Stock Tracker", "Realtime Notes"] },
  { name: "JavaScript (ES6+)", level: 95, icon: Terminal, category: "Frontend", relatedProjects: ["Blog Platform", "AI Chat Fusion", "StayFinder"] },
  { name: "Next.js", level: 85, icon: Layers, category: "Frontend", relatedProjects: ["Realtime Notes"] },
  { name: "Tailwind CSS", level: 95, icon: Layout, category: "Frontend", relatedProjects: ["AI Chat Fusion", "StayFinder", "Stock Tracker"] },
  { name: "Node.js", level: 85, icon: Server, category: "Backend", relatedProjects: ["Realtime Notes", "Blog Platform", "AI Chat Fusion"] },
  { name: "Express.js", level: 80, icon: Server, category: "Backend", relatedProjects: ["Blog Platform", "AI Chat Fusion"] },
  { name: "PostgreSQL", level: 85, icon: Database, category: "Backend", relatedProjects: ["Realtime Notes"] },
  { name: "MongoDB", level: 75, icon: Database, category: "Backend", relatedProjects: ["Blog Platform", "AI Chat Fusion"] },
  { name: "REST APIs", level: 85, icon: Globe, category: "Backend", relatedProjects: ["Blog Platform", "Realtime Notes"] },
  { name: "Socket.io", level: 75, icon: Cpu, category: "Backend", relatedProjects: ["Realtime Notes", "AI Chat Fusion"] },
  { name: "Docker", level: 80, icon: Terminal, category: "DevOps", relatedProjects: ["Realtime Notes", "Blog Platform"] },
  { name: "AWS", level: 75, icon: Globe, category: "DevOps", relatedProjects: ["Realtime Notes"] },
  { name: "CI/CD", level: 70, icon: Terminal, category: "DevOps", relatedProjects: ["Realtime Notes", "Blog Platform"] },
  { name: "Git & GitHub", level: 90, icon: GitBranch, category: "Tools", relatedProjects: ["All projects"] },
  { name: "AI Agents & Voice AI", level: 85, icon: Cpu, category: "AI", relatedProjects: ["KavachCall", "Sahayak Voice Desk", "Autonomous Support Desk"] },
  { name: "Twilio Voice / Conversation Relay", level: 80, icon: Globe, category: "AI", relatedProjects: ["KavachCall", "Sahayak Voice Desk"] },
  { name: "Postman", level: 85, icon: Terminal, category: "Tools", relatedProjects: ["Blog Platform", "Realtime Notes"] },
];

export const EXPERIENCE = [
  {
    position: "Full Stack Developer", company: "Secure Access Tech Pvt Ltd", duration: "Jun 2025 – Present",
    branch: "main", hash: "a1b2c3d",
    summary: "Delivered features for Chetak ERP and led full-stack development of security-driven enterprise modules. Architected microservices supporting 10K+ daily active users. Implemented OAuth 2.0 and JWT-based authentication, reducing access vulnerabilities by ~40%.",
  },
  {
    position: "Full Stack Developer", company: "Shypbuddy India Pvt Ltd", duration: "Dec 2024 – Jun 2025",
    branch: "feature/shypbuddy", hash: "e4f5g6h",
    summary: "Built core modules for ShypBuddy Shipping Aggregator to streamline shipment workflows and logistics automation. Developed real-time tracking dashboards using WebSockets. Built and optimized REST APIs serving 50K+ requests/day with 99.9% uptime.",
  },
  {
    position: "Full Stack Developer", company: "Vigrous Healthcare Pvt Ltd", duration: "May 2024 – Dec 2024",
    branch: "feature/healthcare", hash: "i7j8k9l",
    summary: "Contributed to Chikitsa.io healthcare platform with a focus on secure and compliant data workflows. Built role-based patient management workflows with restricted data access controls. Implemented HIPAA-aligned encryption patterns for API and data storage layers.",
  },
  {
    position: "Web Developer", company: "Dakshit Technologies Pvt Ltd", duration: "May 2023 – May 2024",
    branch: "feature/web-dev", hash: "m0n1o2p",
    summary: "Developed client web applications and e-commerce portals in Agile delivery environments. Delivered 5+ e-commerce portals with payment and cart functionality. Improved SEO performance, driving ~200% growth in organic traffic for multiple clients.",
  },
];

export const ACHIEVEMENTS = [
  { title: "3rd Place — Klymb × Xpectrum Workflow Hackathon", issuer: "Klymb.ai", year: "2026", icon: Trophy, file: "klymb_third_place.pdf" },
  { title: "Winner — eGain AI Agent Hackathon (MailMate)", issuer: "eGain", year: "2026", icon: Trophy, file: "mailmate_winner.pdf" },
  { title: "Udacity Scholarship Program (x2)", issuer: "Udacity", year: "2022", icon: Trophy, file: "udacity_scholarship.pdf" },
  { title: "12+ Certification Courses", issuer: "Udacity & Online Platforms", year: "2022", icon: Award, file: "certifications.pdf" },
  { title: "MERN Stack Developer", issuer: "Coding Ninjas", year: "2023", icon: Award, file: "mern_cert.pdf" },
  { title: "AI Associate", issuer: "DataCamp", year: "2024", icon: Star, file: "ai_associate.pdf" },
];

export const PROJECTS = [
  {
    slug: "autonomous-support-desk", title: "Autonomous Support Desk — 3rd Place, Klymb × Xpectrum Hackathon",
    description: "AI support agent built for the Klymb × Xpectrum Workflow Hackathon, awarded third place in December 2026.",
    tags: ["AI Agents", "Workflow Automation", "TypeScript"], category: "AI",
    github: "https://github.com/pintu544", live: "https://bitsb.ee/pintu.kumar", featured: true,
    role: "Solo Builder", duration: "Hackathon",
    longDescription: "Autonomous support desk agent that triages and resolves support workflows end to end. Built solo during the Klymb × Xpectrum Workflow Hackathon (18–20 Dec 2026) and awarded third place.",
    problem: "Support teams spend most of their time on repetitive triage and first-response work.",
    approach: "Designed an agent workflow that classifies incoming requests, drafts grounded responses, and escalates only what needs a human.",
    techDecisions: [{ tech: "AI Agents", reason: "Multi-step reasoning over support workflows." }],
    outcomes: ["Third place at Klymb × Xpectrum Workflow Hackathon."],
    metrics: [{ label: "result", value: "3rd place" }, { label: "event", value: "Klymb × Xpectrum" }],
    screenshots: [],
  },
  {
    slug: "mailmate", title: "MailMate — Winner, eGain AI Agent Hackathon",
    description: "AI email agent that won the eGain AI Agent Hackathon.",
    tags: ["AI Agents", "Email Automation", "TypeScript"], category: "AI",
    github: "https://github.com/pintu544", live: "https://bitsb.ee/pintu.kumar", featured: true,
    role: "Solo Builder", duration: "Hackathon",
    longDescription: "MailMate is an AI agent for email workflows, built for and winner of the eGain AI Agent Hackathon.",
    problem: "Inbox triage and drafting eat hours of knowledge-work time.",
    approach: "Agent reads, classifies and drafts replies with human approval before sending.",
    techDecisions: [{ tech: "AI Agents", reason: "Tool-using agent over mailbox actions." }],
    outcomes: ["Winner, eGain AI Agent Hackathon."],
    metrics: [{ label: "result", value: "Winner" }, { label: "event", value: "eGain AI Agent" }],
    screenshots: [],
  },
  {
    slug: "kavachcall", title: "KavachCall — Scam-Call Warnings in 11 Indian Languages",
    description: "Real phone-call scam shield: Twilio Media Streams + Sarvam speech models warn users about scam calls in 11 Indian languages.",
    tags: ["Twilio", "Sarvam AI", "Voice AI", "Node.js"], category: "AI",
    github: "https://github.com/pintu544/kavachcall", live: "https://kavachcall.xyz", featured: true,
    role: "Solo Builder", duration: "Hackathon build",
    longDescription: "KavachCall listens to live phone calls via Twilio Media Streams, transcribes with Sarvam Saaras, detects scam patterns, and warns the user in their own language — across 11 Indian languages.",
    problem: "Phone scams target people in their mother tongue; warnings in English do not land.",
    approach: "Streaming transcription plus scam-pattern detection, with spoken warnings generated in the caller's language.",
    techDecisions: [{ tech: "Twilio Media Streams", reason: "Real-time call audio access." }, { tech: "Sarvam AI", reason: "Indian-language speech recognition and synthesis." }],
    outcomes: ["Live scam-call warnings in 11 Indian languages."],
    metrics: [{ label: "languages", value: "11" }, { label: "channel", value: "Live calls" }],
    screenshots: [],
  },
  {
    slug: "sahayak-voice-desk", title: "Sahayak Voice Desk — Hindi + English Voice AI Front Desk",
    description: "Voice AI front desk for small businesses with mid-call Hindi/English language switching and tracked tickets, built on Twilio Conversation Relay.",
    tags: ["Twilio Conversation Relay", "Voice AI", "Node.js"], category: "AI",
    github: "https://github.com/pintu544/sahayak-voice-desk", live: "https://sahayak-voice-desk.azurewebsites.net", featured: true,
    role: "Solo Builder", duration: "Product build",
    longDescription: "Sahayak answers business calls in Hindi or English, switches language mid-call as the caller does, and creates tracked tickets for follow-up.",
    problem: "Small businesses miss calls and lose customers; staff cannot cover every language and hour.",
    approach: "Twilio Conversation Relay voice agent with bilingual dialogue handling and ticket creation.",
    techDecisions: [{ tech: "Twilio Conversation Relay", reason: "Low-latency bidirectional voice streaming." }],
    outcomes: ["Bilingual voice front desk with tracked tickets, live on Azure."],
    metrics: [{ label: "languages", value: "Hindi + English" }, { label: "hosting", value: "Azure" }],
    screenshots: [],
  },
  {
    slug: "pitchpack", title: "PitchPack — Website Redesign Proposals for Agencies",
    description: "Paste a prospect domain, get a branded redesign proposal to send under your studio name.",
    tags: ["Next.js", "AI", "SaaS"], category: "AI",
    github: "https://github.com/pintu544/client-teardown-pack", live: "https://getpitchpack.xyz", featured: true,
    role: "Solo Builder", duration: "Product build",
    longDescription: "PitchPack turns a prospect's domain into a branded website-redesign proposal agencies can send under their own studio name, with a free sample tier.",
    problem: "Agencies spend hours preparing redesign pitches before knowing if a prospect is interested.",
    approach: "Automated site teardown and proposal generation packaged as a self-serve product.",
    techDecisions: [{ tech: "Next.js", reason: "Full-stack product with fast iteration." }],
    outcomes: ["Live product with free sample and paid starter tiers."],
    metrics: [{ label: "input", value: "1 domain" }, { label: "output", value: "Branded proposal" }],
    screenshots: [],
  },
  {
    slug: "khata-scan", title: "Khata Scan — Hindi Ledger Scanner for Small Shops",
    description: "Paper khata photo to digital ledger with review flow and WhatsApp reminders.",
    tags: ["OCR", "Hindi", "WhatsApp", "Next.js"], category: "AI",
    github: "https://github.com/pintu544/khata-scan-kepler", live: "https://khatascan.xyz", featured: true,
    role: "Solo Builder", duration: "Hackathon build",
    longDescription: "Khata Scan photographs a shopkeeper's paper ledger, extracts entries into a digital ledger for review, and sends WhatsApp payment reminders.",
    problem: "Small shops run credit on paper khatas that are hard to search, total, or follow up.",
    approach: "Photo-to-ledger extraction with a human review step before entries are saved.",
    techDecisions: [{ tech: "OCR + LLM extraction", reason: "Hindi handwriting and mixed-format entries." }],
    outcomes: ["Paper khata to reviewed digital ledger with WhatsApp reminders."],
    metrics: [{ label: "input", value: "Photo" }, { label: "reminders", value: "WhatsApp" }],
    screenshots: [],
  },
  {
    slug: "liftcoach-ai", title: "LiftCoach AI — AI Fitness Coach with Hevy Integration",
    description: "AI coach that reads your Hevy workout history and plans progressive training, entered in Hevy Labs AI & Agents.",
    tags: ["Next.js", "TypeScript", "Hevy API", "AI"], category: "AI",
    github: "https://github.com/pintu544/liftcoach", live: "https://liftcoach-gamma.vercel.app", featured: true,
    role: "Solo Builder", duration: "Product build",
    longDescription: "LiftCoach AI connects to Hevy via OAuth, analyses training history, and coaches progression. Built for Hevy Labs, AI & Agents category.",
    problem: "Workout logs show what you did, not what to do next.",
    approach: "Hevy OAuth integration with encrypted tokens and an AI coaching layer over training data.",
    techDecisions: [{ tech: "Next.js", reason: "Full-stack app with API routes for OAuth." }],
    outcomes: ["Live app entered in Hevy Labs AI & Agents judging."],
    metrics: [{ label: "integration", value: "Hevy OAuth" }, { label: "tests", value: "27/27" }],
    screenshots: [],
  },
  {
    slug: "claimcheck", title: "ClaimCheck — Multi-Model Claim Verification Briefings",
    description: "One claim in, checks from three different models by default, one cited briefing. Consensus does not prove a claim true.",
    tags: ["AI Agents", "Next.js", "Verification"], category: "AI",
    github: "https://github.com/pintu544/claimcheck", live: "https://getclaimcheck.tech", featured: true,
    role: "Solo Builder", duration: "Hackathon build",
    longDescription: "ClaimCheck checks a claim against three different models and produces one cited briefing, built for the Cognizant Open Agentic Web Challenge.",
    problem: "Single-model fact checks inherit that model's blind spots.",
    approach: "Independent multi-model checks reconciled into a single cited briefing.",
    techDecisions: [{ tech: "Multi-model agents", reason: "Independent checks surface disagreement." }],
    outcomes: ["Live open agentic website for the Cognizant challenge."],
    metrics: [{ label: "models", value: "3" }, { label: "output", value: "Cited briefing" }],
    screenshots: [],
  },

];

export const TESTIMONIALS = [
  { name: "Senior Lead", role: "Tech Lead @ Secure Access Tech", text: "Pintu architected microservices that handle 10K+ daily users flawlessly. His OAuth 2.0 implementation reduced our access vulnerabilities significantly.", avatar: "SL" },
  { name: "Project Manager", role: "PM @ Shypbuddy India", text: "His real-time tracking dashboards transformed our logistics operations. The WebSocket integration was seamless and the API reliability was outstanding.", avatar: "PM" },
  { name: "Tech Lead", role: "Lead Developer @ Vigrous Healthcare", text: "Pintu's HIPAA-aligned encryption patterns and role-based access controls set a new standard for our healthcare platform's security posture.", avatar: "TL" },
];

export const BRANCH_COLORS: Record<string, { text: string; bg: string; border: string }> = {
  main: { text: "text-terminal-green", bg: "bg-terminal-green/10", border: "border-terminal-green/30" },
  "feature/shypbuddy": { text: "text-terminal-blue", bg: "bg-terminal-blue/10", border: "border-terminal-blue/30" },
  "feature/healthcare": { text: "text-terminal-purple", bg: "bg-terminal-purple/10", border: "border-terminal-purple/30" },
  "feature/web-dev": { text: "text-terminal-yellow", bg: "bg-terminal-yellow/10", border: "border-terminal-yellow/30" },
};

export const LEARNING_ITEMS = [
  "GraphQL", "Kubernetes", "Terraform", "Redis", "Rust", "WebSockets",
  "Next.js 14", "tRPC", "Prisma", "Microservices", "System Design", "OAuth 2.0",
];

export const KONAMI_CODE = ["ArrowUp", "ArrowUp", "ArrowDown", "ArrowDown", "ArrowLeft", "ArrowRight", "ArrowLeft", "ArrowRight", "b", "a"];

export const BLOG_POSTS = [
  {
    title: "Building Scalable REST APIs with Node.js and Express — A Production Guide",
    date: "2024-11-15",
    readingTime: "7 min read",
    tags: ["Node.js", "Express", "API"],
    excerpt: "A comprehensive guide to building production-ready REST APIs with proper error handling, rate limiting, authentication, and deployment strategies.",
  },
  {
    title: "Real-Time Features with Socket.io — From Chat Apps to Live Dashboards",
    date: "2024-09-22",
    readingTime: "5 min read",
    tags: ["Socket.io", "WebSocket", "React"],
    excerpt: "How I implemented real-time synchronization across multiple applications using Socket.io, from note-taking apps to live tracking dashboards.",
  },
  {
    title: "JWT Authentication Best Practices in MERN Stack Applications",
    date: "2024-07-10",
    readingTime: "6 min read",
    tags: ["JWT", "Security", "MongoDB"],
    excerpt: "Token-based auth done right — refresh tokens, secure storage, revocation strategies, and common pitfalls I've encountered across multiple MERN projects.",
  },
  {
    title: "From E-Commerce to Healthcare — Lessons from 4 Full-Stack Roles",
    date: "2024-03-05",
    readingTime: "8 min read",
    tags: ["Career", "Full-Stack", "Lessons"],
    excerpt: "What I learned building web apps across e-commerce, healthcare, logistics, and enterprise security domains — patterns that transfer and gotchas that don't.",
  },
];

// Backward-compatible motion exports. New component imports belong in @/lib/motion.
export { fadeUp, stagger } from "@/lib/motion";

export const pageLoad = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { duration: 0.6, ease: "easeOut" as const } },
};
