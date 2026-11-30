export interface SiteConfig {
  name: string;
  url: string;
  apiUrl: string;
  tagline: string;
  subhead: string;
  version: string;
  releaseDate: string;
  installer: {
    fileName: string;
    downloadPath: string;
    sizeBytes: number;
    sizeDisplay: string;
    sha256: string;
    platform: string;
  };
  links: {
    github: string;
    features: string;
    howItWorks: string;
    pricing: string;
    download: string;
  };
  contact: {
    supportEmail: string;
    privacyEmail: string;
    legalEmail: string;
  };
}

export const SITE_CONFIG: SiteConfig = {
  name: "Mash",
  // ponytail: single source of truth — override via NEXT_PUBLIC_SITE_URL / NEXT_PUBLIC_API_URL or update here when domain is purchased
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://mash.ai").replace(/\/+$/, ""),
  apiUrl: (process.env.NEXT_PUBLIC_API_URL || "https://api.mash.ai").replace(/\/+$/, ""),
  tagline: "The autonomous AI agent for spreadsheets & financial audits.",
  subhead: "An autonomous financial auditor that works directly with your Excel files. Scan 100% of transactions, reconcile multi-tab ledgers, and export verified working papers. Raw workbooks stay on your computer without cloud file storage.",
  version: "0.1.0",
  releaseDate: "November 29, 2026",
  installer: {
    fileName: "Mash-Setup-0.1.0.exe",
    downloadPath: "https://github.com/mahwa5531-coder/mash-website/releases/download/v0.1.0/Mash-Setup-0.1.0.exe",
    sizeBytes: 235875822,
    sizeDisplay: "224.95 MB",
    sha256: "800E0DC3E741FBBCACF12F05023EB8676DD0E041075F064A1B17B5CB9E87CAF8",
    platform: "Windows 10 / 11 (64-bit)"
  },
  links: {
    github: "https://github.com/mahwa5531-coder/mash-website",
    features: "#features",
    howItWorks: "#how-it-works",
    pricing: "#pricing",
    download: "/download"
  },
  // ponytail: single source of truth before domain purchase — replace these 3 lines when your domain is live
  contact: {
    supportEmail: "support@mash.ai",
    privacyEmail: "privacy@mash.ai",
    legalEmail: "legal@mash.ai",
  }
};
