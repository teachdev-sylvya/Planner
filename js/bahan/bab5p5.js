/* IPA 9 · BAB 5 · Pertemuan 5 (3 JP): energi dan laju reaksi */
(function(){
const B=window.BAHAN,{t,r,slide,nada:N}=B;const TAG='BAB 5 · PERTEMUAN 5';
const H={f:'H',b:1},K={al:'k'};const d=[];

d.push(slide('lilac','Sampul','',[
  r(.95,1.25,3.3,.5,'E9DEFA',null,{rd:.25}),t(.95,1.25,3.3,.5,TAG,15,{f:'H',c:'5A3D9C'}),
  t(.95,2,6.2,2.5,'Energi dan Laju Reaksi',52,{lh:1.08,va:'a',...H,...K}),
  t(.95,4.55,6,.8,'IPA Kelas IX\nSMP Negeri 5 Tangerang',18,{c:'6C5F80',...K}),
  ...[['🔥','Eksotermik','melepaskan panas','pink'],['🧊','Endotermik','menyerap panas','biru'],['⏱️','Laju reaksi','cepat atau lambat?','mint']].flatMap(([e,a,b,c],i)=>{const n=N[c],y=.95+i*1.92;return [r(7.6,y,4.8,1.76,n.m,n.l,{rd:.25}),t(7.75,y,1.5,1.76,e,48),t(9.3,y+.3,3,.6,a,25,{c:n.k,...H,...K}),t(9.3,y+.92,3,.45,b,18,K)]})],
 {judul:'Energi dan Laju Reaksi',catatan:'SIAPKAN: 2 tube tablet effervescent isi 10 per kelas (patungan siswa), air es, air suhu ruang, air hangat, gelas bening, dan stopwatch. Takaran lengkap ada di kunci LKPD Pertemuan 5.'}));

const tj=[['Membedakan reaksi eksotermik dan endotermik','pink'],['Menjelaskan empat faktor yang memengaruhi laju reaksi','biru'],['Merancang dan melakukan percobaan laju reaksi','mint']];
const al=[['Pembuka',8,'pink'],['Energi reaksi',17,'peach'],['Laju reaksi',20,'biru'],['Merancang',15,'lilac'],['Percobaan',25,'mint'],['Olah data',12,'biru'],['Penutup',8,'pink']];let gx=.8;
d.push(slide('mint',TAG,'Setelah pelajaran ini, kalian bisa …',[
  ...tj.flatMap(([x,c],i)=>{const n=N[c],y=1.9+i*1.05;return [r(.8,y,11.7,.88,n.m,n.l),{k:'o',x:1,y:y+.14,w:.6,h:.6,f:n.bg,l:n.l},t(1,y+.14,.6,.6,String(i+1),20,{c:n.k,...H}),t(1.85,y,10.4,.88,x,24,{b:1,...K})]}),
  t(.8,5.15,11.7,.4,'Alur 3 JP (105 menit)',16,{f:'H',c:'1F6B4F',...K}),
  ...al.flatMap(([a,m,c])=>{const w=11.7*m/105,n=N[c];const e=[r(gx,5.62,w-.06,.95,n.bg,n.l,{rd:.12}),t(gx+.02,5.66,w-.1,.87,[[a+'\n',{b:1}],m+' mnt'],m<10?12:14,{c:n.k})];gx+=w;return e})],
 {catatan:'Merancang percobaan jangan dilewati, karena laporannya dipresentasikan di Pertemuan 6.'}));

const ar=[['🧊','Air es','biru'],['💧','Air suhu ruang','mint'],['♨️','Air hangat','peach']];
d.push(slide('pink',TAG,'Tablet mana yang habis lebih dulu?',[
  ...ar.flatMap(([e,a,c],i)=>{const n=N[c],x=.8+i*3.98;return [r(x,1.95,3.74,3,n.m,n.l),t(x,2.15,3.74,1.4,e,64),t(x,3.8,3.74,.8,a,25,{c:n.k,...H})]}),
  r(.8,5.2,11.7,1.55,'FFFFFF','F3A9BE'),t(1.1,5.2,11.1,1.55,[['Tablet effervescent dimasukkan ke tiga gelas air.\n',{b:1,c:'A83458'}],'Urutkan dari yang paling cepat habis. Mengapa menurut kalian begitu?'],22,{lh:1.35,...K})],
 {catatan:'Catat tebakan siswa di papan. Jawabannya ditemukan sendiri lewat percobaan. Tablet effervescent berisi asam sitrat dan natrium bikarbonat; keduanya bereaksi saat terkena air dan menghasilkan gas karbon dioksida.'}));

const ko=(x,c,e,jd,arti,isi,cth,s)=>{const n=N[c],q=s?{s}:{};return [r(x,1.9,5.72,3.85,n.m,n.l,{rd:.25,...q}),t(x+4.2,2.05,1.3,1.1,e,50,q),t(x+.35,2.05,3.8,.6,jd,27,{c:n.k,...q,...H,...K}),t(x+.35,2.65,3.8,.45,arti,18,{c:'6C5F80',...q,...K}),t(x+.35,3.25,5.05,1.05,isi,21,{va:'a',lh:1.25,...q,...K}),r(x+.35,4.4,5.02,1.15,'FFFFFF',n.l,q),t(x+.45,4.4,4.82,1.15,cth,19,{b:1,...q})]};
d.push(slide('peach',TAG,'Reaksi bisa terasa panas atau dingin',[
  ...ko(.8,'pink','🔥','Eksotermik','ekso = keluar','Energi dilepaskan ke sekitarnya. Suhu di sekitar naik.','Pembakaran, respirasi, netralisasi',0),
  ...ko(6.78,'biru','🧊','Endotermik','endo = ke dalam','Energi diserap dari sekitarnya. Suhu di sekitar turun.','Fotosintesis, cuka + soda kue',1),
  t(.8,5.95,11.7,.85,'Energi juga bisa keluar sebagai cahaya atau bunyi, misalnya pada kembang api.',20,{s:1})],
 {catatan:'Buku siswa hlm. 132 memberi contoh kompres dingin instan (amonium nitrat + air). Peristiwa itu lebih tepat disebut pelarutan yang menyerap panas, bukan reaksi kimia, tetapi cocok untuk menjelaskan arti endotermik.'}));

const ig=[['🧼','Busa ajaib','gelasnya hangat',1],['🎈','Cuka + soda kue','botolnya dingin',0],['🕯️','Lilin menyala','panas dan terang',1],['💊','Asam + basa','suhunya naik',1],['🌿','Fotosintesis','butuh energi cahaya',0],['🏃','Respirasi sel','tubuh tetap hangat',1]];
d.push(slide('mint',TAG,'Eksotermik atau endotermik?',ig.flatMap(([e,a,b,k],i)=>{const x=.8+(i%3)*3.98,y=1.9+Math.floor(i/3)*2.5,n=N[k?'pink':'biru'],q={s:i+1};return [r(x,y,3.74,2.3,'FFFFFF','8CCFB3'),t(x+.12,y+.12,1.1,1.2,e,38),t(x+1.2,y+.18,2.45,.55,a,20,{...H,...K}),t(x+1.2,y+.72,2.45,.55,b,17,{c:'6C5F80',...K}),r(x+.3,y+1.5,3.14,.6,n.bg,n.l,{rd:.2,...q}),t(x+.3,y+1.5,3.14,.6,k?'Eksotermik':'Endotermik',19,{b:1,c:n.k,...q})]}),
 {dua:1,catatan:'Tiga gambar pertama adalah percobaan Pertemuan 2; minta siswa membuka LKPD lamanya. Buku siswa hlm. 131 menulis bahwa pos 6 (cuka + soda kue) terasa hangat. Sebenarnya reaksi itu menyerap panas sehingga terasa dingin, sesuai buku guru hlm. 149 yang memakainya sebagai contoh endotermik.'}));

d.push(slide('biru',TAG,'Di mana letak energinya?',[
  r(.8,1.9,11.7,2.1,N.pink.m,N.pink.l),t(1.05,2.02,11,.5,'Respirasi: energi dihasilkan, jadi ditulis di kanan',19,{c:N.pink.k,...H,...K}),
  r(1.05,2.65,11.2,1.15,'FFFFFF',N.pink.l,{rd:.14}),t(1.25,2.65,10.8,1.15,['C₆H₁₂O₆ + 6O₂ → 6CO₂ + 6H₂O + ',['energi',{c:'C2410C'}]],28,{s:1,...H}),
  r(.8,4.25,11.7,2.1,N.biru.m,N.biru.l),t(1.05,4.37,11,.5,'Fotosintesis: energi dibutuhkan, jadi ditulis di kiri',19,{c:N.biru.k,...H,...K}),
  r(1.05,5.0,11.2,1.15,'FFFFFF',N.biru.l,{rd:.14}),t(1.25,5.0,10.8,1.15,['6CO₂ + 6H₂O + ',['energi',{c:'C2410C'}],' → C₆H₁₂O₆ + 6O₂'],28,{s:2,...H})],
 {dua:1,catatan:'Dua reaksi ini saling berkebalikan. Tanyakan: "Apa yang terjadi pada hewan dan manusia kalau tidak ada fotosintesis?"'}));

const lj=[['🎆','Kembang api','sekejap','pink'],['🔥','Kayu terbakar','menit','peach'],['🍎','Apel jadi cokelat','menit sampai jam','mint'],['🔩','Besi berkarat','hari sampai tahun','biru']];
d.push(slide('biru',TAG,'Ada reaksi yang cepat, ada yang lambat',[
  ...lj.flatMap(([e,a,b,c],i)=>{const n=N[c],x=.8+i*2.97;return [r(x,1.9,2.8,2.6,n.m,n.l),t(x,2,2.8,1.1,e,48),t(x+.05,3.12,2.7,.55,a,20,{c:n.k,...H}),t(x+.05,3.67,2.7,.55,b,18)]}),
  {k:'r',x:.8,y:4.76,w:11.4,h:.1,f:'9CC8E8',rd:0},{k:'a',x:12.05,y:4.62,w:.45,h:.38,c:'9CC8E8'},t(.8,4.98,3,.4,'cepat',17,{c:'1D5F8C',...H,...K}),t(9.5,4.98,3,.4,'lambat',17,{c:'1D5F8C',al:'r',...H}),
  r(.8,5.5,11.7,1.3,'DCEDF8',null,{s:1}),t(1.1,5.5,11.1,1.3,[['Laju reaksi',{b:1,c:'1D5F8C'}],' adalah perubahan jumlah pereaksi atau produk dalam selang waktu tertentu.'],23,{s:1,...K})],
 {catatan:'Tanyakan manfaatnya: kapan kita ingin reaksi dipercepat (memasak, industri pupuk) dan kapan diperlambat (pembusukan makanan, karat)?'}));

const tb=[['1','Partikel bertemu','Pereaksi harus saling bersentuhan.','pink'],['2','Bertumbukan','Makin sering bertumbukan, makin cepat reaksinya.','peach'],['3','Energinya cukup','Harus mencapai energi aktivasi (Ea).','mint']];
d.push(slide('lilac',TAG,'Kapan sebuah reaksi bisa terjadi?',[
  ...tb.flatMap(([a,b,c,w],i)=>{const n=N[w],x=.8+i*4.1,q=i?{s:i}:{};return [r(x,1.95,3.5,2.95,n.m,n.l,q),{k:'o',x:x+1.4,y:2.1,w:.7,h:.7,f:n.bg,l:n.l,...q},t(x+1.4,2.1,.7,.7,a,22,{c:n.k,...q,...H}),t(x+.1,2.9,3.3,.55,b,22,{c:n.k,...q,...H}),t(x+.25,3.5,3,1.25,c,19,{va:'a',lh:1.25,...q})].concat(i<2?[{k:'a',x:x+3.56,y:3.2,w:.48,h:.4,c:'C9B3EE',s:i+1}]:[])}),
  r(.8,5.2,11.7,1.55,'F6F0FD','C9B3EE',{s:3}),t(1.1,5.2,11.1,1.55,[['Energi aktivasi',{b:1,c:'5A3D9C'}],' adalah energi paling kecil yang diperlukan agar reaksi dimulai. Contohnya, kertas tidak terbakar sendiri; perlu dinyalakan dulu.'],21,{lh:1.3,s:3,...K})],
 {catatan:'Analogi dari buku siswa hlm. 136: dua mobil yang melaju cepat menimbulkan tabrakan yang jauh lebih hebat daripada yang berjalan pelan.'}));

const fk=[['🌡️','Suhu','Partikel bergerak lebih cepat, tumbukan lebih sering dan kuat.','pink'],['🧃','Konsentrasi','Partikelnya lebih banyak, jadi lebih sering bertumbukan.','peach'],['🪵','Luas permukaan','Potongan kecil punya lebih banyak bidang sentuh.','mint'],['🔑','Katalis','Membuka jalan dengan energi aktivasi lebih rendah.','biru']];
d.push(slide('peach',TAG,'Empat faktor yang mempercepat reaksi',fk.flatMap(([e,a,b,c],i)=>{const n=N[c],x=.8+i*2.97,q={s:i+1};return [r(x,1.95,2.8,4,n.m,n.l),t(x,2.1,2.8,1.15,e,48),t(x+.05,3.25,2.7,.55,a,21,{c:n.k,...H}),r(x+.15,3.9,2.5,1.9,'FFFFFF',n.l,{rd:.14,...q}),t(x+.22,3.9,2.36,1.9,b,17,{lh:1.25,...q})]}).concat([t(.8,6.1,11.7,.75,[['Katalis',{b:1,c:'94500F'}],' mempercepat reaksi dan diperoleh kembali di akhir reaksi.'],21,{s:4})]),
 {dua:1,catatan:'Suhu, konsentrasi, dan luas permukaan: makin besar, makin cepat. Contoh katalis yang sudah dilihat siswa: enzim di dalam ragi pada percobaan busa ajaib. Enzim pencernaan juga katalis.'}));

const cf=[['🧊','Ikan disimpan di kulkas agar tidak cepat busuk','Suhu'],['🪓','Kayu dibelah kecil agar cepat terbakar','Luas permukaan'],['🧼','Ragi membuat hidrogen peroksida cepat berbusa','Katalis'],['🍲','Daging lebih cepat empuk di panci presto','Suhu'],['🍚','Enzim di air liur mencerna nasi','Katalis'],['🥫','Cuka pekat bereaksi lebih cepat daripada cuka encer','Konsentrasi']];
d.push(slide('pink',TAG,'Faktor apa yang bekerja?',cf.flatMap(([e,a,b],i)=>{const x=.8+(i%3)*3.98,y=1.9+Math.floor(i/3)*2.5,q={s:i+1};return [r(x,y,3.74,2.3,'FEF2F5','F3A9BE'),t(x+.1,y+.1,1,1.35,e,36),t(x+1.12,y+.1,2.5,1.35,a,18,{b:1,...K}),r(x+.3,y+1.55,3.14,.58,'D6F2E7','8CCFB3',{rd:.2,...q}),t(x+.3,y+1.55,3.14,.58,b,19,{b:1,c:'1F6B4F',...q})]}),
 {dua:1,catatan:'Panci presto: tekanan tinggi membuat air mendidih di atas 100°C, sehingga makanan matang pada suhu yang lebih tinggi. Suhu dingin di kulkas memperlambat pembusukan, bukan menghentikannya.'}));

const vr=[['Yang diubah (variabel bebas)','Suhu air: es, suhu ruang, hangat','Bentuk tablet: utuh, dipotong 4, serbuk'],['Yang diukur (variabel terikat)','Waktu sampai tablet habis','Waktu sampai tablet habis'],['Yang dibuat sama (kontrol)','Jumlah air, jumlah dan bentuk tablet','Jumlah air, suhu air, jumlah tablet']];
d.push(slide('lilac','AKTIVITAS 5.9 · AYO RANCANG · BUKU SISWA HLM. 134','Rancang percobaan kalian',[
  r(3.7,1.8,4.35,.75,N.pink.bg,N.pink.l,{rd:.15}),t(3.7,1.8,4.35,.75,'Kelompok 1, 2, 3: suhu',20,{c:N.pink.k,...H}),r(8.15,1.8,4.35,.75,N.mint.bg,N.mint.l,{rd:.15}),t(8.15,1.8,4.35,.75,'Kelompok 4, 5, 6: bentuk',20,{c:N.mint.k,...H}),
  ...vr.flatMap(([a,b,c],i)=>{const y=2.68+i*1.07,q={s:i+1};return [t(.85,y,2.75,.95,a,17,{c:'5A3D9C',...H,...K}),r(3.7,y,4.35,.95,'FFFFFF',N.pink.l,{rd:.14,lw:1.5}),t(3.8,y,4.15,.95,b,18,{b:1,...q}),r(8.15,y,4.35,.95,'FFFFFF',N.mint.l,{rd:.14,lw:1.5}),t(8.25,y,4.15,.95,c,18,{b:1,...q})]}),
  r(.8,5.98,11.7,.85,'E9DEFA',null),t(1.05,5.98,11.2,.85,[['Tulis hipotesis: ',{b:1,c:'5A3D9C'}],'"Jika …, maka tablet lebih cepat habis, karena …"'],20)],
 {dua:1,catatan:'Biarkan siswa mengisi variabelnya dulu di LKPD, baru dibuka. Buku memakai kapur tulis dan cuka. Di sini diganti tablet effervescent karena banyak kapur tulis sekarang dibuat dari gips yang tidak bereaksi dengan cuka.'}));

const P5=N.mint;
d.push(slide('mint','AKTIVITAS 5.9 · PERCOBAAN · 25 MENIT','Lakukan dan catat waktunya',[
  r(.8,1.9,3.9,3.6,P5.m,P5.l,{rd:.25}),t(1.05,2.02,3.4,.5,'Alat dan bahan',19,{c:P5.k,...H,...K}),t(1.05,2.6,3.5,2.8,['3 tablet effervescent','3 gelas bening','Air sesuai rancangan','Stopwatch','Sendok dan tisu'].map(x=>'• '+x).join('\n'),18,{va:'a',lh:1.35,...K}),
  ...['Bagi dua tiap tablet. Satu kali uji memakai setengah tablet.','Isi gelas dengan 100 mL air sesuai rancangan.','Masukkan tablet, mulai stopwatch. Jangan diaduk.','Hentikan saat tablet habis. Ulangi sekali lagi.'].flatMap((x,i)=>{const y=1.9+i*.92;return [r(4.95,y,7.55,.84,'FFFFFF',P5.l,{rd:.16}),{k:'o',x:5.1,y:y+.15,w:.54,h:.54,f:P5.bg,l:P5.l},t(5.1,y+.15,.54,.54,String(i+1),18,{c:P5.k,...H}),t(5.85,y,6.5,.84,x,19,{b:1,...K})]}),
  r(.8,5.72,11.7,1.1,P5.bg,P5.l),t(1.05,5.72,11.2,1.1,[['Aman: ',{b:1,c:P5.k}],'gelas jangan ditutup, larutan jangan diminum, dan air hangatnya dibagikan guru.'],20,K)],
 {catatan:'Tiap kelompok menguji 3 perlakuan x 2 ulangan = 6 kali, masing-masing setengah tablet. Buku guru menyarankan 3 ulangan kalau tabletnya cukup. Air hangat sekitar 40–50°C saja, jangan air mendidih. Jangan pernah mereaksikan tablet di botol tertutup karena gasnya bisa membuat botol meletus. Tangan harus kering saat memegang tablet. "Habis" berarti tidak ada lagi potongan tablet yang terlihat, walaupun airnya masih bergelembung.'}));

d.push(slide('biru','AKTIVITAS 5.9 · OLAH DATA','Dari angka menjadi kesimpulan',[
  r(.8,1.9,5.72,2.35,'EFF7FC','9CC8E8'),t(1.05,2,5.2,.5,'1. Hitung rata-ratanya',21,{c:'1D5F8C',...H,...K}),t(1.05,2.55,5.2,1.6,'Ulangan 1: 40 detik\nUlangan 2: 44 detik\n(40 + 44) : 2 = 42 detik',20,{b:1,va:'a',lh:1.3,...K}),
  r(.8,4.45,5.72,2.35,'EFF7FC','9CC8E8'),t(1.05,4.55,5.2,.5,'2. Baca grafiknya',21,{c:'1D5F8C',...H,...K}),t(1.05,5.1,5.2,1.6,'Batang paling pendek berarti waktunya paling singkat, jadi reaksinya paling cepat.',20,{b:1,va:'a',lh:1.3,...K}),
  r(6.78,1.9,5.72,4.9,'FFFFFF','9CC8E8'),t(6.9,2,5.5,.45,'Contoh grafik (bukan hasil sebenarnya)',16,{c:'6C5F80'}),
  {k:'r',x:7.7,y:2.6,w:.03,h:3.25,f:'6C5F80',rd:0},{k:'r',x:7.7,y:5.85,w:4.5,h:.03,f:'6C5F80',rd:0},
  ...[['A',90,'pink'],['B',60,'peach'],['C',42,'mint']].flatMap(([a,v,c],i)=>{const h=v/30,x=8.1+i*1.4;return [{k:'r',x,y:5.85-h,w:.95,h,f:N[c].l,rd:0},t(x-.2,5.85-h-.42,1.35,.4,v+' dtk',15,{b:1}),t(x-.2,5.92,1.35,.4,a,18,H)]}),
  t(6.85,3.6,.85,.9,'Waktu (detik)',13,{c:'6C5F80'}),t(7.7,6.32,4.5,.4,'Perlakuan',14,{c:'6C5F80'})],
 {catatan:'Angka di slide hanya contoh cara menghitung. Siswa memakai datanya sendiri. Kalau dua ulangan berbeda jauh, minta mereka mencari penyebabnya, misalnya jumlah air atau ukuran potongan yang tidak sama.'}));

const hk=(x,c,jd,L,ket)=>{const n=N[c];return [r(x,1.9,5.72,4.85,n.m,n.l,{rd:.25}),t(x+.2,2,5.32,.6,jd,24,{c:n.k,...H})].concat(...L.map((a,i)=>[r(x+.3,2.75+i*.78,5.12,.68,'FFFFFF',n.l,{rd:.14,s:1}),t(x+.45,2.75+i*.78,3,.68,a[0],20,{b:1,s:1,...K}),t(x+3.1,2.75+i*.78,2.2,.68,a[1],18,{c:n.k,b:1,al:'r',s:1})]),[t(x+.35,5.15,5.02,1.5,ket,20,{lh:1.3,s:2})])};
d.push(slide('peach','AKTIVITAS 5.9 · HASIL','Pola apa yang kalian temukan?',[
  ...hk(.8,'pink','Suhu air',[['🧊 Air es','paling lambat'],['💧 Suhu ruang','sedang'],['♨️ Air hangat','paling cepat']],'Di air hangat, partikel bergerak lebih cepat sehingga lebih sering bertumbukan.'),
  ...hk(6.78,'mint','Bentuk tablet',[['⚪ Utuh','paling lambat'],['🧩 Dipotong 4','sedang'],['🌫️ Serbuk','paling cepat']],'Serbuk punya lebih banyak permukaan yang bersentuhan dengan air.')],
 {dua:1,catatan:'Minta satu kelompok suhu dan satu kelompok bentuk melaporkan rata-ratanya sebelum jawaban dibuka. Kalau serbuk mengapung dan menggumpal, waktunya bisa lebih lama dari dugaan; jadikan bahan diskusi. Waktu tiap merek tablet berbeda, yang dibandingkan adalah urutannya.'}));

const kuis=(judul,soal,opsi,jawab,bahas)=>({t:'kuis',baru:TAG,judul,soal,opsi,jawab,bahas});
d.push(kuis('Kuis kilat 1','Gelas terasa dingin saat dua zat bereaksi. Reaksi ini disebut …',['Eksotermik','Pembakaran','Endotermik','Katalis'],2,'Reaksi endotermik menyerap panas dari sekitarnya.'));
d.push(kuis('Kuis kilat 2','Mengapa tablet yang digerus lebih cepat habis?',['Suhunya naik','Luas permukaannya lebih besar','Massanya bertambah','Ada katalis'],1,'Makin banyak permukaan yang bersentuhan dengan air, makin sering terjadi tumbukan.'));
d.push(kuis('Kuis kilat 3','Pada percobaan pengaruh suhu, apa yang harus dibuat sama?',['Suhu air','Waktu habisnya tablet','Hipotesis kelompok','Jumlah air dan tablet'],3,'Jumlah air dan tablet adalah variabel kontrol, supaya percobaannya adil.'));

d.push(slide('lilac',TAG,'Tiket keluar',[
  ...[['Beri satu contoh reaksi eksotermik dan satu contoh endotermik.','pink'],['Faktor apa yang diuji kelompokmu? Apa hasilnya?','biru'],['Bagian mana dari percobaanmu yang bisa diperbaiki?','mint']].flatMap(([x,c],i)=>{const n=N[c],px=.8+i*3.98;return [r(px,1.9,3.74,2.9,n.m,n.l),t(px+.25,2.05,1,.6,String(i+1),28,{c:n.k,...H,...K}),t(px+.25,2.7,3.28,1.95,x,21,{b:1,va:'a',lh:1.25,...K})]}),
  r(.8,5.1,11.7,1.65,'E9DEFA','C9B3EE'),t(1.1,5.1,11.1,1.65,[['Inti pelajaran hari ini\n',{b:1,c:'5A3D9C'}],"Reaksi bisa melepas atau menyerap panas. Suhu, konsentrasi, luas permukaan, dan katalis memengaruhi lajunya."],20,{lh:1.35,...K})],
 {catatan:'LKPD boleh difoto atau dibawa pulang satu per kelompok untuk menyiapkan presentasi. Larutan sisa boleh dibuang ke wastafel.'}));
d.push(B.lanjut(TAG,{"judul": "Pertemuan 6 (2 JP): Presentasi dan asesmen Bab 5", "ringkas": ["Presentasi hasil percobaan laju reaksi, 4 menit per kelompok", "Memberi umpan balik untuk kelompok lain", "Asesmen 35 menit: 15 pilihan ganda dan 3 uraian"], "js": "🎒 Disiapkan siswa", "siswa": ["LKPD Pertemuan 5 yang sudah lengkap", "Grafik percobaan (boleh disalin di kertas besar)", "Pembagian tugas bicara tiap anggota", "Alat tulis", "Belajar lagi materi Pertemuan 1–5"], "guru": ["Soal asesmen", "Rubrik dan lembar penilaian presentasi", "Lembar umpan balik teman", "Stopwatch"], "catatan": "Isi presentasi: pertanyaan, hipotesis, data dan grafik, penjelasan, serta kesimpulan. LKPD boleh difoto atau dibawa pulang satu per kelompok."}));
B.deck.bab5p5=d;
(B.file=B.file||{}).bab5p5={lkpd:[{nama:'🖨️ Buka LKPD (PDF, cetak Folio)',url:'bahan/bab5/IPA9_Bab5_P5_LKPD.pdf'},{nama:'✏️ Unduh LKPD (Word, bisa diedit)',url:'bahan/bab5/IPA9_Bab5_P5_LKPD.docx'},{nama:'🔑 Buka kunci guru (PDF, cetak Folio)',url:'bahan/bab5/IPA9_Bab5_P5_Kunci_LKPD.pdf'},{nama:'✏️ Unduh kunci (Word, bisa diedit)',url:'bahan/bab5/IPA9_Bab5_P5_Kunci_LKPD.docx'}]};
})();
