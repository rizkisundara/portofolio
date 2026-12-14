const $=s=>document.querySelector(s),all=s=>[...document.querySelectorAll(s)]
let en=false,filter=0
const t=(id,eng)=>en?eng:id
const projects=[
['Catatin',
 'Saya membuat Catatin untuk mencatat pengeluaran dari beberapa dompet dan melihat berapa sisa anggaran bulan ini.',
 'Catatin tracks spending across multiple wallets so you can see how much of your monthly budget is left.',
 'Next.js · TypeScript · Supabase · PostgreSQL · Vitest · Playwright','https://catatin-henna.vercel.app/',
 'Saya juga menambahkan pengecekan untuk mencegah transaksi ganda. Jika koneksi terputus dan aplikasi mengirim ulang transaksi yang sama, saldo hanya berubah sekali.',
 'One detail I had to get right was how Catatin handles retries. If a connection drops and the app resends the same transaction, Catatin records the transaction only once.'],
['LAGAKAMI',
 'Panitia turnamen voli bisa membuka pendaftaran, mengatur jadwal, dan mencatat skor. LAGAKAMI otomatis menyusun bagan pertandingan.',
 'Volleyball teams sign up online. LAGAKAMI draws the bracket, and organizers set match times and enter scores.',
 'Next.js · React · TypeScript · Tailwind CSS · Prisma · PostgreSQL','https://lagakami.vercel.app/',
 'Misalnya, kalau ada 14 tim, dua tim langsung masuk perempat final. Saya membuat fitur yang mengatur pembagian itu dan memindahkan pemenang ke babak berikutnya saat panitia memasukkan skor.',
 'With 14 teams, for example, two go straight to the quarterfinals. I built the logic that handles those byes and advances the winners as organizers enter results.'],
['Banking operations',
 'Tim BNI menggunakan aplikasi ini untuk memantau transaksi dan meninjau pengajuan yang perlu disetujui.',
 'BNI teams use this application to monitor transactions and review requests that need approval.',
 'C# · ASP.NET Core MVC · REST API · SQL Server · Entity Framework Core · UiPath',null,
 'Saya mengerjakan halaman web dan REST API yang menyediakan datanya. Untuk pekerjaan rutin, saya menghubungkan aplikasi dengan UiPath Orchestrator.',
 'I build the web pages and the REST APIs that supply their data. I also connect the application to UiPath Orchestrator to automate recurring tasks.'],
['Centralized Approval Application',
 'Tim Trakindo cukup masuk sekali untuk meninjau pengajuan dari berbagai aplikasi dan melihat siapa saja yang sudah memberi persetujuan.',
 'Trakindo staff can sign in once to review requests from several applications and see who has already approved them.',
 'REST API · SQL Server',null,
 'Di IForce, saya ikut membuat halaman daftar pengajuan, menulis kueri SQL Server, dan mengatur hak akses agar setiap pengguna melihat pengajuan yang sesuai dengan perannya.',
 'At IForce, I helped build the request list, wrote the SQL Server queries behind it and worked on permissions to control which requests each person could see.'],
['Health Care Management System',
 'Saat memeriksa klaim, tim Syntech bisa melihat berapa biaya yang ditanggung asuransi dan berapa yang perlu dibayar peserta.',
 'When reviewing a claim, Syntech staff can see how much the insurer covers and how much the member owes.',
 'C# · .NET Core MVC · SQL Server',null,
 'Saya ikut mengembangkan aplikasi ini di Syntech. Tim juga menggunakannya untuk mengelola polis, memperbarui data peserta, dan memproses beberapa klaim sekaligus.',
 'I worked on this application at Syntech. The team also uses it to manage policies, update member records and process claims in batches.'],
['Case Management Workflow',
 'Petugas bisa mengikuti perkembangan pasien sejak sebelum masuk rumah sakit hingga pulang. Riwayat penanganan dan dokumen pasien tersimpan dalam satu berkas.',
 'Case managers can follow a patient’s care from pre-admission through discharge, with notes and documents together in one case record.',
 'C# · .NET Core MVC · Go · REST API · SQL Server',null,
 'Di Syntech, saya menulis REST API dengan .NET dan Go untuk mencatat penerimaan pasien, hasil asesmen, tagihan, dan kepulangan pasien.',
 'At Syntech, I wrote the .NET and Go APIs for admissions, assessments, billing and discharge.'],
['Web Client Portal',
 'Saat pasien datang berobat, petugas klinik atau rumah sakit bisa mengecek layanan yang ditanggung asuransi sebelum mendaftarkan kunjungan.',
 'Clinic and hospital staff can check which services a patient’s insurance covers before registering the visit.',
 'Go · REST API',null,
 'Untuk kedua fitur ini, saya menulis API dengan Go yang menghubungkan portal mitra Syntech dengan sistem asuransi.',
 'I wrote the Go APIs that let Syntech’s partner clinics and hospitals look up coverage and register patient visits.']]
const titlesID=['Catatin','LAGAKAMI','Operasional perbankan BNI','Persetujuan terpusat di Trakindo','Polis dan klaim asuransi kesehatan','Pemantauan perawatan pasien','Portal klinik dan rumah sakit']
const projectTitle=i=>t(titlesID[i],projects[i][0])
const jobs=[
['Feb 2026 – ','Application Developer Jr.','BNI',
 'Di BNI, saya mengembangkan fitur web dengan C# dan ASP.NET Core. Saya juga menelusuri penyebab gangguan, menguji perbaikan sebelum rilis, dan menulis spesifikasi teknis untuk tim.',
 'I build web features in C# and ASP.NET Core at BNI. I also investigate bugs, test fixes before release and write technical specifications for the team.'],
['Nov 2025 – Jan 2026','Full Stack Developer','PT IForce · Trakindo',
 'Saya ikut menghubungkan beberapa aplikasi Trakindo ke satu sistem persetujuan. Bagian yang saya tangani meliputi proses login, hak akses, dan pengambilan data pengajuan lewat REST API.',
 'I helped bring requests from several Trakindo applications into a single approval system. I worked on sign-in, access permissions and the REST APIs that retrieved requests.'],
['Apr 2024 – Nov 2025','Full Stack .NET Developer','PT Syntech Mitra Integrasi',
 'Di Syntech, saya membuat halaman web dengan .NET Core MVC dan menulis API dengan .NET dan Go. Saya juga mengotomatiskan pertukaran data antarsistem dan membantu tim merilis aplikasi lewat Docker dan IIS.',
 'I built web pages in .NET Core MVC and wrote APIs in .NET and Go for healthcare and insurance teams. I also automated data transfers between systems and helped deploy releases with Docker and IIS.'],
['Oct 2023 – Jan 2024','.NET Developer Trainee','PT XSIS Mitra Utama',
 'Selama pelatihan, saya belajar membuat aplikasi web dengan C# dan JavaScript serta menyimpan dan mengambil data menggunakan SQL Server.',
 'I learned to build web applications with C# and JavaScript and to write queries in SQL Server.']]
const technologies=[['dotnet','.NET'],['go','Go'],['react','React'],['nextdotjs','Next.js'],['typescript','TypeScript'],['postgresql','PostgreSQL'],['microsoftsqlserver','MSSQL'],['amazonaws','AWS'],['docker','Docker'],['git','Git'],['bitbucket','Bitbucket']]
$('.logos').innerHTML=technologies.map(([x,label],i)=>`<div class="brand-${x}"><img src="${x}.svg" alt="${i<2||i===7?label:''}">${i<2||i===7?'':label}</div>`).join('')
all('[data-en]').forEach(x=>x.dataset.id=x.textContent)
const kind=i=>i<2?t('Proyek pribadi','Personal project'):i===6?t('Portal mitra','Partner portal'):t('Aplikasi internal','Internal application')
function selectCategory(index){filter=index;work();all('#filters button')[index].focus({preventScroll:true})}
function work(){
$('#filters').innerHTML=[t('Semua','All'),t('Pribadi','Personal'),t('Pekerjaan','Work')].map((x,i)=>`<button aria-pressed="${filter===i}" onclick="selectCategory(${i})">${x}</button>`).join('')
$('#projects').innerHTML=projects.map((p,i)=>filter&&filter!==(i<2?1:2)?'':`<button class="project" onclick="showProject(${i})">${i<2?'<span aria-hidden="true" class="poster '+(i?'sport':'')+'">'+(i?'LAGAKAMI':'catatin.')+'</span>':''}<small>${kind(i)}</small><h3>${projectTitle(i)}</h3><p>${t(p[1],p[2])}</p><span class="more">${t('Lihat detail','Project details')}</span></button>`).join('')
}
function showProject(i){
let p=projects[i];$('article').innerHTML=`<small>${kind(i)}</small><h3 id="detail">${projectTitle(i)}</h3><p>${t(p[1],p[2])}</p><p style="margin-top:14px">${t(p[5],p[6])}</p><div class="tech">${p[3]}</div><div class="actions">${p[4]?'<a class="btn" target="_blank" rel="noopener" href="'+p[4]+'">'+t('Coba aplikasi','Try the app')+'</a>':''}${i===0?'<a target="_blank" rel="noopener" href="https://www.youtube.com/shorts/zu1wbPhqa2g">'+t('Lihat cara kerja','Watch demo')+'</a>':''}</div>`;$('dialog').showModal()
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
$('#jobs').innerHTML=jobs.map((j,i)=>`<details ${(opened[i]??!i)?'open':''}><summary><small>${(en?j[0]:j[0].replace("Oct","Okt"))+(i?'':t('Sekarang','Present'))}</small><b>${j[1]}</b>${i===0?t("BNI (penugasan proyek)","BNI · Project assignment"):j[2]}</summary><p>${t(j[3],j[4])}</p></details>`).join('')
$('#stack').innerHTML=[['Backend','C# · ASP.NET Core · Go · Go Fiber · REST API'],['Frontend','React · Next.js · TypeScript · JavaScript · Tailwind CSS · Razor · jQuery'],[t('Basis data dan ORM','Databases and data access'),'Microsoft SQL Server (MSSQL) · PostgreSQL · Supabase · EF Core · Dapper · Prisma'],[t('Integrasi dan otomasi','Integration and automation'),'API · UiPath Orchestrator · RPA · JWT'],[t('Infrastruktur dan alat kerja','Infrastructure and collaboration'),'AWS · Docker · IIS · Vercel · Git · Bitbucket · Jira'],[t('Pengujian dan dokumentasi','Testing and documentation'),'Unit testing · SIT · UAT · Vitest · Playwright · FSD / TSD']].map(([a,b])=>'<div><b>'+a+'</b><p>'+b+'</p></div>').join('')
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

