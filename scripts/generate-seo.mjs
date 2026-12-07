import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

// ponytail: derive out/robots.txt and out/sitemap.xml from NEXT_PUBLIC_SITE_URL at build time so custom domains & GitHub Pages never drift out of sync
const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || "https://ledgervouch.com").replace(/\/+$/, "");
const outDir = path.resolve(__dirname, "..", "out");
const lastMod = "2026-12-06";

const routes = [
  { path: "/", changefreq: "weekly", priority: "1.0" },
  { path: "/use-cases/", changefreq: "weekly", priority: "0.9" },
  { path: "/pricing/", changefreq: "weekly", priority: "0.9" },
  { path: "/download/", changefreq: "weekly", priority: "0.9" },
  { path: "/terms/", changefreq: "monthly", priority: "0.5" },
  { path: "/privacy/", changefreq: "monthly", priority: "0.5" },
  { path: "/policies/", changefreq: "monthly", priority: "0.5" },
];

const robotsTxt = `User-agent: *\nAllow: /\n\nSitemap: ${siteUrl}/sitemap.xml\n`;

const urlsXml = routes
  .map(
    (r) =>
      `  <url>\n    <loc>${siteUrl}${r.path}</loc>\n    <lastmod>${lastMod}</lastmod>\n    <changefreq>${r.changefreq}</changefreq>\n    <priority>${r.priority}</priority>\n  </url>`
  )
  .join("\n");

const sitemapXml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urlsXml}\n</urlset>\n`;

fs.writeFileSync(path.join(outDir, "robots.txt"), robotsTxt, "utf8");
fs.writeFileSync(path.join(outDir, "sitemap.xml"), sitemapXml, "utf8");
console.log(`Generated SEO sitemap & robots.txt for ${siteUrl}`);
