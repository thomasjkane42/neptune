import type { ReactNode } from "react";
import "./globals.css";
import { Footer, Header } from "./ui";

const baseTitle = "KANETECH | SEO, Google Maps, Google Ads, Websites & Business Growth";
const baseDescription =
  "KANETECH helps businesses become more visible, more trusted, and more profitable with SEO, Google Maps optimization, Google Ads, websites, content, automation, and sales psychology.";

export const metadata = {
  title: {
    default: baseTitle,
    template: "%s | KANETECH"
  },
  description: baseDescription,
  openGraph: {
    title: baseTitle,
    description: baseDescription,
    type: "website",
    images: ["/assets/kanetech-logo.png"]
  },
  icons: {
    icon: "/assets/kanetech-logo.png"
  }
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body>
        <a className="skip-link" href="#main">
          Skip to content
        </a>
        <div className="site-shell">
          <Header />
          <main id="main">{children}</main>
          <Footer />
        </div>
      </body>
    </html>
  );
}
