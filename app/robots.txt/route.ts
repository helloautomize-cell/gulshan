import { SITE_URL } from "@/lib/seo/url";
import { isIndexable } from "@/lib/indexing";

const BOTS = [
  "Googlebot",
  "Googlebot-Image",
  "Googlebot-Video",
  "Google-Extended",
  "Bingbot",
  "Applebot",
  "Applebot-Extended",
  "DuckDuckBot",
  "DuckAssistBot",
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-SearchBot",
  "Claude-User",
  "anthropic-ai",
  "PerplexityBot",
  "Perplexity-User",
  "Meta-ExternalAgent",
  "Meta-ExternalFetcher",
  "Amazonbot",
  "MistralAI-User",
  "cohere-ai",
  "YouBot",
  "CCBot",
  "DiffBot",
  "Bytespider",
  "facebookexternalhit",
  "WhatsApp",
  "LinkedInBot",
  "Twitterbot",
];

export function GET() {
  const lines: string[] = isIndexable
    ? [
        "# Ritual Dentistry welcomes search and AI answer crawlers.",
        "User-agent: *",
        "Allow: /",
        "Disallow: /api/",
        "Disallow: /blog/post-blueprint/",
        "",
        ...BOTS.flatMap((b) => [`User-agent: ${b}`, "Allow: /", "Disallow: /blog/post-blueprint/", ""]),
      ]
    : ["User-agent: *", "Disallow: /", ""];
  lines.push(
    `Sitemap: ${SITE_URL}/sitemap.xml`,
    `# LLM guide: ${SITE_URL}/llms.txt`,
    `# Full LLM content: ${SITE_URL}/llms-full.txt`,
    "",
  );
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/plain; charset=utf-8" } });
}
