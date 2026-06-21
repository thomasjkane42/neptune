import { BreadcrumbSchema, CTASection, JsonLd, PageHero, SectionIntro } from "../ui";

export const metadata = {
  title: "About Thomas J. Kane",
  description:
    "Learn about Thomas J. Kane, founder of KANETECH and a digital growth strategist focused on SEO, Google Maps, Google Ads, websites, sales psychology, and business development."
};

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Person",
          name: "Thomas J. Kane",
          jobTitle: "Entrepreneur, marketer, writer, teacher, and strategist",
          worksFor: {
            "@type": "Organization",
            name: "KANETECH"
          },
          knowsAbout: [
            "SEO",
            "Google Maps optimization",
            "Google Ads",
            "Website development",
            "Sales psychology",
            "Online advertising",
            "Business development",
            "AI-powered business systems"
          ]
        }}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "About", url: "/about" }
        ]}
      />
      <PageHero
        eyebrow="About KANETECH"
        title="Led by Thomas J. Kane, KANETECH brings strategy, testing, teaching, and real business experience to digital growth."
        lead="KANETECH is built for business owners who want practical answers, stronger Google visibility, better websites, sharper advertising, and marketing systems that support revenue."
      />

      <section className="section section-clean">
        <div className="container split">
          <div>
            <SectionIntro
              eyebrow="Thomas J. Kane"
              title="Entrepreneur, marketer, writer, teacher, and strategist."
              lead="Thomas J. Kane brings a business-owner mindset to digital marketing. His work connects Google Maps, Google Ads, SEO, websites, content, sales psychology, advertising, and business development."
            />
            <p className="section-lead">
              KANETECH is not built around recycled agency language. It is built
              around learning, testing, research, execution, and explaining what
              actually matters to owners who need more leads, stronger trust,
              and better systems.
            </p>
            <ul className="check-list">
              <li>Deep experience with Google visibility and local search behavior.</li>
              <li>Practical understanding of paid advertising, conversion, and buyer intent.</li>
              <li>Focus on clear websites, direct messaging, and sales psychology.</li>
              <li>Commitment to learning, testing, research, and useful teaching.</li>
            </ul>
          </div>
          <aside className="portrait-panel">
            <img src="/assets/thomas-kane-kanetech.jpg" alt="Thomas J. Kane of KANETECH" />
            <div className="portrait-caption">
              <h2>Thomas J. Kane</h2>
              <p>Founder of KANETECH</p>
            </div>
          </aside>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionIntro
            eyebrow="Operating philosophy"
            title="Good marketing should help owners make better decisions."
            lead="KANETECH treats marketing as a business system. That means looking at search demand, visibility, trust, offer clarity, website conversion, lead handling, follow-up, reporting, and the real sales process."
          />
          <div className="grid grid-3">
            <article className="card">
              <h3>Research Before Activity</h3>
              <p>
                The right work starts with understanding the market, search
                behavior, competitors, location signals, buyer questions, and
                business model.
              </p>
            </article>
            <article className="card">
              <h3>Teaching While Building</h3>
              <p>
                Business owners should understand the plan. KANETECH explains
                what is being done, why it matters, and how it supports growth.
              </p>
            </article>
            <article className="card">
              <h3>Systems Over Random Tactics</h3>
              <p>
                SEO, Maps, ads, websites, content, automation, and follow-up
                should reinforce each other instead of competing for attention.
              </p>
            </article>
          </div>
        </div>
      </section>

      <CTASection
        title="Work with a strategist who understands the full path from Google search to business growth."
        body="Bring KANETECH into the conversation when you want clearer visibility, better leads, stronger messaging, and a system you can understand."
      />
    </>
  );
}
