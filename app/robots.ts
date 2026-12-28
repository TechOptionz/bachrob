import type { MetadataRoute } from "next";
import { SITE_URL } from "@/lib/data";

/**
 * AI search and assistant crawlers, named explicitly. The `*` rule already
 * lets them in; listing them makes the choice deliberate and visible, and
 * gives one place to change it. To block one, move it into its own rule with
 * `disallow: "/"`.
 */
const AI_CRAWLERS = [
  "GPTBot",
  "OAI-SearchBot",
  "ChatGPT-User",
  "ClaudeBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
  "Google-Extended",
  "Applebot-Extended",
];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: ["/api/"] },
      { userAgent: AI_CRAWLERS, allow: "/", disallow: ["/api/"] },
    ],
    sitemap: `${SITE_URL}/sitemap.xml`,
  };
}
