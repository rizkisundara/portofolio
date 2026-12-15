import { base } from "../../app/path";
export default function About() {
  return <>
    <section className="wrap block bio" id="about">
      <figure>
      <img src={base + "/aws-photo.webp"} alt="Rizki Sundara" loading="lazy"/></figure>
      <div>
      <div className="tag"><span lang="id">Tentang saya</span><span lang="en">About me</span></div>
      <h2><span lang="id">Satu login untuk banyak aplikasi.</span><span lang="en">One login for multiple apps.</span></h2>
<p><span lang="id">Di Trakindo, pengguna harus login ke beberapa aplikasi untuk memeriksa pengajuan. Bersama tim IForce, saya menghubungkan aplikasi tersebut ke satu dashboard approval.</span><span lang="en">At Trakindo, reviewers used to log in to several applications to check requests. My team at IForce brought those requests into one approval dashboard.</span></p>
      <p><span lang="id">Bagian saya mencakup query SQL Server, REST API, hak akses, dan tampilan daftar pengajuan. Sekarang pengguna cukup login sekali untuk meninjau status dan riwayat approval.</span><span lang="en">I worked on SQL Server queries, REST APIs, permissions and the request list. Reviewers can now check status and approval history with a single sign-in.</span></p>
<div className="firms">
      <a className="" href="#job0">BNI</a>
      <a className="" href="#job1">Trakindo</a>
      <a className="" href="#job1">IForce</a>
      <a className="" href="#job2">Syntech</a></div></div></section>
  </>;
}
