export default function Approach() {
  return <>
    <section className="wrap block split">
      <div>
      <h2><span lang="id">Cara saya bekerja</span><span lang="en">How I work</span></h2></div>
      <div>
      <details>
      <summary><b><span lang="id">Analisis</span><span lang="en">Analysis</span></b></summary>
      <p><span lang="id">Saya petakan alur yang dipakai tim, siapa yang berhak mengakses data, dan kondisi yang perlu ditangani saat proses gagal.</span><span lang="en">I map the existing workflow, access rules and failure cases.</span></p></details>
      <details>
      <summary><b><span lang="id">Implementasi</span><span lang="en">Implementation</span></b></summary>
      <p><span lang="id">Saya menyusun kontrak API dan query data sebelum menghubungkannya dengan frontend.</span><span lang="en">I define the API contract and queries before wiring up the frontend.</span></p></details>
      <details>
      <summary><b><span lang="id">Pengujian dan rilis</span><span lang="en">Testing and release</span></b></summary>
      <p><span lang="id">Saya menguji perubahan, mendukung SIT dan UAT, menyiapkan deployment, serta memperbarui dokumentasi teknis.</span><span lang="en">I test changes, support SIT and UAT, prepare deployments and update technical documentation.</span></p></details>
      <div className="social">
      <a className="" href="https://github.com/rizkisundara"><span lang="id">Lihat profil GitHub</span><span lang="en">View GitHub profile</span></a></div></div></section>
  </>;
}
