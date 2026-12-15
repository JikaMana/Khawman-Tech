import { readFile, writeFile } from "node:fs/promises";
import process from "node:process";
import { resolve } from "node:path";
import { loadEnv } from "vite";
import { posts } from "../src/data/posts.js";
import { defaultSiteUrl } from "../src/config/site-url.js";

const env = loadEnv("production", process.cwd(), "VITE_");
const siteUrl = (
  process.env.VITE_SITE_URL ||
  env.VITE_SITE_URL ||
  defaultSiteUrl
).replace(/\/$/, "");
const parsedUrl = new URL(siteUrl);

if (parsedUrl.protocol !== "https:" || parsedUrl.origin !== siteUrl) {
  throw new Error(
    "VITE_SITE_URL must be an HTTPS origin without a path or trailing slash.",
  );
}

const escapeXml = (value) =>
  value
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&apos;");
const paths = [
  "/",
  "/about",
  "/services",
  "/work",
  "/blog",
  ...posts.map((post) => `/blog/${post.slug}`),
  "/contact",
  "/careers",
  "/terms-and-conditions",
  "/privacy-policy",
  "/cookies-policy",
];
const entries = paths
  .map(
    (path) =>
      `  <url><loc>${escapeXml(new URL(path, `${siteUrl}/`).href)}</loc></url>`,
  )
  .join("\n");
const sitemap = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${entries}\n</urlset>\n`;
const robotsPath = resolve("dist/robots.txt");
const robots = await readFile(robotsPath, "utf8");

await writeFile(resolve("dist/sitemap.xml"), sitemap);
await writeFile(robotsPath, robots.replaceAll("__SITE_URL__", siteUrl));
