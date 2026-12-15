import { base } from "../../app/path";
export default function Header() {
  return <>
    <a className="skip" href={base + "/#home"}><span lang="id">Ke konten</span><span lang="en">Skip to content</span></a>
      <header>
      <div className="wrap bar">
      <a className="logo" href={base + "/#home"}>rs<em>.</em></a>
<nav id="nav">
      <a className="" href={base + "/#home"}><span lang="id">Beranda</span><span lang="en">Home</span></a>
      <a className="" href={base + "/#about"}><span lang="id">Profil</span><span lang="en">About</span></a>
      <a className="" href={base + "/#projects"}><span lang="id">Proyek</span><span lang="en">Projects</span></a>
      <a className="" href={base + "/#experience"}><span lang="id">Karier</span><span lang="en">Experience</span></a>
      <a className="" href={base + "/#skills"}><span lang="id">Keahlian</span><span lang="en">Skills</span></a>
      <a className="" href={base + "/#contact"}><span lang="id">Kontak</span><span lang="en">Contact</span></a></nav>
<div className="options">
      <button id="language" aria-label="Ganti bahasa / Change language"><span lang="id"><b>ID</b> / EN</span><span lang="en">ID / <b>EN</b></span></button>
      <button id="theme" aria-label="Mode gelap / Dark mode" aria-pressed="false"><svg width="21" height="21" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/></svg></button>
      <button className="pill darkbtn" data-cv="open"><span lang="id">Unduh CV</span><span lang="en">Get CV</span></button>
      <button id="menu" aria-label="Menu" aria-controls="nav" aria-expanded="false">☰</button></div></div>
      <div id="progress"></div></header>
  </>;
}
