import {
  BreadcrumbSchema,
  ContactDetails,
  ContactForm,
  JsonLd,
  PageHero,
  SectionIntro
} from "../ui";
import { site } from "../data";

export const metadata = {
  title: "Contact",
  description:
    "Contact KANETECH to schedule a growth consultation for SEO, Google Maps optimization, Google Ads, websites, lead generation, content, automation, or training."
};

export default function ContactPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "ContactPage",
          name: "Contact KANETECH",
          description:
            "Request a consultation for SEO, Google Maps, Google Ads, websites, lead generation, content strategy, automation, or training.",
          mainEntity: {
            "@type": "Organization",
            name: "KANETECH",
            email: site.email,
            telephone: site.phone,
            areaServed: site.serviceArea
          }
        }}
      />
      <BreadcrumbSchema
        items={[
          { name: "Home", url: "/" },
          { name: "Contact", url: "/contact" }
        ]}
      />
      <PageHero
        eyebrow="Contact KANETECH"
        title="Schedule a Growth Consultation."
        lead="Talk through your Google visibility, website, ads, lead flow, content, automation, and the highest-leverage next steps for your business."
      />

      <section className="section section-clean">
        <div className="container contact-grid">
          <div>
            <SectionIntro
              eyebrow="Start the conversation"
              title="Get a direct look at what is helping, what is missing, and where growth can come from next."
              lead="Use the form to request a consultation. Share your business, goals, current challenges, and the areas where you want better visibility or better leads."
            />
          </div>
          <ContactForm />
          <ContactDetails />
        </div>
      </section>
    </>
  );
}
