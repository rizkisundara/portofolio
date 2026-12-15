import { base } from "../../app/path";
export default function Hero() {
  return <>
    <section className="hero wrap" id="home">
      <div>
      <div className="tag">Full Stack Software Engineer</div><h1>Rizki<br/>Sundara<em>.</em></h1>
<p><span lang="id">Saya mengembangkan aplikasi perbankan dan asuransi kesehatan. Pekerjaan saya mencakup REST API dengan .NET dan Go, integrasi sistem, serta dashboard untuk tim operasional.</span><span lang="en">I build banking and health insurance software, from REST APIs in .NET and Go to the dashboards operations teams use every day.</span></p>
<div className="buttons">
      <a className="pill" href={base + "/#projects"}><span lang="id">Lihat proyek</span><span lang="en">Explore projects</span></a>
      <button data-cv="open" className="pill outline"><span lang="id">Unduh CV</span><span lang="en">Download CV</span></button></div>
      <div className="social">
      <a className="" href="https://github.com/rizkisundara">GitHub</a>
      <a className="" href="https://www.linkedin.com/in/rizki-sundara-582b28258/">LinkedIn</a><i></i>Jakarta, ID <time></time> WIB</div></div>
<div className="art">
      <div className="disc"></div>
      <div className="orbit"></div>
      <img className="portrait" src={base + "/headshot.png"} alt="Rizki Sundara" width="1254" height="1254"/>
      <div className="orbit front"></div>
      <div aria-hidden="true" className="symbol left">&#123; &#125;</div>
      <div aria-hidden="true" className="symbol right">&lt;/&gt;</div>
      <div className="stars" aria-hidden="true">✦</div>
      <div className="stars two" aria-hidden="true">✦</div><i></i><i></i></div></section>
<div className="ribbon">
      <div className="wrap metrics">
      <div><b id="years">2.5+</b><span lang="id">Tahun pengalaman</span><span lang="en">Years of experience</span></div>
      <div><b >5</b><span lang="id">Proyek enterprise</span><span lang="en">Enterprise projects</span></div>
      <div><b >2</b><span lang="id">Produk pribadi</span><span lang="en">Personal products</span></div>
      <div><b >3</b><span lang="id">Bidang industri</span><span lang="en">Industries</span></div></div></div>
<div className="wrap brands"><span>
      <img alt="" width="25" height="25" src={base + "/dotnet.svg"}/>.NET</span><span>
      <img alt="" width="25" height="25" src={base + "/go.svg"}/>Go</span><span>
      <img alt="" width="25" height="25" src={base + "/react.svg"}/>React</span><span>
      <img alt="" width="25" height="25" src={base + "/nextdotjs.svg"}/>Next.js</span><span>
      <img alt="" width="25" height="25" src={base + "/typescript.svg"}/>TypeScript</span><span>
      <img alt="" width="25" height="25" src={base + "/postgresql.svg"}/>PostgreSQL</span><span>
      <img alt="" width="25" height="25" src={base + "/microsoftsqlserver.svg"}/>MSSQL</span><span>
      <img alt="" width="25" height="25" src={base + "/amazonaws.svg"}/>AWS</span><span>
      <img alt="" width="25" height="25" src={base + "/docker.svg"}/>Docker</span><span>
      <img alt="" width="25" height="25" src={base + "/git.svg"}/>Git</span><span>
      <img alt="" width="25" height="25" src={base + "/bitbucket.svg"}/>Bitbucket</span></div>
  </>;
}
