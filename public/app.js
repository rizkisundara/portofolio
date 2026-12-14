const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
let en=false,filter=0
const t=(id,eng)=>en?eng:id
const projects=[
['Catatin','Catat pengeluaran, pindahkan uang antar­dompet, dan cek sisa anggaran dalam rupiah.','Track spending in rupiah, transfer money between wallets, and check remaining budgets.','Next.js · React · TypeScript · Tailwind CSS · Supabase','https://catatin-henna.vercel.app/','Saya merancang alur pencatatan agar saldo setiap dompet dan riwayat transaksi bisa ditinjau bersama.','I designed the tracking flow so wallet balances and transaction history can be reviewed together.'],
['LAGAKAMI','Kelola turnamen voli dari pendaftaran tim sampai skor final.','Run a volleyball tournament from team registration to the final score.','Next.js · React · TypeScript · Tailwind CSS · Prisma','https://lagakami.vercel.app/','Saya membangun fitur untuk menyusun bagan, mengatur jadwal, dan mencatat hasil pertandingan.','I built features for tournament brackets, match schedules, and results.'],
['Enterprise Banking Application','Modul operasional dan otomasi proses perbankan di BNI.','Banking operations and workflow automation at BNI.','C# · ASP.NET Core MVC · REST API · SQL Server · Entity Framework Core · UiPath',null,'Saya mengembangkan antarmuka dan API, menghubungkan aplikasi ke UiPath Orchestrator, serta menguji rilis.','I develop interfaces and APIs, integrate UiPath Orchestrator, and test releases.'],
['Centralized Approval Application','Satu ruang kerja untuk meninjau pengajuan dari berbagai aplikasi Trakindo.','A single workspace for reviewing requests from multiple Trakindo applications.','REST API · SQL Server · System integration',null,'Di PT IForce saya menulis endpoint dan kueri, serta menangani integrasi, autentikasi, dan hak akses.','At PT IForce I wrote endpoints and queries and worked on integrations, authentication, and permissions.'],
['Health Care Management System','Sistem pengelolaan polis, peserta, dan klaim asuransi kesehatan.','A system for managing health insurance policies, members, and claims.','.NET Core MVC · C# · SQL Server',null,'Di PT Syntech Mitra Integrasi saya mengembangkan aplikasi web untuk operasional asuransi kesehatan.','At PT Syntech Mitra Integrasi I developed web features for health insurance operations.'],
['Case Management Workflow','Pemantauan kasus pasien dari praadmisi hingga pasien pulang.','Tracking patient cases from pre-admission through discharge.','.NET Core MVC · C# · Go · REST API · SQL Server',null,'Di PT Syntech Mitra Integrasi saya mengembangkan alur kerja untuk tim yang menangani kasus pasien.','At PT Syntech Mitra Integrasi I developed workflows for medical case managers.'],
['Web Client Portal','Portal klinik dan rumah sakit mitra Syntech untuk memeriksa manfaat asuransi.','A portal for Syntech partner clinics and hospitals to check insurance benefits.','Go · API',null,'Saya mengembangkan API dalam Go untuk pengecekan peserta dan pendaftaran kunjungan.','I developed Go APIs for member checks and visit registration.']]
const jobs=[
['Feb 2026 — ','Application Developer Jr.','BNI','Saya membangun modul web dan REST API, mengintegrasikan UiPath, menelusuri bug, serta mendokumentasikan spesifikasi fungsional dan teknis.','I build web modules and REST APIs, integrate UiPath, investigate defects, and document functional and technical specifications.'],
['Nov 2025 — Jan 2026','Full Stack Developer','PT IForce · Trakindo','Saya mengembangkan sistem persetujuan terpusat, dari kueri SQL hingga pengaturan akses pengguna.','I built a centralized approval system, from SQL queries to user permissions.'],
['Apr 2024 — Nov 2025','Full Stack .NET Developer','PT Syntech Mitra Integrasi','Saya membuat antarmuka .NET, API Go dan .NET, serta integrasi data untuk layanan kesehatan dan penagihan. Saya juga membantu rilis melalui Docker dan IIS.','I built .NET interfaces, Go and .NET APIs, and data integrations for healthcare and billing. I supported releases with Docker and IIS.'],
['Oct 2023 — Jan 2024','.NET Developer Trainee','PT XSIS Mitra Utama','Saya mempelajari C#, SQL Server, dan JavaScript dengan membangun aplikasi layanan kesehatan.','I learned C#, SQL Server, and JavaScript by building a healthcare application.']]
const technologies=[['dotnet','.NET'],['go','Go'],['react','React'],['nextdotjs','Next.js'],['typescript','TypeScript'],['postgresql','PostgreSQL'],['microsoftsqlserver','MSSQL'],['amazonaws','AWS'],['docker','Docker'],['git','Git'],['bitbucket','Bitbucket']]
$('.logos').innerHTML=technologies.map(([x,label],i)=>`<div class="brand-${x}"><img src="${x}.svg" alt="${i<2||i===7?label:''}">${i<2||i===7?'':label}</div>`).join('')
all('[data-en]').forEach(x=>x.dataset.id=x.textContent)
const kind=i=>i<2||i===7?t('Pribadi','Personal'):t('Profesional · Internal','Professional · Internal')
function work(){
$('#filters').innerHTML=[t('Semua','All'),t('Pribadi','Personal'),t('Profesional','Professional')].map((x,i)=>`<button aria-pressed="${filter===i}" onclick="filter=${i};work();this.blur();all('#filters button')[filter].focus({preventScroll:true})">${x}</button>`).join('')
$('#projects').innerHTML=projects.map((p,i)=>filter&&filter!==(i<2||i===7?1:2)?'':`<button class="project" onclick="showProject(${i})">${i<2||i===7?'<span aria-hidden="true" class="poster '+(i?'sport':'')+'">'+(i?'LAGAKAMI':'catatin.')+'</span>':''}<small>${kind(i)}</small><h3>${p[0]}</h3><p>${t(p[1],p[2])}</p><span class="more">${t('Lihat detail','Project details')}</span></button>`).join('')
}
function showProject(i){
let p=projects[i];$('article').innerHTML=`<small>${kind(i)}</small><h3 id="detail">${p[0]}</h3><p>${t(p[1],p[2])} ${t(p[5],p[6])}</p><div class="tech">${p[3]}</div><div class="actions">${p[4]?'<a class="btn" target="_blank" rel="noopener" href="'+p[4]+'">'+t('Buka demo','Live demo')+'</a>':''}${i===0?'<a target="_blank" rel="noopener" href="https://www.youtube.com/shorts/zu1wbPhqa2g">'+t('Tonton video','Watch video')+'</a>':''}</div>`;$('dialog').showModal()
}
$('#close').onclick=()=>$('dialog').close()
$('dialog').onclick=e=>{if(e.target===$('dialog')&&!$('dialog').matches(':hover'))$('dialog').close()}
function render(){
document.documentElement.lang=t('id','en');$('#lang').innerHTML=t('<b>ID</b> / EN','ID / <b>EN</b>')
all('[data-en]').forEach(x=>x.textContent=x.dataset[t('id','en')]);work()
let opened=all('details').map(x=>x.open)
$('#jobs').innerHTML=jobs.map((j,i)=>`<details ${(opened[i]??!i)?'open':''}><summary><small>${j[0]+(i?'':t('Sekarang','Present'))}</small><b>${j[1]}</b>${j[2]}</summary><p>${t(j[3],j[4])}</p></details>`).join('')
$('#stack').innerHTML=[['Backend','C# · ASP.NET Core · Go · Go Fiber · REST API'],['Frontend','React · Next.js · TypeScript · JavaScript · Tailwind CSS · Razor · jQuery'],['Data','Microsoft SQL Server (MSSQL) · PostgreSQL · Supabase · EF Core · Dapper · Prisma'],[t('Integrasi dan otomasi','Integration and automation'),'API · UiPath Orchestrator · RPA · JWT'],['DevOps','AWS · Docker · IIS · Vercel · Git · Bitbucket · Jira'],[t('Pengujian dan dokumentasi','Testing and documentation'),'Unit testing · SIT · UAT · Vitest · Playwright · FSD / TSD']].map(([a,b])=>'<div><b>'+a+'</b><p>'+b+'</p></div>').join('')
}
render();$('#lang').onclick=()=>{en=!en;render()}
$('#theme').onclick=()=>{let on=document.documentElement.classList.toggle('dark');$('#theme').setAttribute('aria-pressed',on);$('#theme svg').innerHTML=on?'<circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>':'<path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>'}
function menu(on){$('#nav').classList.toggle('open',on);$('#menu').setAttribute('aria-expanded',on)}
document.addEventListener('click',e=>menu(!!e.target.closest('#menu')&&!$('#nav').classList.contains('open')))
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
function active(){let a=all('nav a').filter(a=>$(a.hash).getBoundingClientRect().top<innerHeight*.35).pop();all('nav a').forEach(x=>x.classList.toggle('active',a===x))}
addEventListener('scroll',active,{passive:true});active()
function clock(){$('time').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit'})}clock();setInterval(clock,10000)
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('.email a').textContent);$('#copy').textContent=t('Tersalin!','Copied!')}catch{let r=document.createRange();r.selectNodeContents($('.email a'));getSelection().removeAllRanges();getSelection().addRange(r);$('#copy').textContent=t('Pilih Salin','Select Copy')}setTimeout(()=>$('#copy').textContent=t('Salin email','Copy email'),2500)}
if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){let art=$('.art');art.onpointermove=e=>{let r=art.getBoundingClientRect();art.style.setProperty('--x',(e.clientX-r.left-r.width/2)*.055+'px');art.style.setProperty('--y',(e.clientY-r.top-r.height/2)*.055+'px')};art.onpointerleave=()=>art.removeAttribute('style')}

