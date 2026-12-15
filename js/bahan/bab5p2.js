/* IPA 9 · BAB 5 · Pertemuan 2 (2 JP): praktikum jenis reaksi kimia */
(function(){
const B=window.BAHAN,{t,r,slide,nada:N}=B;const TAG='BAB 5 · PERTEMUAN 2';
const H={f:'H',b:1},K={al:'k'};const d=[];
const POS=[['🎈','Balon mengembang','pink'],['🧪','Dua larutan bertemu','biru'],['🧼','Busa ajaib','mint']];

d.push(slide('lilac','Sampul','',[
  r(.95,1.25,3.3,.5,'E9DEFA',null,{rd:.25}),t(.95,1.25,3.3,.5,TAG,15,{f:'H',c:'5A3D9C'}),
  t(.95,2,6.2,2.5,'Praktikum Jenis Reaksi Kimia',48,{lh:1.08,va:'a',...H,...K}),
  t(.95,4.55,6,.8,'IPA Kelas IX\nSMP Negeri 5 Tangerang',18,{c:'6C5F80',...K}),
  ...POS.flatMap(([e,a,c],i)=>{const n=N[c],y=.95+i*1.92;return [r(7.6,y,4.8,1.76,n.m,n.l,{rd:.25}),t(7.75,y,1.5,1.76,e,48),t(9.3,y+.28,3,.45,(i<2?'POS '+(i+1):'DEMO GURU'),15,{f:'H',c:n.k,...K}),t(9.3,y+.7,3,.7,a,22,{...H,...K})]})],
 {judul:'Praktikum Jenis Reaksi Kimia',catatan:'Versi tanpa kacamata pelindung: siswa hanya mengerjakan dua pos yang aman, busa dan lilin didemokan guru. Siapkan tiap pos tiga set sebelum siswa masuk. Paling aman beli cuka yang kadarnya sudah 5%. Kalau hanya ada yang 25%, tuang pelan-pelan 1 bagian cuka ke dalam 4 bagian air, jauhkan wajah, dan kerjakan sebelum siswa masuk.'}));

const tj=[['Melakukan percobaan reaksi kimia dengan aman','pink'],['Menemukan bukti bahwa reaksi kimia terjadi','biru'],['Menentukan jenis reaksi dan menuliskan persamaannya','mint']];
const al=[['Pembuka',8,'pink'],['Persiapan',7,'lilac'],['Praktikum 2 pos',20,'mint'],['Demo guru',12,'peach'],['Bahas hasil',14,'biru'],['Refleksi',9,'lilac']];let gx=.8;
d.push(slide('mint',TAG,'Setelah praktikum ini, kalian bisa …',[
  ...tj.flatMap(([x,c],i)=>{const n=N[c],y=1.9+i*1.05;return [r(.8,y,11.7,.88,n.m,n.l),{k:'o',x:1,y:y+.14,w:.6,h:.6,f:n.bg,l:n.l},t(1,y+.14,.6,.6,String(i+1),20,{c:n.k,...H}),t(1.85,y,10.4,.88,x,24,{b:1,...K})]}),
  t(.8,5.15,11.7,.4,'Alur 2 JP (70 menit)',16,{f:'H',c:'1F6B4F',...K}),
  ...al.flatMap(([a,m,c])=>{const w=11.7*m/70,n=N[c];const e=[r(gx,5.62,w-.06,.95,n.bg,n.l,{rd:.12}),t(gx+.02,5.66,w-.1,.87,[[a+'\n',{b:1}],m+' mnt'],m<9?13:15,{c:n.k})];gx+=w;return e})],
 {catatan:'Sampaikan singkat saja supaya waktu praktikum tidak terpotong.'}));

const pr=[['A','Udara di dalam botol naik ke balon','pink'],['B','Terbentuk gas baru di dalam botol','biru'],['C','Cuka berubah menjadi uap','peach']];
d.push(slide('pink',TAG,'Kenapa balonnya bisa mengembang sendiri?',[
  r(.8,1.9,4.1,4.85,'FEF2F5','F3A9BE',{rd:.25}),t(.8,2.2,4.1,1.7,'🎈',84),t(1.05,4.05,3.6,2.4,'Cuka dicampur soda kue di dalam botol. Tidak ada yang meniup balonnya.',22,{b:1,va:'a',lh:1.3}),
  ...pr.flatMap(([a,b,c],i)=>{const n=N[c],y=1.9+i*1.25;return [r(5.2,y,7.3,1.1,n.m,n.l),{k:'o',x:5.4,y:y+.2,w:.7,h:.7,f:n.bg,l:n.l},t(5.4,y+.2,.7,.7,a,22,{c:n.k,...H}),t(6.35,y,6,1.1,b,23,{b:1,...K})]}),
  r(5.2,5.65,7.3,1.1,'E9DEFA','C9B3EE'),t(5.45,5.65,6.8,1.1,'Tulis tebakan kalian. Jawabannya kita buktikan lewat praktikum!',20,{b:1,c:'5A3D9C'})],
 {catatan:'Jangan memberi tahu jawabannya dulu. Hitung jumlah siswa yang memilih A, B, dan C, lalu tulis di papan untuk dibandingkan di akhir.'}));

const ks=[['👀','Wajah jangan di atas botol atau gelas'],['🧤','Pakai sarung tangan di Pos 2'],['🧕','Rapikan jilbab, ikat rambut panjang'],['🚫','Jangan mencicipi atau mencium langsung'],['🚰','Kena kulit atau mata? Bilas, lapor guru'],['🗑️','Buang sisa ke wadah yang disediakan']];
d.push(slide('peach',TAG,'Aman dulu, baru praktikum',ks.flatMap(([e,a],i)=>{const x=.8+(i%3)*3.98,y=1.9+Math.floor(i/3)*2.5;return [r(x,y,3.74,2.3,'FEF5ED','F2BD92'),t(x,y+.15,3.74,.95,e,44),t(x+.2,y+1.15,3.34,.95,a,20,{b:1})]}),
 {catatan:'Kena mata: bilas air mengalir minimal 15 menit dan segera ke UKS atau puskesmas. Soda abu dan hidrogen peroksida bisa mengiritasi kulit dan mata.'}));

const rt=[['Kelompok 1, 2, 3',[1,2]],['Kelompok 4, 5, 6',[2,1]]];
d.push(slide('biru',TAG,'Putaran kelompok',[
  ...['Putaran 1','Putaran 2'].map((x,i)=>t(4.7+i*3.95,1.8,3.8,.45,x,18,{f:'H',c:'1D5F8C'})),
  ...rt.flatMap(([a,p],i)=>{const y=2.3+i*1.3;return [r(.8,y,3.7,1.15,'EFF7FC','9CC8E8'),t(.8,y,3.7,1.15,a,22,{c:'1D5F8C',...H})].concat(...p.map((q,j)=>{const n=N[POS[q-1][2]],x=4.7+j*3.95;return [r(x,y,3.8,1.15,n.bg,n.l),t(x,y,3.8,1.15,POS[q-1][0]+' Pos '+q,26,{c:n.k,...H})]}))}),
  r(.8,5.05,5.72,1.6,'FFFFFF','9CC8E8'),t(1.05,5.05,5.25,1.6,[['10 menit per pos\n',{b:1,c:'1D5F8C'}],'Pindah saat guru memberi tanda. Setelah itu kita menonton demo bersama.'],19,K),
  r(6.78,5.05,5.72,1.6,'FFFFFF','9CC8E8'),t(7.03,5.05,5.25,1.6,[['Catat di LKPD\n',{b:1,c:'1D5F8C'}],'Keadaan sebelum, keadaan sesudah, dan bukti reaksinya.'],19,K)],
 {catatan:'Enam kelompok, tiap pos ada tiga set alat. Setiap selesai, kelompok merapikan pos untuk kelompok berikutnya. Guru berkeliling, terutama di Pos 1 saat balon dipasang.'}));

const pos=(no,jd,bh,lg,am,cat)=>{const [e,,c]=POS[no-1],n=N[c];d.push(slide(c,TAG+(no<3?' · POS '+no:' · DEMO GURU 1'),e+' '+jd,[
  r(.8,1.9,3.9,3.6,n.m,n.l,{rd:.25}),t(1.05,2.02,3.4,.5,'Alat dan bahan',19,{c:n.k,...H,...K}),t(1.05,2.6,3.5,2.8,bh.map(x=>'• '+x).join('\n'),18,{va:'a',lh:1.35,...K}),
  ...lg.flatMap((x,i)=>{const y=1.9+i*.92;return [r(4.95,y,7.55,.84,'FFFFFF',n.l,{rd:.16}),{k:'o',x:5.1,y:y+.15,w:.54,h:.54,f:n.bg,l:n.l},t(5.1,y+.15,.54,.54,String(i+1),18,{c:n.k,...H}),t(5.85,y,6.5,.84,x,19,{b:1,...K})]}),
  r(.8,5.72,11.7,1.1,n.bg,n.l),t(1.05,5.72,11.2,1.1,[['Amati: ',{b:1,c:n.k}],am],20,K)],{catatan:cat}))};
pos(1,'Balon mengembang',['Botol bekas 330–600 mL','Balon dan corong','50 mL cuka 5%','1 sendok teh soda kue'],['Tuang cuka ke dalam botol.','Masukkan soda kue ke dalam balon dengan corong.','Pasang balon di mulut botol. Jangan sampai soda kue tumpah.','Pegang leher balon, lalu tegakkan. Wajah jangan di atas botol.'],'Apa yang terjadi pada balon? Pegang botolnya, terasa hangat atau dingin?',
 'Pastikan satu siswa memegang leher balon terus supaya tidak lepas dan cuka tidak menyembur. Jangan menambah takaran. Gas yang terbentuk karbon dioksida. Botol terasa agak dingin karena reaksi ini menyerap panas. Sesuai Aktivitas 5.8 Pos 6 di buku siswa hlm. 129, ditambah balon.');
pos(2,'Dua larutan bertemu',['Larutan A (soda abu)','Larutan B\n   (garam Inggris)','2 pipet atau sendok teh','Gelas bening kecil','Kertas hitam'],['Amati larutan A dan B. Catat warna dan kejernihannya.','Letakkan gelas di atas kertas hitam. Isi 3 mL larutan A.','Teteskan 3 mL larutan B pelan-pelan. Jangan dikocok.','Diamkan 5 menit. Amati bagian dasar gelas.'],'Apa yang berubah saat kedua larutan bercampur? Apa yang ada di dasar gelas?',
 'SIAPKAN SEKALIGUS UNTUK 3 KELAS. Larutan A: 6 g soda abu (natrium karbonat, bukan soda kue) dalam 150 mL air. Larutan B: 15 g garam Inggris (MgSO₄) dalam 150 mL air. Aduk pelan sampai bening, saring kalau keruh, lalu simpan di botol tertutup dan berlabel. Bagikan sekitar 50 mL per kelas. Pakai air suling atau air galon. Masukkan bubuk ke dalam air sedikit demi sedikit, pakai sarung tangan, dan jauhkan wajah. Jumlah kecil dan pipet dipakai karena siswa tidak memakai kacamata. Satu pipet hanya untuk satu larutan. Coba sekali sebelum hari praktikum. Endapan di slide ditulis MgCO₃ supaya sederhana; sebenarnya juga mengandung air dan sedikit magnesium hidroksida. Percobaan ini menggantikan timbal(II) nitrat + kalium iodida di Aktivitas 5.8 Pos 2, jenis reaksinya sama.');
pos(3,'Busa ajaib',['Gelas bening dan nampan','30 mL hidrogen peroksida 3%','1 sendok teh ragi roti','2 sdm air hangat','3 tetes sabun cair'],['Larutkan ragi dalam air hangat. Diamkan 1 menit.','Tuang hidrogen peroksida ke gelas di atas nampan.','Teteskan sabun cair ke dalamnya.','Guru menuang larutan ragi, lalu mundur.'],'Tonton dari jarak 2 meter. Apa yang muncul? Kata guru, gelasnya hangat atau dingin?',
 'Dilakukan guru, siswa berjarak sekitar 2 meter. Guru sebaiknya memakai kacamata pelindung atau face shield. Kalau tidak ada, tayangkan videonya saja. Cukup satu kali per kelas. Pakai hidrogen peroksida 3% dari apotek, jangan yang lebih pekat. Ragi mengandung enzim katalase yang mempercepat penguraian dan tidak habis bereaksi. Sabun menangkap gas oksigen sehingga menjadi busa. Busa tidak boleh disentuh atau dimainkan. Kalau hidrogen peroksida tidak ada, tayangkan videonya.');

const dm=['Nyalakan lilin. Amati nyalanya.','Tutup lilin dengan gelas bening.','Amati nyala lilin dan dinding dalam gelas.'];
d.push(slide('peach',TAG+' · DEMO GURU 2','🕯️ Lilin ditutup gelas, apa yang terjadi?',[
  ...dm.flatMap((x,i)=>{const px=.8+i*3.98;return [r(px,1.9,3.74,1.75,'FEF5ED','F2BD92'),t(px+.2,2,.8,.6,String(i+1),28,{c:'94500F',...H,...K}),t(px+.2,2.6,3.34,.95,x,20,{b:1,va:'a',...K})]}),
  r(.8,3.9,5.72,1.45,'FFFFFF','F2BD92',{s:1}),t(1.05,3.9,5.25,1.45,[['Nyalanya padam\n',{b:1,c:'94500F'}],'Oksigen di dalam gelas tidak lagi cukup untuk pembakaran.'],20,{s:1,...K}),
  r(6.78,3.9,5.72,1.45,'FFFFFF','F2BD92',{s:2}),t(7.03,3.9,5.25,1.45,[['Dinding gelas berembun\n',{b:1,c:'94500F'}],'Pembakaran menghasilkan uap air.'],20,{s:2,...K}),
  r(.8,5.6,11.7,1.2,'FDE8D7',null,{s:3}),t(.8,5.6,11.7,1.2,'lilin + oksigen → karbon dioksida + uap air',26,{c:'94500F',s:3,...H})],
 {dua:1,catatan:'Dilakukan guru. Pakai gelas kaca yang kering dan dingin supaya embunnya terlihat. Letakkan lilin di piring tahan panas dan jauhkan dari jilbab, kertas, serta cairan mudah terbakar. Gelas bisa panas. Demo ini menggantikan pembakaran pita magnesium di Aktivitas 5.8 Pos 5.'}));

const bk=[['Gas, suhu turun','Pertukaran ganda, lalu penguraian'],['Muncul endapan putih','Pertukaran ganda (pengendapan)'],['Gas, suhu naik','Penguraian'],['Cahaya, panas, dan uap air','Pembakaran']];
const BR=POS.concat([['🕯️','Lilin ditutup gelas','peach']]);
d.push(slide('mint',TAG,'Apa buktinya? Apa jenis reaksinya?',[
  ...['Percobaan','Bukti reaksi','Jenis reaksi'].map((x,i)=>t([1,4.75,8.75][i],1.75,3.6,.4,x,16,{f:'H',c:'1F6B4F',...K})),
  ...BR.flatMap(([e,a,c],i)=>{const n=N[c],y=2.2+i*1.15,q={s:i+1};return [r(.8,y,11.7,1.03,n.m,n.l),t(.95,y,.75,1.03,e,28),t(1.75,y,2.85,1.03,a,18,{c:n.k,...H,...K}),r(4.6,y+.12,3.85,.79,'FFFFFF',n.l,{rd:.14,...q}),t(4.75,y+.12,3.6,.79,bk[i][0],17,{b:1,...q,...K}),r(8.6,y+.12,3.75,.79,'FFFFFF',n.l,{rd:.14,...q}),t(8.75,y+.12,3.5,.79,bk[i][1],17,{b:1,...q,...K})]})],
 {dua:1,catatan:'Minta satu kelompok membacakan catatannya sebelum jawaban dibuka. Pos 1 berlangsung dua tahap: cuka dan soda kue bertukar pasangan membentuk asam karbonat, lalu asam karbonat terurai menjadi air dan CO₂. Terima jawaban siswa yang menyebut salah satunya dengan alasan benar. Penggantian tunggal tidak dipraktikkan di sini; ingatkan lagi contoh paku besi dalam larutan CuSO₄ dari Pertemuan 1 atau putar videonya.'}));

const ps=[['cuka + soda kue → natrium asetat + air + karbon dioksida','CH₃COOH + NaHCO₃ → CH₃COONa + H₂O + CO₂'],['magnesium sulfat + natrium karbonat → magnesium karbonat + natrium sulfat','MgSO₄ + Na₂CO₃ → MgCO₃ + Na₂SO₄'],['hidrogen peroksida → air + oksigen','2H₂O₂ → 2H₂O + O₂']];
d.push(slide('biru',TAG,'Tuliskan persamaan reaksinya',ps.flatMap(([a,b],i)=>{const n=N[POS[i][2]],y=1.9+i*1.65,q={s:i+1};return [r(.8,y,11.7,1.5,n.m,n.l),t(.95,y,1.1,1.5,POS[i][0],40),t(2.15,y+.1,10.1,.55,a,19,{b:1,...K}),r(2.15,y+.7,10.1,.65,'FFFFFF',n.l,{rd:.14,...q}),t(2.35,y+.7,9.7,.65,b,23,{c:n.k,...q,...H,...K})]}),
 {dua:1,catatan:'Siswa mengubah persamaan kata menjadi rumus kimia. Di Pos 2, Mg dan Na bertukar pasangan; MgCO₃ adalah endapannya. Untuk Pos 1, rumus cuka dan natrium asetat boleh diberikan karena belum dikenal siswa. Ragi tidak ditulis sebagai pereaksi karena hanya mempercepat reaksi.'}));

d.push(slide('pink',TAG,'Kembali ke tebakan tadi',[
  ...pr.flatMap(([a,b],i)=>{const y=1.9+i*1.05,ok=a==='B',n=N[ok?'mint':'pink'];return [r(.8,y,11.7,.92,'FEF2F5','F3A9BE')].concat(ok?[r(.8,y,11.7,.92,'D6F2E7','1F6B4F',{lw:3,s:1})]:[],[{k:'o',x:1,y:y+.14,w:.64,h:.64,f:n.bg,l:n.l},t(1,y+.14,.64,.64,a,20,{c:n.k,...H}),t(1.9,y,10.4,.92,b,22,{b:1,...K})])}),
  r(.8,5.2,11.7,1.55,'D6F2E7',null,{s:1}),t(1.1,5.2,11.1,1.55,[['Jawabannya B. ',{b:1}],'Cuka dan soda kue bereaksi menghasilkan gas karbon dioksida. Gas ini memenuhi botol, lalu mengisi balon.'],22,{c:'1F6B4F',s:1,...K})],
 {dua:1,catatan:'Bandingkan dengan jumlah suara di papan. Tanyakan kepada siswa yang berubah pikiran: "Bukti apa yang membuatmu yakin?"'}));

const kuis=(judul,soal,opsi,jawab,bahas)=>({t:'kuis',baru:TAG,judul,soal,opsi,jawab,bahas});
d.push(kuis('Kuis kilat 1','Dua larutan bening dicampur, lalu muncul padatan putih. Apa bukti reaksinya?',['Terbentuk gas','Terbentuk endapan','Muncul cahaya','Muncul bau'],1,'Padatan yang terbentuk dari dua larutan disebut endapan.'));
d.push(kuis('Kuis kilat 2','Gas apa yang membuat larutan hidrogen peroksida berbusa?',['Karbon dioksida','Hidrogen','Nitrogen','Oksigen'],3,'Hidrogen peroksida terurai menjadi air dan gas oksigen.'));

d.push(slide('lilac',TAG,'Beres-beres dan tiket keluar',[
  ...[['🧽','Cuci alat dan keringkan meja','pink'],['🗑️','Kumpulkan sisa larutan di ember','biru'],['🧼','Cuci tangan pakai sabun','mint']].flatMap(([e,x,c],i)=>{const n=N[c],px=.8+i*3.98;return [r(px,1.9,3.74,1.25,n.m,n.l),t(px+.1,1.9,.95,1.25,e,32),t(px+1.05,1.9,2.55,1.25,x,18,{b:1,...K})]}),
  r(.8,3.4,11.7,1.65,'FFFFFF','C9B3EE'),t(1.1,3.4,11.1,1.65,[['Tulis di kertas, kumpulkan sebelum pulang\n',{b:1,c:'5A3D9C'}],'Bagaimana kamu tahu bahwa sebuah perubahan termasuk reaksi kimia?'],22,{lh:1.35,...K}),
  r(.8,5.3,11.7,1.5,'E9DEFA','C9B3EE'),t(1.1,5.3,11.1,1.5,[['Inti pelajaran hari ini\n',{b:1,c:'5A3D9C'}],"Gas, endapan, perubahan suhu, dan cahaya adalah bukti bahwa terbentuk zat baru."],21,{lh:1.35,...K})],
 {catatan:'Sisihkan 3 menit untuk beres-beres. Pakai ember terbuka karena sisa cuka dan soda abu bisa berbusa. Sisa semua percobaan boleh dibuang guru ke wastafel sambil dialiri banyak air.'}));
d.push(B.lanjut(TAG,{"judul": "Pertemuan 3 (3 JP): Asam, basa, dan pH", "ringkas": ["Belajar sifat asam dan basa serta membaca skala pH", "Menguji lima larutan dengan kertas lakmus dan kertas pH", "Menguji larutan yang sama dengan air kol ungu dan kunyit"], "siswa": ["5 lembar lakmus merah dan 5 lembar lakmus biru", "10 wadah kecil bening (gelas agar-agar)", "7 sendok teh atau pipet", "Kertas putih untuk alas", "Spidol, label, dan tisu"], "guru": ["Cuka 5%, jeruk nipis, dan garam", "Soda kue dan sabun batang", "Air kol ungu dan air kunyit", "Kertas pH", "Air galon atau air suling", "LKPD"], "catatan": "Lakmus boleh dibeli patungan per kelas: 30 lembar merah dan 30 lembar biru. Larutan uji dan indikator disiapkan guru sebelum kelas supaya semua kelompok memakai larutan yang sama. 7 sendok: 5 untuk larutan uji dan 2 untuk indikator. Wadah bisa juga tutup botol bening. Takaran lengkap ada di kunci LKPD Pertemuan 3."}));
B.deck.bab5p2=d;
(B.file=B.file||{}).bab5p2={lkpd:[{nama:'🖨️ Buka LKPD (PDF, cetak Folio)',url:'bahan/bab5/IPA9_Bab5_P2_LKPD.pdf'},{nama:'✏️ Unduh LKPD (Word, bisa diedit)',url:'bahan/bab5/IPA9_Bab5_P2_LKPD.docx'},{nama:'🔑 Buka kunci guru (PDF, cetak Folio)',url:'bahan/bab5/IPA9_Bab5_P2_Kunci_LKPD.pdf'},{nama:'✏️ Unduh kunci (Word, bisa diedit)',url:'bahan/bab5/IPA9_Bab5_P2_Kunci_LKPD.docx'}]};
})();
