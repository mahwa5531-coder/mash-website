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
  tagline: "The desktop AI workbench for spreadsheets & financial data.",
  subhead: "Cross-reference ledgers, detect calculation discrepancies, and inspect complex Excel workbooks side-by-side. Raw workbooks stay on your computer without cloud file storage.",
  version: "0.1.0",
  releaseDate: "November 29, 2026",
  installer: {
    fileName: "Mash-Setup-0.1.0.exe",
    downloadPath: "https://github.com/mahwa5531-coder/mash-website/releases/download/v0.1.0/Mash-Setup-0.1.0.exe",
    sizeBytes: 235872290,
    sizeDisplay: "224.95 MB",
    sha256: "C233E8E7F3965FC8EC6347CBA07561D27C2B82C9FB92A62ADE66EAE97CF1C35C",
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
