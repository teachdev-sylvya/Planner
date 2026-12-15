/* IPA 9 · BAB 5 · Pertemuan 3 (3 JP): asam, basa, dan pH */
(function(){
const B=window.BAHAN,{t,r,slide,nada:N}=B;const TAG='BAB 5 · PERTEMUAN 3';
const H={f:'H',b:1},K={al:'k'};const d=[];
const LR=[['🥫','Cuka'],['🍋','Air jeruk nipis'],['🧂','Air garam'],['🥄','Larutan soda kue'],['🧼','Air sabun batang']];

d.push(slide('lilac','Sampul','',[
  r(.95,1.25,3.3,.5,'E9DEFA',null,{rd:.25}),t(.95,1.25,3.3,.5,TAG,15,{f:'H',c:'5A3D9C'}),
  t(.95,2,6.2,2.5,'Asam, Basa, dan pH',52,{lh:1.08,va:'a',...H,...K}),
  t(.95,4.55,6,.8,'IPA Kelas IX\nSMP Negeri 5 Tangerang',18,{c:'6C5F80',...K}),
  ...[['🍋','Asam','jeruk, cuka','pink'],['💧','Netral','air murni','mint'],['🧼','Basa','sabun, soda kue','biru']].flatMap(([e,a,b,c],i)=>{const n=N[c],y=.95+i*1.92;return [r(7.6,y,4.8,1.76,n.m,n.l,{rd:.25}),t(7.75,y,1.5,1.76,e,48),t(9.3,y+.3,3,.6,a,26,{c:n.k,...H,...K}),t(9.3,y+.92,3,.45,b,18,K)]})],
 {judul:'Asam, Basa, dan pH',catatan:'SIAPKAN SEBELUM KELAS: lima larutan uji, kertas lakmus, air kol ungu, dan air kunyit. Takaran lengkap ada di kunci LKPD Pertemuan 3.'}));

const tj=[['Membandingkan sifat asam dan basa','pink'],['Membaca skala pH','biru'],['Menguji larutan dengan lakmus, kertas pH, dan indikator alami','mint']];
const al=[['Pembuka',10,'pink'],['Konsep',25,'biru'],['Lakmus & pH',20,'mint'],['Indikator alami',25,'peach'],['Bahas hasil',15,'biru'],['Penutup',10,'lilac']];let gx=.8;
d.push(slide('mint',TAG,'Setelah pelajaran ini, kalian bisa …',[
  ...tj.flatMap(([x,c],i)=>{const n=N[c],y=1.9+i*1.05;return [r(.8,y,11.7,.88,n.m,n.l),{k:'o',x:1,y:y+.14,w:.6,h:.6,f:n.bg,l:n.l},t(1,y+.14,.6,.6,String(i+1),20,{c:n.k,...H}),t(1.85,y,10.4,.88,x,24,{b:1,...K})]}),
  t(.8,5.15,11.7,.4,'Alur 3 JP (105 menit)',16,{f:'H',c:'1F6B4F',...K}),
  ...al.flatMap(([a,m,c])=>{const w=11.7*m/105,n=N[c];const e=[r(gx,5.62,w-.06,.95,n.bg,n.l,{rd:.12}),t(gx+.02,5.66,w-.1,.87,[[a+'\n',{b:1}],m+' mnt'],m<12?14:15,{c:n.k})];gx+=w;return e})],
 {catatan:'Kuis dan refleksi masuk di bagian Penutup. Kalau waktu kurang, kuis bisa dipakai sebagai pembuka Pertemuan 4.'}));

d.push(slide('pink',TAG,'Tebak dulu: asam, basa, atau netral?',[
  ...LR.flatMap(([e,a],i)=>{const n=N[['pink','peach','mint','biru','lilac'][i]],x=.8+i*2.37;return [r(x,1.95,2.22,2.9,n.m,n.l),t(x,2.15,2.22,1.2,e,52),t(x+.1,3.45,2.02,1.15,a,20,{b:1})]}),
  r(.8,5.1,11.7,1.65,'FFFFFF','F3A9BE'),t(1.1,5.1,11.1,1.65,[['Tulis tebakan kalian di LKPD.\n',{b:1,c:'A83458'}],'Mengapa jeruk terasa masam dan sabun terasa licin?'],23,{lh:1.35,...K})],
 {catatan:'Jangan dibahas benar atau salahnya. Kelima larutan ini yang akan diuji, jadi siswa memeriksa sendiri tebakannya.'}));

const sf=[['Rasa','Masam','Pahit'],['Di kulit','Bisa membuat iritasi','Licin, bisa juga mengiritasi'],['pH','Kurang dari 7','Lebih dari 7'],['Kertas lakmus','Menjadi merah','Menjadi biru'],['Arus listrik','Dapat menghantarkan','Dapat menghantarkan']];
d.push(slide('biru',TAG,'Apa beda asam dan basa?',[
  r(3.35,1.8,4.5,.6,'FDE3EA','F3A9BE',{rd:.15}),t(3.35,1.8,4.5,.6,'Asam',22,{c:'A83458',...H}),r(8,1.8,4.5,.6,'DCEDF8','9CC8E8',{rd:.15}),t(8,1.8,4.5,.6,'Basa',22,{c:'1D5F8C',...H}),
  ...sf.flatMap(([a,b,c],i)=>{const y=2.5+i*.69,q=i?{s:i}:{};return [t(.95,y,2.3,.6,a,19,{c:'6C5F80',...H,...K}),r(3.35,y,4.5,.6,'FEF2F5','F3A9BE',{rd:.12,lw:1.2,...q}),t(3.45,y,4.3,.6,b,19,{b:1,...q}),r(8,y,4.5,.6,'EFF7FC','9CC8E8',{rd:.12,lw:1.2,...q}),t(8.1,y,4.3,.6,c,19,{b:1,...q})]}),
  r(.8,6.05,11.7,.82,'FFF7ED','F2BD92',{s:4}),t(1.05,6.05,11.2,.82,[['Jangan pernah mencicipi larutan di lab! ',{b:1,c:'94500F'}],'Rasa hanya kita kenali dari makanan.'],20,{s:4})],
 {catatan:'Buku siswa hlm. 120 menulis pH basa 8–14. Yang lebih tepat: lebih dari 7 sampai 14. Contohnya larutan dengan pH 7,5 sudah bersifat basa lemah.'}));

const ion=(x,c,jd,kt,isi,cth,s)=>{const n=N[c],q=s?{s}:{};return [r(x,1.9,5.72,3.75,n.m,n.l,{rd:.25,...q}),t(x+.35,2.05,3.4,.6,jd,28,{c:n.k,...q,...H,...K}),{k:'o',x:x+4.05,y:2.1,w:1.3,h:1.3,f:n.bg,l:n.l,...q},t(x+4.05,2.1,1.3,1.3,kt,30,{c:n.k,...q,...H}),t(x+.35,2.75,3.5,1.1,isi,20,{va:'a',lh:1.25,...q,...K}),r(x+.35,4.05,5.02,1.35,'FFFFFF',n.l,q),t(x+.45,4.05,4.82,1.35,cth,22,{f:'H',lh:1.4,...q})]};
d.push(slide('lilac',TAG,'Apa yang membuatnya asam atau basa?',[
  ...ion(.8,'pink','Asam','H⁺','Di dalam air menghasilkan ion hidrogen.','HCl · H₂SO₄\nCH₃COOH (cuka)',0),
  ...ion(6.78,'biru','Basa','OH⁻','Di dalam air menghasilkan ion hidroksida.','NaOH · Ca(OH)₂\nMg(OH)₂ (obat maag)',1),
  t(.8,5.85,11.7,.95,[['Ion',{b:1,c:'5A3D9C'}],' adalah atom atau kumpulan atom yang bermuatan listrik. Kalian akan mendalaminya di SMA.'],20,{s:1})],
 {catatan:'Cukup dikenalkan. Minta siswa mencari kesamaan rumus: asam punya H di depan atau di ujung, basa punya OH. Soda kue (NaHCO₃) dan amonia tidak punya OH di rumusnya, tetapi larutannya menghasilkan OH⁻ saat bereaksi dengan air.'}));

const sk=[['🍋','Jeruk','asam sitrat'],['🥫','Cuka','asam asetat'],['🥛','Yogurt','asam laktat'],['🍽️','Lambung','asam klorida']];
const bs=[['💊','Obat maag','magnesium hidroksida'],['🥄','Soda kue','natrium bikarbonat'],['🧼','Sabun batang','dibuat dengan natrium hidroksida'],['🌾','Kapur pertanian','kalsium hidroksida']];
d.push(slide('mint',TAG,'Asam dan basa di sekitar kita',[[sk,'pink','Asam'],[bs,'biru','Basa']].flatMap(([L,c,jd],j)=>{const n=N[c],y=1.85+j*2.5;return [r(.8,y,1.35,2.35,n.bg,n.l),t(.8,y,1.35,2.35,jd,22,{c:n.k,...H})].concat(...L.map(([e,a,b],i)=>{const x=2.3+i*2.57;return [r(x,y,2.47,2.35,n.m,n.l),t(x,y+.12,2.47,.85,e,36),t(x+.08,y+.98,2.31,.45,a,19,{b:1}),t(x+.12,y+1.43,2.23,.8,b,16,{c:n.k,va:'a'})]}))}),
 {catatan:'Minta tiap baris bangku menambah satu contoh dari rumah. Asam dan basa pekat, seperti pembersih porselen atau pembersih saluran air, bersifat korosif: jangan dibawa ke sekolah.'}));

const W15=['E85D5D','EE7A5A','F3985A','F7B65C','F9D062','F3E06A','CFE07A','8FD08A','74C9A4','66BFC0','62ABD2','6A93D6','7A7DD0','8A6CC8','74519F'];
const cp=[[1,'Asam lambung'],[2,'Air lemon'],[4,'Tomat'],[5,'Kopi'],[7,'Air murni'],[8,'Telur'],[10,'Sabun batang'],[11,'Amonia'],[13,'Pemutih']];
d.push(slide('biru',TAG,'Skala pH: seberapa asam, seberapa basa?',[
  ...W15.flatMap((c,i)=>{const x=.8+i*.78;return [r(x,3.35,.74,.95,c,null,{rd:.1}),t(x,3.35,.74,.95,String(i),22,{c:i===0||i>9?'FFFFFF':'3B2D52',...H})]}),
  t(.8,4.45,5.4,.5,'← makin asam',19,{c:'A83458',...H,...K}),t(5.5,4.45,2.35,.5,'7 = netral',19,{c:'1F6B4F',...H}),t(7.1,4.45,5.4,.5,'makin basa →',19,{c:'1D5F8C',al:'r',...H}),
  ...cp.flatMap(([p,a],i)=>{const cx=.8+p*.78+.37,hi=i%2===0,y=hi?1.8:2.45;return [t(cx-.95,y,1.9,.5,a,16,{b:1,s:1}),{k:'r',x:cx-.015,y:y+.5,w:.03,h:3.3-y-.5,f:'B9AECB',rd:0,s:1}]}),
  r(.8,5.2,5.72,1.6,'FFFFFF','9CC8E8',{s:2}),t(1.05,5.2,5.25,1.6,[['Makin kecil pH, makin asam\n',{b:1,c:'A83458'}],'Ion H⁺ di dalam larutan makin banyak.'],20,{lh:1.35,s:2,...K}),
  r(6.78,5.2,5.72,1.6,'FFFFFF','9CC8E8',{s:3}),t(7.03,5.2,5.25,1.6,[['Beda 1 angka = 10 kali lipat\n',{b:1,c:'5A3D9C'}],'Larutan pH 3 sepuluh kali lebih asam daripada pH 4.'],20,{lh:1.35,s:3,...K})],
 {catatan:'Angka pH contoh adalah perkiraan; nilai sebenarnya bergantung pada bahan dan kepekatannya. Warna di skala ini meniru indikator universal. Skala pH 0–14 berlaku untuk larutan pada suhu sekitar 25°C.'}));

const uk=[['📄','Kertas lakmus','Hanya menunjukkan asam atau basa','pink'],['🌈','Kertas pH (universal)','Warnanya dicocokkan untuk memperkirakan pH','mint'],['🌺','Indikator alami','Kol ungu, kunyit, bunga sepatu','peach'],['📟','pH meter','Menampilkan angka pH, paling teliti','biru']];
d.push(slide('peach',TAG,'Bagaimana cara mengetahuinya?',uk.flatMap(([e,a,b,c],i)=>{const n=N[c],x=.8+i*2.97;return [r(x,1.95,2.8,4,n.m,n.l),t(x,2.15,2.8,1.2,e,50),t(x+.12,3.45,2.56,.85,a,21,{c:n.k,...H}),t(x+.2,4.35,2.4,1.45,b,18,{va:'a',lh:1.25})]}).concat([t(.8,6.1,11.7,.75,[['Indikator',{b:1,c:'94500F'}],' adalah zat yang berubah warna di dalam asam atau basa.'],21)]),
 {catatan:'Hari ini dipakai tiga cara: kertas lakmus, kertas pH (termasuk indikator universal), dan indikator alami.'}));

const am=[['👀','Wajah jangan di atas wadah'],['🚫','Jangan mencicipi larutan apa pun'],['🤚','Jangan mengucek mata saat praktikum'],['🥄','Satu pipet untuk satu larutan'],['🚰','Kena mata? Bilas, lapor guru'],['🧼','Cuci tangan setelah selesai']];
d.push(slide('pink',TAG,'Aman dulu, baru menguji',am.flatMap(([e,a],i)=>{const x=.8+(i%3)*3.98,y=1.9+Math.floor(i/3)*2.5;return [r(x,y,3.74,2.3,'FEF2F5','F3A9BE'),t(x,y+.15,3.74,.95,e,44),t(x+.2,y+1.15,3.34,.95,a,20,{b:1})]}),
 {catatan:'Semua bahan berasal dari dapur dan dipakai beberapa tetes saja, sehingga aman tanpa kacamata pelindung. Air jeruk, cuka, dan air sabun tetap perih kalau masuk mata: bilas dengan air mengalir minimal 15 menit dan bawa ke UKS atau puskesmas.'}));

const kerja=(c,tag,jd,bh,lg,amt,cat,lb)=>{const n=N[c];d.push(slide(c,tag,jd,[
  r(.8,1.9,3.9,3.6,n.m,n.l,{rd:.25}),t(1.05,2.02,3.4,.5,'Alat dan bahan',19,{c:n.k,...H,...K}),t(1.05,2.6,3.5,2.8,bh.map(x=>'• '+x).join('\n'),18,{va:'a',lh:1.35,...K}),
  ...lg.flatMap((x,i)=>{const y=1.9+i*.92;return [r(4.95,y,7.55,.84,'FFFFFF',n.l,{rd:.16}),{k:'o',x:5.1,y:y+.15,w:.54,h:.54,f:n.bg,l:n.l},t(5.1,y+.15,.54,.54,String(i+1),18,{c:n.k,...H}),t(5.85,y,6.5,.84,x,19,{b:1,...K})]}),
  r(.8,5.72,11.7,1.1,n.bg,n.l),t(1.05,5.72,11.2,1.1,[[(lb||'Amati')+': ',{b:1,c:n.k}],amt],20,K)],{catatan:cat}))};
kerja('mint','AKTIVITAS 5.6 · BUKU SISWA HLM. 125 · 20 MENIT','Uji dengan kertas lakmus dan kertas pH',['5 larutan uji berlabel','Lakmus merah, 5 lembar','Lakmus biru, 5 lembar','Kertas pH, 5 lembar','5 wadah kecil dan tisu'],['Tuang sedikit tiap larutan ke wadah berlabel.','Celupkan ujung lakmus merah dan biru. Catat warnanya.','Celupkan kertas pH, cocokkan dengan skala warnanya.','Ganti semua kertas untuk larutan berikutnya.'],'Warna lakmusnya jadi apa? Berapa perkiraan pH-nya?',
 'Buku memakai asam klorida, natrium hidroksida, dan natrium klorida. Di sini diganti cuka, air sabun batang, dan air garam supaya aman, lalu ditambah air jeruk dan larutan soda kue. Lakmus boleh dipotong dua supaya hemat. Pakai sabun batang, bukan sabun cair: banyak sabun cair dibuat netral atau sedikit asam. Pegang kertas dengan tangan kering. Kertas pH dibaca segera setelah dicelup, sesuai petunjuk di kemasannya. Kalau persediaannya sedikit, kertas pH cukup didemokan guru: 5 lembar per kelas.');

const tbl=(head,rows,cw,h0)=>{const xs=[];let x=.8;cw.forEach(w=>{xs.push(x);x+=w+.1});return head.map((h,j)=>t(xs[j],1.72,cw[j],.42,h,17,{f:'H',c:h0,...(j?{}:K)})).concat(rows.flatMap((row,i)=>{const y=2.18+i*.72;return row.flatMap((c,j)=>{if(!j)return [r(xs[0],y,cw[0],.64,'FFFFFF','C9B3EE',{rd:.12,lw:1.2}),t(xs[0]+.12,y,cw[0]-.2,.64,c,18,{b:1,...K})];const q={s:i+1};return [r(xs[j],y,cw[j],.64,c[1],c[2]||null,{rd:.12,lw:1.2,...q}),t(xs[j]+.05,y,cw[j]-.1,.64,c[0],17,{b:1,c:c[3]||'3B2D52',...q})]})}))};
const M=['Merah','F8B4B4'],U=['Biru','A9C8F2'],As=['Asam','FDE3EA','F3A9BE','A83458'],Ba=['Basa','DCEDF8','9CC8E8','1D5F8C'],Ne=['Netral','D6F2E7','8CCFB3','1F6B4F'];
const nm=LR.map(x=>x[0]+' '+x[1]);
d.push(slide('mint','AKTIVITAS 5.6 · HASIL','Apa kata lakmus dan kertas pH?',tbl(['Larutan','Lakmus merah jadi','Lakmus biru jadi','Perkiraan pH','Sifat'],[[nm[0],M,M,['2–3','F9D0B0'],As],[nm[1],M,M,['2–3','F9D0B0'],As],[nm[2],M,U,['sekitar 7','C9EBC6'],Ne],[nm[3],U,U,['8–9','B5E3D6'],Ba],[nm[4],U,U,['9–10','B4D9EC'],Ba]],[3.5,2.15,2.15,1.9,1.6],'1F6B4F').concat([
  r(.8,5.9,11.7,.95,'D6F2E7',null,{s:6}),t(1.05,5.9,11.2,.95,[['Asam memerahkan, basa membirukan. ',{b:1}],'Larutan netral tidak mengubah warna lakmus.'],21,{c:'1F6B4F',s:6})]),
 {dua:1,catatan:'Tanyakan hasil kelompok dulu, baru buka tiap baris. Kalau soda kue hanya sedikit mengubah lakmus merah, itu wajar karena basanya lemah. Angka pH adalah perkiraan; terima hasil kelompok yang berselisih sekitar 1. Air garam bisa terbaca 6 karena air menyerap karbon dioksida dari udara. Kalau hasil air garam berubah jauh, biasanya wadah atau pipetnya tercampur.'}));

kerja('peach','AKTIVITAS 5.7 · BUKU SISWA HLM. 126 · DISIAPKAN SEBELUM KELAS','Membuat indikator alami',['Kol ungu, segenggam irisan','Kunyit, 2 ruas diparut','Air panas, 1 gelas untuk tiap bahan','Saringan dan 2 botol'],['Iris kol ungu tipis-tipis, parut kunyit.','Rendam masing-masing dalam air panas.','Tunggu sampai dingin dan airnya berwarna.','Saring, lalu simpan airnya di botol berlabel.'],'zat warna kol ungu dan kunyit berubah warna di dalam asam atau basa.',
 'Indikator dibuat di rumah atau oleh guru supaya tidak ada air panas di kelas. Buku merebusnya sampai mendidih; merendam dengan air panas juga bisa. Satu kol ungu kecil dan 4 ruas kunyit cukup untuk tiga kelas. Simpan di kulkas dan pakai dalam 2–3 hari. Kunyit meninggalkan noda kuning di baju dan meja. Alternatif kol ungu: bunga sepatu merah.','Mengapa bisa');
kerja('peach','AKTIVITAS 5.7 · LANJUTAN · 25 MENIT','Uji dengan kol ungu dan kunyit',['Air kol ungu dan air kunyit','5 larutan uji berlabel','10 wadah kecil bening','Pipet atau sendok teh','Kertas putih sebagai alas'],['Susun 5 wadah untuk kol ungu, 5 wadah untuk kunyit.','Isi tiap wadah dengan 1 sendok teh larutan uji.','Teteskan 10 tetes indikator ke tiap wadah.','Goyangkan pelan, amati, lalu catat warnanya.'],'Indikator mana yang warnanya paling banyak berubah?',
 'Urutkan wadah dari cuka sampai air sabun supaya perubahan warnanya terlihat seperti pelangi. Wadah bisa diganti tutup botol atau bekas gelas agar-agar. Ajak siswa memotret hasilnya untuk laporan.');
d.push(slide('lilac','AKTIVITAS 5.7 · HASIL','Warna apa yang muncul?',tbl(['Larutan','Air kol ungu','Air kunyit','Sifat'],[[nm[0],['Merah muda','F39AB5'],['Kuning','FBE36B'],As],[nm[1],['Merah muda','F6AFC4'],['Kuning','FBE36B'],As],[nm[2],['Ungu','C3A6E8'],['Kuning','FBE36B'],Ne],[nm[3],['Biru','9DB8EE'],['Jingga','F6B45E'],Ba],[nm[4],['Biru kehijauan','86CDBB'],['Merah kecokelatan','D98A66'],Ba]],[3.9,2.8,2.8,1.9],'5A3D9C').concat([
  r(.8,5.9,11.7,.95,'E9DEFA',null,{s:6}),t(1.05,5.9,11.2,.95,[['Kol ungu',{b:1}],' bisa membedakan asam, netral, dan basa. ',['Kunyit',{b:1}],' hanya menunjukkan basa.'],21,{c:'5A3D9C',s:6})]),
 {dua:1,catatan:'Warna di kelas bisa sedikit berbeda, tergantung kepekatan indikator dan larutan. Terima jawaban siswa yang sesuai dengan pengamatannya. Coba dulu di rumah supaya Ibu tahu warna yang muncul dari bahan yang dipakai.'}));

const kuis=(judul,soal,opsi,jawab,bahas)=>({t:'kuis',baru:TAG,judul,soal,opsi,jawab,bahas});
d.push(kuis('Kuis kilat 1','Larutan X mengubah lakmus merah menjadi biru. Larutan X bersifat …',['Asam','Netral','Basa','Tidak bisa diketahui'],2,'Basa membirukan lakmus merah.'));
d.push(kuis('Kuis kilat 2','Larutan mana yang paling asam?',['pH 2','pH 5','pH 7','pH 11'],0,'Makin kecil angka pH, makin asam larutannya.'));
d.push(kuis('Kuis kilat 3','Air kunyit tetap kuning di suatu larutan. Apa kesimpulan yang paling tepat?',['Pasti asam','Pasti netral','Pasti basa','Bisa asam atau netral'],3,'Kunyit kuning di asam dan netral, jadi perlu diuji lagi dengan lakmus atau kol ungu.'));

d.push(slide('lilac',TAG,'Tiket keluar',[
  ...[['Sebutkan satu bahan asam dan satu bahan basa di rumahmu.','pink'],['Bagaimana cara membuktikannya tanpa mencicipi?','biru'],['Tebakan mana yang ternyata keliru?','mint']].flatMap(([x,c],i)=>{const n=N[c],px=.8+i*3.98;return [r(px,1.9,3.74,2.9,n.m,n.l),t(px+.25,2.05,1,.6,String(i+1),28,{c:n.k,...H,...K}),t(px+.25,2.7,3.28,1.95,x,21,{b:1,va:'a',lh:1.25,...K})]}),
  r(.8,5.1,11.7,1.65,'E9DEFA','C9B3EE'),t(1.1,5.1,11.1,1.65,[['Inti pelajaran hari ini\n',{b:1,c:'5A3D9C'}],"Asam memiliki pH kurang dari 7, netral 7, dan basa lebih dari 7. Indikator membantu kita membedakannya tanpa mencicipi."],20,{lh:1.35,...K})],
 {catatan:'Simpan sisa air kol ungu di kulkas untuk demo netralisasi di Pertemuan 4. Larutan sisa boleh dibuang ke wastafel dengan air mengalir.'}));
d.push(B.lanjut(TAG,{"judul": "Pertemuan 4 (2 JP): Reaksi netralisasi", "ringkas": ["Membahas tugas: mengapa lambung tidak rusak oleh asamnya?", "Percobaan: obat maag melawan asam dengan air kol ungu", "Menemukan penerapan netralisasi dalam kehidupan"], "siswa": ["Jawaban Aktivitas 5.4 dan 5.5 (buku siswa hlm. 122)", "2 gelas bening kecil", "1 sendok teh dan 1 sendok makan", "Jam atau stopwatch", "Spidol, label, dan tisu"], "guru": ["Cuka 5% dan air", "Air kol ungu", "Tablet obat maag kunyah", "Kertas pH", "LKPD"], "catatan": "Aktivitas 5.4 dan 5.5 dikerjakan di rumah dan dibahas di awal Pertemuan 4. Obat maag disiapkan guru, siswa tidak perlu membawa obat. Takaran lengkap ada di kunci LKPD Pertemuan 4."}));
B.deck.bab5p3=d;
(B.file=B.file||{}).bab5p3={lkpd:[{nama:'🖨️ Buka LKPD (PDF, cetak Folio)',url:'bahan/bab5/IPA9_Bab5_P3_LKPD.pdf'},{nama:'✏️ Unduh LKPD (Word, bisa diedit)',url:'bahan/bab5/IPA9_Bab5_P3_LKPD.docx'},{nama:'🔑 Buka kunci guru (PDF, cetak Folio)',url:'bahan/bab5/IPA9_Bab5_P3_Kunci_LKPD.pdf'},{nama:'✏️ Unduh kunci (Word, bisa diedit)',url:'bahan/bab5/IPA9_Bab5_P3_Kunci_LKPD.docx'}]};
})();
