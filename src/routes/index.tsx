import { createFileRoute } from "@tanstack/react-router";

import { Hero, Highlights } from "@/components/site/Hero";
import {
  About,
  Achievements,
  Contact,
  Credentials,
  Experience,
  Expertise,
  Projects,
  ResumeCta,
} from "@/components/site/Sections";
import { SiteFooter } from "@/components/site/SiteFooter";
import { SiteNav } from "@/components/site/SiteNav";
import { profile } from "@/lib/portfolio";

const title = "Venu Pipavath (VJ) — AML / KYC & Financial Crime";
const description =
  "Portfolio of Venu Pipavath, a Financial Crime & Compliance professional in Hyderabad: AML/KYC, CDD, EDD, sanctions screening and transaction monitoring.";

const personSchema = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  alternateName: profile.short,
  jobTitle: profile.title,
  url: `https://${profile.domain}`,
  email: `mailto:${profile.email}`,
  sameAs: [profile.linkedin],
  address: { "@type": "PostalAddress", addressLocality: "Hyderabad", addressCountry: "IN" },
  worksFor: { "@type": "Organization", name: "Revolut" },
  alumniOf: [
    { "@type": "CollegeOrUniversity", name: "Jain University" },
    { "@type": "CollegeOrUniversity", name: "Telangana University" },
  ],
  knowsAbout: [
    "Anti-Money Laundering",
    "Know Your Customer",
    "Customer Due Diligence",
    "Enhanced Due Diligence",
    "Sanctions Screening",
    "Transaction Monitoring",
    "Fraud Detection",
  ],
};

// The whole site is one scrolling page: every section is an anchor on this route.
export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title },
      { name: "description", content: description },
      { property: "og:title", content: title },
      { property: "og:description", content: description },
      { property: "og:type", content: "profile" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(personSchema) }],
  }),
  component: Index,
});

function Index() {
  return (
    <>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-full focus:bg-card focus:px-5 focus:py-3 focus:text-sm focus:font-semibold"
      >
        Skip to content
      </a>
      <SiteNav />
      <main id="main">
        <Hero />
        <Highlights />
        <About />
        <Expertise />
        <Experience />
        <Projects />
        <Achievements />
        <Credentials />
        <ResumeCta />
        <Contact />
      </main>
      <SiteFooter />
    </>
  );
}
