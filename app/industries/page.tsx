import { industries } from "../data";
import { BreadcrumbSchema, CTASection, PageHero, SectionIntro } from "../ui";

export const metadata = {
  title: "Industries Served",
  description:
    "KANETECH serves local service businesses, home care agencies, auto-related businesses, bail bonds companies, nonprofits, professional services, new business owners, and multi-location companies."
};

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default function IndustriesPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Industries", url: "/industries" }
        ]}
      />
      <PageHero
        eyebrow="Industries served"
        title="Digital growth systems for businesses that need to be visible, trusted, and easy to contact."
        lead="KANETECH is built for organizations where Google visibility, clear messaging, reputation, speed, and lead quality matter."
      />

      <section className="section section-clean">
        <div className="container">
          <SectionIntro
            eyebrow="Markets"
            title="Practical strategy for local, founder-led, service-based, mission-driven, and multi-location organizations."
            lead="Every industry has different buyer pressure, search behavior, trust concerns, and sales timing. KANETECH builds around those realities."
          />
          <div className="grid grid-3">
            {industries.map((industry) => (
              <article
                className="card"
                id={industry.href.split("#")[1] || slugify(industry.title)}
                key={industry.title}
              >
                <h2>{industry.title}</h2>
                <p>{industry.description}</p>
                <a className="card-link" href="/contact">
                  Get More Local Leads
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container split">
          <div>
            <SectionIntro
              eyebrow="What these businesses have in common"
              title="They need visibility and trust before the prospect ever speaks to anyone."
              lead="The buyer is often comparing options quickly. They want proof, clarity, speed, relevance, and confidence. KANETECH helps build the online system that supports that decision."
            />
          </div>
          <div className="metrics">
            <div className="metric">
              <strong>Local Intent</strong>
              <span>People are searching for help, providers, services, and solutions near them.</span>
            </div>
            <div className="metric">
              <strong>High Trust</strong>
              <span>Reviews, website clarity, expertise, and proof can change who gets contacted.</span>
            </div>
            <div className="metric">
              <strong>Fast Action</strong>
              <span>Calls, forms, booking flows, and follow-up need to be simple and direct.</span>
            </div>
          </div>
        </div>
      </section>

      <CTASection
        title="Compete better where your customers are already searching."
        body="KANETECH can help you understand what buyers see on Google, what competitors are doing, and what needs to improve first."
      />
    </>
  );
}
