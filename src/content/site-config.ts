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
  name: "LedgerVouch",
  // ponytail: single source of truth — override via NEXT_PUBLIC_SITE_URL / NEXT_PUBLIC_API_URL or update here when domain is purchased
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://ledgervouch.com").replace(/\/+$/, ""),
  apiUrl: (process.env.NEXT_PUBLIC_API_URL || "https://api.ledgervouch.com").replace(/\/+$/, ""),
  tagline: "Statutory Audit, Tax Audit & GSTR-2B Software for CAs",
  subhead: "AI statutory audit and tax audit software in India for CAs, CPAs & auditors. Automate Form 3CD, GSTR-2B & 26AS reconciliation, bank statement PDF to Excel, CARO 2020 clauses, and trial balance working papers locally on Windows.",
  version: "0.1.0",
  releaseDate: "December 3, 2026",
  installer: {
    fileName: "LedgerVouch-Setup-0.1.0.exe",
    downloadPath: "https://github.com/mahwa5531-coder/mash-website/releases/download/v0.1.0/LedgerVouch-Setup-0.1.0.exe",
    sizeBytes: 235432055,
    sizeDisplay: "224.53 MB",
    sha256: "F47D4318E6AEC13D2982801E6D23F415C2FC535A907CFC58E54AA9BE4F389386",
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
    supportEmail: "support@ledgervouch.com",
    privacyEmail: "privacy@ledgervouch.com",
    legalEmail: "legal@ledgervouch.com",
  }
};
