/* IPA 9 · BAB 6 · Mendel dan istilah genetika (3 JP) */
(function(){
const B=window.BAHAN,{t,r,slide,nada:N}=B;const TAG='BAB 6 · MENDEL DAN ISTILAH GENETIKA';
const F=B.foto;const H={f:'H',b:1},K={al:'k'};const d=[];const L=['pink','peach','mint','biru','lilac'];
const kotak=(x,y,w,h,g,c,o)=>[r(x,y,w,h,N[c].bg,N[c].l,{rd:.16,...o}),t(x,y,w,h,g,Math.min(46,Math.round(h*34)),{c:N[c].k,...H,...o})];

d.push(slide('mint','Sampul','',[
  r(.95,1.25,3.3,.5,'D6F2E7',null,{rd:.25}),t(.95,1.25,3.3,.5,'BAB 6 · 3 JP',15,{f:'H',c:'1F6B4F'}),
  t(.95,2,6.3,2.5,'Mendel dan Istilah Genetika',48,{lh:1.08,va:'a',...H,...K}),
  t(.95,4.55,6,.8,'IPA Kelas IX\nSMP Negeri 5 Tangerang',18,{c:'6C5F80',...K}),
  F(7.5,.9,2.45,2.75,'ercis-ungu'),F(10.1,.9,2.45,2.75,'ercis-putih'),F(7.5,3.8,5.05,2.75,'ercis')],
 {judul:'Mendel dan Istilah Genetika',catatan:'SIAPKAN: LKPD sejumlah kelompok dan Kartu Istilah 1 set per kelompok (keduanya cetak Folio, kartunya digunting). Siswa membawa buku siswa Bab 6 dan 2 pensil warna. Kumpulkan latihan rumah "Jagung Tahan Hama".'}));

const tj=[['Menceritakan percobaan Mendel dengan tanaman ercis','pink'],['Menjelaskan istilah genetika dengan contoh','biru'],['Menentukan genotipe, fenotipe, dan gamet','mint']];
const al=[['Pembuka',10,'pink'],['Percobaan Mendel',15,'peach'],['Hitung data',10,'biru'],['Istilah genetika',20,'mint'],['Kartu istilah',15,'lilac'],['LKPD',20,'peach'],['Penutup',15,'pink']];let gx=.8;
d.push(slide('mint',TAG,'Setelah pelajaran ini, kalian bisa …',[
  ...tj.flatMap(([x,c],i)=>{const n=N[c],y=1.9+i*1.05;return [r(.8,y,11.7,.88,n.m,n.l),{k:'o',x:1,y:y+.14,w:.6,h:.6,f:n.bg,l:n.l},t(1,y+.14,.6,.6,String(i+1),20,{c:n.k,...H}),t(1.85,y,10.4,.88,x,24,{b:1,...K})]}),
  t(.8,5.15,11.7,.4,'Alur 3 JP (105 menit)',16,{f:'H',c:'1F6B4F',...K}),
  ...al.flatMap(([a,m,c])=>{const w=11.7*m/105,n=N[c];const e=[r(gx,5.62,w-.06,.95,n.bg,n.l,{rd:.12}),t(gx+.02,5.66,w-.1,.87,[[a+'\n',{b:1}],m+' mnt'],14,{c:n.k})];gx+=w;return e})],
 {catatan:'Kalau waktu kurang, bagian E pada LKPD bisa dijadikan tugas.'}));

d.push(slide('peach',TAG,'Dua harimau ini jenisnya sama',[
  F(.8,1.9,4.1,3.5,'harimau-oranye'),F(5.05,1.9,4.1,3.5,'harimau-putih'),
  t(.8,5.45,4.1,.5,'harimau benggala oranye',19,{b:1}),t(5.05,5.45,4.1,.5,'harimau benggala putih',19,{b:1}),
  r(9.35,1.9,3.15,4.05,'FFFFFF',N.peach.l),t(9.55,1.9,2.8,4.05,'Bisakah dua induk oranye mempunyai anak berwarna putih?',25,{b:1,lh:1.28}),
  t(.8,6.12,11.7,.65,'Tulis dugaanmu. Jawabannya kita buktikan sebelum pelajaran selesai.',21,{b:1,c:'94500F'})],
 {catatan:'Jangan beri jawabannya dulu. Pembuka ini berasal dari berita nyata: pada Maret 2026 lahir tiga anak harimau benggala di Taman Safari Prigen, satu di antaranya putih. Beritanya dipakai untuk latihan di rumah. Harimau di foto bukan harimau Prigen.'}));

const ml=[['1822','Lahir di daerah yang kini masuk Republik Ceko','pink'],['1856–1863','Menyilangkan ercis di kebun biara','mint'],['1866','Hasilnya terbit, tetapi hampir tidak diperhatikan','peach'],['1900','Ilmuwan lain menemukan pola yang sama','biru']];
d.push(slide('biru',TAG,'Gregor Johann Mendel',[
  F(.8,1.9,4.0,3.55,'ercis-kebun'),t(.8,5.5,4,.5,'tanaman ercis di kebun',17,{b:1}),
  ...ml.flatMap(([a,b,c],i)=>{const n=N[c],y=1.9+i*1.03;return [r(5.05,y,7.45,.9,n.m,n.l,{rd:.16}),r(5.2,y+.13,2.1,.64,n.bg,n.l,{rd:.14}),t(5.2,y+.13,2.1,.64,a,19,{c:n.k,...H}),t(7.5,y,4.85,.9,b,18,{b:1,lh:1.15,...K})]}),
  r(.8,6.05,11.7,.8,'DCEDF8',null),t(1.1,6.05,11.1,.8,'Mendel adalah biarawan. Sekarang ia dikenal sebagai Bapak Genetika.',21,{b:1})],
 {catatan:'Mendel wafat tahun 1884, jadi ia tidak sempat tahu karyanya diakui. Koreksi buku siswa hlm. 149: tertulis diakui 26 tahun setelah kematiannya; yang benar sekitar 16 tahun (1884 sampai 1900). Nilai yang bisa dibicarakan: teliti, sabar, dan jujur mencatat data.'}));

const al5=[['Banyak varietas','sifatnya mudah dibedakan'],['Bisa menyerbuk sendiri','sifat murni mudah dijaga'],['Mudah dikawinsilangkan','serbuk sari bisa dipindah dengan tangan'],['Cepat berbuah','tidak perlu menunggu lama'],['Bijinya banyak','datanya cukup untuk dihitung']];
d.push(slide('mint',TAG,'Mengapa Mendel memilih ercis?',[
  F(.8,1.9,4.2,4.9,'ercis',{px:30}),
  ...al5.flatMap(([a,b],i)=>{const n=N[L[i]],y=1.9+i*.99;return [r(5.25,y,7.25,.87,n.m,n.l,{rd:.16}),{k:'o',x:5.4,y:y+.16,w:.55,h:.55,f:n.bg,l:n.l},t(5.4,y+.16,.55,.55,String(i+1),18,{c:n.k,...H}),t(6.12,y,2.75,.87,a,19,{c:n.k,lh:1.05,...H,...K}),t(8.95,y,3.45,.87,b,17,{s:i+1,lh:1.15,...K})]})],
 {catatan:'Buku siswa hlm. 145–146. Ercis juga disebut kacang kapri. Tanyakan: apa jadinya kalau Mendel memakai pohon mangga? Ia harus menunggu bertahun-tahun untuk melihat satu keturunan. Ini jawaban soal nomor 1 di buku siswa halaman latihan.'}));

const sf=[['Bentuk biji','bulat','keriput'],['Warna biji','kuning','hijau'],['Warna bunga','ungu','putih'],['Bentuk polong','menggembung','berlekuk'],['Warna polong','hijau','kuning'],['Letak bunga','di ketiak batang','di ujung batang'],['Tinggi batang','tinggi','pendek']];
d.push(slide('peach',TAG,'Tujuh sifat yang diamati Mendel',[
  ...['Sifat','Pilihan 1','Pilihan 2'].flatMap((a,i)=>{const x=[.8,4.75,8.7][i];return [r(x,1.8,3.8,.6,['E9DEFA','FDE3EA','DCEDF8'][i],null,{rd:.12}),t(x,1.8,3.8,.6,a,19,H)]}),
  ...sf.flatMap((R,j)=>R.map((x,i)=>{const px=[.8,4.75,8.7][i],y=2.5+j*.62;return [r(px,y,3.8,.54,['F6F0FD','FEF2F5','EFF7FC'][i],null,{rd:.1}),t(px,y,3.8,.54,x,19,{b:1})]}).flat())],
 {catatan:'Setiap sifat hanya punya dua pilihan yang jelas, sehingga mudah dihitung. Jangan sebut dulu mana yang dominan. Nanti siswa tahu bahwa semua pilihan 1 ternyata dominan. Perhatikan: biji kuning dominan, tetapi polong hijau dominan. Ini dua sifat yang berbeda.'}));

const P=(x,y,f,o)=>F(x,y,1.25,1.2,f==='u'?'ercis-ungu':'ercis-putih',o);
d.push(slide('lilac',TAG,'Percobaan Mendel',[
  r(.8,1.85,1.9,1.4,'FDE3EA','F3A9BE',{rd:.16}),t(.8,1.85,1.9,1.4,[['Induk\n',{b:1}],'(P)'],20,{c:'A83458'}),P(4.35,1.95,'u'),t(5.65,1.95,.9,1.2,'×',40,H),P(6.6,1.95,'p'),
  r(.8,3.45,1.9,1.4,'D6F2E7','8CCFB3',{rd:.16,s:1}),t(.8,3.45,1.9,1.4,[['Anak\n',{b:1}],'(F1)'],20,{c:'1F6B4F',s:1}),...[0,1,2,3].map(i=>P(3.2+i*1.5,3.55,'u',{s:1})),
  r(.8,5.05,1.9,1.4,'DCEDF8','9CC8E8',{rd:.16,s:2}),t(.8,5.05,1.9,1.4,[['Cucu\n',{b:1}],'(F2)'],20,{c:'1D5F8C',s:2}),...[0,1,2,3].map(i=>P(3.2+i*1.5,5.15,i<3?'u':'p',{s:2})),
  r(9.35,1.85,3.15,1.4,'FFFFFF','F3A9BE',{rd:.16}),t(9.45,1.85,2.95,1.4,'Ungu murni dikawinkan dengan putih murni.',17,{b:1,lh:1.2}),
  r(9.35,3.45,3.15,1.4,'FFFFFF','8CCFB3',{rd:.16,s:1}),t(9.45,3.45,2.95,1.4,'Semuanya ungu! Ke mana warna putihnya?',17,{b:1,lh:1.2,s:1}),
  r(9.35,5.05,3.15,1.4,'FFFFFF','9CC8E8',{rd:.16,s:2}),t(9.45,5.05,2.95,1.4,'F1 dikawinkan sesamanya. Putih muncul lagi!',17,{b:1,lh:1.2,s:2})],
 {catatan:'Klik 1: minta siswa menebak warna F1 sebelum dibuka. Banyak yang menjawab ungu muda. Klik 2: tebak warna F2. "Murni" artinya kalau menyerbuk sendiri, keturunannya selalu sama. Gambar F2 menunjukkan perbandingan, bukan jumlah sebenarnya.'}));

d.push(slide('biru',TAG,'Hitung data asli Mendel',[
  ...['Hasil F2','Dominan','Resesif','Dominan : Resesif'].flatMap((a,i)=>{const x=[.8,4.0,6.8,9.6][i],w=[3.05,2.65,2.65,2.9][i];return [r(x,1.9,w,.75,'DCEDF8','9CC8E8',{rd:.14}),t(x,1.9,w,.75,a,18,{c:'1D5F8C',...H})]}),
  ...[['Warna bunga','705 ungu','224 putih','3,1 : 1'],['Tinggi batang','787 tinggi','277 pendek','2,8 : 1']].flatMap((R,j)=>R.flatMap((x,i)=>{const px=[.8,4.0,6.8,9.6][i],w=[3.05,2.65,2.65,2.9][i],y=2.8+j*1.1,q=i===3?{s:1}:{};return [r(px,y,w,.95,i===3?'D6F2E7':'FFFFFF','9CC8E8',{rd:.14}),t(px,y,w,.95,x,i===3?28:21,{b:1,...q})]})),
  r(.8,5.15,11.7,1.6,'DCEDF8',null,{s:1}),t(1.1,5.15,11.1,1.6,[['Hampir selalu mendekati 3 : 1.\n',{b:1,c:'1D5F8C'}],'Dari sekitar empat tanaman F2, tiga menampilkan sifat dominan dan satu menampilkan sifat resesif.'],22,{lh:1.3,s:1,...K})],
 {dua:1,catatan:'705 ÷ 224 = 3,15 dan 787 ÷ 277 = 2,84. Siswa menghitung empat data lainnya di LKPD bagian A. Tekankan bahwa hasil nyata jarang tepat 3 : 1, makin banyak datanya makin mendekati. Alasan munculnya 3 : 1 dibahas di pertemuan berikutnya.'}));

d.push(slide('pink',TAG,'Dominan dan resesif',[
  ...[['Dominan','Sifat yang tetap tampak walaupun bercampur dengan sifat lain.','ercis-ungu','ungu','lilac'],['Resesif','Sifat yang tertutup. Baru tampak kalau tidak ada yang dominan.','ercis-putih','putih','mint']].flatMap(([a,b,f,g,c],i)=>{const n=N[c],x=.8+i*5.98;return [r(x,1.9,5.72,3.05,n.m,n.l,{rd:.25}),F(x+.2,2.1,2.1,2.15,f),t(x+.2,4.3,2.1,.5,g,18,{b:1}),t(x+2.5,2.05,3.1,.65,a,27,{c:n.k,...H,...K}),t(x+2.5,2.75,3.05,2.1,b,19,{va:'a',lh:1.25,...K})]}),
  r(.8,5.15,11.7,1.65,'FDE3EA',null,{s:1}),t(1.1,5.15,11.1,1.65,[['Hati-hati! ',{b:1,c:'A83458'}],'Dominan bukan berarti lebih baik, lebih kuat, atau lebih banyak jumlahnya. Artinya hanya: sifat itu yang tampak ketika keduanya bertemu.'],22,{lh:1.3,s:1,...K})],
 {catatan:'Buku siswa memakai kata "kuat" dan "lemah". Jelaskan bahwa itu hanya kiasan. Ada sifat dominan yang jarang dijumpai, dan ada sifat resesif yang umum.'}));

d.push(slide('mint',TAG,'P, F1, dan F2',[
  ...[['P','Parental','induk yang disilangkan','pink'],['F1','Filial 1','keturunan pertama (anak)','mint'],['F2','Filial 2','keturunan kedua (cucu)','biru']].flatMap(([a,b,c,w],i)=>{const n=N[w],y=1.9+i*1.28;return [r(.8,y,7.1,1.12,n.m,n.l),r(1,y+.16,1.2,.8,n.bg,n.l,{rd:.14}),t(1,y+.16,1.2,.8,a,28,{c:n.k,...H}),t(2.45,y,2,1.12,b,23,{c:n.k,...H,...K}),t(4.4,y,3.4,1.12,c,19,{b:1,lh:1.15,...K})]}),
  r(8.15,1.9,4.35,3.68,N.peach.m,N.peach.l,{rd:.25}),t(8.4,2.05,3.9,.6,'Gamet (G)',25,{c:N.peach.k,...H}),t(8.4,2.7,3.9,2.75,'Sel kelamin.\n\nPada hewan: sperma dan sel telur.\nPada ercis: inti sperma di serbuk sari dan sel telur di bakal biji.',18,{lh:1.25,va:'a',...K}),
  r(.8,5.85,11.7,.95,'D6F2E7',null,{s:1}),t(1.1,5.85,11.1,.95,'Gamet jantan + gamet betina = keturunan',25,{c:'1F6B4F',s:1,...H})],
 {catatan:'Buku siswa hlm. 146. "Parental" dari kata parent (orang tua), "filial" dari bahasa Latin yang berarti anak.'}));

d.push(slide('biru',TAG,'Gen dan alel',[
  r(.8,1.9,5.72,3.3,N.biru.m,N.biru.l,{rd:.25}),t(1.05,2.02,5.2,.6,'Gen: petunjuk untuk satu sifat',23,{c:N.biru.k,...H,...K}),
  {k:'r',x:1.3,y:3.1,w:4.7,h:.42,f:'E4E0EA',rd:.2},{k:'r',x:1.3,y:4.1,w:4.7,h:.42,f:'E4E0EA',rd:.2},...kotak(3,2.86,1,.9,'U','lilac'),...kotak(3,3.86,1,.9,'u','mint'),t(4.15,2.6,1.9,.5,'dari satu induk',14),t(4.05,4.52,2.1,.5,'dari induk lain',14),
  r(6.78,1.9,5.72,3.3,N.lilac.m,N.lilac.l,{rd:.25}),t(7.03,2.02,5.2,.6,'Alel: pilihan bentuk gennya',23,{c:N.lilac.k,...H,...K}),
  ...kotak(7.1,2.85,.95,.9,'U','lilac'),t(8.25,2.85,4.1,.9,'alel untuk bunga ungu (dominan)',18,{b:1,lh:1.15,...K}),...kotak(7.1,3.95,.95,.9,'u','mint'),t(8.25,3.95,4.1,.9,'alel untuk bunga putih (resesif)',18,{b:1,lh:1.15,...K}),
  r(.8,5.45,11.7,1.35,'DCEDF8',null,{s:1}),t(1.1,5.45,11.1,1.35,'Setiap tanaman memiliki dua alel untuk satu sifat: satu dari induk jantan dan satu dari induk betina.',22,{b:1,lh:1.3,s:1,...K})],
 {catatan:'Batang abu-abu adalah sepasang kromosom, sambungan dari pertemuan Kromosom, DNA, dan Gen. Perumpamaan: gen = menu "minuman", alel = "teh" atau "susu". Buku siswa hlm. 146 menulis "pasangan gen disebut alel"; lebih tepatnya, alel adalah bentuk-bentuk berbeda dari gen yang sama.'}));

d.push(slide('peach',TAG,'Aturan menulis huruf alel',[
  ...[['Ambil huruf pertama dari sifat dominan','Ungu → U'],['Dominan ditulis dengan huruf kapital','U'],['Resesif memakai huruf yang sama, tetapi huruf kecil','u, bukan P'],['Kalau bercampur, huruf kapital ditulis di depan','Uu, bukan uU']].flatMap(([a,b],i)=>{const n=N[L[i]],y=1.9+i*.97;return [r(.8,y,8.3,.84,n.m,n.l,{rd:.16}),{k:'o',x:.95,y:y+.15,w:.54,h:.54,f:n.bg,l:n.l},t(.95,y+.15,.54,.54,String(i+1),18,{c:n.k,...H}),t(1.7,y,7.3,.84,a,20,{b:1,...K}),r(9.3,y,3.2,.84,'FFFFFF',n.l,{rd:.16}),t(9.3,y,3.2,.84,b,22,{c:n.k,s:i+1,...H})]}),
  r(.8,5.95,11.7,.85,'FDE8D7',null),t(1.1,5.95,11.1,.85,'Tulis U besar dan u kecil dengan jelas supaya tidak tertukar!',21,{b:1})],
 {catatan:'Kesalahan yang paling sering: memakai dua huruf berbeda (U untuk ungu, P untuk putih). Satu sifat hanya memakai satu huruf.'}));

d.push(slide('lilac',TAG,'Genotipe dan fenotipe',[
  ...[['Genotipe','Susunan alelnya','Tidak terlihat dari luar','Uu','biru'],['Fenotipe','Sifat yang tampak','Bisa dilihat atau diukur','','pink']].flatMap(([a,b,c,g,w],i)=>{const n=N[w],x=.8+i*5.98;return [r(x,1.9,5.72,3.2,n.m,n.l,{rd:.25}),t(x+.25,2.05,3.2,.65,a,28,{c:n.k,...H,...K}),t(x+.25,2.75,3.1,.95,b,21,{b:1,...K}),t(x+.25,3.75,3.1,1.1,c,18,{lh:1.2,...K}),...(i?[F(x+3.45,2.2,2.05,2.1,'ercis-ungu'),t(x+3.45,4.35,2.05,.5,'ungu',20,{b:1})]:kotak(x+3.45,2.5,2.05,1.6,g,'lilac'))]}),
  r(.8,5.35,11.7,1.45,'E9DEFA',null,{s:1}),t(1.1,5.35,11.1,1.45,[['Ingat: ',{b:1,c:'5A3D9C'}],'genotipe itu seperti ',['resep',{b:1}],', fenotipe itu seperti ',['kue yang sudah jadi',{b:1}],'.'],24,{s:1})],
 {catatan:'Buku siswa memakai tulisan genotip dan fenotip; keduanya bermakna sama. Di KBBI bentuknya genotipe dan fenotipe. Fenotipe juga bisa dipengaruhi lingkungan, misalnya tanaman yang kurang pupuk menjadi pendek.'}));

d.push(slide('mint',TAG,'Homozigot dan heterozigot',[
  ...[['UU','Homozigot dominan','dua alel sama, dominan','ercis-ungu','ungu','lilac'],['Uu','Heterozigot','dua alel berbeda','ercis-ungu','ungu','peach'],['uu','Homozigot resesif','dua alel sama, resesif','ercis-putih','putih','mint']].flatMap(([g,a,b,f,w,c],i)=>{const n=N[c],x=.8+i*3.98;return [r(x,1.85,3.74,3.75,n.m,n.l,{rd:.22}),...kotak(x+.2,2.02,1.5,1.45,g,c),F(x+1.9,2.02,1.64,1.45,f,{s:i+1}),t(x+.1,3.6,3.54,.55,a,20,{c:n.k,...H}),t(x+.1,4.15,3.54,.5,b,17),t(x+.1,4.75,3.54,.65,'fenotipe: '+w,20,{b:1,s:i+1})]}),
  r(.8,5.8,11.7,1.0,'D6F2E7',null,{s:3}),t(1.1,5.8,11.1,1.0,'UU dan Uu sama-sama ungu. Dari warnanya saja, genotipenya belum tentu ketahuan.',21,{b:1,s:3})],
 {catatan:'Homo = sama, hetero = berbeda. Tanyakan fenotipenya sebelum foto dibuka. Pesan di bawah menjadi jawaban LKPD bagian E nomor 1.'}));

const lt=[['TT','tinggi','homozigot dominan'],['kk','hijau','homozigot resesif'],['Bb','bulat','heterozigot']];
d.push(slide('biru',TAG,'Coba tentukan!',[
  t(.8,1.72,11.7,.55,'T = batang tinggi, t = pendek    ·    K = biji kuning, k = hijau    ·    B = biji bulat, b = keriput',18,{b:1}),
  ...['Genotipe','Fenotipe','Jenisnya'].flatMap((a,i)=>{const x=[.8,3.6,7.4][i],w=[2.65,3.65,5.1][i];return [r(x,2.4,w,.65,'DCEDF8','9CC8E8',{rd:.12}),t(x,2.4,w,.65,a,20,{c:'1D5F8C',...H})]}),
  ...lt.flatMap((R,j)=>R.flatMap((x,i)=>{const px=[.8,3.6,7.4][i],w=[2.65,3.65,5.1][i],y=3.2+j*1.2;return [r(px,y,w,1.05,i?'FFFFFF':'E9DEFA','9CC8E8',{rd:.14}),t(px,y,w,1.05,x,i?23:32,i?{b:1,s:j+1}:{c:'5A3D9C',...H})]}))],
 {dua:1,catatan:'Beri waktu 2 menit, lalu bahas satu per satu. Pola yang sama ada di LKPD bagian D.'}));

d.push(slide('peach',TAG,'Gamet hanya membawa satu alel',[
  ...[['Uu',['U','u'],'dua macam gamet','pink'],['UU',['U'],'satu macam gamet','biru'],['uu',['u'],'satu macam gamet','mint']].flatMap(([g,G,k,c],i)=>{const n=N[c],x=.8+i*3.98;return [r(x,1.9,3.74,3.35,n.m,n.l,{rd:.22}),...kotak(x+1.07,2.05,1.6,1,g,c),{k:'t',x:x+1.07,y:3.07,w:1.6,h:.4,t:'↓',z:22,b:1,s:i+1},...G.flatMap((q,j)=>{const px=G.length>1?x+.75+j*1.3:x+1.4;return [{k:'o',x:px,y:3.48,w:.95,h:.95,f:'FFFFFF',l:n.l,s:i+1},t(px,3.48,.95,.95,q,28,{c:n.k,s:i+1,...H})]}),t(x+.1,4.55,3.54,.55,k,18,{b:1,s:i+1})]}),
  r(.8,5.5,11.7,1.3,'FDE8D7',null,{s:3}),t(1.1,5.5,11.1,1.3,[['Saat gamet terbentuk, pasangan alel berpisah.',{b:1,c:'94500F'}],' Inilah inti Hukum I Mendel yang kita pakai di pertemuan berikutnya.'],22,{lh:1.3,s:3,...K})],
 {catatan:'Kesalahan yang sering muncul: menulis gamet dari Uu sebagai "Uu". Gamet selalu satu huruf untuk satu sifat. Dari UU sebenarnya terbentuk banyak gamet, tetapi semuanya membawa U, sehingga cukup ditulis satu macam.'}));

d.push(slide('mint',TAG,'Apa saja gametnya?',[
  ...[['TT','T'],['Tt','T dan t'],['kk','k'],['Bb','B dan b'],['bb','b'],['Kk','K dan k']].flatMap(([g,a],i)=>{const n=N[L[i%5]],x=.8+(i%3)*3.98,y=1.9+Math.floor(i/3)*2.45;return [r(x,y,3.74,2.25,n.m,n.l),t(x,y+.1,3.74,1,g,40,{c:n.k,...H}),r(x+.35,y+1.2,3.04,.82,'FFFFFF',n.l,{rd:.16}),t(x+.35,y+1.2,3.04,.82,a,25,{b:1,s:1})]})],
 {dua:1,catatan:'Minta enam siswa menjawab cepat bergantian. Setelah jawaban dibuka, tanyakan: genotipe seperti apa yang menghasilkan dua macam gamet? Jawabannya heterozigot.'}));

d.push(slide('lilac',TAG,'Kembali ke harimau',[
  F(.8,1.9,2.9,2.2,'harimau-oranye'),F(.8,4.3,2.9,2.2,'harimau-putih'),
  r(3.95,1.9,4.1,2.2,'FFFFFF',N.peach.l),t(4.1,1.9,3.8,2.2,[['J',{b:1,c:'94500F'}],' = alel oranye (jingga)\nGenotipe harimau oranye: ',['JJ atau Jj',{b:1,c:'94500F'}]],20,{lh:1.35,...K}),
  r(3.95,4.3,4.1,2.2,'FFFFFF',N.biru.l),t(4.1,4.3,3.8,2.2,[['j',{b:1,c:'1D5F8C'}],' = alel putih\nGenotipe harimau putih: ',['jj',{b:1,c:'1D5F8C'}]],20,{lh:1.35,...K}),
  r(8.3,1.9,4.2,4.6,'E9DEFA','C9B3EE',{rd:.25,s:1}),t(8.55,1.9,3.7,4.6,[['Jawabannya: bisa!\n',{b:1,c:'5A3D9C'}],'Kalau kedua induk bergenotipe Jj, keduanya berwarna oranye, tetapi masing-masing menyimpan alel j. Anak yang menerima j dari kedua induk menjadi jj, yaitu putih.'],20,{lh:1.35,s:1,...K})],
 {dua:1,catatan:'Minta siswa membandingkan dengan dugaan di awal. Harimau putih bukan jenis yang berbeda dan bukan albino, karena lorengnya masih berwarna gelap. Huruf J dan j hanya kesepakatan kita di kelas.'}));

d.push(slide('peach','PERMAINAN','Kartu istilah (15 menit)',[
  ...[['Acak semua kartu, lalu sebar terbuka di meja.','24 kartu'],['Pasangkan 12 kartu istilah dengan 12 kartu artinya.','6 menit'],['Kelompok yang selesai mengangkat tangan. Guru memeriksa.','periksa'],['Tutup kartunya. Ambil 2 kartu bergantian dan cari pasangannya.','7 menit']].flatMap(([a,b],i)=>{const n=N[L[i]],y=1.9+i*1.0;return [r(.8,y,9,.87,n.m,n.l,{rd:.16}),{k:'o',x:.95,y:y+.16,w:.55,h:.55,f:n.bg,l:n.l},t(.95,y+.16,.55,.55,String(i+1),18,{c:n.k,...H}),t(1.7,y,8,.87,a,20,{b:1,lh:1.12,...K}),r(10,y,2.5,.87,n.bg,n.l,{rd:.16}),t(10,y,2.5,.87,b,20,{c:n.k,...H})]}),
  r(.8,6.0,11.7,.8,'FDE8D7',null),t(1.1,6.0,11.1,.8,'Setiap menemukan pasangan, sebutkan satu contohnya.',21,{b:1})],
 {catatan:'Satu set berisi 24 kartu (satu lembar Folio). Enam set cukup untuk tiga kelas karena bisa dipakai lagi. Kunci pasangan ada di kunci LKPD. Sisakan 2 menit untuk merapikan kartu.'}));

d.push(slide('lilac',TAG,'Kerjakan LKPD (20 menit)',[
  ...['Hitung data asli Mendel.','Warnai hasil percobaannya.','Tuliskan istilah yang tepat.','Lengkapi genotipe, fenotipe, dan gamet.','Jawab dua pertanyaan.'].flatMap((x,i)=>{const y=1.9+i*.8,n=N[L[i]];return [r(.8,y,7.5,.7,n.m,n.l,{rd:.16}),{k:'o',x:.95,y:y+.1,w:.5,h:.5,f:n.bg,l:n.l},t(.95,y+.1,.5,.5,'ABCDE'[i],17,{c:n.k,...H}),t(1.65,y,6.5,.7,x,20,{b:1,...K})]}),
  r(8.6,1.9,3.9,3.9,N.lilac.m,N.lilac.l,{rd:.25}),t(8.6,2.05,3.9,1.2,'⏱️',56),t(8.6,3.3,3.9,.9,'20 menit',38,{c:'5A3D9C',...H}),t(8.8,4.25,3.5,1.4,'Siapkan 2 pensil warna. Boleh memakai kalkulator.',20,{b:1,va:'a'}),
  r(.8,6.05,11.7,.8,'E9DEFA',null),t(1.1,6.05,11.1,.8,'Bagi tugas, lalu periksa jawabannya bersama-sama.',21,{b:1})],
 {catatan:'Kalau kalkulator tidak boleh dipakai, siswa cukup menaksir: 1.850 × 3 = 5.550, hampir sama dengan 5.474. Kunci jawaban ada di aplikasi.'}));

const kuis=(judul,soal,opsi,jawab,bahas)=>({t:'kuis',baru:TAG,judul,soal,opsi,jawab,bahas});
d.push(kuis('Kuis kilat 1','Ercis bergenotipe Uu berbunga ungu. Kata "ungu" pada kalimat ini adalah …',['genotipe','gamet','fenotipe','parental'],2,'Ungu adalah sifat yang tampak, jadi fenotipe. Uu adalah genotipenya.'));
d.push(kuis('Kuis kilat 2','Genotipe yang heterozigot adalah …',['TT','Tt','tt','T'],1,'Heterozigot berarti kedua alelnya berbeda: satu T dan satu t.'));
d.push(kuis('Kuis kilat 3','Biji bulat (B) dominan terhadap keriput (b). Biji keriput pasti bergenotipe …',['BB','Bb','BB atau Bb','bb'],3,'Sifat resesif hanya tampak kalau tidak ada alel dominan, jadi genotipenya pasti bb.'));

d.push(slide('lilac',TAG,'Tiket keluar',[
  ...[['Apa bedanya genotipe dan fenotipe?','pink'],['Tulis gamet dari Tt dan dari tt.','biru'],['Istilah mana yang masih sering tertukar?','mint']].flatMap(([x,c],i)=>{const n=N[c],px=.8+i*3.98;return [r(px,1.9,3.74,2.9,n.m,n.l),t(px+.25,2.05,1,.6,String(i+1),28,{c:n.k,...H,...K}),t(px+.25,2.7,3.28,1.95,x,21,{b:1,va:'a',lh:1.25,...K})]}),
  r(.8,5.1,11.7,1.65,'E9DEFA','C9B3EE'),t(1.1,5.1,11.1,1.65,[['Inti pelajaran hari ini\n',{b:1,c:'5A3D9C'}],'Setiap sifat diatur oleh sepasang alel. Alel dominan menutupi alel resesif, tetapi alel resesif tetap bisa diwariskan.'],20,{lh:1.35,...K})],
 {catatan:'Jawaban nomor 2: Tt menghasilkan T dan t; tt menghasilkan t.'}));
d.push(B.lanjut(TAG,{judul:'Pertemuan berikutnya (2 JP): Persilangan monohibrid',ringkas:['Simulasi: mengambil kancing atau kertas berwarna seperti gamet','Menghitung hasil lalu membandingkan dengan 3 : 1','Membuat papan Punnett'],
 siswa:['Latihan rumah: wacana “Harimau Putih”','20 kancing atau potongan kertas merah','20 kancing atau potongan kertas putih','Ukurannya sama, kertas dilipat kecil','2 kantong yang tidak tembus pandang','Buku siswa Bab 6 dan kalkulator'],
 guru:['LKPD Persilangan monohibrid','Cadangan potongan kertas merah dan putih','Tabel rekap kelas di papan tulis'],
 catatan:'Buku siswa Aktivitas 6.1 meminta 100 kancing merah dan 100 putih. Cukup 20 dan 20 per kelompok karena setiap kancing dikembalikan setelah diambil. Latihan rumah ada di tombol Tugas.'}));
B.deck.bab6p2=d;
const U='bahan/bab6/IPA9_Bab6_';
(B.file=B.file||{}).bab6p2={lkpd:[{nama:'🖨️ Buka LKPD (PDF, cetak Folio)',url:U+'Mendel_LKPD.pdf'},{nama:'✏️ Unduh LKPD (Word, bisa diedit)',url:U+'Mendel_LKPD.docx'},{nama:'🃏 Kartu istilah (PDF, cetak Folio, 1 lembar per kelompok)',url:U+'Mendel_Kartu_Istilah.pdf'},{nama:'✏️ Unduh kartu istilah (Word, bisa diedit)',url:U+'Mendel_Kartu_Istilah.docx'},{nama:'🔑 Buka kunci guru (PDF, cetak Folio)',url:U+'Mendel_Kunci_LKPD.pdf'},{nama:'✏️ Unduh kunci (Word, bisa diedit)',url:U+'Mendel_Kunci_LKPD.docx'}],
 tugas:[{nama:'📰 Latihan rumah: Harimau putih (PDF, cetak Folio)',url:U+'Literasi_Harimau.pdf'},{nama:'✏️ Unduh latihan (Word, bisa diedit)',url:U+'Literasi_Harimau.docx'},{nama:'🔑 Kunci latihan literasi (PDF)',url:U+'Literasi_Harimau_Kunci.pdf'}]};
})();
