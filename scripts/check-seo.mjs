import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { join, relative } from "node:path";

const appDir = join(process.cwd(), ".next/server/app");
const SITE = process.env.NEXT_PUBLIC_SITE_URL ?? "https://ritualdentistry.com";
const errors = [];
const warnings = [];

if (!existsSync(appDir)) {
  console.error("Build output not found. Run npm run build first.");
  process.exit(1);
}

function walk(dir, out = []) {
  for (const name of readdirSync(dir)) {
    const p = join(dir, name);
    if (statSync(p).isDirectory()) walk(p, out);
    else if (name.endsWith(".html")) out.push(p);
  }
  return out;
}

function routeFor(file) {
  const rel = relative(appDir, file).replace(/\\/g, "/").replace(/\.html$/, "");
  if (rel === "index") return "/";
  return `/${rel}/`;
}

function getScripts(html) {
  return [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]);
}

function nodesOf(doc) {
  if (!doc || typeof doc !== "object") return [];
  if (Array.isArray(doc["@graph"])) return doc["@graph"].filter((x) => x && typeof x === "object");
  return [doc];
}

function walkValue(v, visit, path = "$") {
  visit(v, path);
  if (Array.isArray(v)) v.forEach((x, i) => walkValue(x, visit, `${path}[${i}]`));
  else if (v && typeof v === "object") Object.entries(v).forEach(([k, x]) => walkValue(x, visit, `${path}.${k}`));
}

function checkEmpty(v, path, where) {
  if (typeof v === "string" && v.trim() === "") errors.push(`${where}: empty string at ${path}`);
  if (Array.isArray(v) && v.length === 0) errors.push(`${where}: empty array at ${path}`);
  if (v && typeof v === "object" && !Array.isArray(v) && Object.keys(v).length === 0) errors.push(`${where}: empty object at ${path}`);
}

const htmlFiles = walk(appDir).filter((f) => {
  const rel = relative(appDir, f).replace(/\\/g, "/");
  return !rel.includes("[") && !rel.includes("_not-found") && !rel.includes("_global-error");
});
if (!htmlFiles.length) errors.push("No prerendered HTML pages found");

const globalIds = new Set();
const globalRefs = [];
const routeCanonicals = new Map();
let faqPages = 0;
let medicalPages = 0;
let articlePages = 0;
let breadcrumbPages = 0;

for (const file of htmlFiles) {
  const route = routeFor(file);
  const html = readFileSync(file, "utf8");
  const where = route;

  const titles = [...html.matchAll(/<title>([\s\S]*?)<\/title>/g)];
  if (titles.length !== 1) errors.push(`${where}: expected exactly one title, found ${titles.length}`);
  const title = titles[0]?.[1] ?? "";
  if (route !== "/blog/post-blueprint/" && title.length > 60) warnings.push(`${where}: title is ${title.length} characters`);

  const descriptions = [...html.matchAll(/<meta name="description" content="([^"]*)"/g)];
  if (descriptions.length !== 1) errors.push(`${where}: expected exactly one meta description, found ${descriptions.length}`);
  const desc = descriptions[0]?.[1] ?? "";
  if (route !== "/blog/post-blueprint/" && desc && (desc.length < 110 || desc.length > 170)) warnings.push(`${where}: meta description is ${desc.length} characters`);

  const canonicals = [...html.matchAll(/<link rel="canonical" href="([^"]+)"/g)].map((m) => m[1]);
  if (canonicals.length !== 1) errors.push(`${where}: expected exactly one canonical, found ${canonicals.length}`);
  else {
    routeCanonicals.set(route, canonicals[0]);
    if (!canonicals[0].startsWith(SITE)) errors.push(`${where}: canonical does not use production origin: ${canonicals[0]}`);
    if (!canonicals[0].endsWith("/")) errors.push(`${where}: canonical should have a trailing slash: ${canonicals[0]}`);
  }

  const enIN = new RegExp(`<link rel="alternate" hrefLang="en-IN" href="[^"]+"`, "i").test(html) || new RegExp(`<link rel="alternate" hreflang="en-IN" href="[^"]+"`, "i").test(html);
  const xDefault = new RegExp(`<link rel="alternate" hrefLang="x-default" href="[^"]+"`, "i").test(html) || new RegExp(`<link rel="alternate" hreflang="x-default" href="[^"]+"`, "i").test(html);
  if (!enIN) errors.push(`${where}: missing en-IN alternate`);
  if (!xDefault) errors.push(`${where}: missing x-default alternate`);

  if (!/<meta property="og:title"/.test(html)) errors.push(`${where}: missing og:title`);
  if (!/<meta property="og:image"/.test(html)) errors.push(`${where}: missing og:image`);
  if (!/<meta name="twitter:card"/.test(html)) errors.push(`${where}: missing twitter card`);
  if (!/href="\/llms\.txt"/.test(html)) errors.push(`${where}: missing llms.txt alternate link`);
  if (!/href="\/llms-full\.txt"/.test(html)) errors.push(`${where}: missing llms-full.txt alternate link`);
  if (!/rel="author" href="\/humans\.txt"/.test(html)) errors.push(`${where}: missing humans.txt author link`);
  if (!/rel="manifest" href="\/manifest\.webmanifest"/.test(html)) errors.push(`${where}: missing manifest link`);
  if (route === "/blog/post-blueprint/" && !/name="robots" content="noindex, nofollow"/.test(html)) errors.push(`${where}: draft blueprint must be noindex,nofollow`);

  const scripts = getScripts(html);
  if (!scripts.length) errors.push(`${where}: no JSON-LD scripts found`);
  const pageIds = new Set();
  const pageTypes = new Set();
  for (const raw of scripts) {
    let doc;
    try { doc = JSON.parse(raw); } catch (e) {
      errors.push(`${where}: invalid JSON-LD: ${e.message}`);
      continue;
    }
    for (const node of nodesOf(doc)) {
      const types = Array.isArray(node["@type"]) ? node["@type"] : [node["@type"]];
      types.filter(Boolean).forEach((t) => pageTypes.add(t));
      if (types.includes("Person")) {
        for (const invalid of ["medicalSpecialty", "areaServed"]) {
          if (invalid in node) errors.push(`${where}: schema.org does not allow ${invalid} on Person (${node["@id"] ?? "unidentified"})`);
        }
      }
      walkValue(node, (v, path) => {
        checkEmpty(v, path, where);
        if (v && typeof v === "object" && !Array.isArray(v) && typeof v["@id"] === "string") {
          const id = v["@id"];
          if (Object.keys(v).length === 1) globalRefs.push({ id, where });
          else {
            if (pageIds.has(id)) errors.push(`${where}: duplicate JSON-LD @id in one page: ${id}`);
            pageIds.add(id);
            globalIds.add(id);
          }
        }
      }, "$");
    }
  }

  if (pageTypes.has("FAQPage")) faqPages++;
  if (pageTypes.has("MedicalWebPage")) medicalPages++;
  if (pageTypes.has("BlogPosting")) articlePages++;
  if (pageTypes.has("BreadcrumbList")) breadcrumbPages++;
  if (route !== "/blog/post-blueprint/" && ![...pageTypes].some((t) => ["WebPage", "MedicalWebPage", "CollectionPage", "ProfilePage", "ContactPage"].includes(t))) {
    errors.push(`${where}: no page-level WebPage/CollectionPage schema type found`);
  }
}

for (const { id, where } of globalRefs) {
  if (id.startsWith(SITE) && !globalIds.has(id)) errors.push(`${where}: unresolved internal JSON-LD @id reference ${id}`);
}

const robotsPath = join(appDir, "robots.txt.body");
if (!existsSync(robotsPath)) errors.push("robots.txt body not found in build output");
else {
  const robots = readFileSync(robotsPath, "utf8");
  for (const needle of ["GPTBot", "ClaudeBot", "PerplexityBot", "Sitemap:", "llms.txt", "llms-full.txt", "Disallow: /blog/post-blueprint/"]) {
    if (!robots.includes(needle)) errors.push(`robots.txt missing ${needle}`);
  }
}

const sitemapPath = join(appDir, "sitemap.xml.body");
if (!existsSync(sitemapPath)) errors.push("sitemap.xml body not found in build output");
else {
  const sitemap = readFileSync(sitemapPath, "utf8");
  const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
  if (locs.length < 27) errors.push(`sitemap has only ${locs.length} URLs, expected at least 27`);
  if (sitemap.includes("post-blueprint")) errors.push("sitemap must not include the draft blog blueprint");
  for (const needle of ["xhtml:link", "hreflang=\"en-IN\"", "hreflang=\"x-default\"", "xmlns:image", "<lastmod>"]) {
    if (!sitemap.includes(needle)) errors.push(`sitemap missing ${needle}`);
  }
  const canonicalSet = new Set(locs);
  for (const [route, canonical] of routeCanonicals) {
    if (route !== "/blog/post-blueprint/" && !canonicalSet.has(canonical)) errors.push(`${route}: canonical ${canonical} is absent from sitemap`);
  }
}

for (const name of ["llms.txt.body", "llms-full.txt.body"]) {
  const p = join(appDir, name);
  if (!existsSync(p)) errors.push(`${name} not found in build output`);
  else {
    const text = readFileSync(p, "utf8");
    if (text.length < 3000) errors.push(`${name} is suspiciously short (${text.length} bytes)`);
    for (const bad of ["CONFIRM", "post-blueprint", "<Cf>", "<span class=\"cf\"", "undefined", "null"]) {
      if (text.includes(bad)) errors.push(`${name} contains forbidden/internal text: ${bad}`);
    }
  }
}

const llmsFullPath = join(appDir, "llms-full.txt.body");
if (existsSync(llmsFullPath)) {
  const text = readFileSync(llmsFullPath, "utf8");
  for (const needle of ["TREATMENT: Root Canal Treatment in Pitampura", "TRUST PAGE: editorial-policy", "SOURCES LISTED ON THE PAGE", "Dr. Smita Saraf"]) {
    if (!text.includes(needle)) errors.push(`llms-full.txt missing ${needle}`);
  }
}

console.log(`Checked ${htmlFiles.length} rendered HTML pages`);
console.log(`Schema coverage: ${medicalPages} MedicalWebPage, ${articlePages} BlogPosting, ${faqPages} FAQPage, ${breadcrumbPages} BreadcrumbList`);
console.log(`Resolved ${globalRefs.length} internal JSON-LD references against ${globalIds.size} entity IDs`);
if (warnings.length) {
  console.log("\nWarnings:");
  warnings.forEach((x) => console.log(`- ${x}`));
}
if (errors.length) {
  console.error("\nSEO validation failed:");
  errors.forEach((x) => console.error(`- ${x}`));
  process.exit(1);
}
console.log("\nSEO validation passed");
