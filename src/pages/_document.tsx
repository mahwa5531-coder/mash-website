import { Html, Head, Main, NextScript } from "next/document";
import { SITE_CONFIG } from "@/content/site-config";

export default function Document() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareApplication",
    "name": SITE_CONFIG.name,
    "url": SITE_CONFIG.url,
    "operatingSystem": "Windows 10, Windows 11 (64-bit)",
    "applicationCategory": "BusinessApplication",
    "applicationSubCategory": "Statutory Audit, Tax Audit & GST Reconciliation Software",
    "inLanguage": "en-IN",
    "description": SITE_CONFIG.subhead,
    "softwareVersion": SITE_CONFIG.version,
    "downloadUrl": SITE_CONFIG.installer.downloadPath,
    "screenshot": `${SITE_CONFIG.url}/screenshots/ledgervouch_hero_dual_pane.png`,
    "fileSize": `${SITE_CONFIG.installer.sizeBytes} B`,
    "featureList": [
      "Statutory audit & CARO 2020 clauses scrutiny",
      "Tax audit Form 3CD for AY 2026-27 & Section 43B(h) MSME compliance",
      "GSTR-2B ITC & Form 26AS/AIS reconciliation",
      "Bank statement PDF to Excel conversion & BRS automation",
      "Trial balance to Schedule III financial statements & Tally ledger auditing",
      "Benford's Law forensic analysis & ICAI SA 230 Excel working papers"
    ],
    "offers": {
      "@type": "AggregateOffer",
      "priceCurrency": "INR",
      "lowPrice": "0",
      "highPrice": "1999",
      "offerCount": 2
    }
  };

  return (
    <Html lang="en" className="scroll-smooth">
      <Head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </Head>
      <body className="antialiased">
        <Main />
        <NextScript />
      </body>
    </Html>
  );
}
