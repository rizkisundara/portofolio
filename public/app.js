const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
let en=false,filter=0
const t=(id,eng)=>en?eng:id
const projects=[
['Catatin',
 'Aplikasi keuangan pribadi untuk mencatat transaksi, memantau saldo beberapa dompet, dan mengatur anggaran bulanan.',
 'A personal finance app that tracks spending, transfers and monthly budgets across multiple wallets.',
 'Next.js · TypeScript · Supabase · PostgreSQL · Vitest · Playwright','https://catatin-henna.vercel.app/',
 'Saya menerapkan idempotency pada proses pencatatan transaksi. Saat koneksi terputus dan aplikasi mengirim ulang request yang sama, sistem hanya memperbarui saldo satu kali. Saya menggunakan Vitest dan Playwright untuk pengujian.',
 'I made transaction writes idempotent so a retry after a network failure cannot debit a wallet twice. I used Vitest for unit tests and Playwright for end-to-end tests.'],
['LAGAKAMI',
 'Platform turnamen voli yang otomatis menyusun bagan pertandingan dan memperbarui posisi tim berdasarkan skor yang dimasukkan panitia.',
 'A volleyball tournament platform that generates brackets and advances winners as organizers enter scores.',
 'Next.js · React · TypeScript · Tailwind CSS · Prisma · PostgreSQL','https://lagakami.vercel.app/',
 'Saya membuat fitur untuk menentukan tim yang langsung lolos ke babak berikutnya (bye). Contohnya, jika ada 14 tim, 12 tim bertanding di babak awal dan dua tim langsung lolos ke perempat final.',
 'I built team registration, scheduling and scoring. My bracket generator handles byes automatically. In a 14-team tournament, for example, two teams advance straight to the quarterfinals.'],
['Banking Operations',
 'Saya menghubungkan aplikasi BNI dengan UiPath Orchestrator agar tim operasional bisa menjalankan proses rutin secara otomatis.',
 'I build transaction monitoring and approval features for BNI and integrate the application with UiPath Orchestrator to automate routine tasks.',
 'C# · ASP.NET Core MVC · REST API · SQL Server · Entity Framework Core · UiPath',null,
 'Untuk fitur monitoring transaksi dan approval, saya mengembangkan frontend dengan ASP.NET Core MVC dan REST API dengan C#. Saya juga menguji perubahan sebelum rilis.',
 'I work on both the ASP.NET Core MVC interface and the REST APIs that serve the operations team. Before each release, I test changes and document how the features work.'],
['Centralized Approval',
 'Tim Trakindo kini bisa meninjau pengajuan dari beberapa aplikasi, mengecek status, dan melihat riwayat approval dengan satu kali login.',
 'Trakindo staff can sign in once to review requests, check their status and see the approval history across multiple applications.',
 'REST API · SQL Server · Authentication · Authorization',null,
 'Saya mengembangkan halaman daftar pengajuan, menulis query SQL Server, dan menghubungkan dashboard dengan aplikasi lain lewat REST API. Saya juga menangani autentikasi dan pembatasan akses berdasarkan peran pengguna.',
 'I built the request list, wrote the SQL Server queries behind it and connected the dashboard to other applications through REST APIs. I also worked on authentication and role-based access.'],
['Health Insurance Claims',
 'Di Syntech, saya ikut mengembangkan sistem pengelolaan polis, data peserta, dan klaim rawat inap maupun rawat jalan.',
 'At Syntech, I helped build a system for managing policies, member records and inpatient and outpatient claims.',
 'C# · .NET Core MVC · SQL Server',null,
 'Saat meninjau klaim, tim bisa membandingkan nilai tagihan dengan manfaat polis untuk melihat porsi biaya yang ditanggung asuransi dan selisih yang harus dibayar peserta. Sistem ini juga mendukung pemrosesan klaim secara batch.',
 'Claims staff can compare a bill against policy benefits to see what the insurer covers and what the member owes. The system also supports batch processing.'],
['Medical Case Management',
 'Saya membangun REST API dengan .NET dan Go untuk mencatat proses perawatan pasien sejak masuk rumah sakit hingga pulang, termasuk hasil asesmen dan tagihan.',
 'I built REST APIs in .NET and Go for patient admissions, assessments, billing and discharge.',
 'C# · .NET Core MVC · Go · REST API · SQL Server',null,
 'Untuk setiap kasus, petugas bisa memeriksa status pasien, menelusuri riwayat penanganan, dan mengakses dokumen pendukung.',
 'The application gives case managers a record of each patient’s care, including case status, activity history and supporting documents.'],
['Healthcare Provider Portal',
 'Saya mengembangkan API dengan Go agar klinik dan rumah sakit mitra Syntech bisa mengecek cakupan asuransi dan mendaftarkan kunjungan pasien.',
 'I built Go APIs that let Syntech’s partner clinics and hospitals check coverage and register patient visits.',
 'Go · REST API',null,
 'Saat pasien datang, petugas bisa melihat layanan yang ditanggung polis sebelum memproses pendaftaran. Portal mengambil data kepesertaan langsung dari sistem asuransi melalui API.',
 'When a patient arrives, staff can see which services the policy covers before completing registration. The portal retrieves membership information through the API.']]
const titlesID=['Catatin','LAGAKAMI','Aplikasi Perbankan BNI','Dashboard Approval Trakindo','Sistem Klaim Asuransi Kesehatan','Manajemen Kasus Medis','Portal Mitra Kesehatan']
const projectTitle=i=>t(titlesID[i],projects[i][0])
const jobs=[
['Feb 2026 – ','Application Developer Jr.','BNI',
 'Saya mengembangkan modul web dan REST API dengan C# dan ASP.NET Core, termasuk integrasi dengan UiPath Orchestrator. Saya juga menangani debugging, pengujian sebelum rilis, dan penyusunan dokumen FSD serta TSD.',
 'I develop web modules and REST APIs in C# and ASP.NET Core, including integrations with UiPath Orchestrator. I also debug issues, test releases and write functional and technical specifications.'],
['Nov 2025 – Jan 2026','Full Stack Developer','PT IForce · Trakindo',
 'Bersama tim IForce, saya mengintegrasikan beberapa aplikasi Trakindo ke satu dashboard approval. Saya menangani frontend, REST API, query SQL Server, serta autentikasi dan hak akses pengguna.',
 'I worked on Trakindo’s centralized approval dashboard across the frontend, REST APIs and SQL Server queries. I also implemented sign-in and access controls.'],
['Apr 2024 – Nov 2025','Full Stack .NET Developer','PT Syntech Mitra Integrasi',
 'Saya mengembangkan aplikasi untuk tim asuransi dan rumah sakit dengan .NET Core MVC. Di sisi backend, saya menulis API dengan .NET dan Go untuk sinkronisasi data pasien dan penagihan. Saya juga membantu tim melakukan deployment dengan Docker dan IIS.',
 'I built .NET Core MVC applications for insurance and healthcare teams. I wrote APIs in .NET and Go to synchronize patient and billing data and helped deploy the applications with Docker and IIS.'],
['Oct 2023 – Jan 2024','.NET Developer Trainee','PT XSIS Mitra Utama',
 'Saya membuat prototipe aplikasi web rumah sakit menggunakan C#, JavaScript, dan SQL Server.',
 'I built a hospital web application using C#, JavaScript and SQL Server.']]
const technologies=[['dotnet','.NET'],['go','Go'],['react','React'],['nextdotjs','Next.js'],['typescript','TypeScript'],['postgresql','PostgreSQL'],['microsoftsqlserver','MSSQL'],['amazonaws','AWS'],['docker','Docker'],['git','Git'],['bitbucket','Bitbucket']]
$('.logos').innerHTML=technologies.map(([x,label],i)=>`<div class="brand-${x}"><img src="${x}.svg" alt="${i<2||i===7?label:''}">${i<2||i===7?'':label}</div>`).join('')
all('[data-en]').forEach(x=>x.dataset.id=x.textContent)
const kind=i=>i<2?t('Proyek pribadi','Personal project'):i===6?t('Portal mitra','Partner portal'):t('Aplikasi internal','Internal application')
function selectCategory(index){filter=index;work();all('#filters button')[index].focus({preventScroll:true})}
function work(){
$('#filters').innerHTML=[t('Semua','All'),t('Pribadi','Personal'),t('Profesional','Professional')].map((x,i)=>`<button aria-pressed="${filter===i}" onclick="selectCategory(${i})">${x}</button>`).join('')
$('#projects').innerHTML=[2,3,0,1,5,6,4].map(i=>[projects[i],i]).map(([p,i])=>filter&&filter!==(i<2?1:2)?'':`<button class="project" onclick="showProject(${i})">${i<2?'<span aria-hidden="true" class="poster '+(i?'sport':'')+'">'+(i?'LAGAKAMI':'catatin.')+'</span>':''}<small>${kind(i)}</small><h3>${projectTitle(i)}</h3><p>${t(p[1],p[2])}</p><span style="display:block;margin-top:15px;font-size:.88rem;font-weight:700">${p[3].split(" · ").slice(0,3).join(" · ")}</span><span class="more">${t('Detail proyek','Project details')}</span></button>`).join('')
}
function showProject(i){
let p=projects[i];$('article').innerHTML=`<small>${kind(i)}</small><h3 id="detail">${projectTitle(i)}</h3><p>${t(p[1],p[2])}</p><p style="margin-top:14px">${t(p[5],p[6])}</p><div class="tech">${p[3]}</div><div class="actions">${p[4]?'<a class="btn" target="_blank" rel="noopener" href="'+p[4]+'">'+t('Coba aplikasi','Try the app')+'</a>':''}${i===0?'<a target="_blank" rel="noopener" href="https://www.youtube.com/shorts/zu1wbPhqa2g">'+t('Tonton demo','Watch demo')+'</a>':''}</div>`;$('dialog').showModal()
}
$('#close').onclick=()=>$('dialog').close()
$('dialog').onclick=e=>{if(e.target===$('dialog')&&!$('dialog').matches(':hover'))$('dialog').close()}
function render(){
$('#lang').setAttribute('aria-label',t('Ganti ke bahasa Inggris','Switch to Indonesian'))
$('#theme').setAttribute('aria-label',t('Mode gelap','Dark mode'))
$('#close').setAttribute('aria-label',t('Tutup','Close'))
document.documentElement.lang=t('id','en');$('#lang').innerHTML=t('<b>ID</b> / EN','ID / <b>EN</b>')
all('[data-en]').forEach(x=>x.textContent=x.dataset[t('id','en')]);work()
let opened=all('details').map(x=>x.open)
$('#jobs').innerHTML=jobs.map((j,i)=>`<details ${(opened[i]??!i)?'open':''}><summary><small>${(en?j[0]:j[0].replace("Oct","Okt"))+(i?'':t('Sekarang','Present'))}</small><b>${j[1]}</b>${i===0?t("Proyek BNI","BNI project"):j[2]}</summary><p>${t(j[3],j[4])}</p></details>`).join('')
$('#stack').innerHTML=[['Backend','C# · ASP.NET Core · Go · Go Fiber · REST API'],['Frontend','React · Next.js · TypeScript · JavaScript · Tailwind CSS · Razor · jQuery'],['Database & ORM','Microsoft SQL Server (MSSQL) · PostgreSQL · Supabase · EF Core · Dapper · Prisma'],['Integration & Automation','API · UiPath Orchestrator · RPA · JWT'],['Cloud, Deployment & Tools','AWS · Docker · IIS · Vercel · Git · Bitbucket · Jira'],['Testing & Documentation','Unit testing · SIT · UAT · Vitest · Playwright · FSD / TSD']].map(([a,b])=>'<div><b>'+a+'</b><p>'+b+'</p></div>').join('')
}
render();$('#lang').onclick=()=>{en=!en;render()}
$('#theme').onclick=()=>{let on=document.documentElement.classList.toggle('dark');$('#theme').setAttribute('aria-pressed',on);$('#theme svg').innerHTML=on?'<circle cx="12" cy="12" r="5"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>':'<path d="M21 13A9 9 0 0 1 11 3a9 9 0 1 0 10 10Z"/>'}
function menu(on){$('#nav').classList.toggle('open',on);$('#menu').setAttribute('aria-expanded',on)}
document.addEventListener('click',e=>menu(!!e.target.closest('#menu')&&!$('#nav').classList.contains('open')))
document.addEventListener('keydown',e=>{if(e.key==='Escape')menu(false)})
function active(){let a=all('nav a').filter(a=>$(a.hash).getBoundingClientRect().top<innerHeight*.35).pop();all('nav a').forEach(x=>x.classList.toggle('active',a===x))}
addEventListener('scroll',active,{passive:true});active()
function clock(){$('time').textContent=new Date().toLocaleTimeString('en-GB',{timeZone:'Asia/Jakarta',hour:'2-digit',minute:'2-digit'})}clock();setInterval(clock,10000)
$('#copy').onclick=async()=>{try{await navigator.clipboard.writeText($('.email a').textContent);$('#copy').textContent=t('Alamat email disalin','Address copied')}catch{let r=document.createRange();r.selectNodeContents($('.email a'));getSelection().removeAllRanges();getSelection().addRange(r);$('#copy').textContent=t('Salin teks yang dipilih','Copy the selected text')}setTimeout(()=>$('#copy').textContent=t('Salin alamat email','Copy address'),2500)}
if(matchMedia('(pointer:fine) and (prefers-reduced-motion:no-preference)').matches){let art=$('.art');art.onpointermove=e=>{let r=art.getBoundingClientRect();art.style.setProperty('--x',(e.clientX-r.left-r.width/2)*.055+'px');art.style.setProperty('--y',(e.clientY-r.top-r.height/2)*.055+'px')};art.onpointerleave=()=>art.removeAttribute('style')}

