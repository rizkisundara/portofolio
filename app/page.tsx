import Hero from "../components/v5/Hero";
import About from "../components/v5/About";
import Projects from "../components/v5/Projects";
import Career from "../components/v5/Career";
import Skills from "../components/v5/Skills";
import Approach from "../components/v5/Approach";
import { origin } from "./path";
import { pageMetadata, portfolioDescription, portfolioTitle, profileSchema } from "./seo";

export const metadata = {
  ...pageMetadata(portfolioTitle, portfolioDescription, origin),
  verification: { google: "aKI0xCAAwIzEV1HSHIzXPk00KZBb15c2S6v7-FHsgxw" },
};

export default function Portfolio(){
 return <div id="landing">
   <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(profileSchema).replace(/</g, "\\u003c") }} />
   <Hero/>
   <About/>
   <Projects/>
   <Career/>
   <Skills/>
   <Approach/>
 </div>
}