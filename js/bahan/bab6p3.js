/* IPA 9 · BAB 6 · Persilangan monohibrid (2 JP) */
(function(){
const B=window.BAHAN,{t,r,slide,nada:N,foto:F}=B;const TAG='BAB 6 · PERSILANGAN MONOHIBRID';
const H={f:'H',b:1},K={al:'k'};const d=[];const L=['pink','peach','mint','biru','lilac'];
/* papan Punnett: kol = gamet atas, brs = gamet kiri, isi[baris][kolom] = [teks, nada, foto?] */
B.papan=(x,y,w,h,kol,brs,isi,o={})=>{const s0=o.s||0,q=n=>n?{s:n}:{},z=o.z||26,hw=o.hw||w*.8,hh=o.hh||h*.62;
 return [...kol.flatMap((g,i)=>[r(x+hw+.08+i*(w+.08),y,w,hh,'DCEDF8','9CC8E8',{rd:.1,...q(o.sg)}),t(x+hw+.08+i*(w+.08),y,w,hh,g,z,{c:'1D5F8C',...H,...q(o.sg)})]),
 ...brs.flatMap((g,j)=>[r(x,y+hh+.08+j*(h+.08),hw,h,'FDE3EA','F3A9BE',{rd:.1,...q(o.sg)}),t(x,y+hh+.08+j*(h+.08),hw,h,g,z,{c:'A83458',...H,...q(o.sg)})]),
 ...isi.flatMap((R,j)=>R.flatMap(([g,c,f],i)=>{const n=N[c],px=x+hw+.08+i*(w+.08),py=y+hh+.08+j*(h+.08),s=q(o.satu?s0+j*kol.length+i:s0);return [r(px,py,w,h,'FFFFFF','C9B3EE',{rd:.1,d:1}),r(px,py,w,h,n.bg,n.l,{rd:.1,...s}),...(f?[F(px+w-h+.02,py+.1,h-.12,h-.2,f,s),t(px,py,w-h,h,g,z,{c:n.k,...H,...s})]:[t(px,py,w,h,g,z,{c:n.k,...H,...s})])]}))]};
const papan=B.papan;

d.push(slide('pink','Sampul','',[
  r(.95,1.25,3.3,.5,'FDE3EA',null,{rd:.25}),t(.95,1.25,3.3,.5,'BAB 6 · 2 JP',15,{f:'H',c:'A83458'}),
  t(.95,2,6.3,2.5,'Persilangan Monohibrid',50,{lh:1.08,va:'a',...H,...K}),
  t(.95,4.55,6,.8,'IPA Kelas IX\nSMP Negeri 5 Tangerang',18,{c:'6C5F80',...K}),
  F(7.5,.9,5.05,2.75,'mendel-kebun'),F(7.5,3.8,2.45,2.75,'kelinci-hitam'),F(10.1,3.8,2.45,2.75,'kelinci-putih')],
 {judul:'Persilangan Monohibrid',catatan:'SIAPKAN: LKPD sejumlah kelompok dan cadangan potongan kertas merah dan putih. Tiap kelompok membawa 20 kancing atau potongan kertas merah, 20 putih, dan 2 kantong yang tidak tembus pandang. Kumpulkan latihan rumah "Harimau Putih". Foto sampul: petak bunga bergaya percobaan Mendel di sebuah kebun raya.'}));

const tj=[['Melakukan simulasi pertemuan gamet','pink'],['Membuat papan Punnett','biru'],['Menghitung perbandingan genotipe dan fenotipe','mint']];
const al=[['Pembuka',6,'pink'],['Simulasi',20,'peach'],['Papan Punnett',18,'biru'],['LKPD',16,'mint'],['Penutup',10,'lilac']];let gx=.8;
d.push(slide('mint',TAG,'Setelah pelajaran ini, kalian bisa …',[
  ...tj.flatMap(([x,c],i)=>{const n=N[c],y=1.9+i*1.05;return [r(.8,y,11.7,.88,n.m,n.l),{k:'o',x:1,y:y+.14,w:.6,h:.6,f:n.bg,l:n.l},t(1,y+.14,.6,.6,String(i+1),20,{c:n.k,...H}),t(1.85,y,10.4,.88,x,24,{b:1,...K})]}),
  t(.8,5.15,11.7,.4,'Alur 2 JP (70 menit)',16,{f:'H',c:'1F6B4F',...K}),
  ...al.flatMap(([a,m,c])=>{const w=11.7*m/70,n=N[c];const e=[r(gx,5.62,w-.06,.95,n.bg,n.l,{rd:.12}),t(gx+.02,5.66,w-.1,.87,[[a+'\n',{b:1}],m+' mnt'],14,{c:n.k})];gx+=w;return e})],
 {catatan:'Simulasi harus selesai dalam 20 menit: 3 menit persiapan, 13 menit pengambilan, 4 menit rekap kelas. Kalau waktu kurang, bagian D dan E pada LKPD dijadikan tugas.'}));

d.push(slide('peach',TAG,'Mengapa hasilnya sekitar 3 : 1?',[
  ...['ercis-ungu','ercis-ungu','ercis-ungu','ercis-putih'].map((f,i)=>F(.8+i*1.62,1.95,1.5,2.0,f)),
  t(.8,4.05,6.36,.6,'F2: sekitar 3 ungu dan 1 putih',20,{b:1}),
  r(7.5,1.95,5,2.7,'FFFFFF',N.peach.l),t(7.75,1.95,4.5,2.7,'Padahal kedua induknya (F1) sama-sama ungu. Dari mana datangnya angka 3 : 1?',24,{b:1,lh:1.28,...K}),
  r(.8,5.0,11.7,1.75,'FDE8D7',null,{s:1}),t(1.1,5.0,11.1,1.75,[['Hukum I Mendel: ',{b:1,c:'94500F'}],'saat gamet terbentuk, pasangan alel berpisah. Setiap gamet hanya membawa satu alel, lalu gamet bertemu secara acak.'],23,{lh:1.3,s:1,...K})],
 {dua:1,catatan:'Nama lainnya hukum segregasi (pemisahan). Buku siswa hlm. 147. Hubungkan dengan pertemuan lalu: F1 bergenotipe Uu, sehingga gametnya U dan u.'}));

d.push(slide('mint','SIMULASI','Siapkan dua kantong',[
  ...[['Kantong A','induk jantan (Mm)','biru'],['Kantong B','induk betina (Mm)','pink']].flatMap(([a,b,c],i)=>{const n=N[c],x=.8+i*5.98;return [r(x,1.9,5.72,2.75,n.m,n.l,{rd:.3}),t(x,2.0,5.72,.6,a,26,{c:n.k,...H}),t(x,2.55,5.72,.45,b,18),...Array.from({length:10},(_,j)=>({k:'o',x:x+.46+j*.49,y:3.15,w:.4,h:.4,f:'E06A6A',l:'B84848'})),...Array.from({length:10},(_,j)=>({k:'o',x:x+.46+j*.49,y:3.75,w:.4,h:.4,f:'FFFFFF',l:'8A7BA8'})),t(x,4.18,5.72,.42,'10 merah + 10 putih',17,{b:1})]}),
  r(.8,4.9,5.72,1.0,'FFFFFF','B84848'),{k:'o',x:1.05,y:5.18,w:.45,h:.45,f:'E06A6A',l:'B84848'},t(1.7,4.9,4.7,1.0,'M = alel merah (dominan)',21,{b:1,...K}),
  r(6.78,4.9,5.72,1.0,'FFFFFF','8A7BA8'),{k:'o',x:7.03,y:5.18,w:.45,h:.45,f:'FFFFFF',l:'8A7BA8'},t(7.68,4.9,4.7,1.0,'m = alel putih (resesif)',21,{b:1,...K}),
  t(.8,6.08,11.7,.7,'Satu kancing = satu gamet. Satu pasang kancing = satu keturunan.',22,{b:1,c:'1F6B4F'})],
 {catatan:'Boleh memakai kertas, asalkan ukurannya sama dan dilipat sama kecil. Kancing yang lebih besar akan terasa di tangan sehingga hasilnya tidak acak. Buku siswa memakai 100 kancing per warna; 20 sudah cukup karena kancing selalu dikembalikan.'}));

d.push(slide('peach','SIMULASI','Lakukan 40 kali (13 menit)',[
  ...['Kocok kedua kantong.','Tanpa melihat, ambil 1 kancing dari kantong A dan 1 dari kantong B.','Sebutkan pasangannya, lalu beri satu turus di tabel LKPD.','Kembalikan kancing ke kantong asalnya. Ulangi.'].flatMap((x,i)=>{const n=N[L[i]],y=1.9+i*.98;return [r(.8,y,7.6,.85,n.m,n.l,{rd:.16}),{k:'o',x:.95,y:y+.15,w:.55,h:.55,f:n.bg,l:n.l},t(.95,y+.15,.55,.55,String(i+1),18,{c:n.k,...H}),t(1.7,y,6.6,.85,x,19,{b:1,lh:1.12,...K})]}),
  r(8.65,1.9,3.85,3.79,N.lilac.m,N.lilac.l,{rd:.25}),t(8.65,2.0,3.85,.5,'Bagi tugas',22,{c:'5A3D9C',...H}),t(8.9,2.55,3.45,3.05,'• 2 orang mengambil\n• 1 orang menyebutkan\n• 1 orang mencatat\n• 1 orang menghitung sampai 40\n• 1 orang menjaga waktu',18,{va:'a',lh:1.35,...K}),
  r(.8,6.0,11.7,.8,'FDE8D7',null),t(1.1,6.0,11.1,.8,'Jangan lupa mengembalikan kancing, supaya peluangnya selalu sama.',21,{b:1})],
 {catatan:'Sekitar 20 detik per pengambilan. Berkeliling dan ingatkan kelompok yang lupa mengembalikan kancing. Kalau kelompok hanya 5 orang, pencatat juga menjaga waktu.'}));

d.push(slide('lilac','SIMULASI','Apa arti pasangan kancingnya?',[
  ...['Pasangan','Genotipe','Fenotipe'].flatMap((a,i)=>{const x=.8+i*3.98;return [r(x,1.9,3.74,.7,'E9DEFA','C9B3EE',{rd:.14}),t(x,1.9,3.74,.7,a,21,{c:'5A3D9C',...H})]}),
  ...[[1,1,'MM','merah'],[1,0,'Mm','merah'],[0,0,'mm','putih']].flatMap(([a,b,g,f],j)=>{const y=2.75+j*1.05;return [r(.8,y,3.74,.92,'FFFFFF','C9B3EE'),...[a,b].map((q,i)=>({k:'o',x:1.95+i*.78,y:y+.16,w:.6,h:.6,f:q?'E06A6A':'FFFFFF',l:q?'B84848':'8A7BA8'})),r(4.78,y,3.74,.92,'FFFFFF','C9B3EE'),t(4.78,y,3.74,.92,g,28,{c:'5A3D9C',...H,s:j+1}),r(8.76,y,3.74,.92,'FFFFFF','C9B3EE'),t(8.76,y,3.74,.92,f,23,{b:1,s:j+1})]}),
  r(.8,6.0,11.7,.8,'E9DEFA',null,{s:3}),t(1.1,6.0,11.1,.8,'Merah-putih dan putih-merah sama saja: genotipenya Mm.',21,{b:1,s:3})],
 {dua:1,catatan:'Koreksi buku siswa hlm. 148 nomor 6c: tertulis "pasangan merah-merah berarti genotipnya mm". Seharusnya pasangan putih-putih. Bahas slide ini sebelum pengambilan dimulai.'}));

d.push(slide('biru','SIMULASI','Gabungkan data satu kelas',[
  ...['Kel.','MM','Mm','mm','Merah','Putih'].flatMap((a,i)=>{const x=.8+i*1.96;return [r(x,1.85,1.88,.6,'DCEDF8','9CC8E8',{rd:.1}),t(x,1.85,1.88,.6,a,19,{c:'1D5F8C',...H})]}),
  ...['1','2','3','4','5','6','Jumlah'].flatMap((a,j)=>Array.from({length:6},(_,i)=>{const x=.8+i*1.96,y=2.52+j*.5;return [r(x,y,1.88,.44,j===6?'FDE8D7':'FFFFFF','9CC8E8',{rd:.08,lw:1.5}),...(i?[]:[t(x,y,1.88,.44,a,17,{b:1})])]}).flat()),
  r(.8,6.12,11.7,.72,'DCEDF8',null),t(1.1,6.12,11.1,.72,'Jumlah merah : jumlah putih = …… : 1. Bandingkan dengan hasil kelompokmu!',21,{b:1})],
 {catatan:'Salin tabel ini di papan tulis supaya bisa diisi, atau isi lewat PowerPoint. Untuk 240 pengambilan, harapannya sekitar 60 MM, 120 Mm, dan 60 mm, yaitu 180 merah dan 60 putih. Data kelas biasanya lebih dekat ke 3 : 1 daripada data satu kelompok. Itulah pentingnya banyak data.'}));

d.push(slide('mint',TAG,'Langkah 1: induk murni disilangkan',[
  ...[['P','UU (ungu)   ×   uu (putih)','pink'],['Gamet','U   dan   u','peach']].flatMap(([a,b,c],i)=>{const n=N[c],y=1.9+i*1.05;return [r(.8,y,1.7,.9,n.bg,n.l,{rd:.14}),t(.8,y,1.7,.9,a,23,{c:n.k,...H}),r(2.65,y,4.6,.9,'FFFFFF',n.l,{rd:.14}),t(2.65,y,4.6,.9,b,24,{b:1})]}),
  r(.8,4.0,1.7,.9,'D6F2E7','8CCFB3',{rd:.14}),t(.8,4.0,1.7,.9,'F1',23,{c:'1F6B4F',...H}),r(2.65,4.0,4.6,.9,'FFFFFF','8CCFB3',{rd:.14}),t(2.65,4.0,4.6,.9,'semuanya Uu (ungu)',24,{b:1,s:1}),
  F(7.6,1.9,2.3,3.0,'ercis-ungu',{s:1}),r(10.1,1.9,2.4,3.0,'FFFFFF','8CCFB3',{s:1}),t(10.25,1.9,2.1,3.0,'Alel u ada, tetapi tertutup oleh U.',20,{b:1,lh:1.25,s:1}),
  r(.8,5.2,11.7,1.55,'D6F2E7',null,{s:2}),t(1.1,5.2,11.1,1.55,[['Langkah 2: ',{b:1,c:'1F6B4F'}],'F1 disilangkan dengan sesamanya, Uu × Uu. Untuk mencari F2, kita memakai papan Punnett.'],23,{lh:1.3,s:2,...K})],
 {catatan:'Monohibrid berarti persilangan dengan satu sifat beda. Di sini sifatnya hanya warna bunga.'}));

d.push(slide('lilac',TAG,'Papan Punnett: Uu × Uu',[
  ...papan(.8,1.85,2.35,1.6,['U','u'],['U','u'],[[['UU','lilac','ercis-ungu'],['Uu','lilac','ercis-ungu']],[['Uu','lilac','ercis-ungu'],['uu','mint','ercis-putih']]],{s:1,satu:1,hw:1.2,hh:.8,z:26}),
  r(7.3,1.85,5.2,4.96,N.peach.m,N.peach.l,{rd:.25}),t(7.6,1.95,4.6,.6,'Cara mengisi',24,{c:N.peach.k,...H,...K}),
  t(7.6,2.6,4.65,4.1,'1. Tulis gamet satu induk di atas.\n2. Tulis gamet induk lain di kiri.\n3. Gabungkan huruf dari atas dan dari kiri.\n4. Huruf kapital ditulis di depan.\n5. Tentukan fenotipe setiap kotak.',20,{va:'a',lh:1.4,...K}),
  t(.8,6.2,6.2,.55,'biru = gamet satu induk · merah muda = gamet induk lain',15)],
 {catatan:'Klik satu per satu dan minta siswa menyebutkan isinya dulu. Nama Punnett berasal dari Reginald Punnett, ilmuwan Inggris.'}));

d.push(slide('biru',TAG,'Baca hasilnya',[
  ...['UU','Uu','Uu','uu'].flatMap((g,i)=>{const n=N[i<3?'lilac':'mint'],x=.8+i*1.5;return [r(x,1.9,1.38,1.1,n.bg,n.l,{rd:.14}),t(x,1.9,1.38,1.1,g,28,{c:n.k,...H})]}),
  t(6.95,1.9,5.5,1.1,'Empat kotak = empat kemungkinan yang sama besar.',19,{b:1,lh:1.2,...K}),
  ...[['Genotipe','UU : Uu : uu','1 : 2 : 1','lilac'],['Fenotipe','ungu : putih','3 : 1','peach'],['Persentase','ungu 75%','putih 25%','mint']].flatMap(([a,b,c,w],i)=>{const n=N[w],x=.8+i*3.98,q={s:i+1};return [r(x,3.25,3.74,2.2,n.m,n.l),t(x,3.35,3.74,.55,a,22,{c:n.k,...H}),t(x,3.9,3.74,.55,b,20,{b:1,...q}),t(x,4.45,3.74,.9,c,34,{c:n.k,...H,...q})]}),
  r(.8,5.7,11.7,1.1,'DCEDF8',null,{s:3}),t(1.1,5.7,11.1,1.1,[['Cara menghitung persen: ',{b:1,c:'1D5F8C'}],'jumlah kotak : 4 × 100%. Putih = 1 : 4 × 100% = 25%.'],21,{s:3})],
 {dua:1,catatan:'Bandingkan dengan data kelas dan data asli Mendel (705 : 224). Buku siswa hlm. 147.'}));

d.push(slide('pink',TAG,'Peluang bukan kepastian',[
  F(.8,1.9,2.75,1.95,'kelinci-hitam'),F(3.7,1.9,2.75,1.95,'kelinci-hitam'),t(.8,3.95,5.65,.5,'Hh × Hh, keduanya hitam',19,{b:1}),
  r(6.75,1.9,5.75,2.55,'FFFFFF',N.pink.l),t(7.0,1.9,5.25,2.55,'Peluang anak putih 25%. Kalau lahir 4 anak, apakah pasti ada 1 yang putih?',24,{b:1,lh:1.28,...K}),
  r(.8,4.7,2.75,2.05,N.pink.bg,null,{s:1}),t(.8,4.7,2.75,2.05,'Belum tentu!',28,{c:'A83458',s:1,...H}),
  t(3.8,4.7,8.6,2.05,'Setiap kelahiran peluangnya 25% lagi, seperti mengambil kancing dari awal. Dari 4 anak, yang putih bisa tidak ada, satu, atau lebih. Pola 3 : 1 baru tampak kalau datanya banyak.',21,{lh:1.3,s:1,...K})],
 {dua:1,catatan:'Minta siswa melihat 4 pengambilan pertama mereka tadi. Apakah tepat 3 merah dan 1 putih? Biasanya banyak kelompok yang tidak. H = hitam, h = putih.'}));

d.push(slide('mint',TAG,'Kalau salah satu induknya putih?',[
  F(.8,1.9,2.4,1.75,'kelinci-hitam'),t(3.2,1.9,.6,1.75,'×',34,H),F(3.8,1.9,2.4,1.75,'kelinci-putih'),t(.8,3.7,2.4,.5,'Hh',24,{c:'1F6B4F',...H}),t(3.8,3.7,2.4,.5,'hh',24,{c:'1F6B4F',...H}),
  ...papan(6.9,1.85,2.1,1.1,['H','h'],['h'],[[['Hh','lilac'],['hh','mint']]],{s:1,hw:1.2,hh:.8,z:28}),t(8.18,3.8,2.1,.5,'hitam',18,{b:1,s:1}),t(10.36,3.8,2.1,.5,'putih',18,{b:1,s:1}),
  r(.8,4.55,11.7,1.0,'FFFFFF',N.mint.l,{s:2}),t(1.1,4.55,11.1,1.0,'hitam : putih = 1 : 1, masing-masing 50%',25,{b:1,s:2}),
  r(.8,5.75,11.7,1.05,'D6F2E7',null,{s:2}),t(1.1,5.75,11.1,1.05,'Induk hh hanya punya satu macam gamet, jadi cukup satu baris.',21,{b:1,s:2})],
 {dua:1,catatan:'Minta siswa menggambar papannya di buku dulu. Siswa yang tetap menulis dua baris h dan h juga benar; hasilnya 2 : 2, sama dengan 1 : 1.'}));

d.push(slide('pink',TAG,'Kalau tidak ada yang dominan?',[
  F(.8,1.9,6.2,2.3,'mendel-kebun'),t(.8,4.25,6.2,.5,'merah, merah muda, dan putih di sebuah kebun raya',16,{b:1}),
  ...papan(7.4,1.85,1.85,1.0,['M','m'],['M','m'],[[['MM','pink'],['Mm','peach']],[['Mm','peach'],['mm','mint']]],{s:1,hw:1.0,hh:.65,z:24}),
  r(.8,5.0,5.72,1.8,'FDE3EA',null),t(1.05,5.0,5.2,1.8,[['Sifat intermediet: ',{b:1,c:'A83458'}],'kedua alel sama-sama berpengaruh. Merah × putih menghasilkan F1 merah muda.'],20,{lh:1.28,...K}),
  r(6.78,5.0,5.72,1.8,'FFFFFF',N.pink.l,{s:1}),t(7.03,5.0,5.2,1.8,'F2 = merah : merah muda : putih\n1 : 2 : 1',23,{b:1,lh:1.35,s:1})],
 {catatan:'Foto: petak bunga di sebuah kebun raya di Jerman yang ditanam untuk menunjukkan percobaan Mendel. Contoh yang terkenal untuk pola ini adalah bunga pukul empat. Pada sifat intermediet, perbandingan fenotipe sama dengan genotipe.'}));

d.push(slide('lilac',TAG,'Kerjakan LKPD (16 menit)',[
  ...['Data simulasi (sudah diisi tadi).','Papan Punnett ercis.','Perbandingan dan persentase.','Dua soal persilangan.','Dua pertanyaan.'].flatMap((x,i)=>{const y=1.9+i*.8,n=N[L[i]];return [r(.8,y,7.5,.7,n.m,n.l,{rd:.16}),{k:'o',x:.95,y:y+.1,w:.5,h:.5,f:n.bg,l:n.l},t(.95,y+.1,.5,.5,'ABCDE'[i],17,{c:n.k,...H}),t(1.65,y,6.5,.7,x,20,{b:1,...K})]}),
  r(8.6,1.9,3.9,3.9,N.lilac.m,N.lilac.l,{rd:.25}),t(8.6,2.05,3.9,1.2,'⏱️',56),t(8.6,3.3,3.9,.9,'16 menit',38,{c:'5A3D9C',...H}),t(8.8,4.25,3.5,1.4,'Tulis huruf kapital dan huruf kecil dengan jelas.',20,{b:1,va:'a'}),
  r(.8,6.05,11.7,.8,'E9DEFA',null),t(1.1,6.05,11.1,.8,'Selalu mulai dari gamet, baru mengisi kotak.',21,{b:1})],
 {catatan:'Bagian B dan C bisa dikerjakan bersama di papan tulis kalau kelas masih kesulitan. Kunci jawaban ada di aplikasi.'}));

const kuis=(judul,soal,opsi,jawab,bahas)=>({t:'kuis',baru:TAG,judul,soal,opsi,jawab,bahas});
d.push(kuis('Kuis kilat 1','Persilangan Tt × Tt menghasilkan genotipe dengan perbandingan …',['1 : 1','1 : 2 : 1','3 : 1','9 : 3 : 3 : 1'],1,'TT : Tt : tt = 1 : 2 : 1. Perbandingan 3 : 1 adalah untuk fenotipenya.'));
d.push(kuis('Kuis kilat 2','Biji bulat (B) dominan. Persilangan Bb × bb menghasilkan biji keriput sebanyak …',['0%','25%','75%','50%'],3,'Hasilnya Bb dan bb, yaitu 1 : 1. Jadi keriput 50%.'));
d.push(kuis('Kuis kilat 3','Dari 200 tanaman F2 hasil Uu × Uu, perkiraan jumlah yang berbunga putih adalah …',['50','100','150','200'],0,'25% dari 200 = 50 tanaman. Hasil nyatanya bisa sedikit berbeda.'));

d.push(slide('lilac',TAG,'Tiket keluar',[
  ...[['Buat papan Punnett untuk Kk × Kk.','pink'],['Berapa persen yang bergenotipe kk?','biru'],['Mengapa hasil simulasi tidak selalu tepat 3 : 1?','mint']].flatMap(([x,c],i)=>{const n=N[c],px=.8+i*3.98;return [r(px,1.9,3.74,2.9,n.m,n.l),t(px+.25,2.05,1,.6,String(i+1),28,{c:n.k,...H,...K}),t(px+.25,2.7,3.28,1.95,x,21,{b:1,va:'a',lh:1.25,...K})]}),
  r(.8,5.1,11.7,1.65,'E9DEFA','C9B3EE'),t(1.1,5.1,11.1,1.65,[['Inti pelajaran hari ini\n',{b:1,c:'5A3D9C'}],'Alel berpisah saat gamet terbentuk, lalu bertemu secara acak. Papan Punnett membantu kita memperkirakan peluang setiap keturunan.'],20,{lh:1.35,...K})],
 {catatan:'Jawaban: KK, Kk, Kk, kk. Yang kk 25%. Simulasi adalah peristiwa acak, sehingga hasilnya hanya mendekati; makin banyak data makin dekat.'}));
d.push(B.lanjut(TAG,{judul:'Pertemuan berikutnya (3 JP): Dihibrid dan pewarisan sifat pada manusia',ringkas:['Mengamati dua sifat sekaligus dengan papan 16 kotak','Membaca pewarisan golongan darah','Memahami buta warna dan cara menghargainya'],js:'🎒 Dibawa siswa',
 siswa:['Latihan rumah: wacana “Pembawa Sifat Talasemia”','Buku siswa Bab 6','4 pensil warna berbeda','Penggaris'],
 guru:['LKPD Dihibrid dan Sifat Manusia','Proyektor (untuk membandingkan warna foto)'],
 catatan:'Tidak ada praktikum dan tidak ada pemeriksaan golongan darah. Jangan meminta siswa menanyakan golongan darah orang tuanya. Latihan rumah ada di tombol Tugas.'}));
B.deck.bab6p3=d;
const U='bahan/bab6/IPA9_Bab6_';
(B.file=B.file||{}).bab6p3={lkpd:[{nama:'🖨️ Buka LKPD (PDF, cetak Folio)',url:U+'Monohibrid_LKPD.pdf'},{nama:'✏️ Unduh LKPD (Word, bisa diedit)',url:U+'Monohibrid_LKPD.docx'},{nama:'🔑 Buka kunci guru (PDF, cetak Folio)',url:U+'Monohibrid_Kunci_LKPD.pdf'},{nama:'✏️ Unduh kunci (Word, bisa diedit)',url:U+'Monohibrid_Kunci_LKPD.docx'}],
 tugas:[{nama:'📰 Latihan rumah: Pembawa sifat talasemia (PDF, cetak Folio)',url:U+'Literasi_Talasemia.pdf'},{nama:'✏️ Unduh latihan (Word, bisa diedit)',url:U+'Literasi_Talasemia.docx'},{nama:'🔑 Kunci latihan literasi (PDF)',url:U+'Literasi_Talasemia_Kunci.pdf'}]};
})();
