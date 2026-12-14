import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
const base = process.env.NEXT_PUBLIC_BASE_PATH || "";
export const metadata: Metadata = {
  title: "Rizki Sundara — Full Stack Software Engineer",
  description: "Rizki Sundara, Full Stack Software Engineer di Jakarta. Berpengalaman mengembangkan aplikasi perbankan dan asuransi kesehatan dengan .NET, Go, dan SQL Server.",
  openGraph: { title: "Rizki Sundara — Software Engineer", description: "Rizki Sundara, Full Stack Software Engineer di Jakarta. Berpengalaman mengembangkan aplikasi perbankan dan asuransi kesehatan dengan .NET, Go, dan SQL Server.", type: "website", locale: "id_ID", siteName: "Rizki Sundara" },
  robots: { index: true, follow: true },
};
export const viewport: Viewport = { width: "device-width", initialScale: 1, themeColor: "#f9fafc" };
export default function RootLayout({ children }: {children: ReactNode}) {
  return <html lang="id" suppressHydrationWarning><head><link rel="stylesheet" href={base + "/style.css"} /></head><body>{children}</body></html>;
}
