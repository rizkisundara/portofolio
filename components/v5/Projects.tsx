import { base } from "../../app/path";
import { projects, type Pair, type Project } from "./data";

function Text({value}: {value:Pair}) {
  return <><span lang="id">{value[0]}</span><span lang="en">{value[1]}</span></>
}
function Visual({p}:{p:Project}){
 const index=projects.indexOf(p);
 return <div className={'visual style'+index} aria-hidden="true">
    <div className="mock">
      <div className="mb"><b>{['Transactions','Approvals','catatin.','LAGAKAMI','Case timeline','Benefits','Provider portal'][index]}</b><span>● ● ●</span></div>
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
     <a key={p.slug} className="card" data-kind={p.demo?'personal':'enterprise'} data-project={p.slug} data-stack={p.stack.join('|')} href={base+'/projects/'+p.slug+'/'}>
       <Visual p={p}/><Client p={p}/><h3>{p.title}</h3>
       <p><Text value={p.context}/></p>
       <div className="tags">{p.stack.slice(0,3).map(t=><small key={t}>{t}</small>)}</div>
       <strong><Text value={['Baca studi kasus','Read case study']}/></strong>
     </a>
   )}</div>
 </section>
}
export function CaseStudy({p}:{p:Project}){
 const next=projects[(projects.indexOf(p)+1)%projects.length]
 return <article className="study wrap" id="home">
   <div className="social"><a href={base+'/#projects'}><Text value={['Semua proyek','All projects']}/></a></div>
   <Client p={p}/><h1>{p.title}</h1>
   <div className="studygrid"><div>
     <h3><Text value={['Konteks','Context']}/></h3><p><Text value={p.context}/></p>
     <h3><Text value={['Kontribusi saya','My contribution']}/></h3><p><Text value={p.contribution}/></p>
     <h3><Text value={['Hasil','Outcome']}/></h3><p><Text value={p.result}/></p>
   </div><div><Visual p={p}/>
     <div className="flow">{p.steps.map(s=><b key={s[1]}><Text value={s}/></b>)}</div>
     <p>{p.stack.join(' · ')}</p>
   </div></div>
   <div className="buttons">
     {p.demo&&<a href={p.demo} className="pill"><Text value={['Buka aplikasi','Live app']}/></a>}
     {p.slug==='catatin'&&<a className="pill outline" href="https://www.youtube.com/shorts/zu1wbPhqa2g"><Text value={['Tonton video','Watch video']}/></a>}
     <a href={base+'/projects/'+next.slug+'/'} className="pill outline"><Text value={['Proyek berikutnya','Next project']}/></a>
   </div>
 </article>
}
