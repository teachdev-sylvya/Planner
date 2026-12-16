/* IPA 9 · BAB 6 · Persilangan dihibrid dan sifat manusia (3 JP). Memakai B.papan dari bab6p3.js */
(function(){
const B=window.BAHAN,{t,r,slide,nada:N,foto:F,papan}=B;const TAG='BAB 6 · DIHIBRID DAN SIFAT MANUSIA';
const H={f:'H',b:1},K={al:'k'};const d=[];const L=['pink','peach','mint','biru','lilac'];

d.push(slide('biru','Sampul','',[
  r(.95,1.25,3.3,.5,'DCEDF8',null,{rd:.25}),t(.95,1.25,3.3,.5,'BAB 6 · 3 JP',15,{f:'H',c:'1D5F8C'}),
  t(.95,2,6.3,2.5,'Dihibrid dan Sifat pada Manusia',46,{lh:1.08,va:'a',...H,...K}),
  t(.95,4.55,6,.8,'IPA Kelas IX\nSMP Negeri 5 Tangerang',18,{c:'6C5F80',...K}),
  F(7.5,.9,2.45,2.75,'ercis-ungu'),F(10.1,.9,2.45,2.75,'darah'),F(7.5,3.8,5.05,1.3,'paprika'),F(7.5,5.25,5.05,1.3,'paprika-bw')],
 {judul:'Dihibrid dan Sifat pada Manusia',catatan:'SIAPKAN: LKPD sejumlah kelompok. Siswa membawa 4 pensil warna. Kumpulkan latihan rumah "Pembawa Sifat Talasemia". Dua foto paprika di sampul akan dijelaskan pada bagian buta warna.'}));

const tj=[['Membuat papan Punnett untuk dua sifat beda','pink'],['Membandingkan monohibrid dan dihibrid','biru'],['Menjelaskan pewarisan golongan darah dan buta warna','mint']];
const al=[['Pembuka',8,'pink'],['Dihibrid',27,'peach'],['LKPD A–C',20,'biru'],['Sifat manusia',22,'mint'],['LKPD D–F',15,'peach'],['Penutup',13,'lilac']];let gx=.8;
d.push(slide('mint',TAG,'Setelah pelajaran ini, kalian bisa …',[
  ...tj.flatMap(([x,c],i)=>{const n=N[c],y=1.9+i*1.05;return [r(.8,y,11.7,.88,n.m,n.l),{k:'o',x:1,y:y+.14,w:.6,h:.6,f:n.bg,l:n.l},t(1,y+.14,.6,.6,String(i+1),20,{c:n.k,...H}),t(1.85,y,10.4,.88,x,24,{b:1,...K})]}),
  t(.8,5.15,11.7,.4,'Alur 3 JP (105 menit)',16,{f:'H',c:'1F6B4F',...K}),
  ...al.flatMap(([a,m,c])=>{const w=11.7*m/105,n=N[c];const e=[r(gx,5.62,w-.06,.95,n.bg,n.l,{rd:.12}),t(gx+.02,5.66,w-.1,.87,[[a+'\n',{b:1}],m+' mnt'],m<9?11:14,{c:n.k})];gx+=w;return e})],
 {catatan:'LKPD dikerjakan dua kali: bagian A–C setelah dihibrid, bagian D–F setelah sifat manusia. Kalau waktu kurang, bagian F dijadikan tugas.'}));

d.push(slide('peach',TAG,'Bagaimana kalau dua sifat sekaligus?',[
  r(.8,1.9,5.6,2.6,N.lilac.m,N.lilac.l,{rd:.25}),F(1.0,2.1,1.9,2.2,'ercis-ungu'),t(3.1,2.05,3.2,1.1,'bunga ungu\nbatang tinggi',22,{b:1,lh:1.2,...K}),t(3.1,3.25,3.2,1,'UUTT',32,{c:N.lilac.k,...H,...K}),
  t(6.4,1.9,.5,2.6,'×',32,H),
  r(6.9,1.9,5.6,2.6,N.mint.m,N.mint.l,{rd:.25}),F(7.1,2.1,1.9,2.2,'ercis-putih'),t(9.2,2.05,3.2,1.1,'bunga putih\nbatang pendek',22,{b:1,lh:1.2,...K}),t(9.2,3.25,3.2,1,'uutt',32,{c:N.mint.k,...H,...K}),
  r(.8,4.75,11.7,.95,'FFFFFF',N.peach.l,{s:1}),t(1.1,4.75,11.1,.95,'F1 = UuTt, semuanya ungu dan tinggi',26,{b:1,s:1}),
  r(.8,5.9,11.7,.9,'FDE8D7',null,{s:2}),t(1.1,5.9,11.1,.9,'Kalau F1 disilangkan sesamanya, mungkinkah muncul ungu pendek?',22,{b:1,s:2})],
 {catatan:'Dihibrid berarti persilangan dengan dua sifat beda. Biarkan siswa menebak dulu. Ungu pendek tidak ada pada kedua induk, jadi kalau muncul, itu kombinasi baru. Buku siswa hlm. 149.'}));

d.push(slide('biru',TAG,'Mencari gamet dari UuTt',[
  r(.8,1.9,1.9,3.5,N.biru.bg,N.biru.l),t(.8,1.9,1.9,3.5,'UuTt',32,{c:N.biru.k,...H}),
  ...[['U',['T','t'],'lilac',0],['u',['T','t'],'mint',1]].flatMap(([a,b,c,i])=>{const n=N[c],y=1.9+i*1.8;return [{k:'a',x:2.85,y:y+.67,w:.45,h:.36,c:'9CC8E8'},r(3.45,y+.1,1.4,1.5,n.bg,n.l),t(3.45,y+.1,1.4,1.5,a,38,{c:n.k,...H}),...b.flatMap((q,j)=>{const z=y+j*.87,s={s:i*2+j+1};return [{k:'a',x:5.0,y:z+.24,w:.4,h:.32,c:'9CC8E8'},r(5.55,z,1.2,.79,'FDE8D7','F2BD92',{rd:.14}),t(5.55,z,1.2,.79,q,28,{c:'94500F',...H}),{k:'a',x:6.9,y:z+.24,w:.4,h:.32,c:'9CC8E8',...s},r(7.45,z,1.7,.79,'FFFFFF','9CC8E8',{rd:.14,...s}),t(7.45,z,1.7,.79,a+q,28,{c:'1D5F8C',...H,...s})]})]}),
  r(9.45,1.9,3.05,3.5,'FFFFFF',N.biru.l),t(9.65,1.9,2.7,3.5,'Setiap gamet membawa satu huruf warna dan satu huruf tinggi.',21,{b:1,lh:1.28}),
  r(.8,5.65,11.7,1.15,'DCEDF8',null,{s:4}),t(1.1,5.65,11.1,1.15,[['Hukum II Mendel: ',{b:1,c:'1D5F8C'}],'alel warna dan alel tinggi berpasangan secara bebas.'],23,{s:4})],
 {catatan:'Nama lain Hukum II adalah hukum asortasi bebas. Hukum ini berlaku kalau gennya terletak pada kromosom yang berbeda atau berjauhan. Kesalahan siswa yang sering: menulis gamet Uu atau Tt.'}));

d.push(slide('mint',TAG,'Apa saja gametnya?',[
  ...[['UUTt','UT dan Ut'],['uuTt','uT dan ut'],['UuTT','UT dan uT'],['uutt','ut saja'],['UUTT','UT saja'],['UuTt','UT, Ut, uT, ut']].flatMap(([g,a],i)=>{const n=N[L[i%5]],x=.8+(i%3)*3.98,y=1.9+Math.floor(i/3)*2.45;return [r(x,y,3.74,2.25,n.m,n.l),t(x,y+.1,3.74,1,g,36,{c:n.k,...H}),r(x+.25,y+1.2,3.24,.82,'FFFFFF',n.l,{rd:.16}),t(x+.25,y+1.2,3.24,.82,a,23,{b:1,s:1})]})],
 {dua:1,catatan:'Latihan ini sama dengan LKPD bagian A.'}));

const G4=['UT','Ut','uT','ut'],gab=(a,b)=>{const f=(p,q)=>[p,q].sort((x,y)=>(x>y?1:-1)).join('');return f(a[0],b[0])+f(a[1],b[1])},war=g=>g[0]==='U'?(g[2]==='T'?'lilac':'biru'):(g[2]==='T'?'peach':'mint');
d.push(slide('lilac',TAG,'Papan Punnett: UuTt × UuTt',[
  ...papan(.8,1.8,1.5,.98,G4,G4,G4.map(a=>G4.map(b=>{const g=gab(a,b);return [g,war(g)]})),{s:1,hw:1.0,hh:.62,z:21}),
  ...[['lilac','ungu tinggi','9'],['biru','ungu pendek','3'],['peach','putih tinggi','3'],['mint','putih pendek','1']].flatMap(([c,a,b],i)=>{const n=N[c],y=1.8+i*1.0;return [r(8.5,y,4,.88,n.bg,n.l,{rd:.16}),t(8.75,y,2.7,.88,a,21,{b:1,c:n.k,...K}),t(11.4,y,1,.88,b,32,{c:n.k,s:2,...H})]}),
  r(8.5,5.85,4,.85,'FFFFFF','C9B3EE',{s:2}),t(8.5,5.85,4,.85,'9 : 3 : 3 : 1',30,{c:'5A3D9C',s:2,...H})],
 {catatan:'Isi 2 atau 3 kotak bersama siswa sebelum klik pertama. Warna kotak menunjukkan fenotipe, lalu siswa menghitung jumlahnya sebelum klik kedua. Di LKPD siswa mengisi sendiri 8 kotak yang kosong.'}));

d.push(slide('peach',TAG,'Cocok dengan data asli Mendel?',[
  ...['Biji F2','Jumlah','Dibagi 32'].flatMap((a,i)=>{const x=[.8,6.1,9.3][i],w=[5.15,3.05,3.2][i];return [r(x,1.85,w,.65,'FDE8D7','F2BD92',{rd:.12}),t(x,1.85,w,.65,a,20,{c:'94500F',...H})]}),
  ...[['bulat kuning','315','9,8'],['keriput kuning','101','3,2'],['bulat hijau','108','3,4'],['keriput hijau','32','1']].flatMap((R,j)=>R.flatMap((x,i)=>{const px=[.8,6.1,9.3][i],w=[5.15,3.05,3.2][i],y=2.62+j*.78;return [r(px,y,w,.68,'FFFFFF','F2BD92',{rd:.12}),t(px,y,w,.68,x,22,{b:1,...(i===2?{s:1,c:'94500F'}:{})})]})),
  r(.8,5.95,11.7,.85,'FDE8D7',null,{s:1}),t(1.1,5.95,11.1,.85,'Mendekati 9 : 3 : 3 : 1. Datanya 556 biji.',23,{b:1,s:1})],
 {dua:1,catatan:'315 ÷ 32 = 9,8; 101 ÷ 32 = 3,2; 108 ÷ 32 = 3,4. Bulat dan kuning bersifat dominan. Keriput kuning dan bulat hijau adalah kombinasi baru yang tidak dimiliki induknya.'}));

d.push(slide('mint',TAG,'Monohibrid atau dihibrid?',[
  ...['','Monohibrid','Dihibrid'].flatMap((a,i)=>i?[r(.8+3.1+(i-1)*4.36,1.9,4.24,.75,N[L[i]].bg,N[L[i]].l,{rd:.14}),t(.8+3.1+(i-1)*4.36,1.9,4.24,.75,a,23,{c:N[L[i]].k,...H})]:[]),
  ...[['Sifat beda','satu','dua'],['Contoh F1','Uu','UuTt'],['Macam gamet F1','2','4'],['Kotak Punnett','4','16'],['Fenotipe F2','3 : 1','9 : 3 : 3 : 1']].flatMap((R,j)=>R.flatMap((x,i)=>{const y=2.78+j*.81,px=i?3.9+(i-1)*4.36:.8,w=i?4.24:2.98;return [r(px,y,w,.71,i?'FFFFFF':'F6F0FD','8CCFB3',{rd:.12}),t(px,y,w,.71,x,i?22:19,i?{b:1,s:j+1}:{c:'5A3D9C',...H})]}))],
 {dua:1,catatan:'Jawaban soal nomor 2 di buku siswa hlm. 150. Perbandingan 3 : 1 dan 9 : 3 : 3 : 1 berlaku kalau sifatnya dominan penuh.'}));

d.push(slide('lilac',TAG,'LKPD bagian A, B, dan C (20 menit)',[
  ...[['A','Tentukan gamet dari lima genotipe.'],['B','Isi 8 kotak kosong, lalu warnai 16 kotak dengan 4 warna.'],['C','Hitung jumlah setiap fenotipe dan perbandingannya.']].flatMap(([a,x],i)=>{const y=1.9+i*1.25,n=N[L[i]];return [r(.8,y,7.5,1.1,n.m,n.l,{rd:.16}),{k:'o',x:1,y:y+.22,w:.66,h:.66,f:n.bg,l:n.l},t(1,y+.22,.66,.66,a,22,{c:n.k,...H}),t(1.9,y,6.2,1.1,x,21,{b:1,lh:1.15,...K})]}),
  r(8.6,1.9,3.9,3.6,N.lilac.m,N.lilac.l,{rd:.25}),t(8.6,2.0,3.9,1.1,'⏱️',52),t(8.6,3.1,3.9,.9,'20 menit',38,{c:'5A3D9C',...H}),t(8.8,4.05,3.5,1.3,'Bagi kotaknya supaya cepat selesai.',20,{b:1,va:'a'}),
  r(.8,5.8,11.7,1.0,'E9DEFA',null),t(1.1,5.8,11.1,1.0,'Urutan huruf: warna dulu (U/u), baru tinggi (T/t).',22,{b:1})],
 {catatan:'Berhenti di bagian C. Bahas cepat jumlah 9, 3, 3, 1 sebelum lanjut ke sifat manusia.'}));

d.push(slide('peach',TAG,'Bagaimana dengan manusia?',[
  ...[['🩸','Satu gen','golongan darah ABO, buta warna merah-hijau','pink'],['📏','Banyak gen dan lingkungan','tinggi badan, warna kulit, bentuk wajah','biru']].flatMap(([e,a,b,c],i)=>{const n=N[c],x=.8+i*5.98;return [r(x,1.9,5.72,2.9,n.m,n.l,{rd:.25}),t(x,2.0,5.72,1.0,e,44),t(x+.2,3.05,5.32,.6,a,24,{c:n.k,...H}),t(x+.3,3.7,5.12,1,b,20,{va:'a',lh:1.2})]}),
  r(.8,5.1,11.7,1.7,'FDE8D7',null),t(1.1,5.1,11.1,1.7,[['Mirip atau tidak mirip itu wajar. ',{b:1,c:'94500F'}],'Kebanyakan sifat manusia diatur oleh banyak gen, jadi tidak bisa ditebak hanya dengan satu papan Punnett.'],22,{lh:1.3,...K})],
 {catatan:'JAGA PERASAAN SISWA: jangan meminta siswa membandingkan wajah, sifat, atau golongan darah dengan orang tuanya. Ada siswa yang diadopsi, tinggal dengan wali, atau tidak tahu datanya. Semua contoh memakai keluarga khayalan.'}));

d.push(slide('pink',TAG,'Golongan darah ABO',[
  F(.8,1.9,3.2,3.3,'darah',{py:40}),t(.8,5.25,3.2,.5,'kantong darah golongan B',16,{b:1}),
  ...['Golongan','Genotipe'].flatMap((a,i)=>{const x=[4.3,7.1][i],w=[2.65,5.4][i];return [r(x,1.9,w,.65,'FDE3EA','F3A9BE',{rd:.12}),t(x,1.9,w,.65,a,20,{c:'A83458',...H})]}),
  ...[['A','AA atau AO'],['B','BB atau BO'],['AB','AB'],['O','OO']].flatMap(([a,b],j)=>{const y=2.67+j*.78;return [r(4.3,y,2.65,.68,'FEF2F5','F3A9BE',{rd:.12}),t(4.3,y,2.65,.68,a,25,{c:'A83458',...H}),r(7.1,y,5.4,.68,'FFFFFF','F3A9BE',{rd:.12}),t(7.1,y,5.4,.68,b,23,{b:1,s:j+1})]}),
  r(.8,5.9,11.7,.9,'FDE3EA',null,{s:4}),t(1.1,5.9,11.1,.9,'Ada tiga alel: A, B, dan O. A dan B sama-sama dominan, O resesif.',22,{b:1,s:4})],
 {catatan:'Penulisan di sini disederhanakan. Di SMA, alelnya ditulis sebagai huruf I dengan tanda A, B, atau i. Walaupun ada tiga alel, setiap orang tetap hanya memiliki dua. A dan B yang sama-sama tampak disebut kodominan.'}));

d.push(slide('mint',TAG,'Contoh: keluarga khayalan',[
  r(.8,1.9,5.1,1.2,'FFFFFF',N.mint.l),t(1.0,1.9,4.7,1.2,'Ibu bergolongan A (AO)\nAyah bergolongan B (BO)',22,{b:1,lh:1.3,...K}),
  ...papan(.8,3.3,1.9,1.1,['A','O'],['B','O'],[[['AB','lilac'],['BO','biru']],[['AO','pink'],['OO','mint']]],{s:1,satu:1,hw:1.0,hh:.7,z:27}),
  ...[['AB','25%','lilac'],['B','25%','biru'],['A','25%','pink'],['O','25%','mint']].flatMap(([a,b,c],i)=>{const n=N[c],x=6.3+(i%2)*3.15,y=1.9+Math.floor(i/2)*1.45;return [r(x,y,3.05,1.3,n.bg,n.l,{s:5}),t(x,y,3.05,1.3,[['Golongan '+a+'\n',{b:1}],b],22,{c:n.k,lh:1.25,s:5})]}),
  r(6.3,4.95,6.2,1.85,'D6F2E7',null,{s:5}),t(6.55,4.95,5.7,1.85,'Anak bisa bergolongan darah berbeda dari kedua orang tuanya, dan itu wajar.',22,{b:1,lh:1.3,s:5})],
 {catatan:'Kalau ada siswa yang bertanya tentang keluarganya sendiri, jelaskan bahwa hasil pemeriksaan bisa keliru dan ada pengecualian yang langka, jadi golongan darah tidak dipakai di kelas untuk menilai hubungan keluarga.'}));

d.push(slide('biru',TAG,'Apa yang dilihat orang buta warna?',[
  F(.8,1.9,11.7,1.95,'paprika'),F(.8,4.0,11.7,1.95,'paprika-bw',{s:1}),
  r(.95,2.05,3.4,.5,'FFFFFF',null,{rd:.12}),t(.95,2.05,3.4,.5,'penglihatan biasa',17,{b:1}),r(.95,4.15,4.6,.5,'FFFFFF',null,{rd:.12,s:1}),t(.95,4.15,4.6,.5,'simulasi buta warna merah-hijau',17,{b:1,s:1}),
  t(.8,6.05,11.7,.75,'Merah dan hijau sulit dibedakan. Warna lain, seperti biru dan kuning, tetap terlihat.',20,{b:1,c:'1D5F8C',s:1})],
 {catatan:'Gambar kedua adalah perkiraan dari komputer. Yang dilihat setiap orang bisa berbeda. Kalau ada siswa yang mengatakan kedua gambar tampak sama, jangan dibahas di depan kelas; sarankan secara pribadi untuk memeriksakan mata. Buta warna bukan berarti melihat hitam putih. Tes Ishihara sebaiknya dilakukan oleh petugas kesehatan, bukan bergiliran di depan kelas.'}));

d.push(slide('lilac',TAG,'Mengapa lebih banyak terjadi pada laki-laki?',[
  ...[['Perempuan','XX','punya dua X, jadi ada cadangan','pink'],['Laki-laki','XY','hanya punya satu X','biru']].flatMap(([a,b,c,w],i)=>{const n=N[w],x=.8+i*3.1;return [r(x,1.9,2.95,2.35,n.m,n.l),t(x,2.0,2.95,.5,a,20,{c:n.k,...H}),t(x,2.5,2.95,.85,b,38,{c:n.k,...H}),t(x+.15,3.35,2.65,.8,c,16,{b:1,lh:1.15})]}),
  r(.8,4.45,6.05,2.35,'FFFFFF','C9B3EE'),t(1.05,4.45,5.6,2.35,[['Xᶜᵇ',{b:1,c:'5A3D9C'}],' = kromosom X yang membawa alel buta warna (resesif)\n\nIbu pembawa sifat: ',['XXᶜᵇ',{b:1,c:'5A3D9C'}],'\nAyah normal: ',['XY',{b:1,c:'5A3D9C'}]],20,{lh:1.2,...K}),
  ...papan(7.15,1.9,2.15,1.3,['X','Y'],['X','Xᶜᵇ'],[[['XX','pink'],['XY','biru']],[['XXᶜᵇ','peach'],['XᶜᵇY','mint']]],{s:1,satu:1,hw:.9,hh:.65,z:25}),
  r(7.15,5.5,5.35,1.3,'E9DEFA',null,{s:4}),t(7.35,5.5,4.95,1.3,'Anak laki-laki: 1 dari 2 kemungkinan buta warna. Anak perempuan: penglihatannya normal.',18,{b:1,lh:1.2,s:4})],
 {catatan:'cb singkatan dari color blind. Pada papan: XX perempuan normal, XXcb perempuan pembawa sifat (penglihatan normal), XY laki-laki normal, XcbY laki-laki buta warna. Dari seluruh anak, peluangnya 25%; dari anak laki-laki saja, 50%. Anak perempuan bisa buta warna kalau ayahnya buta warna dan ibunya pembawa sifat atau buta warna.'}));

d.push(slide('mint',TAG,'Saling menghargai',[
  ...[['💚','Bukan kesalahan siapa pun','Tidak ada orang yang memilih gennya sendiri.'],['🤝','Tetap bisa berprestasi','Kita cukup membantu dengan tulisan atau simbol, bukan hanya warna.'],['🚫','Bukan bahan candaan','Jangan menguji atau mengejek teman.']].flatMap(([e,a,b],i)=>{const n=N[L[i]],x=.8+i*3.98;return [r(x,1.9,3.74,3.5,n.m,n.l),t(x,2.0,3.74,1.1,e,48),t(x+.1,3.15,3.54,.85,a,21,{c:n.k,lh:1.1,...H}),t(x+.25,4.0,3.24,1.35,b,19,{va:'a',lh:1.22})]}),
  r(.8,5.7,11.7,1.1,'D6F2E7',null),t(1.1,5.7,11.1,1.1,'Coba pikirkan: bagaimana membuat grafik yang mudah dibaca teman yang buta warna?',21,{b:1})],
 {catatan:'Jawaban yang diharapkan: memberi label, memakai pola garis atau titik, dan memilih warna yang gelap-terangnya berbeda. Beberapa pekerjaan dan jurusan memang mensyaratkan tidak buta warna karena alasan keselamatan; arahkan siswa yang khawatir untuk berkonsultasi dengan guru BK.'}));

d.push(slide('lilac',TAG,'LKPD bagian D, E, dan F (15 menit)',[
  ...[['D','Papan golongan darah dari AO × BO.'],['E','Papan buta warna dari XXᶜᵇ × XY.'],['F','Dua pertanyaan penutup.']].flatMap(([a,x],i)=>{const y=1.9+i*1.25,n=N[L[i+1]];return [r(.8,y,7.5,1.1,n.m,n.l,{rd:.16}),{k:'o',x:1,y:y+.22,w:.66,h:.66,f:n.bg,l:n.l},t(1,y+.22,.66,.66,a,22,{c:n.k,...H}),t(1.9,y,6.2,1.1,x,22,{b:1,...K})]}),
  r(8.6,1.9,3.9,3.6,N.lilac.m,N.lilac.l,{rd:.25}),t(8.6,2.0,3.9,1.1,'⏱️',52),t(8.6,3.1,3.9,.9,'15 menit',38,{c:'5A3D9C',...H}),t(8.8,4.05,3.5,1.3,'Kerjakan tanpa melihat slide, lalu cocokkan.',20,{b:1,va:'a'}),
  r(.8,5.8,11.7,1.0,'E9DEFA',null),t(1.1,5.8,11.1,1.0,'Keluarga dalam soal adalah keluarga khayalan.',22,{b:1})],
 {catatan:'Kunci jawaban ada di aplikasi.'}));

const kuis=(judul,soal,opsi,jawab,bahas)=>({t:'kuis',baru:TAG,judul,soal,opsi,jawab,bahas});
d.push(kuis('Kuis kilat 1','Gamet yang TIDAK mungkin dihasilkan oleh individu BbKk adalah …',['BK','bK','Bb','bk'],2,'Setiap gamet membawa satu huruf dari tiap sifat. Bb berisi dua huruf dari sifat yang sama.'));
d.push(kuis('Kuis kilat 2','Dari 160 tanaman F2 hasil UuTt × UuTt, perkiraan yang putih pendek adalah …',['10','30','60','90'],0,'Putih pendek 1 dari 16. Jadi 160 : 16 = 10 tanaman.'));
d.push(kuis('Kuis kilat 3','Pasangan bergenotipe AB dan OO dapat memiliki anak bergolongan darah …',['AB atau O','hanya AB','hanya O','A atau B'],3,'AB × OO menghasilkan AO (golongan A) dan BO (golongan B).'));

d.push(slide('lilac',TAG,'Tiket keluar',[
  ...[['Apa arti perbandingan 9 : 3 : 3 : 1?','pink'],['Tuliskan genotipe golongan darah O.','biru'],['Satu hal baru tentang buta warna yang kamu pelajari?','mint']].flatMap(([x,c],i)=>{const n=N[c],px=.8+i*3.98;return [r(px,1.9,3.74,2.9,n.m,n.l),t(px+.25,2.05,1,.6,String(i+1),28,{c:n.k,...H,...K}),t(px+.25,2.7,3.28,1.95,x,21,{b:1,va:'a',lh:1.25,...K})]}),
  r(.8,5.1,11.7,1.65,'E9DEFA','C9B3EE'),t(1.1,5.1,11.1,1.65,[['Inti pelajaran hari ini\n',{b:1,c:'5A3D9C'}],'Pada dihibrid, dua sifat diwariskan secara bebas sehingga muncul kombinasi baru. Pada manusia, polanya lebih beragam.'],20,{lh:1.35,...K})],
 {catatan:'Jawaban nomor 1: dari 16 kemungkinan F2, 9 menampilkan dua sifat dominan, 3 dan 3 menampilkan satu sifat dominan, dan 1 menampilkan dua sifat resesif. Nomor 2: OO.'}));
d.push(B.lanjut(TAG,{judul:'Pertemuan berikutnya (2 JP): Asesmen Bab 6 dan refleksi proyek',ringkas:['Mengulas singkat seluruh Bab 6','Mengerjakan asesmen: 15 pilihan ganda dan 3 uraian','Merefleksikan proyek bioteknologi'],js:'🎒 Dibawa siswa',
 siswa:['Latihan rumah: wacana “Stok Darah Menipis”','Alat tulis dan penggaris','Pelajari: DNA dan gen, istilah genetika','Pelajari: papan Punnett','Pelajari: bioteknologi konvensional dan modern'],
 guru:['Soal asesmen, satu per siswa','Nilai proyek yang sudah direkap','Jam atau stopwatch'],
 catatan:'Dua bagian soal memakai wacana dari berita. Ingatkan siswa untuk berlatih membaca teks dengan teliti. Latihan rumah ada di tombol Tugas.'}));
B.deck.bab6p4=d;
const U='bahan/bab6/IPA9_Bab6_';
(B.file=B.file||{}).bab6p4={lkpd:[{nama:'🖨️ Buka LKPD (PDF, cetak Folio)',url:U+'Dihibrid_LKPD.pdf'},{nama:'✏️ Unduh LKPD (Word, bisa diedit)',url:U+'Dihibrid_LKPD.docx'},{nama:'🔑 Buka kunci guru (PDF, cetak Folio)',url:U+'Dihibrid_Kunci_LKPD.pdf'},{nama:'✏️ Unduh kunci (Word, bisa diedit)',url:U+'Dihibrid_Kunci_LKPD.docx'}],
 tugas:[{nama:'📰 Latihan rumah: Stok darah menipis (PDF, cetak Folio)',url:U+'Literasi_Darah.pdf'},{nama:'✏️ Unduh latihan (Word, bisa diedit)',url:U+'Literasi_Darah.docx'},{nama:'🔑 Kunci latihan literasi (PDF)',url:U+'Literasi_Darah_Kunci.pdf'}]};
})();
