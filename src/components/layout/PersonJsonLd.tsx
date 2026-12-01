import { profile, profileDescription } from '@/data/profile';

/** schema.org Person for search engines: only facts from the approved profile; sameAs lists the verified profiles. */
export default function PersonJsonLd() {
  const data = {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: profile.name,
    jobTitle: profile.jobTitle,
    description: profileDescription,
    url: profile.links.portfolio,
    address: { '@type': 'PostalAddress', addressLocality: 'London', addressCountry: 'GB' },
    knowsAbout: ['React', 'TypeScript', 'JavaScript', 'Next.js', 'Python', 'Web accessibility', 'REST APIs'],
    sameAs: [profile.links.linkedin, profile.links.github],
  };
  // "<" is escaped so the JSON can never close the script element.
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, '\\u003c') }} />;
}
