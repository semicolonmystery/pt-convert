import { FAQ } from "@/lib/faq";
import { REPO_URL, SITE_DESCRIPTION, SITE_NAME, SITE_URL } from "@/lib/site";

// /llms.txt (https://llmstxt.org): a Markdown summary of the site for AI assistants,
// rendered once at build time into the static export.
export const dynamic = "force-static";

export function GET() {
  const body = [
    `# ${SITE_NAME}`,
    "",
    `> ${SITE_DESCRIPTION}`,
    "",
    "- Decrypt `.pkt` / `.pka` to native XML or to compact, AI-friendly JSON (devices, configs, addressing, VLANs, links).",
    "- Encrypt `.xml` back into a `.pkt` that opens in Packet Tracer.",
    "- Everything runs in the browser: no upload, no account, free.",
    "",
    "## Links",
    "",
    `- [Converter](${SITE_URL}/)`,
    `- [Source code](${REPO_URL})`,
    "",
    "## FAQ",
    "",
    ...FAQ.flatMap(({ question, answer }) => [`### ${question}`, "", answer, ""]),
  ].join("\n");

  return new Response(body, {
    headers: { "Content-Type": "text/markdown; charset=utf-8" },
  });
}
