import { BreadcrumbSchema, CaseStudies, CTASection, JsonLd, PageHero, SectionIntro } from "../ui";
import { services } from "../data";

export const metadata = {
  title: "Services",
  description:
    "Explore KANETECH services including SEO, Google Maps optimization, Google Ads management, website design, lead generation, content strategy, AI automation, multi-location marketing, and consulting."
};

function slugify(value: string) {
  return value.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/(^-|-$)/g, "");
}

export default function ServicesPage() {
  return (
    <>
      <JsonLd
        data={services.map((service) => ({
          "@context": "https://schema.org",
          "@type": "Service",
          name: service.title,
          provider: {
            "@type": "Organization",
            name: "KANETECH"
          },
          description: service.summary
        }))}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Services", url: "/services" }
        ]}
      />
      <PageHero
        eyebrow="Services"
        title="SEO, Google Maps, Google Ads, websites, content, automation, and consulting built into one growth system."
        lead="KANETECH helps businesses get found, earn trust, generate leads, and improve the path from search to sale."
      />

      <section className="section section-clean">
        <div className="container">
          <SectionIntro
            eyebrow="Growth services"
            title="Each service can stand alone, but the strongest results come when the pieces work together."
            lead="The right mix depends on your market, website, competition, lead goals, sales process, and current visibility."
          />
          <div>
            {services.map((service) => (
              <article className="service-detail" id={slugify(service.title)} key={service.title}>
                <div>
                  <h2>{service.title}</h2>
                  <p>{service.summary}</p>
                </div>
                <div>
                  <p>{service.detail}</p>
                  <ul className="check-list">
                    <li>Clear strategy tied to business outcomes.</li>
                    <li>Strong alignment between search intent, messaging, and conversion.</li>
                    <li>Reporting and recommendations explained in practical language.</li>
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionIntro
            eyebrow="Proof structure"
            title="Case study placeholders are ready for real campaign data."
            lead="The site includes professional case study sections that can be replaced with actual rankings, call volume, lead quality, ad performance, and conversion results."
          />
          <CaseStudies />
        </div>
      </section>

      <CTASection
        title="Get a service plan that matches your market, not a one-size-fits-all package."
        body="Schedule a consultation to review your Google visibility, website, ads, content, and lead flow."
      />
    </>
  );
}
