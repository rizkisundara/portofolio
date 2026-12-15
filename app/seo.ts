import type { Metadata } from "next";
import { origin } from "./path";

export const portfolioName = "Rizki Sundara";
export const portfolioRole = "Full Stack Software Engineer";
export const portfolioTitle = "Rizki Sundara — Portofolio Full Stack Software Engineer";
export const portfolioDescription =
  "Portofolio Rizki Sundara, Full Stack Software Engineer di Jakarta. Lihat proyek .NET, Go, dan SQL Server di bidang perbankan dan asuransi, serta demo Catatin dan LAGAKAMI.";

export function pageMetadata(title: string, description: string, url: string): Metadata {
  const image = { url: new URL("social.png", origin), width: 1200, height: 630, alt: portfolioTitle };

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      title,
      description,
      url,
      siteName: "Portofolio Rizki Sundara",
      locale: "id_ID",
      images: [image],
    },
    twitter: { card: "summary_large_image", title, description, images: [image] },
  };
}

export const profileSchema = {
  "@context": "https://schema.org",
  "@type": "ProfilePage",
  name: portfolioTitle,
  url: origin,
  description: portfolioDescription,
  inLanguage: "id",
  mainEntity: {
    "@type": "Person",
    "@id": origin + "#rizki-sundara",
    name: portfolioName,
    jobTitle: portfolioRole,
    url: origin,
    image: new URL("headshot.png", origin).href,
    sameAs: [
      "https://github.com/rizkisundara",
      "https://www.linkedin.com/in/rizki-sundara-582b28258/",
    ],
  },
};
