import type { APIRoute } from "astro";
import { siteConfig } from "../config/site";
import { guides } from "../config/guides";

const paths = ["/", ...guides.map(({ slug }) => `/${slug}/`), "/about-me/"];

export const GET: APIRoute = () => new Response(
  `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">
${paths.map((path) => `  <url>
    <loc>${new URL(path, siteConfig.url).href}</loc>
    <lastmod>${siteConfig.lastModified}</lastmod>
  </url>`).join("\n")}
</urlset>
`,
  { headers: { "Content-Type": "application/xml; charset=utf-8" } }
);
