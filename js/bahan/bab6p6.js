/* IPA 9 · BAB 6 · Bioteknologi modern (2 JP) */
(function(){
const B=window.BAHAN,{t,r,slide,nada:N}=B;const TAG='BAB 6 · BIOTEKNOLOGI MODERN';
const H={f:'H',b:1},K={al:'k'};const d=[];const L=['pink','peach','mint','biru','lilac'];

d.push(slide('biru','Sampul','',[
  r(.95,1.25,3.3,.5,'D4E8F7',null,{rd:.25}),t(.95,1.25,3.3,.5,'BAB 6 · 2 JP',15,{f:'H',c:'1D5F8C'}),
  t(.95,2,6.3,2.5,'Bioteknologi Modern',50,{lh:1.08,va:'a',...H,...K}),
  t(.95,4.55,6,.8,'IPA Kelas IX\nSMP Negeri 5 Tangerang',18,{c:'6C5F80',...K}),
  ...[['🧫','Di laboratorium','steril, alat canggih','pink'],['🧬','Mengubah gen','menyisipkan atau memindahkan','biru'],['⚖️','Dipertimbangkan','manfaat dan dampaknya','mint']].flatMap(([e,a,b,c],i)=>{const n=N[c],y=.95+i*1.92;return [r(7.6,y,4.8,1.76,n.m,n.l,{rd:.25}),t(7.75,y,1.5,1.76,e,48),t(9.3,y+.2,3.05,.6,a,23,{c:n.k,...H,...K}),t(9.3,y+.82,3.05,.8,b,18,{va:'a',lh:1.2,...K})]})],
 {judul:'Bioteknologi Modern',catatan:'SIAPKAN: LKPD satu per kelompok. Kumpulkan laporan proyek di awal pelajaran. Tidak ada praktikum.'}));

const tj=[['Membedakan bioteknologi konvensional dan modern','pink'],['Menjelaskan lima teknik bioteknologi modern','biru'],['Mempertimbangkan manfaat dan dampaknya','mint']];
const al=[['Pembuka',7,'pink'],['Lima teknik',23,'peach'],['LKPD dan diskusi',25,'biru'],['Kuis',8,'lilac'],['Penutup',7,'mint']];let gx=.8;
d.push(slide('mint',TAG,'Setelah pelajaran ini, kalian bisa …',[
  ...tj.flatMap(([x,c],i)=>{const n=N[c],y=1.9+i*1.05;return [r(.8,y,11.7,.88,n.m,n.l),{k:'o',x:1,y:y+.14,w:.6,h:.6,f:n.bg,l:n.l},t(1,y+.14,.6,.6,String(i+1),20,{c:n.k,...H}),t(1.85,y,10.4,.88,x,24,{b:1,...K})]}),
  t(.8,5.15,11.7,.4,'Alur 2 JP (70 menit)',16,{f:'H',c:'1F6B4F',...K}),
  ...al.flatMap(([a,m,c])=>{const w=11.7*m/70,n=N[c];const e=[r(gx,5.62,w-.06,.95,n.bg,n.l,{rd:.12}),t(gx+.02,5.66,w-.1,.87,[[a+'\n',{b:1}],m+' mnt'],m<9?12:14,{c:n.k})];gx+=w;return e})],
 {catatan:'Lima teknik cukup dikenali prinsip dan contohnya. Siswa tidak perlu menghafal tahapannya secara rinci.'}));

d.push(slide('pink',TAG,'Bakteri yang membuat obat manusia',[
  r(.8,1.95,4.6,4.85,N.pink.m,N.pink.l,{rd:.3}),t(.8,2.3,4.6,1.9,'💉',84),t(.8,4.3,4.6,.6,'Insulin',28,{c:N.pink.k,...H}),t(1.1,4.95,4,1.5,'hormon yang mengatur kadar gula darah',20,{va:'a',lh:1.25}),
  r(5.7,1.95,6.8,2.3,'FFFFFF',N.pink.l),t(6,1.95,6.2,2.3,'Dulu insulin untuk penderita diabetes diambil dari pankreas sapi dan babi. Sekarang insulin dibuat oleh bakteri. Bagaimana bisa?',23,{b:1,lh:1.25,...K}),
  r(5.7,4.5,6.8,2.3,N.pink.bg,null,{s:1}),t(6,4.5,6.2,2.3,[['Gen insulin manusia',{b:1,c:'A83458'}],' disisipkan ke DNA bakteri. Bakteri lalu membaca gen itu dan membuat insulin yang sama dengan insulin manusia.'],22,{lh:1.3,s:1,...K})],
 {dua:1,catatan:'Hubungkan dengan pelajaran sebelumnya: gen berisi petunjuk membuat protein, dan insulin adalah protein. Kalau ada siswa yang keluarganya menderita diabetes, jaga bahasanya tetap menghargai.'}));

const tb=[['Cara kerja','memakai mikroba secara langsung','merekayasa sel atau gen'],['Alat','sederhana, alat dapur','canggih, di laboratorium'],['Kebersihan','cukup bersih','harus steril'],['Contoh','tempe, yogurt, roti','insulin, jagung tahan hama']];
d.push(slide('lilac',TAG,'Konvensional atau modern?',[
  ...['Konvensional','Modern'].flatMap((a,i)=>{const n=N[['peach','biru'][i]],x=3.2+i*4.7;return [r(x,1.85,4.55,.75,n.bg,n.l,{rd:.14}),t(x,1.85,4.55,.75,a,24,{c:n.k,...H})]}),
  ...tb.flatMap((R,j)=>{const y=2.75+j*1.04;return [r(.8,y,2.25,.92,'F6F0FD','C9B3EE',{rd:.14}),t(.8,y,2.25,.92,R[0],19,{c:'5A3D9C',...H}),...R.slice(1).flatMap((x,i)=>{const n=N[['peach','biru'][i]],px=3.2+i*4.7;return [r(px,y,4.55,.92,'FFFFFF',n.l,{rd:.14}),t(px+.1,y,4.35,.92,x,20,{b:1,s:j+1})]})]})],
 {dua:1,catatan:'Minta siswa mengingat pengalaman proyek mereka untuk mengisi kolom konvensional. Ini sama dengan soal nomor 1 di buku siswa hlm. 157.'}));

const pr=(nada,judul,S,ket,o)=>slide(nada,TAG,judul,[...S.flatMap(([e,a,b],i)=>{const n=N[L[i]],x=.8+i*3.02;return [r(x,1.9,2.6,3.35,n.m,n.l),{k:'o',x:x+.1,y:2.0,w:.48,h:.48,f:n.bg,l:n.l},t(x+.1,2.0,.48,.48,String(i+1),16,{c:n.k,...H}),t(x,2.05,2.6,1.1,e,44),t(x+.03,3.18,2.54,.55,a,19,{c:n.k,...H}),t(x+.12,3.74,2.36,1.45,b,17,{va:'a',lh:1.2})].concat(i<3?[{k:'a',x:x+2.65,y:3.3,w:.32,h:.38,c:'9CC8E8'}]:[])}),r(.8,5.5,11.7,1.3,N[nada].bg,null,{s:1}),t(1.1,5.5,11.1,1.3,ket,21,{lh:1.3,s:1,...K})],o);
d.push(pr('mint','1. Kultur jaringan',[['🌿','Ambil jaringan','Sepotong kecil daun atau tunas dari tanaman unggul.'],['🧫','Tanam di media','Media steril berisi zat makanan dan hormon.'],['🌱','Tumbuh tunas','Sel membelah lalu membentuk tunas dan akar.'],['🪴','Pindah ke tanah','Banyak tanaman kecil yang seragam.']],[['Hasilnya: ',{b:1,c:'1F6B4F'}],'bibit banyak, cepat, dan sama dengan induknya. Contoh: anggrek, pisang, dan kentang.'],{catatan:'Buku siswa hlm. 153. Kemampuan satu sel tumbuhan untuk tumbuh menjadi tanaman utuh disebut totipotensi. Kelemahannya: karena seragam, semua tanaman bisa terserang penyakit yang sama.'}));
d.push(pr('pink','2. Bayi tabung',[['🥚','Pertemukan','Sel telur istri dan sperma suami dipertemukan di laboratorium.'],['🔬','Pembuahan','Terjadi di cawan, di luar tubuh.'],['🫧','Embrio tumbuh','Sel membelah selama beberapa hari.'],['🤰','Pindah ke rahim','Embrio dimasukkan ke rahim ibu.']],[['Tujuannya: ',{b:1,c:'A83458'}],'membantu pasangan suami istri yang sulit memperoleh keturunan. Bayi tumbuh di rahim ibu, bukan di dalam tabung.'],{catatan:'Buku siswa hlm. 154. Sampaikan singkat dan dengan bahasa yang menghargai, karena mungkin ada siswa atau keluarga yang mengalaminya. Nama ilmiahnya fertilisasi in vitro.'}));
d.push(pr('peach','3. Kloning: domba Dolly',[['🐑','Ambil inti sel','Dari sel tubuh domba A.'],['⭕','Kosongkan sel telur','Inti sel telur domba B dibuang.'],['➕','Gabungkan','Inti domba A dimasukkan ke sel telur domba B.'],['🐏','Dikandung','Embrio tumbuh di rahim domba C.']],[['Dolly mirip domba mana? ',{b:1,c:'94500F'}],'Domba A, karena inti selnya berisi DNA dari domba A.'],{catatan:'Buku siswa hlm. 154. Dolly lahir tahun 1996 di Skotlandia. Dari 277 percobaan, hanya Dolly yang berhasil lahir. Kloning manusia tidak diperkenankan karena alasan etika, agama, hukum, dan keselamatan; ini dibahas di LKPD.'}));
d.push(slide('lilac',TAG,'4. Teknologi hibridoma',[
  ...[['🛡️','Sel limfosit B','membuat antibodi, tetapi tidak bisa membelah terus','biru'],['♾️','Sel kanker','cepat membelah, tetapi tidak membuat antibodi yang dibutuhkan','pink']].flatMap(([e,a,b,c],i)=>{const n=N[c],x=.8+i*4.1;return [r(x,1.9,3.5,3.3,n.m,n.l),t(x,2.0,3.5,1.1,e,46),t(x,3.1,3.5,.55,a,22,{c:n.k,...H}),t(x+.2,3.65,3.1,1.5,b,18,{va:'a',lh:1.2})]}),
  t(4.3,2.9,.6,1,'+',36,H),{k:'a',x:8.47,y:3.3,w:.5,h:.45,c:'9CC8E8'},
  r(9.05,1.9,3.45,3.3,N.mint.m,N.mint.l),t(9.05,2.0,3.45,1.1,'🧪',46),t(9.05,3.1,3.45,.55,'Sel hibridoma',22,{c:N.mint.k,...H}),t(9.25,3.65,3.05,1.5,'cepat membelah dan membuat banyak antibodi',18,{va:'a',lh:1.2}),
  r(.8,5.5,11.7,1.3,'E9DEFA',null,{s:1}),t(1.1,5.5,11.1,1.3,[['Dipakai untuk: ',{b:1,c:'5A3D9C'}],'antibodi monoklonal, misalnya pada alat tes kehamilan dan beberapa obat.'],21,{s:1,...K})],
 {catatan:'Buku siswa hlm. 155, Gambar 6.7. Yang diambil dari sel kanker hanya kemampuannya membelah; antibodinya dimurnikan sebelum dipakai.'}));

const S5=[['✂️','Potong','Gen insulin manusia dipotong dari DNA.'],['⭕','Buka plasmid','Plasmid adalah DNA kecil berbentuk cincin pada bakteri.'],['🧩','Sambung','Gen insulin disambung ke plasmid.'],['🦠','Masukkan','Plasmid baru masuk ke bakteri.'],['💉','Panen','Bakteri membelah dan membuat insulin.']];
d.push(slide('biru',TAG,'5. DNA rekombinan',[
  ...S5.flatMap(([e,a,b],i)=>{const n=N[L[i]],x=.8+i*2.4,q=i?{s:i}:{};return [r(x,1.9,2.06,3.45,n.m,n.l,q),t(x,2.0,2.06,1.1,e,42,q),t(x+.03,3.1,2,.55,a,19,{c:n.k,...q,...H}),t(x+.1,3.65,1.86,1.65,b,16,{va:'a',lh:1.2,...q})].concat(i<4?[{k:'a',x:x+2.09,y:3.4,w:.28,h:.34,c:'9CC8E8',s:i+1}]:[])}),
  r(.8,5.6,11.7,1.2,'DCEDF8',null,{s:4}),t(1.1,5.6,11.1,1.2,[['DNA rekombinan',{b:1,c:'1D5F8C'}],' adalah gabungan DNA dari dua sumber yang berbeda.'],22,{s:4,...K})],
 {catatan:'Buku siswa hlm. 156. Koreksi: keterangan Gambar 6.8 di hlm. 157 tertulis "Proses teknologi hibridoma", padahal seharusnya proses DNA rekombinan. Pemotongnya enzim restriksi (gunting DNA) dan penyambungnya enzim ligase (lem DNA).'}));

d.push(slide('mint',TAG,'Tanaman hasil rekayasa gen',[
  ...[['👍 Manfaat',['Tahan hama atau penyakit','Semprotan pestisida bisa berkurang','Hasil panen bisa lebih banyak','Bisa ditambah zat gizi'],'mint'],['🤔 Yang dikhawatirkan',['Petani bergantung pada penjual benih','Gen menyebar ke tanaman liar','Hama lama-lama menjadi kebal','Perlu pemantauan jangka panjang'],'peach']].flatMap(([a,l,c],i)=>{const n=N[c],x=.8+i*5.98;return [r(x,1.9,5.72,3.7,n.m,n.l,{rd:.25}),t(x+.3,2.02,5.1,.6,a,24,{c:n.k,...H,...K}),t(x+.3,2.75,5.2,2.8,l.map(q=>'• '+q).join('\n'),20,{va:'a',lh:1.5,...K})]}),
  r(.8,5.8,11.7,1.05,'D6F2E7',null),t(1.1,5.8,11.1,1.05,'Di Indonesia, produk rekayasa genetik harus dikaji keamanannya dulu: untuk pangan, pakan, dan lingkungan.',20,{b:1,lh:1.2})],
 {catatan:'Dasar aturannya PP Nomor 21 Tahun 2005 tentang keamanan hayati produk rekayasa genetik. Sajikan kedua sisi secara seimbang dan biarkan siswa menyusun pendapatnya sendiri. Contoh aktual ada di latihan rumah: jagung tahan hama di Kota Batu.'}));

const ck=[['🌿','Bibit anggrek seragam','Kultur jaringan'],['🐑','Domba Dolly','Kloning'],['💉','Insulin dari bakteri','DNA rekombinan'],['🛡️','Antibodi monoklonal','Hibridoma'],['👶','Pembuahan di cawan','Bayi tabung'],['🌽','Jagung tahan hama','DNA rekombinan']];
d.push(slide('peach',TAG,'Teknik apa yang dipakai?',ck.flatMap(([e,a,b],i)=>{const x=.8+(i%3)*3.98,y=1.9+Math.floor(i/3)*2.5,q={s:i+1};return [r(x,y,3.74,2.3,'FFFFFF',N.peach.l),t(x+.1,y+.12,1.15,1.15,e,40),t(x+1.25,y+.12,2.4,1.15,a,20,{lh:1.15,...H,...K}),r(x+.2,y+1.38,3.34,.76,N.peach.bg,N.peach.l,{rd:.18,...q}),t(x+.25,y+1.38,3.24,.76,b,19,{b:1,c:N.peach.k,...q})]}),
 {dua:1,catatan:'Siswa menjawab bergantian sebelum jawaban dibuka.'}));

d.push(slide('lilac',TAG,'Kerjakan LKPD (25 menit)',[
  ...['Bandingkan konvensional dan modern.','Urutkan pembuatan insulin.','Cocokkan teknik dengan tujuannya.','Diskusikan: jagung tahan hama, setuju?','Jawab dua pertanyaan.'].flatMap((x,i)=>{const y=1.9+i*.8,n=N[L[i]];return [r(.8,y,7.5,.7,n.m,n.l,{rd:.16}),{k:'o',x:.95,y:y+.1,w:.5,h:.5,f:n.bg,l:n.l},t(.95,y+.1,.5,.5,'ABCDE'[i],17,{c:n.k,...H}),t(1.65,y,6.5,.7,x,20,{b:1,...K})]}),
  r(8.6,1.9,3.9,3.9,N.lilac.m,N.lilac.l,{rd:.25}),t(8.6,2.0,3.9,.6,'Aturan diskusi',22,{c:'5A3D9C',...H}),t(8.85,2.7,3.45,3,['Dengarkan sampai selesai','Sertai pendapat dengan alasan','Boleh berubah pendapat','Tidak ada jawaban yang paling benar'].map(x=>'• '+x).join('\n'),18,{va:'a',lh:1.35,...K}),
  r(.8,6.05,11.7,.8,'E9DEFA',null),t(1.1,6.05,11.1,.8,'Bagian A–C 12 menit, bagian D 8 menit, bagian E 5 menit.',21,{b:1})],
 {catatan:'Setelah diskusi, minta 2 kelompok dengan pendapat berbeda untuk berbagi, masing-masing 1 menit.'}));

const kuis=(judul,soal,opsi,jawab,bahas)=>({t:'kuis',baru:TAG,judul,soal,opsi,jawab,bahas});
d.push(kuis('Kuis kilat 1','Ciri bioteknologi modern adalah …',['Memakai ragi secara langsung','Cukup memakai alat dapur','Melibatkan rekayasa sel atau gen','Tidak memerlukan keadaan steril'],2,'Bioteknologi modern merekayasa sel atau gen, memakai alat canggih, dan dilakukan dalam keadaan steril.'));
d.push(kuis('Kuis kilat 2','Pada kloning, anak yang lahir akan mirip dengan hewan yang menyumbangkan …',['Rahim','Inti sel tubuh','Sel telur tanpa inti','Makanan'],1,'Inti sel tubuh berisi hampir semua DNA yang menentukan sifat anak.'));
d.push(kuis('Kuis kilat 3','Pada pembuatan insulin, fungsi plasmid adalah …',['Membawa gen insulin ke dalam bakteri','Memberi makan bakteri','Membunuh bakteri lain','Mengubah insulin menjadi gula'],0,'Plasmid menjadi kendaraan yang membawa gen insulin masuk ke bakteri.'));

d.push(slide('lilac',TAG,'Tiket keluar',[
  ...[['Apa satu perbedaan tempe dan insulin buatan bakteri?','pink'],['Teknik mana yang paling menarik bagimu? Mengapa?','biru'],['Satu pertanyaan yang masih ada di pikiranmu?','mint']].flatMap(([x,c],i)=>{const n=N[c],px=.8+i*3.98;return [r(px,1.9,3.74,2.9,n.m,n.l),t(px+.25,2.05,1,.6,String(i+1),28,{c:n.k,...H,...K}),t(px+.25,2.7,3.28,1.95,x,21,{b:1,va:'a',lh:1.25,...K})]}),
  r(.8,5.1,11.7,1.65,'E9DEFA','C9B3EE'),t(1.1,5.1,11.1,1.65,[['Inti pelajaran hari ini\n',{b:1,c:'5A3D9C'}],'Bioteknologi modern merekayasa sel atau gen di laboratorium. Manfaatnya besar, tetapi keamanan dan etikanya harus selalu dipertimbangkan.'],20,{lh:1.35,...K})],
 {catatan:'Jawaban nomor 1: tempe memakai jamur secara langsung, sedangkan insulin dibuat oleh bakteri yang gennya sudah direkayasa.'}));
d.push(B.lanjut(TAG,{judul:'Pertemuan berikutnya (3 JP): Mendel dan istilah genetika',ringkas:['Mengenal percobaan Mendel dengan tanaman ercis','Belajar istilah: gen, alel, fenotipe, dan genotipe','Berlatih menentukan gamet'],js:'🎒 Dibawa siswa',
 siswa:['Latihan rumah: wacana “Jagung Tahan Hama”','Buku siswa Bab 6','Alat tulis dan 2 pensil warna berbeda'],
 guru:['LKPD','Kartu istilah: cetak 1 lembar per kelompok, lalu gunting','Nilai laporan proyek (kalau sudah selesai)'],
 catatan:'Tidak ada praktikum pada pertemuan berikutnya. Latihan rumah ada di tombol Tugas.'}));
B.deck.bab6p6=d;
const F='bahan/bab6/IPA9_Bab6_';
(B.file=B.file||{}).bab6p6={lkpd:[{nama:'🖨️ Buka LKPD (PDF, cetak Folio)',url:F+'Modern_LKPD.pdf'},{nama:'✏️ Unduh LKPD (Word, bisa diedit)',url:F+'Modern_LKPD.docx'},{nama:'🔑 Buka kunci guru (PDF, cetak Folio)',url:F+'Modern_Kunci_LKPD.pdf'},{nama:'✏️ Unduh kunci (Word, bisa diedit)',url:F+'Modern_Kunci_LKPD.docx'}],
 tugas:[{nama:'📰 Latihan rumah: Jagung tahan hama (PDF, cetak Folio)',url:F+'Literasi_Jagung.pdf'},{nama:'✏️ Unduh latihan (Word, bisa diedit)',url:F+'Literasi_Jagung.docx'},{nama:'🔑 Kunci latihan literasi (PDF)',url:F+'Literasi_Jagung_Kunci.pdf'}]};
})();
