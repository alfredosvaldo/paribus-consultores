import { contactEmail, PRODUCT_LOGIN_URL, PRODUCT_NAME, siteContent } from "@/content/site-content";
import { siteUrl } from "@/lib/site-config";

// llms.txt (https://llmstxt.org): plain-Markdown summary for AI assistants, built from site content so it stays current.
export const dynamic = "force-static";

export function GET() {
  const es = siteContent.es;
  const en = siteContent.en;
  const lines = [
    "# Paribus",
    "",
    `> ${en.metadata.description} Based in Santiago, Chile. Spanish: ${es.metadata.description}`,
    "",
    `Paribus was founded by ${es.founder.name}. It created, designed and developed the Observatorio Económico de Permisos (OEP, https://oep-chile.com), which tracks Chile's environmental and sectoral permitting (SEIA), and the ${PRODUCT_NAME} (${PRODUCT_LOGIN_URL}), a regional economic, social and environmental data tool. Contact: ${contactEmail}.`,
    "",
    "## Practice areas",
    "",
    ...en.practices.items.map((item) => `- ${item.title}: ${item.description}`),
    "",
    "## Team",
    "",
    `- ${es.founder.name}, ${en.founder.role}`,
    ...en.associates.map((a) => `- ${a.name}, ${a.role}`),
    "",
    "## Pages",
    "",
    `- [Home (Spanish)](${siteUrl}/es)`,
    `- [Home (English)](${siteUrl}/en)`,
    `- [Expertise and products](${siteUrl}/en/expertise)`,
    `- [News](${siteUrl}/es/news)`,
    "",
    "## News and publications",
    "",
    ...es.news.items.map((item) => {
      const href = item.href ? (item.href.startsWith("/") ? `${siteUrl}${item.href}` : item.href) : `${siteUrl}/es/news`;
      return `- ${item.date}: [${item.title}](${href}): ${item.summary}`;
    }),
    "",
  ];
  return new Response(lines.join("\n"), { headers: { "Content-Type": "text/markdown; charset=utf-8" } });
}
