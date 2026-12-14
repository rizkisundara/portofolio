import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const metadata: Metadata = {
  title: "Rizki Sundara — Full Stack Software Engineer",
  description: "Software engineer in Jakarta. Enterprise applications, backend engineering, business process automation, and independent products Catatin and LAGAKAMI.",
  openGraph: { title: "Rizki Sundara — Software Engineer", description: "Selected work, professional experience, and independent software products.", type: "website", locale: "id_ID", siteName: "Rizki Sundara" },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f9fafc" };
export default function RootLayout({ children }: {children: ReactNode}) {
  return <html lang="id" suppressHydrationWarning><head><link rel="stylesheet" href={base + "/style.css"} /></head><body>{children}</body></html>;
}
