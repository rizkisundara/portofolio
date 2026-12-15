import { base } from "../../app/path";
import { projects, type Pair, type Project } from "./data";

function Text({value}: {value:Pair}) {
  return <><span lang="id">{value[0]}</span><span lang="en">{value[1]}</span></>
}
const projectVisuals: Record<string, { style: number; title: string }> = {
  banking: { style: 0, title: "Transactions" },
  approval: { style: 1, title: "Approvals" },
  catatin: { style: 2, title: "catatin." },
  lagakami: { style: 3, title: "LAGAKAMI" },
  medical: { style: 4, title: "Case timeline" },
  insurance: { style: 5, title: "Benefits" },
  provider: { style: 6, title: "Provider portal" },
};

function Visual({p}:{p:Project}){
 const visual = projectVisuals[p.slug];
 return <div className={'visual style'+visual.style} aria-hidden="true">
    <div className="mock">
      <div className="mb"><b>{visual.title}</b><span>● ● ●</span></div>
      {p.slug==='catatin'?<><b className="balance">Rp 4.280.000</b><div className="bars">{[22,38,32,57,42,73,66,93,72,98].map(n=><i key={n} className={'b'+n}/>)}</div></>
      :p.slug==='lagakami'?<div className="bracket"><div>A &nbsp; 2<br/>B &nbsp; 1</div><div>C &nbsp; 0<br/>D &nbsp; 2</div><div>A &nbsp; 2<br/>D &nbsp; 1</div><b>A</b></div>
      :p.steps.map((v,i)=><div key={v[1]} className="row"><i/><Text value={v}/><b/><small>{i===2?'•••':'✓'}</small></div>)}
    </div>
    <div className="caption"><Text value={['Ilustrasi','Illustration']}/></div>
 </div>
}
function Client({p}:{p:Project}){
 return <div className="meta">{p.demo?<Text value={['Proyek pribadi','Personal project']}/>:p.client}</div>
}
function AppLink({p}:{p:Project}){
  return p.demo && <a className="pill project-app" href={p.demo} target="_blank" rel="noopener noreferrer">
    <Text value={['Buka aplikasi ↗','Open app ↗']}/>
  </a>;
}

export default function Projects(){
 return <section className="block wrap" id="projects">
   <div className="heading">
    <h2><Text value={['Proyek pilihan','Selected work']}/></h2>
    <div className="group filters">
     <button data-filter="all" aria-pressed="true"><Text value={['Semua','All']}/></button>
     <button data-filter="enterprise" aria-pressed="false">Enterprise</button>
     <button data-filter="personal" aria-pressed="false"><Text value={['Pribadi','Personal']}/></button>
    </div>
   </div>
   <div className="grid">{projects.map(p=>
     <article key={p.slug} className="card" data-kind={p.demo?'personal':'enterprise'} data-project={p.slug} data-stack={p.stack.join('|')}>
       <Visual p={p}/><Client p={p}/><h3>{p.title}</h3>
       <p><Text value={p.context}/></p>
       <div className="tags">{p.stack.slice(0,3).map(t=><small key={t}>{t}</small>)}</div>
       <div className="project-actions">
         <a className="project-detail" href={base+'/projects/'+p.slug+'/'}>
           <Text value={['Baca studi kasus','Read case study']}/>
           <span className="sr-only"> — {p.title}</span>
         </a>
         <AppLink p={p}/>
         {p.videoId && <a className="pill outline project-video" href={base+'/projects/'+p.slug+'/#video'}>
           <Text value={['▶ Putar video','▶ Play video']}/>
         </a>}
       </div>
     </article>
   )}</div>
 </section>
}
export function CaseStudy({p}:{p:Project}){
 const next=projects[(projects.indexOf(p)+1)%projects.length]
 return <article className="study wrap" id="home">
   <div className="social"><a href={base+'/#projects'}><Text value={['Semua proyek','All projects']}/></a></div>
   <Client p={p}/><h1>{p.title}</h1>
   {p.demo && <div className="project-actions">
     <AppLink p={p}/>
     {p.videoId && <a className="pill outline" href="#video"><Text value={['▶ Putar video','▶ Play video']}/></a>}
   </div>}
   <div className="studygrid"><div>
     <h3><Text value={['Konteks','Context']}/></h3><p><Text value={p.context}/></p>
     <h3><Text value={['Kontribusi saya','My contribution']}/></h3><p><Text value={p.contribution}/></p>
     <h3><Text value={['Hasil','Outcome']}/></h3><p><Text value={p.result}/></p>
   </div><div><Visual p={p}/>
     <div className="flow">{p.steps.map(s=><b key={s[1]}><Text value={s}/></b>)}</div>
     <p>{p.stack.join(' · ')}</p>
   </div></div>
   {p.videoId && <section id="video" className="video-demo" aria-labelledby="video-title">
     <h2 id="video-title"><Text value={['Demo Catatin','Catatin demo']}/></h2>
     <iframe title="Catatin demo video" loading="lazy"
       src={'https://www.youtube-nocookie.com/embed/'+p.videoId+'?playsinline=1'}
       allow="encrypted-media; picture-in-picture; web-share"
       referrerPolicy="strict-origin-when-cross-origin"
       allowFullScreen />
     <p><a href={'https://www.youtube.com/shorts/'+p.videoId} target="_blank" rel="noopener noreferrer">
       <Text value={['Tonton di YouTube ↗','Watch on YouTube ↗']}/>
     </a></p>
   </section>}
   <div className="buttons">
     <a href={base+'/projects/'+next.slug+'/'} className="pill outline"><Text value={['Proyek berikutnya','Next project']}/></a>
   </div>
 </article>
}
