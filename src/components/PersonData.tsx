import { LINKS, SITE_URL } from "@/lib/site";

interface PersonDataProps {
  jobTitle: string;
}

/** Describes the person behind the site to search engines. */
export function PersonData({ jobTitle }: PersonDataProps) {
  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: "Youssif Hegab",
    jobTitle,
    url: SITE_URL,
    sameAs: [LINKS.linkedin, LINKS.github],
  };

  return (
    <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }} />
  );
}
