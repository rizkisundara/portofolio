import type {Metadata} from "next";
import type {ReactNode} from "react";
import Script from "next/script";
import Header from "../components/v5/Header";
import Footer from "../components/v5/Footer";
import {base, origin} from "./path";
const title="Rizki Sundara — Full Stack Software Engineer";
const description="Portofolio Rizki Sundara. Pengembangan aplikasi perbankan dan asuransi kesehatan dengan .NET, Go, dan SQL Server.";
export const metadata:Metadata={metadataBase:new URL(origin),title,description,alternates:{canonical:origin},openGraph:{title,description,type:'website',images:[origin+'social.png']},twitter:{card:'summary_large_image',title,description,images:[origin+'social.png']}};
export default function Layout({children}:{children:ReactNode}){
 return <html lang="id" suppressHydrationWarning>
  <head><link rel="stylesheet" href={base+'/v5.css?v=projects'}/></head>
  <body itemScope itemType="https://schema.org/Person">
    <meta itemProp="name" content="Rizki Sundara"/>
    <meta itemProp="jobTitle" content="Full Stack Software Engineer"/>
    <Header/><main>{children}</main><Footer/>
    <Script src={base+'/v5.js'} strategy="afterInteractive"/>
  </body>
 </html>
}