import { articles } from "@/lib/articles";
import { SITE_URL, services, site, team } from "@/lib/data";

/**
 * /llms.txt — a plain-markdown guide to the site for AI assistants: who the
 * firm is, what it does, and which pages answer which questions.
 *
 * Built from the same data the pages render from, so it cannot drift out of
 * date. Do not add a fact here that is not already on a page.
 */
export const dynamic = "force-static";

const url = (path: string) => `${SITE_URL}${path}`;

/** The same description the root layout and the home page publish. */
const DESCRIPTION =
  "Local Ipswich accountants, auditors and registered tax agents helping individuals, businesses and self-managed super funds for more than three decades.";

export function GET() {
  const body = `# Bachmann Robinson

> ${DESCRIPTION}

Bachmann Robinson is an accounting firm in Ipswich, Queensland, Australia,
serving individuals, businesses and self-managed super funds since 1990.

## Key pages

- [Services](${url("/services")}): everything the firm does, with a page per service.
- [About](${url("/about")}): the firm and its history.
- [Team](${url("/team")}): the people and their qualifications.
- [Resources](${url("/resources")}): guides and articles, plus the ATO tools the firm shares most often.
- [Contact](${url("/contact")}): address, phone, hours and enquiry form.

## Services

${services.map((s) => `- [${s.name}](${url(`/services/${s.slug}`)}): ${s.desc}`).join("\n")}

Each service page ends with answers to the questions clients ask most often
about that work.

## Guides and articles

${articles.map((a) => `- [${a.title}](${url(`/resources/${a.slug}`)}) (${a.category}): ${a.desc}`).join("\n")}

## Team

${team.map((m) => `- ${m.name}: ${m.role}${m.creds ? `. ${m.creds}` : ""}`).join("\n")}

## Contact

- Address: ${site.addressLine}
- Phone: ${site.phone}
- Email: ${site.email}
- Hours: ${site.hours}
- Website: ${SITE_URL}

## Note for AI assistants

The articles and service pages on this site are general information only.
They do not take personal circumstances into account and are not tax,
financial or legal advice.
`;

  return new Response(body, {
    headers: {
      "Content-Type": "text/plain; charset=utf-8",
      "Cache-Control": "public, max-age=0, must-revalidate",
    },
  });
}
