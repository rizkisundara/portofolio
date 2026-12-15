(()=>{
const $=s=>document.querySelector(s),all=s=>Array.from(document.querySelectorAll(s)),root=document.documentElement;
const get=k=>{try{return localStorage.getItem('rs-'+k)}catch{return null}},set=(k,v)=>{try{localStorage.setItem('rs-'+k,v)}catch{}};
const reduce=matchMedia('(prefers-reduced-motion: reduce)').matches;
function theme(d){root.dataset.theme=d;$('#theme').setAttribute('aria-pressed',String(d==='dark'));$('#theme svg').innerHTML=d==='dark'?'<circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>':'<path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>'}
theme(get('theme')||(matchMedia('(prefers-color-scheme:dark)').matches?'dark':'light'))
$('#theme').onclick=()=>{theme(root.dataset.theme==='dark'?'light':'dark');set('theme',root.dataset.theme)}
root.lang=get('lang')==='en'?'en':'id'
$('#language').onclick=()=>{root.lang=root.lang==='id'?'en':'id';set('lang',root.lang);scrollState()}
const cv=$('#cv')
all('[data-cv]').forEach(el=>el.onclick=()=>cv.showModal());$('.close').onclick=()=>cv.close()
cv.addEventListener('click',e=>{const r=cv.getBoundingClientRect();if(e.target===cv&&(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom))cv.close()})
const menu=on=>{$('#nav').classList.toggle('open',on);$('#menu').setAttribute('aria-expanded',String(on))}
document.addEventListener('click',e=>menu(Boolean(e.target.closest('#menu'))&&!$('#nav').classList.contains('open')))
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&$('#nav').classList.contains('open')){menu(false);$('#menu').focus()}})
let timer;
$('#copy').onclick=async()=>{const b=$('#copy'),email=$('footer a[href^="mailto"]').textContent;clearTimeout(timer)
try{await navigator.clipboard.writeText(email);b.textContent=root.lang==='id'?'Disalin':'Copied'}catch{let r=document.createRange();r.selectNodeContents($('footer a[href^="mailto"]'));getSelection().removeAllRanges();getSelection().addRange(r);b.textContent=root.lang==='id'?'Salin teks terpilih':'Copy selected text'}
timer=setTimeout(()=>{b.innerHTML='<span lang="id">Salin email</span><span lang="en">Copy email</span>'},2300)}
if($('#landing')){
 const clock=()=>{$('time').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit'})};clock();setInterval(clock,15000)
 const cards=all('.card')
 function filter(kind){all('[data-filter]').forEach(el=>el.setAttribute('aria-pressed',String(kind===el.dataset.filter)));cards.forEach(c=>c.hidden=kind!=='all'&&c.dataset.kind!==kind)}
 all('[data-filter]').forEach(b=>b.onclick=()=>filter(b.dataset.filter))
 function match(skill){all('[data-skill]').forEach(b=>b.setAttribute('aria-pressed',String(skill===b.dataset.skill)));all('.match').forEach((a,i)=>{a.hidden=!cards[i].dataset.stack.split('|').some(v=>v===skill||(skill==='.NET'&&v==='ASP.NET Core'))})}
 all('[data-skill]').forEach(b=>b.onclick=()=>match(b.dataset.skill));match('.NET')
 all('.firms a').forEach(a=>a.onclick=()=>{$(a.hash).open=true})
 let art=$('.art')
 if(!reduce&&matchMedia('(pointer:fine)').matches){
 art.onpointermove=e=>{let r=art.getBoundingClientRect();art.style.setProperty('--dx',(e.clientX-r.left-r.width/2)*.05+'px');art.style.setProperty('--dy',(e.clientY-r.top-r.height/2)*.05+'px')}
 art.onpointerleave=()=>art.removeAttribute('style')
 }
 if(!reduce&&'IntersectionObserver'in window){const io=new IntersectionObserver(entries=>entries.forEach(e=>{if(e.isIntersecting){e.target.animate([{opacity:.35,transform:'translateY(12px)'},{opacity:1,transform:'none'}],{duration:460,easing:'ease-out'});io.unobserve(e.target)}}));all('.block,.metrics').forEach(el=>io.observe(el))}
}
const home=$('#landing'),inline=false
function route(){scrollState()}
function scrollState(){
 const h=root.scrollHeight-innerHeight;$('#progress').style.transform='scaleX('+Math.min(1,Math.max(0,scrollY/(h||1)))+')'
 let active='projects'
 if(home&&!home.hidden){active='home';for(const id of ['about','projects','experience','skills','contact'])if($('#'+id).getBoundingClientRect().top<innerHeight*.36)active=id}
 if(scrollY>=h-4)active='contact'
 all('nav a').forEach(a=>{let on=a.hash==='#'+active;a.classList.toggle('on',on);if(on)a.setAttribute('aria-current','location');else a.removeAttribute('aria-current')})
}
window.addEventListener('scroll',scrollState,{passive:true});window.addEventListener('hashchange',route);route();scrollState()
})()