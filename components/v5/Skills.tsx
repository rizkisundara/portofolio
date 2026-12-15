import { base } from "../../app/path";
export default function Skills() {
  return <>
    <section className="block wrap split" id="skills">
      <div>
      <h2>Tech stack</h2>
      <p><span lang="id">Pilih teknologi untuk melihat proyek terkait.</span><span lang="en">Choose a technology to see related projects.</span></p>
      <div className="group skills">
      <button data-skill=".NET" aria-pressed="true">.NET</button>
      <button data-skill="Go" aria-pressed="false">Go</button>
      <button data-skill="SQL Server" aria-pressed="false">SQL Server</button>
      <button data-skill="Next.js" aria-pressed="false">Next.js</button>
      <button data-skill="PostgreSQL" aria-pressed="false">PostgreSQL</button>
      <button data-skill="Prisma" aria-pressed="false">Prisma</button></div>
      <div id="matches" aria-live="polite">
      <a className="match" href={base + "/projects/banking/"}>Banking Operations</a>
      <a className="match" href={base + "/projects/approval/"}>Centralized Approval</a>
      <a className="match" href={base + "/projects/catatin/"}>Catatin</a>
      <a className="match" href={base + "/projects/lagakami/"}>LAGAKAMI</a>
      <a className="match" href={base + "/projects/medical/"}>Medical Case Management</a>
      <a className="match" href={base + "/projects/insurance/"}>Health Insurance Claims</a>
      <a className="match" href={base + "/projects/provider/"}>Healthcare Provider Portal</a></div></div>
      <div className="stack">
      <div><b>Backend</b>
      <p>C# · .NET · Go · Fiber · REST API · LINQ</p></div>
      <div><b>Frontend</b>
      <p>React · Next.js · Razor · TypeScript · Tailwind CSS · JavaScript · jQuery</p></div>
      <div><b>Database</b>
      <p>SQL Server · PostgreSQL · Supabase · EF Core · Dapper · Prisma</p></div>
      <div><b>Cloud & Deployment</b>
      <p>AWS (Amazon EC2, Amazon S3) · Docker · IIS · Vercel</p></div>
      <div><b>Integration</b>
      <p>JWT · Authentication · Authorization · Data synchronization</p></div>
      <div><b>Testing & Tools</b>
      <p>Git · Bitbucket · Jira · Vitest · Playwright · SIT · UAT</p></div></div></section>
  </>;
}
