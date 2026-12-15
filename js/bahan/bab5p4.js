/* IPA 9 · BAB 5 · Pertemuan 4 (2 JP): reaksi netralisasi */
(function(){
const B=window.BAHAN,{t,r,slide,nada:N}=B;const TAG='BAB 5 · PERTEMUAN 4';
const H={f:'H',b:1},K={al:'k'};const d=[];

d.push(slide('lilac','Sampul','',[
  r(.95,1.25,3.3,.5,'E9DEFA',null,{rd:.25}),t(.95,1.25,3.3,.5,TAG,15,{f:'H',c:'5A3D9C'}),
  t(.95,2,6.2,2.5,'Reaksi Netralisasi',52,{lh:1.08,va:'a',...H,...K}),
  t(.95,4.55,6,.8,'IPA Kelas IX\nSMP Negeri 5 Tangerang',18,{c:'6C5F80',...K}),
  r(7.6,.95,2.28,2.1,N.pink.m,N.pink.l,{rd:.25}),t(7.6,1.05,2.28,1.1,'🍋',44),t(7.6,2.2,2.28,.6,'Asam',24,{c:N.pink.k,...H}),
  r(10.12,.95,2.28,2.1,N.biru.m,N.biru.l,{rd:.25}),t(10.12,1.05,2.28,1.1,'💊',44),t(10.12,2.2,2.28,.6,'Basa',24,{c:N.biru.k,...H}),
  t(7.6,3.2,4.8,.9,'↓',40,{c:'8A6CC8',...H}),
  r(7.6,4.25,4.8,2.1,N.mint.m,N.mint.l,{rd:.25}),t(7.6,4.35,4.8,1.1,'🧂  💧',44),t(7.6,5.5,4.8,.6,'Garam + Air',24,{c:N.mint.k,...H})],
 {judul:'Reaksi Netralisasi',catatan:'SIAPKAN: air kol ungu sekitar 540 mL untuk tiga kelas (sisa Pertemuan 3 biasanya tidak cukup, jadi buat lagi dari 1 kol ungu kecil), cuka 5%, tablet obat maag kunyah, dan kertas pH. Takaran lengkap ada di kunci LKPD Pertemuan 4.'}));

const tj=[['Menjelaskan apa yang terjadi saat asam bertemu basa','pink'],['Membuktikan netralisasi lewat percobaan','biru'],['Menemukan penerapannya dalam kehidupan','mint']];
const al=[['Pembuka',8,'pink'],['Konsep',14,'biru'],['Percobaan',20,'mint'],['Bahas hasil',10,'peach'],['Penerapan',10,'biru'],['Penutup',8,'lilac']];let gx=.8;
d.push(slide('mint',TAG,'Setelah pelajaran ini, kalian bisa …',[
  ...tj.flatMap(([x,c],i)=>{const n=N[c],y=1.9+i*1.05;return [r(.8,y,11.7,.88,n.m,n.l),{k:'o',x:1,y:y+.14,w:.6,h:.6,f:n.bg,l:n.l},t(1,y+.14,.6,.6,String(i+1),20,{c:n.k,...H}),t(1.85,y,10.4,.88,x,24,{b:1,...K})]}),
  t(.8,5.15,11.7,.4,'Alur 2 JP (70 menit)',16,{f:'H',c:'1F6B4F',...K}),
  ...al.flatMap(([a,m,c])=>{const w=11.7*m/70,n=N[c];const e=[r(gx,5.62,w-.06,.95,n.bg,n.l,{rd:.12}),t(gx+.02,5.66,w-.1,.87,[[a+'\n',{b:1}],m+' mnt'],14,{c:n.k})];gx+=w;return e})],
 {catatan:'Waktu percobaan 20 menit sudah termasuk membagi alat dan mengaduk.'}));

const pr=[['A','Obatnya mendinginkan lambung','pink'],['B','Obatnya mengurangi asam di lambung','biru'],['C','Obatnya menyerap makanan','peach']];
d.push(slide('pink',TAG,'Mengapa obat maag meredakan perih?',[
  r(.8,1.9,4.1,4.85,'FEF2F5','F3A9BE',{rd:.25}),t(.8,2.2,4.1,1.7,'💊',84),t(1.05,4.05,3.6,2.4,'Lambung berisi asam klorida (HCl). Saat maag kambuh, perut terasa perih.',22,{b:1,va:'a',lh:1.3}),
  ...pr.flatMap(([a,b,c],i)=>{const n=N[c],y=1.9+i*1.25;return [r(5.2,y,7.3,1.1,n.m,n.l),{k:'o',x:5.4,y:y+.2,w:.7,h:.7,f:n.bg,l:n.l},t(5.4,y+.2,.7,.7,a,22,{c:n.k,...H}),t(6.35,y,6,1.1,b,23,{b:1,...K})]}),
  r(5.2,5.65,7.3,1.1,'E9DEFA','C9B3EE'),t(5.45,5.65,6.8,1.1,'Tulis tebakan kalian di LKPD. Nanti kita buktikan!',21,{b:1,c:'5A3D9C'})],
 {catatan:'Jawabannya B, tetapi jangan dibuka dulu. Minta siswa mengangkat tangan untuk tiap pilihan.'}));

const lb=[['🛡️','Lapisan lendir','Melapisi dinding lambung sehingga asam tidak langsung mengenainya.','pink'],['🧪','Bikarbonat','Zat bersifat basa di dalam lendir. Menetralkan asam di dekat dinding.','biru'],['🔄','Sel cepat berganti','Sel dinding lambung diperbarui setiap beberapa hari.','mint']];
d.push(slide('peach','AKTIVITAS 5.4 · AYO CARI · BUKU SISWA HLM. 122','Mengapa lambung tidak rusak oleh asamnya?',[
  ...lb.flatMap(([e,a,b,c],i)=>{const n=N[c],x=.8+i*3.98,q={s:i+1};return [r(x,1.9,3.74,3.5,'FFFFFF',n.l,{d:1}),t(x,2.05,3.74,1,e,46),r(x+.02,3.05,3.7,2.32,n.m,null,{...q}),t(x+.15,3.12,3.44,.55,a,22,{c:n.k,...q,...H}),t(x+.25,3.7,3.24,1.6,b,19,{va:'a',lh:1.25,...q})]}),
  r(.8,5.65,11.7,1.15,'FDE8D7',null,{s:4}),t(1.1,5.65,11.1,1.15,[['Kalau perlindungannya rusak: ',{b:1,c:'94500F'}],'asam melukai dinding lambung. Contohnya pada penyakit maag dan tukak lambung.'],20,{s:4,...K})],
 {dua:1,catatan:'Ini tugas mencari dari Pertemuan 3. Minta 2–3 siswa membacakan temuannya sebelum jawaban dibuka. Siswa yang sering perih lambung disarankan periksa ke dokter atau UKS, bukan minum obat sendiri terus-menerus.'}));

const as=[['HCl','asam klorida','lambung'],['H₂SO₄','asam sulfat','aki mobil'],['C₆H₈O₇','asam sitrat','jeruk'],['CH₃COOH','asam asetat','cuka']];
d.push(slide('lilac','AKTIVITAS 5.5 · AYO CARI · BUKU SISWA HLM. 122','Apa kesamaan asam-asam ini?',[
  ...as.flatMap(([a,b,c],i)=>{const x=.8+i*2.97;return [r(x,1.9,2.8,2.5,'F6F0FD','C9B3EE'),t(x,2.05,2.8,.95,a,28,{c:'5A3D9C',...H}),t(x,3,2.8,.5,b,19,{b:1}),t(x,3.5,2.8,.5,c,17,{c:'6C5F80'})]}),
  ...['Menghasilkan ion H⁺ di dalam air','pH kurang dari 7','Memerahkan lakmus biru'].flatMap((x,i)=>{const q={s:i+1},px=.8+i*3.98;return [r(px,4.75,3.74,1.95,'D6F2E7','8CCFB3',q),t(px+.2,4.75,3.34,1.95,x,23,{b:1,c:'1F6B4F',...q})]})],
 {dua:1,catatan:'Buku guru menyarankan diagram Venn: siswa memilih tiga asam, lalu menulis persamaannya di bagian tengah. Persamaan lain yang boleh diterima: rasanya masam, dapat bereaksi dengan basa membentuk garam, dan menghantarkan listrik.'}));

const kt=(x,w,a,c,q)=>[r(x,1.95,w,1.5,N[c].m,N[c].l,q),t(x,1.95,w,1.5,a,32,{c:N[c].k,...q,...H})];
d.push(slide('biru',TAG,'Asam + basa = reaksi netralisasi',[
  ...kt(.8,2.35,'Asam','pink',{}),t(3.15,1.95,.6,1.5,'+',36,H),...kt(3.75,2.35,'Basa','biru',{}),{k:'a',x:6.25,y:2.42,w:.85,h:.56,c:'8A6CC8'},...kt(7.25,2.35,'Garam','peach',{s:1}),t(9.6,1.95,.6,1.5,'+',36,{s:1,...H}),...kt(10.2,2.3,'Air','mint',{s:1}),
  r(.8,3.8,11.7,1.35,'F6F0FD','C9B3EE',{s:2}),t(1.1,3.8,5,1.35,'H⁺ + OH⁻ → H₂O',32,{c:'5A3D9C',s:2,...H}),t(6.3,3.8,6,1.35,'Ion dari asam dan ion dari basa bergabung menjadi air.',21,{s:2,...K}),
  r(.8,5.45,11.7,1.35,'FFF7ED','F2BD92',{s:3}),t(1.1,5.45,11.1,1.35,[['Garam di sini bukan hanya garam dapur. ',{b:1,c:'94500F'}],'Garam adalah zat hasil reaksi asam dengan basa, misalnya magnesium klorida.'],21,{s:3,...K})],
 {catatan:'Netralisasi termasuk reaksi pertukaran ganda, sama seperti pengendapan di Pertemuan 2. Hasil akhirnya tidak selalu tepat pH 7; bergantung pada jumlah dan kekuatan asam serta basanya.'}));

const ps=[['asam klorida + natrium hidroksida → natrium klorida + air','HCl + NaOH → NaCl + H₂O','pink'],['asam klorida + magnesium hidroksida → magnesium klorida + air','2HCl + Mg(OH)₂ → MgCl₂ + 2H₂O','biru'],['asam dalam tanah + kalsium hidroksida → garam kalsium + air','2HX + Ca(OH)₂ → CaX₂ + 2H₂O','mint']];
d.push(slide('mint',TAG,'Contoh persamaan reaksinya',ps.flatMap(([a,b,c],i)=>{const n=N[c],y=1.9+i*1.65,q={s:i+1};return [r(.8,y,11.7,1.5,n.m,n.l),t(.95,y,1.1,1.5,['🧂','💊','🌾'][i],40),t(2.15,y+.1,10.1,.55,a,19,{b:1,...K}),r(2.15,y+.7,10.1,.65,'FFFFFF',n.l,{rd:.14,...q}),t(2.35,y+.7,9.7,.65,b,23,{c:n.k,...q,...H,...K})]}),
 {dua:1,catatan:'Contoh 1 dan 2 dari buku siswa hlm. 127: contoh 2 adalah yang terjadi di lambung saat minum obat maag. Contoh 3 adalah jawaban "Mari Uji Kemampuan Kalian" nomor 1 hlm. 129; HX mewakili asam dalam tanah. Menurut buku guru, koefisien belum wajib untuk siswa.'}));

d.push(slide('mint',TAG+' · PERCOBAAN · 20 MENIT','Obat maag melawan asam',[
  r(.8,1.9,3.9,3.6,N.mint.m,N.mint.l,{rd:.25}),t(1.05,2.02,3.4,.5,'Alat dan bahan',19,{c:N.mint.k,...H,...K}),t(1.05,2.6,3.5,2.8,['Cuka 5% dan air','Air kol ungu','1 tablet obat maag','2 gelas bening, sendok','4 lembar kertas pH'].map(x=>'• '+x).join('\n'),18,{va:'a',lh:1.35,...K}),
  ...['Isi tiap gelas: 1 sdt cuka, 3 sdm air, 1 sdm air kol ungu.','Ukur pH kedua gelas. Catat warna dan pH-nya.','Gelas 1: masukkan tablet yang sudah digerus. Aduk 3 menit.','Ukur pH lagi. Bandingkan dengan gelas 2.'].flatMap((x,i)=>{const y=1.9+i*.92;return [r(4.95,y,7.55,.84,'FFFFFF',N.mint.l,{rd:.16}),{k:'o',x:5.1,y:y+.15,w:.54,h:.54,f:N.mint.bg,l:N.mint.l},t(5.1,y+.15,.54,.54,String(i+1),18,{c:N.mint.k,...H}),t(5.85,y,6.5,.84,x,19,{b:1,...K})]}),
  r(.8,5.72,11.7,1.1,N.mint.bg,N.mint.l),t(1.05,5.72,11.2,1.1,[['Ingat: ',{b:1,c:N.mint.k}],'jangan dicicipi, wajah jangan di atas gelas. Gelas 2 adalah pembanding, jadi tidak diberi obat.'],20,K)],
 {catatan:'sdt = sendok teh, sdm = sendok makan. Pilih tablet kunyah yang mengandung magnesium hidroksida atau aluminium hidroksida; cek komposisinya di kemasan. Gerus halus di dalam plastik dengan punggung sendok. Larutan akan keruh, itu wajar. Reaksinya pelan, jadi pengadukan 3 menit penting. Kalau warnanya belum berubah, tambah setengah sampai satu tablet lagi. Kertas pH kurang? Ukur satu kelompok saja di depan. Coba sekali sebelum kelas.'}));

const hs=[['🥛 Gelas 1, sebelum',['Merah muda','F39AB5'],['sekitar 3','F9D0B0'],['Asam','FDE3EA','F3A9BE','A83458']],['💊 Gelas 1, sesudah',['Ungu sampai kebiruan','BBA9EA'],['naik, mendekati 7','C9EBC6'],['Asam berkurang','D6F2E7','8CCFB3','1F6B4F']],['🥛 Gelas 2, pembanding',['Tetap merah muda','F39AB5'],['tetap sekitar 3','F9D0B0'],['Asam','FDE3EA','F3A9BE','A83458']]];
const cw=[3.6,2.9,2.6,2.3],xs=[.8,4.5,7.5,10.2];
d.push(slide('peach',TAG+' · HASIL','Apa yang terjadi pada asamnya?',[
  ...['Gelas','Warna','pH','Artinya'].map((h,j)=>t(xs[j],1.72,cw[j],.42,h,17,{f:'H',c:'94500F',...(j?{}:K)})),
  ...hs.flatMap((row,i)=>{const y=2.2+i*.98;return row.flatMap((c,j)=>!j?[r(xs[0],y,cw[0],.85,'FFFFFF','F2BD92',{rd:.14}),t(xs[0]+.12,y,cw[0]-.2,.85,c,18,{b:1,...K})]:[r(xs[j],y,cw[j],.85,c[1],c[2]||null,{rd:.14,s:i+1}),t(xs[j]+.08,y,cw[j]-.16,.85,c[0],18,{b:1,c:c[3]||'3B2D52',s:i+1})])}),
  r(.8,5.25,11.7,1.55,'D6F2E7',null,{s:4}),t(1.1,5.25,11.1,1.55,[['Jawaban tebakan tadi: B. ',{b:1}],'Basa di dalam obat maag bereaksi dengan asam, sehingga asamnya berkurang dan pH-nya naik.'],22,{c:'1F6B4F',s:4,...K})],
 {dua:1,catatan:'Hasil tiap merek bisa berbeda: ada yang hanya sampai ungu, ada yang sampai biru. Terima hasil siswa asalkan pH gelas 1 naik dan warnanya berbeda dari gelas 2. Tanyakan: mengapa perlu gelas 2? Supaya yakin perubahan itu karena obat, bukan karena diaduk atau didiamkan. Perubahannya: 2CH₃COOH + Mg(OH)₂ → Mg(CH₃COO)₂ + 2H₂O.'}));

const tr=[['🪥','Pasta gigi','Bersifat basa lemah. Menetralkan asam dari bakteri di mulut.','pink'],['🌾','Kapur pertanian','Menaikkan pH tanah yang terlalu asam.','peach'],['🏊','Kolam renang','pH turun ke 5? Tambahkan basa, misalnya soda abu.','biru'],['🏭','Limbah pabrik','Limbah asam dinetralkan dulu sebelum dibuang.','mint']];
d.push(slide('biru',TAG,'Netralisasi di sekitar kita',tr.flatMap(([e,a,b,c],i)=>{const n=N[c],x=.8+i*2.97,q={s:i+1};return [r(x,1.95,2.8,4,n.m,n.l),t(x,2.1,2.8,1.15,e,48),t(x+.1,3.25,2.6,.55,a,20,{c:n.k,...H}),r(x+.15,3.9,2.5,1.9,'FFFFFF',n.l,{rd:.14,...q}),t(x+.22,3.9,2.36,1.9,b,17,{lh:1.25,...q})]}).concat([t(.8,6.1,11.7,.75,'Asam mana yang dinetralkan? Basa apa yang dipakai?',21,{b:1,c:'1D5F8C'})]),
 {dua:1,catatan:'Kolam renang adalah soal nomor 4 hlm. 130. Penambahan bahan kimia kolam dilakukan petugas sesuai takaran. Soal nomor 2 tentang sengatan lebah di buku menjawab dengan pasta soda kue. Pertolongan pertama yang dianjurkan sekarang: lepaskan sengat secepatnya, cuci dengan sabun dan air, lalu kompres dingin. Racunnya masuk ke bawah kulit, jadi soda kue di permukaan tidak terbukti menetralkannya. Sesak napas atau bengkak di wajah harus segera dibawa ke IGD.'}));

d.push(slide('pink',TAG,'Kena asam di kulit? Jangan dinetralkan!',[
  r(.8,1.9,5.72,3.6,'FEF2F5','F3A9BE',{rd:.25}),t(.8,2.05,5.72,1,'❌',44),t(1.1,3.05,5.1,.6,'Menuang basa ke kulit',25,{c:'A83458',...H}),t(1.2,3.75,4.9,1.6,'Reaksi netralisasi melepaskan panas dan basanya bisa ikut melukai kulit.',21,{va:'a',lh:1.3,s:1}),
  r(6.78,1.9,5.72,3.6,'EDF9F4','8CCFB3',{rd:.25}),t(6.78,2.05,5.72,1,'🚰',44),t(7.08,3.05,5.1,.6,'Bilas dengan air mengalir',25,{c:'1F6B4F',...H}),t(7.18,3.75,4.9,1.6,'Lepaskan pakaian yang terkena, bilas lama, lalu minta bantuan orang dewasa.',21,{va:'a',lh:1.3,s:2}),
  r(.8,5.75,11.7,1.05,'FFF7ED','F2BD92',{s:2}),t(1.1,5.75,11.1,1.05,[['Kena mata? ',{b:1,c:'94500F'}],'Bilas dengan air mengalir minimal 15 menit dan segera ke fasilitas kesehatan.'],21,{s:2})],
 {catatan:'Miskonsepsi yang sering muncul setelah belajar netralisasi: siswa mengira luka karena asam harus diberi basa. Tegaskan bahwa air mengalir adalah langkah pertama.'}));

const kuis=(judul,soal,opsi,jawab,bahas)=>({t:'kuis',baru:TAG,judul,soal,opsi,jawab,bahas});
d.push(kuis('Kuis kilat 1','Reaksi netralisasi menghasilkan …',['Asam dan basa','Garam dan air','Gas dan endapan','Asam dan air'],1,'Asam + basa → garam + air.'));
d.push(kuis('Kuis kilat 2','Tanah sawah memiliki pH 4,5. Apa yang sebaiknya ditambahkan petani?',['Cuka','Garam dapur','Kapur pertanian','Air jeruk'],2,'Tanahnya terlalu asam, jadi perlu basa untuk menaikkan pH.'));
d.push(kuis('Kuis kilat 3','Setelah diberi obat maag, pH larutan cuka berubah dari 3 menjadi 6. Artinya …',['Larutan makin asam','Larutan menjadi basa kuat','Tidak terjadi reaksi','Asamnya berkurang'],3,'pH naik berarti ion H⁺ berkurang karena bereaksi dengan basa.'));

d.push(slide('lilac',TAG,'Tiket keluar',[
  ...[['Jelaskan reaksi netralisasi dengan kalimatmu sendiri.','pink'],['Di mana netralisasi membantu kehidupanmu?','biru'],['Apa gunanya gelas pembanding dalam percobaan tadi?','mint']].flatMap(([x,c],i)=>{const n=N[c],px=.8+i*3.98;return [r(px,1.9,3.74,2.9,n.m,n.l),t(px+.25,2.05,1,.6,String(i+1),28,{c:n.k,...H,...K}),t(px+.25,2.7,3.28,1.95,x,21,{b:1,va:'a',lh:1.25,...K})]}),
  r(.8,5.1,11.7,1.65,'E9DEFA','C9B3EE'),t(1.1,5.1,11.1,1.65,[['Inti pelajaran hari ini\n',{b:1,c:'5A3D9C'}],"Asam dan basa bereaksi menghasilkan garam dan air. Reaksi ini disebut netralisasi."],20,{lh:1.35,...K})],
 {catatan:'Pertanyaan nomor 3 menyiapkan siswa untuk merancang percobaan sendiri di Pertemuan 5. Sisa larutan boleh dibuang ke wastafel dengan air mengalir.'}));
d.push(B.lanjut(TAG,{"judul": "Pertemuan 5 (3 JP): Energi dan laju reaksi", "ringkas": ["Membedakan reaksi yang melepas panas dan yang menyerap panas", "Merancang percobaan: apa yang membuat reaksi lebih cepat?", "Menguji tablet effervescent, lalu membuat grafiknya"], "siswa": ["Latihan rumah: wacana “Sungai Cisadane”", "Patungan sekelas: 2 tube tablet effervescent isi 10 (satu merek, satu rasa)", "3 gelas bening ukuran 200 mL", "Stopwatch", "Sendok dan tisu", "Penggaris dan pensil warna"], "guru": ["Air es, air suhu ruang, dan air hangat", "Gelas ukur atau takaran 100 mL", "Termometer (kalau ada)", "LKPD"], "catatan": "Merek yang disarankan: Enervon-C Effervescent; pilihan lain CDR atau Redoxon. Pastikan ada tulisan effervescent. Tube diserahkan ke guru sebelum Pertemuan 5 dan jangan dibuka. Takaran lengkap ada di kunci LKPD Pertemuan 5."}));
B.deck.bab5p4=d;
(B.file=B.file||{}).bab5p4={lkpd:[{nama:'🖨️ Buka LKPD (PDF, cetak Folio)',url:'bahan/bab5/IPA9_Bab5_P4_LKPD.pdf'},{nama:'✏️ Unduh LKPD (Word, bisa diedit)',url:'bahan/bab5/IPA9_Bab5_P4_LKPD.docx'},{nama:'🔑 Buka kunci guru (PDF, cetak Folio)',url:'bahan/bab5/IPA9_Bab5_P4_Kunci_LKPD.pdf'},{nama:'✏️ Unduh kunci (Word, bisa diedit)',url:'bahan/bab5/IPA9_Bab5_P4_Kunci_LKPD.docx'}]};
B.file.bab5p4.tugas=[{nama:'📰 Latihan rumah: Sungai Cisadane (PDF, cetak Folio)',url:'bahan/bab5/IPA9_Bab5_Literasi_Cisadane.pdf'},{nama:'✏️ Unduh latihan (Word, bisa diedit)',url:'bahan/bab5/IPA9_Bab5_Literasi_Cisadane.docx'},{nama:'🔑 Kunci latihan literasi (PDF)',url:'bahan/bab5/IPA9_Bab5_Literasi_Kunci.pdf'}];
})();
