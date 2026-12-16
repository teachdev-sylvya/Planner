/* IPA 9 · BAB 6 · Hari penilaian di ruang guru (3 JP) */
(function(){
const B=window.BAHAN,{t,r,slide,nada:N}=B;const TAG='BAB 6 · HARI PENILAIAN';
const H={f:'H',b:1},K={al:'k'};const d=[];const L=['pink','peach','mint','biru','lilac'];

d.push(slide('lilac','Sampul','',[
  r(.95,1.25,3.3,.5,'E9DEFA',null,{rd:.25}),t(.95,1.25,3.3,.5,'BAB 6 · 3 JP',15,{f:'H',c:'5A3D9C'}),
  t(.95,2,6.3,2.5,'Hari Penilaian Dapur Bioteknologi',46,{lh:1.1,va:'a',...H,...K}),
  t(.95,4.75,6,.8,'IPA Kelas IX\nSMP Negeri 5 Tangerang',18,{c:'6C5F80',...K}),
  ...[['🍽️','Sajikan','hampiri guru satu per satu','pink'],['🗣️','Jelaskan','cara membuat dan mikrobanya','biru'],['📝','Perbaiki','pakai saran dari guru','mint']].flatMap(([e,a,b,c],i)=>{const n=N[c],y=.95+i*1.92;return [r(7.6,y,4.8,1.76,n.m,n.l,{rd:.25}),t(7.75,y,1.5,1.76,e,48),t(9.3,y+.25,3,.6,a,25,{c:n.k,...H,...K}),t(9.3,y+.85,3.05,.8,b,18,{va:'a',lh:1.2,...K})]})],
 {judul:'Hari Penilaian Dapur Bioteknologi',catatan:'SIAPKAN: 6 Lembar Penilaian Guru (satu per kelompok), daftar guru yang ada di ruang guru pada jam ini, laptop dan proyektor, serta video semua kelompok yang sudah diunduh supaya tidak bergantung pada internet. Beri tahu guru-guru sehari sebelumnya.'}));

const tj=[['Menjelaskan cara membuat produk dan peran mikrobanya','pink'],['Menjawab pertanyaan guru dengan sopan dan tepat','biru'],['Memakai saran guru untuk memperbaiki produk','mint']];
const al=[['Persiapan',10,'pink'],['Di ruang guru',40,'peach'],['Beres-beres',10,'biru'],['Menonton video',30,'lilac'],['Saran dan refleksi',15,'mint']];let gx=.8;
d.push(slide('mint',TAG,'Hari ini kalian akan …',[
  ...tj.flatMap(([x,c],i)=>{const n=N[c],y=1.9+i*1.05;return [r(.8,y,11.7,.88,n.m,n.l),{k:'o',x:1,y:y+.14,w:.6,h:.6,f:n.bg,l:n.l},t(1,y+.14,.6,.6,String(i+1),20,{c:n.k,...H}),t(1.85,y,10.4,.88,x,24,{b:1,...K})]}),
  t(.8,5.15,11.7,.4,'Alur 3 JP (105 menit)',16,{f:'H',c:'1F6B4F',...K}),
  ...al.flatMap(([a,m,c])=>{const w=11.7*m/105,n=N[c];const e=[r(gx,5.62,w-.06,.95,n.bg,n.l,{rd:.12}),t(gx+.02,5.66,w-.1,.87,[[a+'\n',{b:1}],m+' mnt'],m<11?12:14,{c:n.k})];gx+=w;return e})],
 {catatan:'Waktu di ruang guru 40 menit: 5 guru × 6 menit = 30 menit, ditambah 10 menit untuk berpindah dan menunggu.'}));

const ck=[['🍱','Produk utama, 8 porsi kecil'],['🏷️','Label lengkap dengan alergen'],['📝','Lembar penilaian dan pulpen'],['🥄','Sendok, wadah kecil, tisu'],['📷','Foto pembanding'],['🧼','Tangan sudah dicuci']];
d.push(slide('peach',TAG,'Cek sebelum berangkat',[
  ...ck.flatMap(([e,a],i)=>{const x=.8+(i%3)*3.98,y=1.9+Math.floor(i/3)*2.1;return [r(x,y,3.74,1.92,N.peach.m,N.peach.l),t(x,y+.08,3.74,.95,e,42),t(x+.2,y+1.0,3.34,.8,a,20,{b:1,lh:1.2})]}),
  r(.8,6.12,11.7,.75,'FDE8D7',null),t(1.1,6.12,11.1,.75,'Berbau busuk atau berjamur aneh? Jangan disajikan.',20,{b:1})],
 {catatan:'Guru IPA memeriksa setiap produk sebelum kelompok berangkat: bau, warna, jamur, dan label. Yogurt dan tape dikeluarkan dari tempat dingin sesaat sebelum berangkat, jangan lebih dari 2 jam di suhu ruang. Kelompok yang produknya gagal tetap berangkat membawa foto dan menjelaskan penyebabnya. Skor rasa diberi 1, aspek lain dinilai seperti biasa.'}));

const hu='ABCDEF';
d.push(slide('biru',TAG,'Giliran keliling',[
  t(.8,1.72,11.7,.45,'Huruf A–F adalah guru. Tiap putaran 6 menit, lalu pindah ke guru berikutnya.',19,K),
  ...['Kelompok','Putaran 1','Putaran 2','Putaran 3','Putaran 4','Putaran 5'].flatMap((a,i)=>{const x=.8+(i?2.3+(i-1)*1.88:0),w=i?1.8:2.2;return [r(x,2.28,w,.55,'D4E8F7',N.biru.l,{rd:.1}),t(x,2.28,w,.55,a,16,{c:N.biru.k,...H})]}),
  ...[1,2,3,4,5,6].flatMap((k,j)=>{const y=2.93+j*.6;return [r(.8,y,2.2,.52,'FFFFFF',N.biru.l,{rd:.1}),t(.8,y,2.2,.52,'Kelompok '+k,17,{b:1}),...[0,1,2,3,4].flatMap(p=>{const q=(j+p)%6,n=N[['pink','peach','mint','biru','lilac','pink'][q]],x=3.1+p*1.88;return [r(x,y,1.8,.52,q===5?'FFFFFF':n.bg,n.l,{rd:.1}),t(x,y,1.8,.52,hu[q],20,{c:n.k,...H})]})]}),
  ],
 {catatan:'Tulis nama guru A–F di papan sebelum berangkat. Kalau hanya ada 3–5 guru, pakai guru yang ada: sebagian kelompok menunggu di luar sambil berlatih, lalu bergantian. Minimal setiap kelompok dinilai 3 guru. Kalau seorang guru mendadak sibuk, kelompok boleh menukar urutan.'}));

d.push(slide('pink',TAG,'Enam menit bersama satu guru',[
  ...[['🙏','Salam dan izin','30 detik','pink'],['🏷️','Label dan alergen','30 detik','peach'],['🗣️','Sajikan, lalu jelaskan','2 menit','mint'],['❓','Jawab pertanyaan','2 menit','biru'],['📝','Nilai dan terima kasih','1 menit','lilac']].flatMap(([e,a,m,c],i)=>{const n=N[c],x=.8+i*2.38;return [r(x,1.9,2.2,3.2,n.m,n.l),t(x,2.02,2.2,1.1,e,44),t(x+.1,3.15,2,1.0,a,19,{c:n.k,lh:1.15,...H}),r(x+.3,4.3,1.6,.55,n.bg,n.l,{rd:.2}),t(x+.3,4.3,1.6,.55,m,17,{b:1,c:n.k})]}),
  r(.8,5.4,11.7,1.4,'FBDDE5',null),t(1.1,5.4,11.1,1.4,'Bergantian menjelaskan! Di guru berikutnya, yang berbicara harus anggota lain. Setiap anggota berbicara minimal satu kali.',22,{b:1,lh:1.3})],
 {catatan:'Guru mencicipi sambil mendengarkan penjelasan siswa. Kalau kelompok berisi 6 orang, saat penjelasan boleh dibagi dua: satu menjelaskan cara membuat, satu menjelaskan mikrobanya.'}));

d.push(slide('lilac',TAG,'Contoh kalimat',[
  ...[['Membuka','“Assalamualaikum, Pak/Bu. Kami kelompok … dari kelas 9 …. Bolehkah kami minta waktu sebentar untuk mencicipi dan menilai produk kami?”','pink'],['Menjelaskan','“Ini …, dibuat dari …. Mikroba yang bekerja adalah …. Mikroba ini mengubah … menjadi …. Prosesnya memerlukan waktu ….”','biru'],['Menutup','“Terima kasih atas nilai dan sarannya, Pak/Bu. Saran ini akan kami tulis di laporan.”','mint']].flatMap(([a,b,c],i)=>{const n=N[c],y=1.9+i*1.66;return [r(.8,y,11.7,1.52,n.m,n.l),t(1.0,y,2.4,1.52,a,23,{c:n.k,...H,...K}),t(3.45,y,8.85,1.52,b,21,{lh:1.28,...K})]})],
 {catatan:'Beri waktu 3 menit untuk berlatih di dalam kelompok. Titik-titik diisi sesuai produk masing-masing.'}));

d.push(slide('mint',TAG,'Adab di ruang guru',[
  ...[['✅ Lakukan',['Bicara pelan dan bergantian','Menunggu kalau guru sedang sibuk','Menyebutkan alergen sebelum menyajikan','Merapikan tempat sebelum pindah'],'mint'],['🚫 Hindari',['Masuk bergerombol atau berisik','Memaksa guru untuk mencicipi','Menyentuh makanan dengan tangan','Meminta nilai yang tinggi'],'pink']].flatMap(([a,l,c],i)=>{const n=N[c],x=.8+i*5.98;return [r(x,1.9,5.72,3.9,n.m,n.l,{rd:.25}),t(x+.3,2.05,5.1,.6,a,25,{c:n.k,...H,...K}),t(x+.3,2.8,5.2,2.9,l.map(q=>'• '+q).join('\n'),21,{va:'a',lh:1.55,...K})]}),
  r(.8,6.0,11.7,.85,'D6F2E7',null),t(1.1,6.0,11.1,.85,'Guru boleh menolak mencicipi. Penjelasan kalian tetap bisa dinilai.',21,{b:1})],
 {catatan:'Ingatkan bahwa di ruang guru juga ada guru yang sedang bekerja dan tidak ikut menilai.'}));

d.push(slide('peach',TAG,'Sekarang: di ruang guru',[
  r(.8,1.9,4.9,4.9,N.peach.m,N.peach.l,{rd:.3}),t(.8,2.2,4.9,1.7,'⏱️',84),t(.8,4.0,4.9,1.0,'40 menit',48,{c:N.peach.k,...H}),t(1.1,5.1,4.3,1.3,'Kembali ke kelas tepat waktu',22,{b:1,va:'a'}),
  ...[['5 guru','target tiap kelompok','pink'],['3 guru','paling sedikit','biru'],['6 menit','untuk tiap guru','mint']].flatMap(([a,b,c],i)=>{const n=N[c],y=1.9+i*1.67;return [r(6,y,6.5,1.53,n.m,n.l),t(6.3,y,2.6,1.53,a,32,{c:n.k,...H,...K}),t(8.95,y,3.4,1.53,b,22,{b:1,...K})]})],
 {catatan:'Tulis jam kembali di papan. Guru IPA berada di ruang guru untuk mengatur perpindahan dan memberi tanda setiap 6 menit. Kelompok yang sudah selesai langsung kembali ke kelas dan mulai menghitung skor.'}));

d.push(slide('biru',TAG,'Kembali ke kelas (10 menit)',[
  ...[['🧹','Bereskan sisa makanan dan wadah.'],['🧮','Jumlahkan skor dari setiap guru, maksimal 20.'],['✍️','Salin saran guru ke Format Laporan bagian 8.'],['📥','Kumpulkan Lembar Penilaian Guru.']].flatMap(([e,a],i)=>{const n=N[L[i]],y=1.9+i*.95;return [r(.8,y,11.7,.83,n.m,n.l,{rd:.16}),t(.95,y,1,.83,e,30),t(2.1,y,10.2,.83,a,23,{b:1,...K})]}),
  r(.8,5.8,11.7,1.05,'DCEDF8',null),t(1.1,5.8,11.1,1.05,[['Contoh: ',{b:1,c:'1D5F8C'}],'skor 17, 18, dan 16. Rata-ratanya 51 : 3 = 17. Nilainya 17 : 20 × 100 = 85.'],21,K)],
 {catatan:'Kalau seorang guru tidak mencicipi (tanda –), skornya dibagi 16, bukan 20. Contoh: 14 : 16 × 100 = 87,5. Dalam hal ini hitung dulu nilai tiap guru, lalu rata-ratakan. Cara lengkap ada di Rubrik dan Rekap.'}));

d.push(slide('lilac',TAG,'Menonton video (30 menit)',[
  r(.8,1.9,4.6,4.9,N.lilac.m,N.lilac.l,{rd:.3}),t(.8,2.15,4.6,1.5,'🎬',76),t(.8,3.8,4.6,.8,'6 × 5 menit',34,{c:'5A3D9C',...H}),t(1.05,4.7,4.1,1.7,'Setiap kelompok memutar videonya paling lama 5 menit.',20,{b:1,va:'a',lh:1.25}),
  t(5.8,1.9,6.7,.5,'Sambil menonton, tulis untuk tiap kelompok:',20,{b:1,...K}),
  ...[['⭐','Satu hal yang bagus','pink'],['🦠','Mikroba yang bekerja','mint'],['❓','Satu pertanyaan','biru']].flatMap(([e,a,c],i)=>{const n=N[c],y=2.55+i*1.43;return [r(5.8,y,6.7,1.28,n.m,n.l),t(6,y,1.2,1.28,e,36),t(7.3,y,5,1.28,a,24,{b:1,...K})]})],
 {catatan:'Putar video yang lebih dari 5 menit sampai batas waktunya saja; sisanya dinilai guru di luar kelas. Siswa menulis di buku masing-masing. Nilai video memakai rubrik: isi, penjelasan ilmiah, kerja sama, dan kejelasan.'}));

const pr=[['🥣','Yogurt','Bakteri asam laktat','Laktosa jadi asam laktat'],['🍚','Tape ketan','Jamur dan khamir','Pati jadi gula, lalu alkohol'],['🍩','Donat dan roti','Khamir','Gula jadi alkohol dan CO₂'],['🫘','Tempe','Jamur Rhizopus','Protein jadi lebih sederhana']];
d.push(slide('mint',TAG,'Beda produk, beda mikroba',[
  ...['Produk','Mikroba','Yang diubah'].flatMap((a,i)=>{const x=[.8,4.45,8.15][i],w=[3.5,3.55,4.35][i];return [r(x,1.85,w,.6,'D6F2E7',N.mint.l,{rd:.12}),t(x,1.85,w,.6,a,20,{c:N.mint.k,...H})]}),
  ...pr.flatMap(([e,a,m,z],i)=>{const n=N[L[i]],y=2.6+i*1.07;return [r(.8,y,3.5,.95,n.m,n.l,{rd:.14}),t(.9,y,.95,.95,e,32),t(1.9,y,2.35,.95,a,20,{c:n.k,...H,...K}),r(4.45,y,3.55,.95,'FFFFFF',n.l,{rd:.14}),t(4.55,y,3.35,.95,m,20,{b:1,s:i+1}),r(8.15,y,4.35,.95,'FFFFFF',n.l,{rd:.14}),t(8.25,y,4.15,.95,z,19,{b:1,s:i+1})]})],
 {dua:1,catatan:'Minta kelompok pembuatnya yang menjawab. Semua produk sama-sama memanfaatkan mikroba secara langsung, jadi termasuk bioteknologi konvensional. Tambahkan produk lain yang dibuat kelas ini kalau ada.'}));

d.push(slide('pink',TAG,'Membahas saran guru',[
  ...[['Saran apa yang paling sering muncul?','pink'],['Apa penyebabnya kalau dilihat dari proses fermentasi?','peach'],['Apa yang akan kalian ubah kalau membuatnya lagi?','biru']].flatMap(([x,c],i)=>{const n=N[c],px=.8+i*3.98;return [r(px,1.9,3.74,2.75,n.m,n.l),t(px+.25,2.05,1,.6,String(i+1),28,{c:n.k,...H,...K}),t(px+.25,2.7,3.28,1.85,x,21,{b:1,va:'a',lh:1.25,...K})]}),
  r(.8,4.95,11.7,1.85,'FFFFFF',N.pink.l,{s:1}),t(1.1,4.95,11.1,1.85,[['Contoh. ',{b:1,c:'A83458'}],'Saran: “Yogurtnya terlalu asam.” Penyebabnya: fermentasi terlalu lama, sehingga asam laktatnya makin banyak. Perbaikannya: lebih cepat dimasukkan ke kulkas.'],21,{lh:1.3,s:1,...K})],
 {catatan:'Diskusi kelompok 5 menit, lalu 2–3 kelompok berbagi. Jawaban ditulis di Format Laporan bagian 8.'}));

d.push(slide('lilac',TAG,'Refleksi',[
  ...[['Bagian tersulit saat menjelaskan kepada guru?','pink'],['Apa yang membuat kelompokmu bangga?','peach'],['Satu hal baru yang kamu pelajari tentang mikroba?','mint']].flatMap(([x,c],i)=>{const n=N[c],px=.8+i*3.98;return [r(px,1.9,3.74,2.9,n.m,n.l),t(px+.25,2.05,1,.6,String(i+1),28,{c:n.k,...H,...K}),t(px+.25,2.7,3.28,1.95,x,21,{b:1,va:'a',lh:1.25,...K})]}),
  r(.8,5.1,11.7,1.65,'E9DEFA','C9B3EE'),t(1.1,5.1,11.1,1.65,[['Inti pelajaran hari ini\n',{b:1,c:'5A3D9C'}],'Mikroba yang berbeda mengubah bahan yang berbeda. Suhu, waktu, dan kebersihan menentukan berhasil atau tidaknya fermentasi.'],20,{lh:1.35,...K})],
 {catatan:'Sampaikan apresiasi untuk semua kelompok, termasuk yang produknya belum berhasil.'}));
d.push(B.lanjut(TAG,{judul:'Pertemuan berikutnya (2 JP): Bioteknologi modern',ringkas:['Membandingkan bioteknologi konvensional dan modern','Mengenal rekayasa gen dan contoh produknya','Berdiskusi tentang manfaat dan dampaknya'],
 siswa:['Laporan proyek yang sudah lengkap, satu per kelompok','Buku siswa Bab 6','Alat tulis'],
 guru:['Nilai produk dan video yang sudah direkap','Rubrik laporan','LKPD'],
 catatan:'Batas pengumpulan laporan diusulkan pada pertemuan berikutnya. Kalau Ibu ingin memberi waktu lebih lama, sampaikan tanggalnya di sini. Tidak ada praktikum pada pertemuan Bioteknologi modern.'}));
B.deck.bab6p7=d;
})();
