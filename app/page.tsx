import { Contact } from "@/components/Contact";
import { Courses } from "@/components/Courses";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Nav } from "@/components/Nav";
import { SkillFinder } from "@/components/SkillFinder";
import { Work } from "@/components/Work";
import { allSkills, person } from "@/lib/data";
import { siteUrl } from "@/lib/site";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: person.fullName,
  alternateName: person.name,
  jobTitle: person.role,
  email: `mailto:${person.email}`,
  url: siteUrl,
  sameAs: [person.linkedin, person.github, person.gitlab],
  worksFor: { "@type": "Organization", name: "IXCoders", url: "https://ixcoders.com/" },
  alumniOf: { "@type": "CollegeOrUniversity", name: "Damascus University" },
  address: { "@type": "PostalAddress", addressLocality: "Damascus", addressCountry: "SY" },
  knowsLanguage: ["ar", "en"],
  knowsAbout: allSkills.map((s) => s.label),
};

export default function Page() {
  return (
    <>
      <a href="#main" className="skip">
        Skip to content
      </a>
      <Nav />
      <main id="main">
        <Hero />
        <Courses from="var(--apricot)" to="var(--paper)" />
        <SkillFinder />
        <Work />
        <Experience />
        <Courses from="var(--paper)" to="var(--burgundy)" />
      </main>
      <Contact />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </>
  );
}
