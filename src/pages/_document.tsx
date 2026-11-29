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
    "description": SITE_CONFIG.subhead,
    "softwareVersion": SITE_CONFIG.version,
    "downloadUrl": SITE_CONFIG.installer.downloadPath,
    "screenshot": `${SITE_CONFIG.url}/screenshots/mash_real_llm_hero_dual_pane_top_light.png`,
    "fileSize": `${SITE_CONFIG.installer.sizeBytes} B`,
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
