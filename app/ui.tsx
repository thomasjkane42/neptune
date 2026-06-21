import {
  ArrowRight,
  Bot,
  Code2,
  GraduationCap,
  Mail,
  MapPin,
  MapPinned,
  Menu,
  MousePointerClick,
  Network,
  PenTool,
  Phone,
  Search,
  Target
} from "lucide-react";
import {
  caseStudies,
  faqs,
  industries,
  navItems,
  process,
  services,
  site,
  testimonials,
  whyChoose
} from "./data";

const iconMap = {
  search: Search,
  map: MapPinned,
  ads: MousePointerClick,
  code: Code2,
  target: Target,
  content: PenTool,
  automation: Bot,
  network: Network,
  training: GraduationCap
};

export function Header() {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <a className="brand" href="/" aria-label="KANETECH home">
          <img className="brand-mark" src="/assets/kanetech-logo.png" alt="" />
          <span className="brand-word">KANETECH</span>
        </a>
        <nav className="nav" aria-label="Main navigation">
          {navItems.map((item) => (
            <a key={item.href} href={item.href}>
              {item.label}
            </a>
          ))}
        </nav>
        <div className="header-actions">
          <a className="button button-primary desktop-cta" href="/contact">
            Schedule a Growth Consultation
          </a>
          <details className="mobile-menu">
            <summary className="menu-summary" aria-label="Open navigation">
              <Menu size={22} aria-hidden="true" />
            </summary>
            <nav className="mobile-panel" aria-label="Mobile navigation">
              {navItems.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
              <a className="button button-primary" href="/contact">
                Schedule a Growth Consultation
              </a>
            </nav>
          </details>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div>
            <a className="brand" href="/">
              <img className="brand-mark" src="/assets/kanetech-logo.png" alt="" />
              <span className="brand-word">KANETECH</span>
            </a>
            <p>{site.description}</p>
          </div>
          <div>
            <h3>Pages</h3>
            <div className="footer-links">
              {navItems.map((item) => (
                <a key={item.href} href={item.href}>
                  {item.label}
                </a>
              ))}
            </div>
          </div>
          <div>
            <h3>Core Services</h3>
            <div className="footer-links">
              <a href="/services#seo">SEO</a>
              <a href="/services#google-maps-optimization">Google Maps</a>
              <a href="/services#google-ads-management">Google Ads</a>
              <a href="/services#website-design-and-development">Websites</a>
            </div>
          </div>
          <div>
            <h3>Contact</h3>
            <div className="footer-links">
              <a href={`tel:${site.phone.replace(/[^0-9]/g, "")}`}>{site.phone}</a>
              <a href={`mailto:${site.email}`}>{site.email}</a>
              <span>{site.serviceArea}</span>
            </div>
          </div>
        </div>
        <div className="fine-print">
          Copyright 2026 KANETECH. Digital growth strategy, SEO,
          Google Maps, Google Ads, websites, automation, and business consulting.
        </div>
      </div>
    </footer>
  );
}

export function JsonLd({ data }: { data: Record<string, unknown> | Record<string, unknown>[] }) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function HomeHero() {
  return (
    <section className="hero">
      <div className="container hero-inner">
        <div className="hero-copy">
          <p className="eyebrow">Digital growth for serious business owners</p>
          <h1 className="hero-title">
            Get Found on Google. Generate Better Leads. Build a Stronger Online
            Growth System.
          </h1>
          <p className="lead">
            KANETECH helps small businesses, local service companies,
            multi-location brands, nonprofits, and entrepreneurs improve Google
            visibility, convert traffic, and turn online attention into real
            business growth.
          </p>
          <div className="hero-actions">
            <a className="button button-primary" href="/contact">
              Schedule a Growth Consultation
              <ArrowRight size={18} aria-hidden="true" />
            </a>
            <a className="button button-secondary" href="/services">
              Improve Your Google Visibility
            </a>
          </div>
          <div className="proof-strip" aria-label="Core growth capabilities">
            <span className="proof-item">SEO</span>
            <span className="proof-item">Google Maps</span>
            <span className="proof-item">Google Ads</span>
            <span className="proof-item">Fast Websites</span>
            <span className="proof-item">Content Strategy</span>
            <span className="proof-item">Sales Psychology</span>
            <span className="proof-item">Automation</span>
            <span className="proof-item">Business Growth</span>
          </div>
        </div>
        <aside className="hero-card" aria-label="KANETECH positioning">
          <img src="/assets/kanetech-logo.png" alt="KANETECH logo" />
          <h2>One practical growth system, not disconnected marketing tasks.</h2>
          <p>
            Strategy, search visibility, advertising, websites, content,
            automation, and follow-up should work together. That is the
            KANETECH approach.
          </p>
        </aside>
      </div>
    </section>
  );
}

export function PageHero({
  eyebrow,
  title,
  lead
}: {
  eyebrow: string;
  title: string;
  lead: string;
}) {
  return (
    <section className="page-hero">
      <div className="container">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        <p className="lead">{lead}</p>
        <div className="hero-actions">
          <a className="button button-primary" href="/contact">
            Schedule a Growth Consultation
          </a>
          <a className="button button-secondary" href="/services">
            View Services
          </a>
        </div>
      </div>
    </section>
  );
}

export function SectionIntro({
  eyebrow,
  title,
  lead
}: {
  eyebrow: string;
  title: string;
  lead: string;
}) {
  return (
    <>
      <p className="eyebrow">{eyebrow}</p>
      <h2 className="section-title">{title}</h2>
      <p className="section-lead">{lead}</p>
    </>
  );
}

export function ServiceGrid({ limit }: { limit?: number }) {
  const visibleServices = typeof limit === "number" ? services.slice(0, limit) : services;
  return (
    <div className="grid grid-3">
      {visibleServices.map((service) => {
        const Icon = iconMap[service.icon as keyof typeof iconMap];
        return (
          <article className="card" key={service.title}>
            <span className="icon-box">
              <Icon size={22} aria-hidden="true" />
            </span>
            <h3>{service.title}</h3>
            <p>{service.summary}</p>
            <a className="card-link" href={service.href}>
              Learn more
              <ArrowRight size={16} aria-hidden="true" />
            </a>
          </article>
        );
      })}
    </div>
  );
}

export function IndustryGrid() {
  return (
    <div className="grid grid-4">
      {industries.map((industry) => (
        <a className="industry-link" key={industry.title} href={industry.href}>
          {industry.title}
        </a>
      ))}
    </div>
  );
}

export function WhyChooseCards() {
  return (
    <div className="grid grid-3">
      {whyChoose.map((item) => (
        <article className="card card-dark" key={item.title}>
          <h3>{item.title}</h3>
          <p>{item.body}</p>
        </article>
      ))}
    </div>
  );
}

export function ProcessGrid() {
  return (
    <div className="grid grid-3 process">
      {process.map((step) => (
        <article className="card process-step" key={step.title}>
          <h3>{step.title}</h3>
          <p>{step.body}</p>
        </article>
      ))}
    </div>
  );
}

export function CaseStudies() {
  return (
    <div className="grid">
      {caseStudies.map((study) => (
        <article className="card case-study" key={study.title}>
          <div>
            <span className="case-label">{study.label}</span>
            <h3>{study.title}</h3>
          </div>
          <div>
            <p>{study.body}</p>
            <p>
              <strong>{study.outcome}</strong>
            </p>
          </div>
        </article>
      ))}
    </div>
  );
}

export function Testimonials() {
  return (
    <div className="grid grid-3">
      {testimonials.map((testimonial) => (
        <figure className="card quote" key={testimonial.name}>
          <blockquote>"{testimonial.quote}"</blockquote>
          <figcaption>
            <cite>{testimonial.name}</cite>
          </figcaption>
        </figure>
      ))}
    </div>
  );
}

export function FAQSection() {
  return (
    <div className="faq-list">
      {faqs.map((faq) => (
        <details className="faq-item" key={faq.question}>
          <summary>{faq.question}</summary>
          <p>{faq.answer}</p>
        </details>
      ))}
    </div>
  );
}

export function CTASection({
  title = "Ready to Build a Better Online Growth System?",
  body = "Schedule a practical consultation about your Google visibility, lead flow, website, advertising, content, automation, and growth opportunities."
}: {
  title?: string;
  body?: string;
}) {
  return (
    <section className="cta-band">
      <div className="container cta-panel">
        <div>
          <h2>{title}</h2>
          <p>{body}</p>
        </div>
        <div className="cta-actions">
          <a className="button button-primary" href="/contact">
            Schedule a Growth Consultation
          </a>
          <a className="button button-outline" href="/services">
            Build a Better Growth System
          </a>
        </div>
      </div>
    </section>
  );
}

export function ContactForm() {
  return (
    <form className="contact-form" action="#" method="post">
      <div className="field-grid">
        <label className="field">
          <span>Name</span>
          <input name="name" type="text" autoComplete="name" required />
        </label>
        <label className="field">
          <span>Company</span>
          <input name="company" type="text" autoComplete="organization" />
        </label>
      </div>
      <div className="field-grid">
        <label className="field">
          <span>Email</span>
          <input name="email" type="email" autoComplete="email" required />
        </label>
        <label className="field">
          <span>Phone</span>
          <input name="phone" type="tel" autoComplete="tel" />
        </label>
      </div>
      <label className="field">
        <span>What do you need help with?</span>
        <select name="service" defaultValue="">
          <option value="" disabled>
            Select a focus area
          </option>
          <option>SEO</option>
          <option>Google Maps optimization</option>
          <option>Google Ads</option>
          <option>Website design and development</option>
          <option>Lead generation</option>
          <option>Training or consulting</option>
          <option>AI automation</option>
        </select>
      </label>
      <label className="field">
        <span>Tell us about your goals</span>
        <textarea
          name="message"
          placeholder="Example: We want more local calls, better Google Maps visibility, a faster website, or a clearer ad strategy."
          required
        />
      </label>
      <button className="button button-primary" type="submit">
        Request a Consultation
        <ArrowRight size={18} aria-hidden="true" />
      </button>
      <p className="muted">
        This form is ready for CRM or email integration. Replace the placeholder
        action when the preferred intake system is selected.
      </p>
    </form>
  );
}

export function ContactDetails() {
  return (
    <div className="grid">
      <article className="card">
        <span className="icon-box">
          <Phone size={22} aria-hidden="true" />
        </span>
        <h3>Phone</h3>
        <p>
          <a href={`tel:${site.phone.replace(/[^0-9]/g, "")}`}>{site.phone}</a>
        </p>
      </article>
      <article className="card">
        <span className="icon-box">
          <Mail size={22} aria-hidden="true" />
        </span>
        <h3>Email</h3>
        <p>
          <a href={`mailto:${site.email}`}>{site.email}</a>
        </p>
      </article>
      <article className="card">
        <span className="icon-box">
          <MapPin size={22} aria-hidden="true" />
        </span>
        <h3>Service Area</h3>
        <p>{site.serviceArea}</p>
      </article>
    </div>
  );
}

export function OrganizationSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "ProfessionalService",
        name: "KANETECH",
        founder: {
          "@type": "Person",
          name: "Thomas J. Kane",
          jobTitle: "Entrepreneur, marketer, teacher, writer, and digital growth strategist"
        },
        description: site.description,
        url: "https://kanetech.example",
        email: site.email,
        telephone: site.phone,
        areaServed: site.serviceArea,
        image: "/assets/kanetech-logo.png",
        sameAs: []
      }}
    />
  );
}

export function FAQSchema() {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: faqs.map((faq) => ({
          "@type": "Question",
          name: faq.question,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.answer
          }
        }))
      }}
    />
  );
}

export function BreadcrumbSchema({ items }: { items: { name: string; url: string }[] }) {
  return (
    <JsonLd
      data={{
        "@context": "https://schema.org",
        "@type": "BreadcrumbList",
        itemListElement: items.map((item, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: item.name,
          item: item.url
        }))
      }}
    />
  );
}
