import { base } from "../../app/path";
export default function Footer() {
  return <>
    <footer id="contact">
      <div className="wrap">
      <h2><span lang="id">Hubungi saya</span><span lang="en">Get in touch</span></h2>
      <p><span lang="id">Sedang mencari developer .NET atau Go? Ceritakan posisi dan proyek tim Anda lewat email atau LinkedIn.</span><span lang="en">Hiring a .NET or Go developer? Tell me about the role and what your team is building.</span></p>
      <div className="buttons">
      <a className="" href="mailto:rizki.sundara.rs@gmail.com">rizki.sundara.rs@gmail.com</a>
      <button id="copy"><span lang="id">Salin email</span><span lang="en">Copy email</span></button></div>
      <div className="social">
      <a className="" href="https://github.com/rizkisundara">GitHub</a>
      <a className="" href="https://www.linkedin.com/in/rizki-sundara-582b28258/">LinkedIn</a>
      <a className="" href={base + "/#home"}><span lang="id">Ke atas</span><span lang="en">Back to top</span></a></div></div></footer>
<dialog id="cv" aria-labelledby="cvTitle">
      <button className="close" aria-label="Tutup / Close">×</button>
      <h3 id="cvTitle">Curriculum Vitae</h3>
      <div className="cvline"><b>Indonesia</b>
      <a target="_blank" rel="noopener" href={base + "/Rizki-Sundara-CV-ID.pdf"}><span lang="id">Pratinjau</span><span lang="en">Preview</span></a>
      <a download="Rizki-Sundara-CV-ID.pdf" href={base + "/Rizki-Sundara-CV-ID.pdf"}><span lang="id">Unduh</span><span lang="en">Download</span></a></div>
      <div className="cvline"><b>English</b>
      <a target="_blank" rel="noopener" href={base + "/Rizki-Sundara-CV-EN.pdf"}><span lang="id">Pratinjau</span><span lang="en">Preview</span></a>
      <a download="Rizki-Sundara-CV-EN.pdf" href={base + "/Rizki-Sundara-CV-EN.pdf"}><span lang="id">Unduh</span><span lang="en">Download</span></a></div></dialog>
  </>;
}
