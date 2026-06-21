import { trainingTopics } from "../data";
import { BreadcrumbSchema, CTASection, PageHero, SectionIntro } from "../ui";

export const metadata = {
  title: "SEO and Google Advertising Training",
  description:
    "Practical SEO, Google Maps, Google Ads, content, website, and online growth training for business owners and teams."
};

export default function TrainingPage() {
  return (
    <>
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Training", url: "/training" }
        ]}
      />
      <PageHero
        eyebrow="Training and masterclass"
        title="Practical SEO and Google advertising training for business owners who want to understand what actually drives leads."
        lead="Learn how Google Search, Google Maps, Google Ads, online content, reviews, websites, and conversion strategy work together."
      />

      <section className="section section-clean">
        <div className="container split">
          <div>
            <SectionIntro
              eyebrow="Real-world training"
              title="Built for owners, operators, and teams who need clarity, not theory."
              lead="KANETECH training explains the mechanics of online growth in plain business language. The goal is to help you understand what to fix, what to measure, what to ignore, and how the pieces connect."
            />
            <p className="section-lead">
              Training can be delivered as a private consultation, team workshop,
              masterclass, or strategic review. It is especially useful for
              owners who want to make smarter marketing decisions before hiring,
              spending more, or rebuilding a website.
            </p>
          </div>
          <div className="metrics">
            <div className="metric">
              <strong>Search</strong>
              <span>Understand how people find businesses through Google.</span>
            </div>
            <div className="metric">
              <strong>Ads</strong>
              <span>Learn how paid search works and where money is wasted.</span>
            </div>
            <div className="metric">
              <strong>Content</strong>
              <span>Build pages and answers that support visibility and trust.</span>
            </div>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <SectionIntro
            eyebrow="Topics"
            title="What the training can cover."
            lead="Training is customized to the business, market, experience level, and goals. These are common focus areas."
          />
          <div className="grid grid-3">
            {trainingTopics.map((topic) => (
              <article className="card" key={topic}>
                <h3>{topic}</h3>
                <p>
                  Practical explanation, examples, and next-step guidance
                  designed for real decision-making.
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section-dark">
        <div className="container">
          <SectionIntro
            eyebrow="Best fit"
            title="Training is for business owners who want control over the conversation."
            lead="You do not need to become a full-time marketer. You do need to understand enough to ask better questions, spot weak strategy, and make smarter decisions."
          />
          <div className="grid grid-3">
            <article className="card card-dark">
              <h3>Before Hiring</h3>
              <p>Know what to look for before choosing an SEO, ads, or website partner.</p>
            </article>
            <article className="card card-dark">
              <h3>Before Spending More</h3>
              <p>Understand whether the problem is traffic, trust, tracking, landing pages, offer, or follow-up.</p>
            </article>
            <article className="card card-dark">
              <h3>Before Rebuilding</h3>
              <p>Clarify website structure, service pages, local SEO, messaging, and conversion before design begins.</p>
            </article>
          </div>
        </div>
      </section>

      <CTASection
        title="Request private training or a Google growth masterclass."
        body="Bring your website, Google Business Profile, ads, content, and questions. Leave with a clearer understanding of what matters next."
      />
    </>
  );
}
