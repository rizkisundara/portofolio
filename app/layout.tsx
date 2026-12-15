import type {Metadata} from "next";
import type {ReactNode} from "react";
import Script from "next/script";
import Header from "../components/v5/Header";
import Footer from "../components/v5/Footer";
import {base, origin} from "./path";
export const metadata: Metadata = {
  metadataBase: new URL(origin),
  robots: { index: true, follow: true },
};

export default function Layout({children}:{children:ReactNode}){
 return <html lang="id" suppressHydrationWarning>
  <head><link rel="stylesheet" href={base+'/v5.css?v=projects'}/></head>
  <body>
    <Header/><main>{children}</main><Footer/>
    <Script src={base+'/v5.js'} strategy="afterInteractive"/>
  </body>
 </html>
}