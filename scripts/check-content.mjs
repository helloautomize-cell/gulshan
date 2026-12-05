// Launch gate for content: every built page needs 1,500+ words in <main>, no banned claims, no long dashes.
// Usage: npm run build && npm run check:content
import { readdirSync, readFileSync, statSync } from "node:fs";
import { join } from "node:path";

const ROOT = ".next/server/app";
const MIN = 1500;
const SKIP = new Set(["_not-found.html", "_global-error.html", "post-blueprint.html"]); // the blog blueprint is a noindex authoring guide
// Legal pages are adapted from the agency's reviewed templates and are not padded to length.
const LEGAL = new Set(["privacy", "terms", "medical-disclaimer", "editorial-policy", "patient-rights", "appointments-policy", "accessibility"].map((s) => s + ".html"));
const BANNED = [/\bbest\b/i, /\bpainless\b/i, /\bguarantee/i, /\bcure[sd]?\b/i, /100\s?%/, /\bcheapest\b/i, /\bdiscount/i, /\bfree consult/i, /\bno\.?\s?1\b/i, /\bnumber one\b/i, /[–—]/];

const files = [];
const walk = (d) => readdirSync(d).forEach((f) => { const p = join(d, f); if (statSync(p).isDirectory()) walk(p); else if (f.endsWith(".html") && !SKIP.has(f)) files.push(p); });
walk(ROOT);

let fail = 0;
for (const f of files.sort()) {
  const html = readFileSync(f, "utf8");
  const m = html.match(/<main[\s\S]*?<\/main>/);
  if (!m) continue;
  const text = m[0].replace(/<script[\s\S]*?<\/script>/g, " ").replace(/<style[\s\S]*?<\/style>/g, " ").replace(/<[^>]+>/g, " ").replace(/&[a-z#0-9]+;/gi, " ");
  const words = text.split(/\s+/).filter((w) => /[a-z0-9]/i.test(w)).length;
  const hits = BANNED.filter((r) => r.test(text)).map((r) => r.source);
  const base = f.split("/").pop().split(String.fromCharCode(92)).pop();
  const min = LEGAL.has(base) ? 200 : MIN;
  const ok = words >= min && hits.length === 0;
  if (!ok) fail++;
  console.log(`${ok ? "ok  " : "FAIL"} ${String(words).padStart(5)} words  ${f.replace(ROOT, "") || "/"}${hits.length ? "  banned: " + hits.join(", ") : ""}`);
}
process.exit(fail ? 1 : 0);
