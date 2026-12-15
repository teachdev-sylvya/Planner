/* IPA 9 · BAB 5 · Pertemuan 6 (2 JP): presentasi laporan dan asesmen Bab 5 */
(function(){
const B=window.BAHAN,{t,r,slide,nada:N}=B;const TAG='BAB 5 · PERTEMUAN 6';
const H={f:'H',b:1},K={al:'k'};const d=[];

d.push(slide('lilac','Sampul','',[
  r(.95,1.25,3.3,.5,'E9DEFA',null,{rd:.25}),t(.95,1.25,3.3,.5,TAG,15,{f:'H',c:'5A3D9C'}),
  t(.95,2,6.2,2.5,'Presentasi dan Asesmen Bab 5',48,{lh:1.08,va:'a',...H,...K}),
  t(.95,4.55,6,.8,'IPA Kelas IX\nSMP Negeri 5 Tangerang',18,{c:'6C5F80',...K}),
  ...[['🎤','Presentasi','hasil percobaan laju reaksi','pink'],['📝','Asesmen','15 pilihan ganda, 3 uraian','biru'],['🌱','Refleksi','belajar dari Bab 5','mint']].flatMap(([e,a,b,c],i)=>{const n=N[c],y=.95+i*1.92;return [r(7.6,y,4.8,1.76,n.m,n.l,{rd:.25}),t(7.75,y,1.5,1.76,e,48),t(9.3,y+.3,3,.6,a,25,{c:n.k,...H,...K}),t(9.3,y+.92,3.05,.6,b,17,{va:'a',...K})]})],
 {judul:'Presentasi dan Asesmen Bab 5',catatan:'SIAPKAN: soal asesmen sejumlah siswa, satu lembar penilaian presentasi untuk guru, dan lembar umpan balik untuk tiap kelompok. Undi urutan tampil sebelum pelajaran dimulai.'}));

const al=[['Pembuka',5,'pink'],['Presentasi',25,'peach'],['Asesmen',35,'biru'],['Refleksi',5,'mint']];let gx=.8;
const tj=[['Melaporkan hasil percobaan laju reaksi dengan jelas','pink'],['Memberi umpan balik yang membangun','biru'],['Menunjukkan pemahaman tentang seluruh Bab 5','mint']];
d.push(slide('mint',TAG,'Hari ini kalian akan …',[
  ...tj.flatMap(([x,c],i)=>{const n=N[c],y=1.9+i*1.05;return [r(.8,y,11.7,.88,n.m,n.l),{k:'o',x:1,y:y+.14,w:.6,h:.6,f:n.bg,l:n.l},t(1,y+.14,.6,.6,String(i+1),20,{c:n.k,...H}),t(1.85,y,10.4,.88,x,24,{b:1,...K})]}),
  t(.8,5.15,11.7,.4,'Alur 2 JP (70 menit)',16,{f:'H',c:'1F6B4F',...K}),
  ...al.flatMap(([a,m,c])=>{const w=11.7*m/70,n=N[c];const e=[r(gx,5.62,w-.06,.95,n.bg,n.l,{rd:.12}),t(gx+.02,5.66,w-.1,.87,[[a+'\n',{b:1}],m+' mnt'],m<9?11:15,{c:n.k})];gx+=w;return e})],
 {catatan:'Waktunya ketat: 6 kelompok x 4 menit = 24 menit. Pakai stopwatch dan hentikan tepat waktu supaya asesmen mendapat 35 menit penuh.'}));

const lp=[['❓','Pertanyaan','Apa yang kalian selidiki?','pink'],['💭','Hipotesis','Apa dugaan kalian dan alasannya?','peach'],['📊','Data','Tunjukkan tabel dan grafiknya.','mint'],['🔍','Penjelasan','Mengapa hasilnya begitu?','biru'],['✅','Kesimpulan','Apa jawaban pertanyaannya?','lilac']];
d.push(slide('peach',TAG,'Lima hal yang disampaikan',[
  ...lp.flatMap(([e,a,b,c],i)=>{const n=N[c],x=.8+i*2.37;return [r(x,1.95,2.22,3.4,n.m,n.l),t(x,2.1,2.22,1.05,e,44),t(x+.04,3.2,2.14,.6,a,19,{c:n.k,...H}),t(x+.15,3.85,1.92,1.4,b,18,{va:'a',lh:1.25})]}),
  r(.8,5.65,11.7,1.15,'FDE8D7',null),t(1.1,5.65,11.1,1.15,[['4 menit per kelompok: ',{b:1,c:'94500F'}],'3 menit presentasi, 1 menit tanya jawab. Tiap anggota berbicara.'],22)],
 {catatan:'Isi presentasi diambil langsung dari LKPD Pertemuan 5. Siswa boleh menunjukkan grafik di LKPD atau menyalinnya di kertas besar.'}));

d.push(slide('pink',TAG,'Jadi pendengar yang membantu',[
  ...[['⭐','Satu hal yang bagus','"Grafiknya jelas karena …"','pink'],['⭐','Satu hal bagus lagi','"Penjelasannya masuk akal karena …"','peach'],['💡','Satu saran','"Akan lebih baik kalau …"','biru']].flatMap(([e,a,b,c],i)=>{const n=N[c],x=.8+i*3.98;return [r(x,1.95,3.74,3.2,n.m,n.l),t(x,2.1,3.74,1.2,e,50),t(x+.1,3.35,3.54,.6,a,22,{c:n.k,...H}),t(x+.25,4.0,3.24,1,b,20,{va:'a'})]}),
  r(.8,5.45,11.7,1.35,'FFFFFF','F3A9BE'),t(1.1,5.45,11.1,1.35,[['Kelompok 1 ⇄ 4, 2 ⇄ 5, 3 ⇄ 6\n',{b:1,c:'A83458'}],'Isi lembar umpan balik untuk kelompok pasanganmu, lalu berikan setelah selesai.'],21,{lh:1.3})],
 {catatan:'Pasangan sengaja dibuat antara kelompok suhu dan kelompok bentuk tablet, supaya siswa mendengar percobaan yang berbeda dari miliknya.'}));

d.push(slide('biru',TAG,'Apa yang kita temukan bersama?',[
  r(.8,1.9,5.72,2.9,N.pink.m,N.pink.l,{rd:.25}),t(.8,2.05,5.72,.9,'🌡️',40),t(1,2.95,5.32,.55,'Suhu',24,{c:N.pink.k,...H}),t(1.1,3.55,5.12,1.1,'Makin tinggi suhu, makin cepat reaksinya.',22,{b:1,va:'a',s:1}),
  r(6.78,1.9,5.72,2.9,N.mint.m,N.mint.l,{rd:.25}),t(6.78,2.05,5.72,.9,'🧩',40),t(6.98,2.95,5.32,.55,'Luas permukaan',24,{c:N.mint.k,...H}),t(7.08,3.55,5.12,1.1,'Makin kecil potongannya, makin cepat reaksinya.',22,{b:1,va:'a',s:2}),
  r(.8,5.1,11.7,1.7,'DCEDF8',null,{s:3}),t(1.1,5.1,11.1,1.7,[['Alasannya sama: ',{b:1,c:'1D5F8C'}],'partikel pereaksi lebih sering bertumbukan. Dua faktor lain yang juga mempercepat reaksi adalah konsentrasi dan katalis.'],22,{lh:1.3,s:3,...K})],
 {dua:1,catatan:'Cukup satu menit. Minta siswa menyimpulkan dulu sebelum jawaban dibuka. Kalau data sebuah kelompok berbeda, bahas kemungkinan penyebabnya tanpa menyalahkan.'}));

const at=[['📚','Buku dan catatan disimpan di tas'],['📵','HP dikumpulkan atau dimatikan'],['✍️','Tulis nama, kelas, dan nomor absen'],['🤫','Kerjakan sendiri dan tenang'],['🙋','Ada yang kurang jelas? Angkat tangan'],['🔎','Periksa lagi sebelum dikumpulkan']];
d.push(slide('mint',TAG,'Sebelum mulai asesmen',at.flatMap(([e,a],i)=>{const x=.8+(i%3)*3.98,y=1.9+Math.floor(i/3)*2.5;return [r(x,y,3.74,2.3,'EDF9F4','8CCFB3'),t(x,y+.15,3.74,.95,e,44),t(x+.2,y+1.15,3.34,.95,a,20,{b:1})]}),
 {catatan:'Bagikan soal dalam keadaan tertutup. Mulai bersama-sama.'}));

d.push(slide('biru',TAG,'Asesmen sedang berlangsung',[
  r(.8,1.9,5.2,4.9,'EFF7FC','9CC8E8',{rd:.3}),t(.8,2.1,5.2,1.6,'⏱️',72),t(.8,3.75,5.2,1.3,'35 menit',54,{c:'1D5F8C',...H}),t(1.1,5.15,4.6,1.4,'Mulai: ………\nSelesai: ………',24,{b:1,lh:1.5}),
  ...[['15 pilihan ganda','sekitar 18 menit','pink'],['3 soal uraian','sekitar 14 menit','peach'],['Periksa kembali','3 menit terakhir','mint']].flatMap(([a,b,c],i)=>{const n=N[c],y=1.9+i*1.65;return [r(6.3,y,6.2,1.55,n.m,n.l),t(6.6,y+.2,5.7,.65,a,27,{c:n.k,...H,...K}),t(6.6,y+.82,5.7,.5,b,20,K)]})],
 {catatan:'Soal nomor 9, nomor 10, dan uraian nomor 2 memakai wacana tentang air hujan. Ingatkan siswa membaca wacananya dulu. Tulis jam mulai dan selesai di papan. Beri tahu siswa saat waktu tinggal 10 menit dan 3 menit.'}));

d.push(slide('lilac',TAG,'Refleksi Bab 5',[
  ...[['Percobaan mana yang paling berkesan? Mengapa?','pink'],['Keterampilan apa yang makin kamu kuasai?','biru'],['Bagian mana yang masih ingin kamu pelajari lagi?','mint']].flatMap(([x,c],i)=>{const n=N[c],px=.8+i*3.98;return [r(px,1.9,3.74,2.9,n.m,n.l),t(px+.25,2.05,1,.6,String(i+1),28,{c:n.k,...H,...K}),t(px+.25,2.7,3.28,1.95,x,21,{b:1,va:'a',lh:1.25,...K})]}),
  r(.8,5.1,11.7,1.65,'E9DEFA','C9B3EE'),t(1.1,5.1,11.1,1.65,[['Inti pelajaran hari ini\n',{b:1,c:'5A3D9C'}],"Kalian sudah mengenali reaksi kimia, membuktikannya lewat percobaan, dan melaporkan hasilnya seperti ilmuwan."],21,{lh:1.35,...K})],
 {catatan:'Siswa boleh menjawab lisan atau menulis di balik lembar asesmen.'}));
d.push(B.lanjut(TAG,{"judul": "Bab 6 (3 JP): Bioteknologi di dapur kita", "ringkas": ["Mengenal mikroba yang membantu membuat makanan", "Mengenal proyek: praktik di rumah, video, dan laporan", "Memilih produk dan menyusun rencana kelompok"], "siswa": ["Buku siswa Bab 6", "Alat tulis", "2 ide produk: yogurt, tape ketan, donat, roti, atau tempe", "Satu resep dari keluarga atau internet"], "guru": ["Panduan Proyek, satu per kelompok", "Sepotong tempe untuk diamati (kalau ada)", "Tanggal hari penilaian tiap kelas"], "catatan": "Bab 6 dimulai dari bioteknologi supaya penilaian produk di ruang guru selesai sebelum Ramadan. Belum ada praktik pada pertemuan ini; siswa hanya membawa ide dan resep."}));
B.deck.bab5p6=d;
(B.file=B.file||{}).bab5p6={
 kuis:[{nama:'📝 Buka soal asesmen Bab 5 (PDF, kata sandi)',url:'bahan/bab5/IPA9_Bab5_P6_Soal_Asesmen.pdf'},{nama:'🔑 Buka kunci & kisi-kisi (PDF, kata sandi)',url:'bahan/bab5/IPA9_Bab5_P6_Kunci_Asesmen.pdf'}],
 lkpd:[{nama:'🖨️ Rubrik & umpan balik (PDF, Folio)',url:'bahan/bab5/IPA9_Bab5_P6_Rubrik_Presentasi.pdf'},{nama:'✏️ Unduh rubrik (Word, bisa diedit)',url:'bahan/bab5/IPA9_Bab5_P6_Rubrik_Presentasi.docx'}]};
})();
