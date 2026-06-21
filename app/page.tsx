import {
  BreadcrumbSchema,
  CaseStudies,
  CTASection,
  FAQSchema,
  FAQSection,
  HomeHero,
  IndustryGrid,
  OrganizationSchema,
  ProcessGrid,
  SectionIntro,
  ServiceGrid,
  Testimonials,
  WhyChooseCards
} from "./ui";

export const metadata = {
  title: "Digital Growth Strategy for SEO, Google Maps, Google Ads, Websites and Business Growth",
  description:
    "KANETECH helps businesses improve Google visibility, generate better leads, build fast websites, run smarter ads, and turn traffic into customers."
};

export default function HomePage() {
  return (
    <>
      <OrganizationSchema />
      <FAQSchema />
      <BreadcrumbSchema items={[{ name: "Home", url: "/" }]} />
      <HomeHero />

      <section className="section section-clean">
        <div className="container split">
          <div>
            <SectionIntro
              eyebrow="What KANETECH does"
              title="A practical growth company for businesses that need more visibility, trust, leads, and sales."
              lead="KANETECH helps businesses get found online, show up better on Google, build stronger websites, use paid search intelligently, and create systems that move prospects from search to action."
            />
            <p className="section-lead">
              The work blends SEO, Google Maps optimization, Google Ads,
              website development, content strategy, automation, and sales
              psychology. Every piece should support a clearer business outcome:
              more qualified calls, forms, appointments, donors, clients, or
              customers.
            </p>
          </div>
          <div className="metrics">
            <div className="metric">
              <strong>Search</strong>
              <span>Build visibility where buyers are already looking.</span>
            </div>
            <div className="metric">
              <strong>Trust</strong>
              <span>Use content, reviews, design, and proof to reduce doubt.</span>
            </div>
            <div className="metric">
              <strong>Action</strong>
              <span>Turn traffic into calls, forms, consultations, and sales.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionIntro
            eyebrow="Core services"
            title="Everything needed to build a stronger Google-driven growth system."
            lead="KANETECH connects the pieces that usually get treated separately: rankings, maps, ads, website speed, content, automation, tracking, and conversion."
          />
          <ServiceGrid />
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <SectionIntro
            eyebrow="Why choose KANETECH"
            title="Experienced strategy, direct communication, and work that respects the business owner behind the website."
            lead="The goal is not to sell disconnected marketing activity. The goal is to identify the highest-leverage opportunities and build a system that supports real business growth."
          />
          <WhyChooseCards />
        </div>
      </section>

      <section className="section section-clean">
        <div className="container">
          <SectionIntro
            eyebrow="Industries served"
            title="Built for local, service-based, multi-location, mission-driven, and founder-led businesses."
            lead="KANETECH works especially well for organizations that need to earn trust quickly, explain their value clearly, and compete where customers search."
          />
          <IndustryGrid />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionIntro
            eyebrow="Results-focused framework"
            title="Visibility is only the first step. The system has to turn attention into action."
            lead="A better online growth system connects Google visibility, trust signals, traffic, lead capture, follow-up, and sales conversations."
          />
          <ProcessGrid />
        </div>
      </section>

      <section className="section section-clean">
        <div className="container">
          <SectionIntro
            eyebrow="Replaceable proof"
            title="Case study sections are ready for real numbers when you have them."
            lead="These placeholders show how future proof can be framed without overpromising before the data is added."
          />
          <CaseStudies />
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionIntro
            eyebrow="Client voice"
            title="Placeholder testimonials written in the right direction."
            lead="These are structured so they can be replaced quickly with real client quotes, names, industries, and results."
          />
          <Testimonials />
        </div>
      </section>

      <section className="section section-clean">
        <div className="container split">
          <div>
            <SectionIntro
              eyebrow="Common questions"
              title="Clear answers before the first consultation."
              lead="Business owners should not need a marketing dictionary to understand what matters. These FAQs set practical expectations."
            />
          </div>
          <FAQSection />
        </div>
      </section>

      <CTASection />
    </>
  );
}
