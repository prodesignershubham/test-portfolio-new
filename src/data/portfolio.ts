export type FolderSheetVariant =
  | "legal-ai"
  | "adchecker"
  | "design-system"
  | "ops-ledger"
  | "pupperazy"
  | "realx"
  | "ultranous";

export interface TimelineProject {
  id: string;
  slug: string;
  title: string;
  shortTitle: string;
  subtitle: string;
  domain: string;
  status: "Live" | "In progress" | "Shipped";
  year: number;
  /** 0 = Jan .. 11 = Dec within that year */
  month: number;
  dateLabel: string;
  accent: string;
  folderTop: string;
  folderFront: string;
  folderGlow: string;
  sheetVariant: FolderSheetVariant;
  hasCaseStudy: boolean;
  thumbImage?: string;
  liveUrl?: string;
}

export const PROFILE = {
  name: "Shubham Redkar",
  greeting: "Hey, I’m",
  role: "Product Designer",
  location: "Mumbai, India",
  yearsExperience: "5+ years",
  email: "prodesignershubham@gmail.com",
  phone: "+919594263547",
  linkedin: "https://www.linkedin.com/in/redkarshubham/",
  website: "https://prodesignershubham.in/",
  avatar: "/avatar.webp",
  education:
    "Bachelor’s Degree in Information Technology — University of Mumbai, India",
};

export const EXPERIENCES = [
  {
    id: "tyrannix",
    company: "Tyrannix Pvt Ltd",
    role: "Product Designer",
    period: "Aug 2021 – Jan 2026",
    focus: "Mumbai · LegalTech, FinTech, PropTech & PetCare",
    highlights: [
      "Redesigned an AI compliance platform (AdChecker) via usability testing and progressive disclosure, cutting user input by 80% and processing time by 70%.",
      "Built a reusable component library and style guide replacing 20+ inconsistent UI patterns — cutting design time by 80% and rework by 70% across 10+ team members.",
      "Delivered an internal transaction tracking tool replacing messy WhatsApp workflows, trimming transaction time by 70% and eliminating 99% of data entry errors.",
      "Redesigned Pupperazy post-launch based on user testing — improving onboarding, provider availability toggles, and the max-2-pets appointment policy.",
    ],
  },
  {
    id: "ultranous",
    company: "Ultranous",
    role: "UI/UX Designer",
    period: "Jan 2021 – Jun 2021",
    focus: "Remote (Sweden) · AgriTech Marketplace",
    highlights: [
      "Collaborated with founder, PM, designer, and engineers on a web marketplace connecting farmers/producers with buyers.",
      "Mapped 3 core workflows for product listing, buyer/seller registration, and bidding into user flows and UI.",
    ],
  },
];

/**
 * Chronological projects spanning 2026 down to 2021, sourced from
 * Shubham's resume and prodesignershubham.in.
 */
export const TIMELINE_PROJECTS: TimelineProject[] = [
  {
    id: "ai-legal-tech",
    slug: "ai-legal-tech",
    title: "AI Legal-tech",
    shortTitle: "AI Legal-tech",
    subtitle: "3 AI-Powered MVP Modules for Legal Research",
    domain: "LegalTech · In progress",
    status: "In progress",
    year: 2026,
    month: 1, // Feb 2026 (top of 2026)
    dateLabel: "2026",
    accent: "#9b87f5",
    folderTop: "linear-gradient(180deg, #3c4696 0%, #242959 100%)",
    folderFront: "linear-gradient(180deg, #6b76e6 0%, #4b55be 55%, #37409b 100%)",
    folderGlow: "rgba(94, 106, 210, 0.35)",
    sheetVariant: "legal-ai",
    hasCaseStudy: true,
    thumbImage: "/projects/legaltech/ai-search.png",
  },
  {
    id: "adchecker",
    slug: "adchecker",
    title: "AdChecker",
    shortTitle: "AdChecker",
    subtitle: "AI Compliance Review · -80% Input · -70% Time",
    domain: "LegalTech · Live",
    status: "Live",
    year: 2025,
    month: 7, // Aug 2025
    dateLabel: "Aug 2025",
    accent: "#56b6c2",
    folderTop: "linear-gradient(180deg, #216646 0%, #143f2b 100%)",
    folderFront: "linear-gradient(180deg, #52c48c 0%, #379c6b 58%, #25734d 100%)",
    folderGlow: "rgba(76, 183, 130, 0.35)",
    sheetVariant: "adchecker",
    hasCaseStudy: true,
    thumbImage: "/projects/adchecker/overview.webp",
    liveUrl: "https://prodesignershubham.in/adchecker/",
  },
  {
    id: "design-system",
    slug: "design-system",
    title: "Design System",
    shortTitle: "Design System",
    subtitle: "Reusable Component Library · -80% Design Time",
    domain: "Tyrannix · Shipped",
    status: "Shipped",
    year: 2024,
    month: 2, // Late 2024 (upper 2024 slot on descending timeline)
    dateLabel: "Late 2024",
    accent: "#a78bfa",
    folderTop: "linear-gradient(180deg, #564099 0%, #33255e 100%)",
    folderFront: "linear-gradient(180deg, #b39aff 0%, #8668e6 55%, #6346bd 100%)",
    folderGlow: "rgba(167, 139, 250, 0.34)",
    sheetVariant: "design-system",
    hasCaseStudy: false,
  },
  {
    id: "ops-ledger",
    slug: "ops-ledger",
    title: "Ops Ledger",
    shortTitle: "Ops Ledger",
    subtitle: "Transaction Tracker · -99% Data Entry Errors",
    domain: "FinTech · Internal Tool",
    status: "Shipped",
    year: 2024,
    month: 9, // Early 2024 (lower 2024 slot on descending timeline)
    dateLabel: "Early 2024",
    accent: "#4ea7fc",
    folderTop: "linear-gradient(180deg, #1f5a96 0%, #13385e 100%)",
    folderFront: "linear-gradient(180deg, #60b4ff 0%, #368be0 55%, #2266ad 100%)",
    folderGlow: "rgba(78, 167, 252, 0.35)",
    sheetVariant: "ops-ledger",
    hasCaseStudy: false,
  },
  {
    id: "pupperazy",
    slug: "pupperazy",
    title: "Pupperazy",
    shortTitle: "Pupperazy",
    subtitle: "On-Demand Grooming & Vet App · 60% Repeat",
    domain: "PetCare · Mobile Live",
    status: "Live",
    year: 2023,
    month: 5, // Jun 2023
    dateLabel: "2023",
    accent: "#e890ad",
    folderTop: "linear-gradient(180deg, #8c4d19 0%, #572e0d 100%)",
    folderFront: "linear-gradient(180deg, #f7a65e 0%, #d97e32 55%, #ad5d1b 100%)",
    folderGlow: "rgba(242, 153, 74, 0.34)",
    sheetVariant: "pupperazy",
    hasCaseStudy: true,
    thumbImage: "/projects/pupperazy/home-services.png",
    liveUrl: "https://prodesignershubham.in/pupperazy/",
  },
  {
    id: "realx",
    slug: "realx",
    title: "RealX",
    shortTitle: "RealX",
    subtitle: "Fractional Property Investment · ₹19.8 Cr+ Deals",
    domain: "PropTech · Web Live",
    status: "Live",
    year: 2022,
    month: 6, // Jul 2022
    dateLabel: "2022",
    accent: "#34d399",
    folderTop: "linear-gradient(180deg, #165e82 0%, #0e3b52 100%)",
    folderFront: "linear-gradient(180deg, #56ccf2 0%, #2b9fd4 55%, #1b77a3 100%)",
    folderGlow: "rgba(56, 189, 248, 0.34)",
    sheetVariant: "realx",
    hasCaseStudy: true,
    thumbImage: "/projects/realx/landing.png",
    liveUrl: "https://prodesignershubham.in/realx/",
  },
  {
    id: "ultranous",
    slug: "ultranous",
    title: "Ultranous",
    shortTitle: "Ultranous",
    subtitle: "B2B/B2C AgriTech Bidding Marketplace (Sweden)",
    domain: "AgriTech · Shipped",
    status: "Shipped",
    year: 2021,
    month: 4, // May 2021 (Jan - Jun 2021)
    dateLabel: "2021",
    accent: "#2dd4bf",
    folderTop: "linear-gradient(180deg, #17695e 0%, #0d4039 100%)",
    folderFront: "linear-gradient(180deg, #4ae3cf 0%, #25b5a2 55%, #178778 100%)",
    folderGlow: "rgba(45, 212, 191, 0.34)",
    sheetVariant: "ultranous",
    hasCaseStudy: false,
  },
];

export const TIMELINE_START_YEAR = 2026;
export const TIMELINE_END_YEAR = 2021;
