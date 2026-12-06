import * as React from "react";
import Head from "next/head";
import { HeroSection } from "@/components/marketing/HeroSection";
import { HowItWorks } from "@/components/marketing/HowItWorks";
import { ZigZagFeatures } from "@/components/marketing/ZigZagFeatures";
import { DownloadCard } from "@/components/marketing/DownloadCard";
import { SITE_CONFIG } from "@/content/site-config";

export default function Home() {
  return (
    <>
      <Head>
        <title key="title">{`${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`}</title>
        <meta
          key="description"
          name="description"
          content={SITE_CONFIG.subhead}
        />
        <link rel="canonical" href={`${SITE_CONFIG.url}/`} />
        <meta key="og:title" property="og:title" content={`${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`} />
        <meta key="og:description" property="og:description" content={SITE_CONFIG.subhead} />
        <meta key="og:url" property="og:url" content={`${SITE_CONFIG.url}/`} />
        <meta key="twitter:title" name="twitter:title" content={`${SITE_CONFIG.name} — ${SITE_CONFIG.tagline}`} />
        <meta key="twitter:description" name="twitter:description" content={SITE_CONFIG.subhead} />
      </Head>

      <main>
        <HeroSection />
        <HowItWorks />
        <ZigZagFeatures />
        <div id="download">
          <DownloadCard />
        </div>
      </main>
    </>
  );
}
