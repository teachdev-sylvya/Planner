/* IPA 9 · BAB 6 · Kromosom, DNA, dan gen (2 JP) */
(function(){
const B=window.BAHAN,{t,r,slide,nada:N}=B;const TAG='BAB 6 · KROMOSOM, DNA, DAN GEN';
const H={f:'H',b:1},K={al:'k'};const d=[];const L=['pink','peach','mint','biru','lilac'];

d.push(slide('lilac','Sampul','',[
  r(.95,1.25,3.3,.5,'E9DEFA',null,{rd:.25}),t(.95,1.25,3.3,.5,'BAB 6 · 2 JP',15,{f:'H',c:'5A3D9C'}),
  t(.95,2,6.3,2.5,'Kromosom, DNA, dan Gen',50,{lh:1.08,va:'a',...H,...K}),
  t(.95,4.55,6,.8,'IPA Kelas IX\nSMP Negeri 5 Tangerang',18,{c:'6C5F80',...K}),
  ...[['📚','Kromosom','ibarat buku resep','pink'],['🧬','DNA','ibarat tulisan di dalamnya','biru'],['📝','Gen','ibarat satu resep','mint']].flatMap(([e,a,b,c],i)=>{const n=N[c],y=.95+i*1.92;return [r(7.6,y,4.8,1.76,n.m,n.l,{rd:.25}),t(7.75,y,1.5,1.76,e,48),t(9.3,y+.3,3,.6,a,25,{c:n.k,...H,...K}),t(9.3,y+.92,3.05,.5,b,18,K)]})],
 {judul:'Kromosom, DNA, dan Gen',catatan:'SIAPKAN: LKPD sejumlah kelompok (cetak Folio). Tidak ada praktikum dan tidak ada alat khusus. Siswa memakai buku siswa hlm. 142–145. Sisihkan 5 menit untuk mengecek kesiapan proyek bioteknologi.'}));

const tj=[['Mengurutkan sel, inti, kromosom, DNA, dan gen','pink'],['Membedakan kromosom, DNA, dan gen','biru'],['Menjelaskan bagaimana gen menentukan sifat','mint']];
const al=[['Pembuka',7,'pink'],['Kromosom dan DNA',18,'peach'],['Gen dan sifat',12,'biru'],['LKPD',18,'mint'],['Proyek',5,'lilac'],['Penutup',10,'pink']];let gx=.8;
d.push(slide('mint',TAG,'Setelah pelajaran ini, kalian bisa …',[
  ...tj.flatMap(([x,c],i)=>{const n=N[c],y=1.9+i*1.05;return [r(.8,y,11.7,.88,n.m,n.l),{k:'o',x:1,y:y+.14,w:.6,h:.6,f:n.bg,l:n.l},t(1,y+.14,.6,.6,String(i+1),20,{c:n.k,...H}),t(1.85,y,10.4,.88,x,24,{b:1,...K})]}),
  t(.8,5.15,11.7,.4,'Alur 2 JP (70 menit)',16,{f:'H',c:'1F6B4F',...K}),
  ...al.flatMap(([a,m,c])=>{const w=11.7*m/70,n=N[c];const e=[r(gx,5.62,w-.06,.95,n.bg,n.l,{rd:.12}),t(gx+.02,5.66,w-.1,.87,[[a+'\n',{b:1}],m+' mnt'],m<6?11:14,{c:n.k})];gx+=w;return e})],
 {catatan:'Kalau waktu kurang, bagian E pada LKPD bisa dijadikan tugas.'}));

d.push(slide('peach',TAG,'Mengapa anak kucing mirip induknya?',[
  r(.8,1.95,4.6,4.85,N.peach.m,N.peach.l,{rd:.3}),t(.8,2.5,4.6,2,'🐈',92),t(.8,4.7,4.6,1.2,'🐱 🐱 🐱',50),
  r(5.7,1.95,6.8,2.3,'FFFFFF',N.peach.l),t(6,1.95,6.2,2.3,'Anak kucing punya warna bulu yang mirip induknya, tetapi tidak sama persis. Apa yang diwariskan?',25,{b:1,lh:1.25,...K}),
  r(5.7,4.5,6.8,2.3,N.peach.bg,null,{s:1}),t(6,4.5,6.2,2.3,[['Yang diwariskan adalah ',{}],['petunjuk',{b:1,c:'94500F'}],[' untuk membentuk tubuhnya. Petunjuk itu tersimpan di dalam sel dan disebut ',{}],['gen',{b:1,c:'94500F'}],'.'],22,{lh:1.3,s:1,...K})],
 {dua:1,catatan:'Contohnya sengaja memakai hewan supaya semua siswa nyaman, termasuk yang tidak tinggal bersama orang tua kandungnya. Siswa yang ingin bercerita tentang keluarganya boleh, tetapi jangan diminta.'}));

const sg=[['🫧','Sel','penyusun tubuh'],['🟣','Inti sel','pusat pengatur sel'],['❌','Kromosom','DNA yang digulung rapat'],['🧬','DNA','untai ganda berpilin'],['🔖','Gen','potongan DNA']];
d.push(slide('biru',TAG,'Dari yang besar ke yang kecil',[
  ...sg.flatMap(([e,a,b],i)=>{const n=N[L[i]],x=.8+i*2.4,q=i?{s:i}:{};return [r(x,2.0,2.06,3.3,n.m,n.l,q),a==='Kromosom'?{k:'t',x,y:2.15,w:2.06,h:1.3,t:'X',z:64,f:'H',b:1,c:n.k,...q}:t(x,2.15,2.06,1.3,e,48,q),t(x+.03,3.45,2,.6,a,21,{c:n.k,...q,...H}),t(x+.12,4.05,1.82,1.1,b,17,{va:'a',lh:1.2,...q})].concat(i<4?[{k:'a',x:x+2.09,y:3.4,w:.28,h:.34,c:'9CC8E8',s:i+1}]:[])}),
  r(.8,5.6,11.7,1.2,'DCEDF8',null,{s:4}),t(1.1,5.6,11.1,1.2,'Gen ada di DNA, DNA dikemas menjadi kromosom, dan kromosom ada di dalam inti sel.',22,{b:1,s:4,...K})],
 {catatan:'Buku siswa hlm. 142–143, Gambar 6.1. Klik satu per satu sambil bertanya "Di dalamnya ada apa?". Bentuk X adalah kromosom yang sudah menggandakan diri saat sel akan membelah; di luar waktu itu DNA terurai seperti benang.'}));

const bk=[['🏠','Sel','dapur'],['🗄️','Inti sel','lemari buku'],['📚','Kromosom','buku resep'],['🔤','DNA','tulisan di buku'],['📝','Gen','satu resep'],['🍞','Protein','makanan yang jadi']];
d.push(slide('peach',TAG,'Bayangkan sebuah dapur',bk.flatMap(([e,a,b],i)=>{const x=.8+(i%3)*3.98,y=1.9+Math.floor(i/3)*2.5,q={s:i+1},n=N[L[i%5]];return [r(x,y,3.74,2.3,n.m,n.l),t(x+.12,y+.15,1.3,1.15,e,42),t(x+1.45,y+.15,2.2,1.15,a,23,{c:n.k,...H,...K}),r(x+.2,y+1.38,3.34,.76,'FFFFFF',n.l,{rd:.18,...q}),t(x+.25,y+1.38,3.24,.76,b,20,{b:1,...q})]}),
 {dua:1,catatan:'Sambungkan dengan proyek Dapur Bioteknologi. Tulisan di buku resep tidak semuanya resep; begitu juga DNA, tidak semua bagiannya gen. Perumpamaan ini dipakai lagi di LKPD bagian D.'}));

d.push(slide('pink',TAG,'Kromosom manusia',[
  r(.8,1.9,4.3,4.9,N.pink.m,N.pink.l,{rd:.3}),t(.8,2.2,4.3,1.5,'46',88,{c:N.pink.k,...H}),t(.8,3.75,4.3,.6,'kromosom di sel tubuh',20,{b:1}),t(.8,4.5,4.3,1.1,'= 23 pasang',32,{c:N.pink.k,...H}),
  ...[['👩','23 dari ibu','lewat sel telur','peach'],['👨','23 dari ayah','lewat sel sperma','biru']].flatMap(([e,a,b,c],i)=>{const n=N[c],x=5.4+i*3.62;return [r(x,1.9,3.48,2.3,n.m,n.l),t(x,1.98,3.48,.95,e,40),t(x,2.95,3.48,.55,a,23,{c:n.k,...H}),t(x,3.5,3.48,.5,b,18)]}),
  r(5.4,4.4,7.1,2.4,'FFFFFF',N.pink.l,{s:1}),t(5.7,4.4,6.5,2.4,[['22 pasang autosom',{b:1,c:'A83458'}],': mengatur sifat tubuh\n',['1 pasang kromosom kelamin',{b:1,c:'A83458'}],'\nXX = perempuan, XY = laki-laki'],22,{lh:1.4,s:1,...K})],
 {catatan:'Sel kelamin (sperma dan sel telur) hanya membawa 23 kromosom, sehingga saat bergabung jumlahnya kembali 46. Jumlah kromosom tidak menunjukkan kecerdasan atau ukuran makhluk hidup: ercis 14, padi 24, kucing 38.'}));

const WB={A:'pink',T:'peach',G:'mint',C:'biru'},PS={A:'T',T:'A',G:'C',C:'G'};
const tangga=(x,y,s,w,bawah)=>[{k:'r',x,y,w:s.length*w,h:.13,f:'5A3D9C',rd:.06},{k:'r',x,y:y+2.02,w:s.length*w,h:.13,f:'5A3D9C',rd:.06},
 ...[...s].flatMap((c,i)=>{const p=PS[c],n=N[WB[c]],m=N[WB[p]],px=x+i*w+w*.14,pw=w*.72,q=bawah?{s:bawah}:{};return [{k:'r',x:px,y:y+.13,w:pw,h:.93,f:n.bg,l:n.l,rd:0},t(px,y+.13,pw,.93,c,26,{c:n.k,...H}),...(bawah?[{k:'r',x:px,y:y+1.08,w:pw,h:.93,f:'FFFFFF',l:m.l,d:1,rd:0},t(px,y+1.08,pw,.93,'?',24,{c:'9A8FB0',...H})]:[]),{k:'r',x:px,y:y+1.08,w:pw,h:.93,f:m.bg,l:m.l,rd:0,...q},t(px,y+1.08,pw,.93,p,26,{c:m.k,...H,...q})]})];
d.push(slide('lilac',TAG,'DNA: tangga yang berpilin',[
  ...tangga(.95,1.95,'ATGCTAGC',.86),
  r(8.1,1.9,4.4,2.3,N.lilac.m,N.lilac.l),t(8.35,1.9,3.9,2.3,[['Sisi tangga\n',{b:1,c:'5A3D9C'}],'gula dan fosfat\n',['Anak tangga\n',{b:1,c:'5A3D9C'}],'pasangan basa nitrogen'],20,{lh:1.25,...K}),
  ...[['A','T','Adenin','Timin'],['G','C','Guanin','Sitosin']].flatMap(([a,b,c,e],i)=>{const x=.8+i*5.95,n=N[WB[a]],m=N[WB[b]];return [r(x,4.5,5.75,1.2,'FFFFFF','C9B3EE'),r(x+.2,4.67,.86,.86,n.bg,n.l,{rd:.12}),t(x+.2,4.67,.86,.86,a,28,{c:n.k,...H}),r(x+1.2,4.67,.86,.86,m.bg,m.l,{rd:.12}),t(x+1.2,4.67,.86,.86,b,28,{c:m.k,...H}),t(x+2.25,4.5,3.4,1.2,c+' – '+e,21,{b:1,...K})]}),
  r(.8,5.95,11.7,.85,'E9DEFA',null),t(1.1,5.95,11.1,.85,'A selalu berpasangan dengan T. G selalu berpasangan dengan C.',22,{b:1})],
 {catatan:'Cara mengingat: A–T (Api–Tungku), G–C (Gula–Coklat). Bentuk berpilin ini disebut double helix. Koreksi buku siswa hlm. 143: tertulis Watson dan Crick memakai mikroskop elektron. Sebenarnya mereka menyusun model DNA berdasarkan data difraksi sinar-X, antara lain dari Rosalind Franklin dan Maurice Wilkins.'}));

d.push(slide('biru',TAG,'Lengkapi pasangannya!',[
  t(.8,1.75,11.7,.5,'Jika satu sisi DNA sudah diketahui, sisi lainnya pasti bisa ditebak.',21,K),
  ...tangga(1.55,2.5,'TACGGATC',1.28,1),
  r(.8,5.1,11.7,1.7,'DCEDF8',null,{s:2}),t(1.1,5.1,11.1,1.7,[['Pikirkan: ',{b:1,c:'1D5F8C'}],'kalau sebuah DNA memiliki 20 basa A, berapa jumlah basa T-nya? Jawabannya 20, karena setiap A berpasangan dengan satu T.'],22,{lh:1.3,s:2,...K})],
 {dua:1,catatan:'Minta delapan siswa menjawab bergantian. Ini latihan untuk LKPD bagian B.'}));

d.push(slide('mint',TAG,'Gen: potongan DNA yang berisi petunjuk',[
  {k:'r',x:.8,y:2.35,w:11.7,h:.75,f:'E4E0EA',rd:.15},
  ...[[1.6,2.4,'pink','Gen A'],[5.2,2.1,'peach','Gen B'],[8.9,2.6,'biru','Gen C']].flatMap(([x,w,c,a],i)=>{const n=N[c];return [r(x,2.2,w,1.05,n.bg,n.l,{rd:.12}),t(x,2.2,w,1.05,a,22,{c:n.k,...H}),{k:'r',x:x+w/2-.02,y:3.3,w:.04,h:.45,f:n.l,rd:0},r(x-.35,3.8,w+.7,1.2,'FFFFFF',n.l,{rd:.16}),t(x-.3,3.8,w+.6,1.2,[['petunjuk\n',{}],[['warna bulu',{b:1}],['bentuk telinga',{b:1}],['panjang ekor',{b:1}]][i]],19,{lh:1.2})]}),
  r(.8,5.35,11.7,1.45,'D6F2E7',null,{s:1}),t(1.1,5.35,11.1,1.45,[['Gen',{b:1,c:'1F6B4F'}],' adalah potongan DNA yang berisi petunjuk untuk membuat protein. Bagian abu-abu juga DNA, tetapi bukan gen.'],22,{lh:1.3,s:1,...K})],
 {catatan:'Gambar ini disederhanakan. Kebanyakan sifat, misalnya tinggi badan dan warna kulit, diatur oleh banyak gen sekaligus dan dipengaruhi lingkungan.'}));

const S4=[['📖','DNA','Petunjuk asli tersimpan aman di dalam inti sel.'],['✍️','Transkripsi','Gen disalin menjadi mRNA di dalam inti sel.'],['🏭','Translasi','Ribosom membaca mRNA dan merangkai asam amino.'],['🧱','Protein','Dipakai untuk enzim, hormon, dan struktur sel.']];
d.push(slide('biru',TAG,'Bagaimana gen menjadi sifat?',[
  ...S4.flatMap(([e,a,b],i)=>{const n=N[L[i]],x=.8+i*3.02,q=i?{s:i}:{};return [r(x,1.9,2.6,3.35,n.m,n.l,q),t(x,2.0,2.6,1.15,e,46,q),t(x+.03,3.15,2.54,.55,a,21,{c:n.k,...q,...H}),t(x+.12,3.72,2.36,1.45,b,17,{va:'a',lh:1.22,...q})].concat(i<3?[{k:'a',x:x+2.65,y:3.3,w:.32,h:.38,c:'9CC8E8',s:i+1}]:[])}),
  r(.8,5.5,11.7,1.3,'DCEDF8',null,{s:4}),t(1.1,5.5,11.1,1.3,[['Seperti di dapur: ',{b:1,c:'1D5F8C'}],'buku resep tetap di lemari, resepnya disalin ke kertas, lalu koki memasaknya menjadi makanan.'],21,{lh:1.3,s:4,...K})],
 {catatan:'Buku siswa hlm. 144, Gambar 6.2. Seluruh proses ini disebut ekspresi gen atau sintesis protein. Siswa cukup memahami urutan dan tempatnya, tidak perlu menghafal kodon. Jembatan keledai: transkripsi = menyalin teks, translasi = menerjemahkan.'}));

d.push(slide('pink',TAG,'Bagaimana kalau salinannya salah?',[
  ...[['Resep asli','2 sendok GULA','🍩','donat manis','mint'],['Salah salin','2 sendok GARAM','😖','donat asin','pink']].flatMap(([a,b,e,c,w],i)=>{const n=N[w],x=.8+i*5.98;return [r(x,1.9,5.72,2.5,n.m,n.l,{rd:.25}),t(x+.3,2.05,3.4,.5,a,21,{c:n.k,...H,...K}),r(x+.3,2.65,3.3,.95,'FFFFFF',n.l,{rd:.12}),t(x+.3,2.65,3.3,.95,b,21,{b:1}),t(x+.3,3.7,3.3,.5,c,19,K),t(x+3.8,2.1,1.7,2,e,60)]}),
  r(.8,4.65,11.7,2.15,'FFFFFF',N.pink.l,{s:1}),t(1.1,4.65,1.4,2.15,'🐇',60,{s:1}),t(2.7,4.65,9.5,2.15,[['Contoh: kelinci albino.\n',{b:1,c:'A83458'}],'Gen untuk membuat pigmen warna mengalami perubahan, sehingga pigmennya tidak terbentuk. Akibatnya, bulunya putih dan matanya merah.'],21,{lh:1.3,s:1,...K})],
 {dua:1,catatan:'Ini jawaban soal nomor 4 di buku siswa hlm. 145. Bedakan: salah salin pada mRNA hanya berakibat sementara, sedangkan perubahan pada DNA (mutasi) bisa diwariskan. Albino pada kelinci terjadi karena perubahan pada DNA. Tidak semua perubahan gen merugikan. Kalau ada siswa atau keluarganya yang memiliki kondisi genetik, jaga bahasanya tetap menghargai.'}));

const tb=[['Apa itu?','DNA yang digulung rapat','Untai ganda berisi kode','Potongan DNA'],['Letak','Di dalam inti sel','Di dalam kromosom','Di sepanjang DNA'],['Fungsi','Mengemas DNA','Menyimpan informasi','Menentukan suatu sifat']];
d.push(slide('mint',TAG,'Apa bedanya?',[
  ...['Kromosom','DNA','Gen'].flatMap((a,i)=>{const n=N[['pink','biru','mint'][i]],x=3.0+i*3.2;return [r(x,1.9,3.06,.85,n.bg,n.l,{rd:.14}),t(x,1.9,3.06,.85,a,25,{c:n.k,...H})]}),
  ...tb.flatMap((R,j)=>{const y=2.95+j*1.3;return [r(.8,y,2.06,1.15,'F6F0FD','C9B3EE',{rd:.14}),t(.8,y,2.06,1.15,R[0],20,{c:'5A3D9C',...H}),...R.slice(1).flatMap((x,i)=>{const n=N[['pink','biru','mint'][i]],px=3.0+i*3.2;return [r(px,y,3.06,1.15,'FFFFFF',n.l,{rd:.14}),t(px+.1,y,2.86,1.15,x,19,{b:1,s:j+1})]})]})],
 {dua:1,catatan:'Minta siswa mengisi secara lisan sebelum jawaban dibuka. Ini sama dengan soal nomor 1 di buku siswa hlm. 145.'}));

d.push(slide('lilac',TAG,'Kerjakan LKPD (18 menit)',[
  ...['Urutkan dari yang terbesar ke yang terkecil.','Pasangkan basa DNA.','Lengkapi tabel perbedaan.','Cocokkan dengan perumpamaan dapur.','Diskusikan tiga pertanyaan.'].flatMap((x,i)=>{const y=1.9+i*.8,n=N[L[i]];return [r(.8,y,7.5,.7,n.m,n.l,{rd:.16}),{k:'o',x:.95,y:y+.1,w:.5,h:.5,f:n.bg,l:n.l},t(.95,y+.1,.5,.5,'ABCDE'[i],17,{c:n.k,...H}),t(1.65,y,6.5,.7,x,20,{b:1,...K})]}),
  r(8.6,1.9,3.9,3.9,N.lilac.m,N.lilac.l,{rd:.25}),t(8.6,2.05,3.9,1.2,'⏱️',56),t(8.6,3.3,3.9,.9,'18 menit',38,{c:'5A3D9C',...H}),t(8.8,4.25,3.5,1.4,'Boleh membuka buku siswa hlm. 142–145',20,{b:1,va:'a'}),
  r(.8,6.05,11.7,.8,'E9DEFA',null),t(1.1,6.05,11.1,.8,'Bagi tugas, lalu periksa jawabannya bersama-sama.',21,{b:1})],
 {catatan:'Bagian A–D sekitar 10 menit, bagian E sekitar 8 menit. Kunci jawaban ada di aplikasi.'}));

d.push(slide('peach','PROYEK KELOMPOK','Cek kesiapan proyek (5 menit)',[
  ...[['📋','Lembar rencana sudah diparaf'],['🛒','Bahan dan ragi sudah ada'],['📅','Tanggal mulai sudah pas'],['👨‍👩‍👧','Ada orang dewasa yang mendampingi'],['🎬','Ada yang bertugas merekam'],['📊','Tabel pengamatan sudah disalin']].flatMap(([e,a],i)=>{const x=.8+(i%3)*3.98,y=1.9+Math.floor(i/3)*2.1;return [r(x,y,3.74,1.92,N.peach.m,N.peach.l),t(x,y+.08,3.74,.9,e,40),t(x+.2,y+.95,3.34,.9,a,19,{b:1,lh:1.2})]}),
  r(.8,6.12,11.7,.75,'FDE8D7',null),t(1.1,6.12,11.1,.75,'Tape dan tempe dimulai 4 hari sebelumnya, yogurt 2 hari, roti dan donat 1 hari.',20,{b:1})],
 {catatan:'Tanyakan kendala tiap kelompok secara singkat. Kelompok yang rencananya belum diparaf menemui guru setelah pelajaran. Hitung mundur tanggal mulai dari hari penilaian kelas masing-masing.'}));

const kuis=(judul,soal,opsi,jawab,bahas)=>({t:'kuis',baru:TAG,judul,soal,opsi,jawab,bahas});
d.push(kuis('Kuis kilat 1','Urutan yang benar dari yang terbesar adalah …',['Gen, DNA, kromosom, inti sel','DNA, gen, inti sel, kromosom','Inti sel, kromosom, DNA, gen','Kromosom, inti sel, gen, DNA'],2,'Inti sel berisi kromosom, kromosom tersusun dari DNA, dan gen adalah potongan DNA.'));
d.push(kuis('Kuis kilat 2','Pasangan dari untai DNA  A – G – T – C  adalah …',['T – C – A – G','A – G – T – C','G – A – C – T','C – T – G – A'],0,'A berpasangan dengan T, dan G berpasangan dengan C.'));
d.push(kuis('Kuis kilat 3','Penerjemahan mRNA menjadi protein terjadi di …',['Inti sel','Membran sel','Vakuola','Ribosom'],3,'Tahap ini disebut translasi. Penyalinan DNA menjadi mRNA (transkripsi) terjadi di inti sel.'));

d.push(slide('lilac',TAG,'Tiket keluar',[
  ...[['Apa hubungan kromosom, DNA, dan gen?','pink'],['Tuliskan pasangan dari G – A – T – T – C.','biru'],['Bagian mana yang masih membingungkan?','mint']].flatMap(([x,c],i)=>{const n=N[c],px=.8+i*3.98;return [r(px,1.9,3.74,2.9,n.m,n.l),t(px+.25,2.05,1,.6,String(i+1),28,{c:n.k,...H,...K}),t(px+.25,2.7,3.28,1.95,x,21,{b:1,va:'a',lh:1.25,...K})]}),
  r(.8,5.1,11.7,1.65,'E9DEFA','C9B3EE'),t(1.1,5.1,11.1,1.65,[['Inti pelajaran hari ini\n',{b:1,c:'5A3D9C'}],'Gen adalah potongan DNA yang berisi petunjuk membuat protein. Lewat protein itulah sifat makhluk hidup terbentuk.'],20,{lh:1.35,...K})],
 {catatan:'Jawaban nomor 2: C – T – A – A – G.'}));
d.push(B.lanjut(TAG,{judul:'Pertemuan berikutnya (3 JP): Hari penilaian di ruang guru',ringkas:['Menghampiri guru satu per satu dan menjelaskan produk, 40 menit','Menonton cuplikan video kelompok lain','Membahas saran guru dan mulai melengkapi laporan'],
 siswa:['Latihan rumah: wacana “Hiu Berjalan”','Produk utama, 8 porsi kecil','Nampan, sendok, wadah kecil, tisu','Label: nama produk, bahan, alergen, tanggal','Foto pembanding dan tabel pengamatan','Video sudah diunggah ke folder kelas'],
 guru:['Memberi tahu guru tentang hari dan jamnya','Lembar Penilaian Guru, satu per kelompok','Daftar guru yang ada di jam itu','Tempat dingin untuk yogurt dan tape','Laptop dan proyektor untuk video'],
 catatan:'Ingatkan lagi tanggalnya. Yogurt dan tape dibawa dalam keadaan dingin. Kalau produk gagal, kelompok tetap datang membawa foto dan menjelaskan penyebabnya.'}));
B.deck.bab6p1=d;
(B.file=B.file||{}).bab6p1={lkpd:[{nama:'🖨️ Buka LKPD (PDF, cetak Folio)',url:'bahan/bab6/IPA9_Bab6_DNA_LKPD.pdf'},{nama:'✏️ Unduh LKPD (Word, bisa diedit)',url:'bahan/bab6/IPA9_Bab6_DNA_LKPD.docx'},{nama:'🔑 Buka kunci guru (PDF, cetak Folio)',url:'bahan/bab6/IPA9_Bab6_DNA_Kunci_LKPD.pdf'},{nama:'✏️ Unduh kunci (Word, bisa diedit)',url:'bahan/bab6/IPA9_Bab6_DNA_Kunci_LKPD.docx'}]};
B.file.bab6p1.tugas=[{nama:'📰 Latihan rumah: Melacak hiu lewat DNA (PDF, cetak Folio)',url:'bahan/bab6/IPA9_Bab6_Literasi_DNA_Hiu.pdf'},{nama:'✏️ Unduh latihan (Word, bisa diedit)',url:'bahan/bab6/IPA9_Bab6_Literasi_DNA_Hiu.docx'},{nama:'🔑 Kunci latihan literasi (PDF)',url:'bahan/bab6/IPA9_Bab6_Literasi_Kunci.pdf'}];
})();
