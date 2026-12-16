/* IPA 9 · BAB 6 · Asesmen Bab 6 dan refleksi proyek (2 JP) */
(function(){
const B=window.BAHAN,{t,r,slide,nada:N,foto:F}=B;const TAG='BAB 6 · ASESMEN DAN REFLEKSI';
const H={f:'H',b:1},K={al:'k'};const d=[];const L=['pink','peach','mint','biru','lilac'];

d.push(slide('lilac','Sampul','',[
  r(.95,1.25,3.3,.5,'E9DEFA',null,{rd:.25}),t(.95,1.25,3.3,.5,'BAB 6 · 2 JP',15,{f:'H',c:'5A3D9C'}),
  t(.95,2,6.2,2.5,'Asesmen Bab 6 dan Refleksi Proyek',44,{lh:1.1,va:'a',...H,...K}),
  t(.95,4.55,6,.8,'IPA Kelas IX\nSMP Negeri 5 Tangerang',18,{c:'6C5F80',...K}),
  F(7.5,.9,2.45,2.75,'kromosom'),F(10.1,.9,2.45,2.75,'ercis-ungu'),F(7.5,3.8,2.45,2.75,'tempe-jamur'),F(10.1,3.8,2.45,2.75,'kultur-tunas')],
 {judul:'Asesmen Bab 6 dan Refleksi Proyek',catatan:'SIAPKAN: soal asesmen sejumlah siswa dan rekap nilai proyek. Kumpulkan latihan rumah "Stok Darah Menipis" sebelum asesmen dimulai.'}));

const al=[['Pembuka',5,'pink'],['Ulasan',8,'peach'],['Asesmen',45,'biru'],['Refleksi',12,'mint']];let gx=.8;
const tj=[['Mengingat kembali isi Bab 6','pink'],['Menunjukkan pemahaman lewat asesmen','biru'],['Belajar dari pengalaman proyek bioteknologi','mint']];
d.push(slide('mint',TAG,'Hari ini kalian akan …',[
  ...tj.flatMap(([x,c],i)=>{const n=N[c],y=1.9+i*1.05;return [r(.8,y,11.7,.88,n.m,n.l),{k:'o',x:1,y:y+.14,w:.6,h:.6,f:n.bg,l:n.l},t(1,y+.14,.6,.6,String(i+1),20,{c:n.k,...H}),t(1.85,y,10.4,.88,x,24,{b:1,...K})]}),
  t(.8,5.15,11.7,.4,'Alur 2 JP (70 menit)',16,{f:'H',c:'1F6B4F',...K}),
  ...al.flatMap(([a,m,c])=>{const w=11.7*m/70,n=N[c];const e=[r(gx,5.62,w-.06,.95,n.bg,n.l,{rd:.12}),t(gx+.02,5.66,w-.1,.87,[[a+'\n',{b:1}],m+' mnt'],m<6?10:m<9?12:15,{c:n.k})];gx+=w;return e})],
 {catatan:'Asesmen mendapat 45 menit penuh karena ada dua wacana yang harus dibaca.'}));

d.push(slide('peach',TAG,'Ulasan cepat (8 menit)',[
  ...[['kromosom','DNA dan gen','Kromosom → DNA → gen\nA–T dan G–C','pink'],['ercis-ungu','Pewarisan sifat','Uu × Uu → 3 : 1\nUuTt × UuTt → 9 : 3 : 3 : 1','biru'],['tempe-jamur','Bioteknologi konvensional','Mikroba dipakai langsung\nTempe, tape, yogurt, roti','peach'],['insulin','Bioteknologi modern','Gen atau sel direkayasa\nInsulin, kultur jaringan','mint']].flatMap(([f,a,b,c],i)=>{const n=N[c],x=.8+(i%2)*5.98,y=1.9+Math.floor(i/2)*2.5;return [r(x,y,5.72,2.35,n.m,n.l),F(x+.15,y+.15,1.7,2.05,f,f==='insulin'?{px:92}:{}),t(x+2.05,y+.12,3.55,.75,a,21,{c:n.k,lh:1.05,...H,...K}),t(x+2.05,y+.9,3.55,1.35,b,18,{va:'a',lh:1.35,s:i+1,...K})]})],
 {dua:1,catatan:'Tunjuk empat siswa, masing-masing menyebutkan satu hal tentang topiknya sebelum teks dibuka. Jangan mengajar ulang; cukup mengingatkan.'}));

const at=[['📚','Buku dan catatan disimpan di tas'],['📵','HP dikumpulkan atau dimatikan'],['✍️','Tulis nama, kelas, dan nomor absen'],['📖','Baca wacana sampai selesai sebelum menjawab'],['🙋','Ada yang kurang jelas? Angkat tangan'],['🔎','Periksa huruf kapital dan huruf kecil pada genotipe']];
d.push(slide('mint',TAG,'Sebelum mulai asesmen',at.flatMap(([e,a],i)=>{const x=.8+(i%3)*3.98,y=1.9+Math.floor(i/3)*2.5;return [r(x,y,3.74,2.3,'EDF9F4','8CCFB3'),t(x,y+.15,3.74,.95,e,44),t(x+.2,y+1.1,3.34,1.1,a,19,{b:1,lh:1.18})]}),
 {catatan:'Bagikan soal dalam keadaan tertutup. Mulai bersama-sama.'}));

d.push(slide('biru',TAG,'Asesmen sedang berlangsung',[
  r(.8,1.9,5.2,4.9,'EFF7FC','9CC8E8',{rd:.3}),t(.8,2.1,5.2,1.6,'⏱️',72),t(.8,3.75,5.2,1.3,'45 menit',54,{c:'1D5F8C',...H}),t(1.1,5.15,4.6,1.4,'Mulai: ………\nSelesai: ………',24,{b:1,lh:1.5}),
  ...[['15 pilihan ganda','sekitar 22 menit','pink'],['3 soal uraian','sekitar 20 menit','peach'],['Periksa kembali','3 menit terakhir','mint']].flatMap(([a,b,c],i)=>{const n=N[c],y=1.9+i*1.65;return [r(6.3,y,6.2,1.55,n.m,n.l),t(6.6,y+.2,5.7,.65,a,27,{c:n.k,...H,...K}),t(6.6,y+.82,5.7,.5,b,20,K)]})],
 {catatan:'Wacana 1 dipakai untuk soal nomor 8, 9, 10, dan uraian 1. Wacana 2 dipakai untuk soal nomor 13, 14, dan uraian 3. Beri tahu siswa saat waktu tinggal 10 menit dan 3 menit.'}));

d.push(slide('peach',TAG,'Refleksi proyek bioteknologi',[
  ...[['🌟','Keberhasilan apa yang sudah kalian capai?','pink'],['🔧','Apa yang akan kalian perbaiki kalau membuatnya lagi?','peach'],['💡','Hal baru apa yang kalian pelajari dari prosesnya?','mint']].flatMap(([e,a,c],i)=>{const n=N[c],x=.8+i*3.98;return [r(x,1.9,3.74,3.2,n.m,n.l),t(x,2.05,3.74,1.15,e,50),t(x+.25,3.3,3.24,1.65,a,21,{b:1,va:'a',lh:1.22})]}),
  r(.8,5.4,11.7,1.4,'FDE8D7',null),t(1.1,5.4,11.1,1.4,[['Diskusikan 4 menit di kelompok, ',{b:1,c:'94500F'}],'lalu satu orang menyampaikan satu jawaban terbaik kepada kelas.'],22,{lh:1.3})],
 {catatan:'Pertanyaan ini dari buku siswa hlm. 158. Ini juga saat yang tepat untuk mengumumkan nilai proyek dan menyampaikan ucapan terima kasih kepada guru-guru yang sudah mencicipi.'}));

d.push(slide('lilac',TAG,'Refleksi Bab 6',[
  ...[['Bagian mana dari Bab 6 yang paling kamu kuasai?','pink'],['Bagian mana yang masih ingin kamu pelajari lagi?','biru'],['Bagaimana bab ini mengubah caramu memilih dan mengolah makanan?','mint']].flatMap(([x,c],i)=>{const n=N[c],px=.8+i*3.98;return [r(px,1.9,3.74,2.9,n.m,n.l),t(px+.25,2.05,1,.6,String(i+1),28,{c:n.k,...H,...K}),t(px+.25,2.7,3.28,1.95,x,20,{b:1,va:'a',lh:1.25,...K})]}),
  r(.8,5.1,11.7,1.65,'E9DEFA','C9B3EE'),t(1.1,5.1,11.1,1.65,[['Inti Bab 6\n',{b:1,c:'5A3D9C'}],'Sifat makhluk hidup diwariskan lewat gen. Manusia memanfaatkan makhluk hidup dan gennya untuk membuat produk yang berguna, dengan tetap bertanggung jawab.'],20,{lh:1.35,...K})],
 {catatan:'Siswa boleh menulis jawabannya di balik lembar asesmen.'}));
d.push(B.lanjut(TAG,{judul:'Bab 7 (3 JP): Isu-isu lingkungan, dimulai dari kesehatan lingkungan',ringkas:['Mengenal penyakit yang berkaitan dengan lingkungan','Menyurvei air minum dan kebiasaan membuang sampah','Mengolah data survei menjadi kesimpulan'],js:'🎒 Dibawa siswa',
 siswa:['Buku siswa Bab 7','Alat tulis dan penggaris','Catatan: dari mana air minum di rumah?','Satu berita tentang DBD atau diare'],
 guru:['LKPD dan lembar survei','Proyektor','Data kasus DBD dari dinas kesehatan atau puskesmas'],
 catatan:'Catatan air minum boleh ditulis tanpa nama supaya siswa nyaman. Bahan Bab 7 akan disiapkan menyusul.'}));
B.deck.bab6p8=d;
(B.file=B.file||{}).bab6p8={
 kuis:[{nama:'📝 Buka soal asesmen Bab 6 (PDF, kata sandi)',url:'bahan/bab6/IPA9_Bab6_Soal_Asesmen.pdf'},{nama:'🔑 Buka kunci & kisi-kisi (PDF, kata sandi)',url:'bahan/bab6/IPA9_Bab6_Kunci_Asesmen.pdf'}],lkpd:[]};
})();
