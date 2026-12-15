/* IPA 9 · BAB 6 · Bioteknologi konvensional dan peluncuran proyek (3 JP) */
(function(){
const B=window.BAHAN,{t,r,slide,nada:N}=B;const TAG='BAB 6 · BIOTEKNOLOGI KONVENSIONAL';
const H={f:'H',b:1},K={al:'k'};const d=[];const L=['pink','peach','mint','biru','lilac'];

d.push(slide('lilac','Sampul','',[
  r(.95,1.25,3.3,.5,'E9DEFA',null,{rd:.25}),t(.95,1.25,3.3,.5,'BAB 6 · 3 JP',15,{f:'H',c:'5A3D9C'}),
  t(.95,2,6.3,2.5,'Bioteknologi di Dapur Kita',50,{lh:1.08,va:'a',...H,...K}),
  t(.95,4.55,6,.8,'IPA Kelas IX\nSMP Negeri 5 Tangerang',18,{c:'6C5F80',...K}),
  ...[['🦠','Mikroba','pekerja yang tak terlihat','pink'],['🍞','Fermentasi','bahan berubah jadi makanan','peach'],['👩‍🍳','Proyek','praktik di rumah, dinilai guru di sekolah','mint']].flatMap(([e,a,b,c],i)=>{const n=N[c],y=.95+i*1.92;return [r(7.6,y,4.8,1.76,n.m,n.l,{rd:.25}),t(7.75,y,1.5,1.76,e,48),t(9.3,y+.25,3,.6,a,25,{c:n.k,...H,...K}),t(9.3,y+.85,3,.75,b,17,{va:'a',...K})]})],
 {judul:'Bioteknologi di Dapur Kita',catatan:'SIAPKAN: Panduan Proyek sejumlah kelompok (cetak Folio). Pada pertemuan ini tidak ada praktikum di kelas. Bagian terpenting adalah 30 menit merancang, karena siswa pulang membawa rencana yang sudah disetujui guru.'}));

const tj=[['Menjelaskan pengertian bioteknologi konvensional','pink'],['Menentukan mikroba yang berperan pada suatu produk','biru'],['Merancang proyek makanan hasil fermentasi','mint']];
const al=[['Pembuka',8,'pink'],['Konsep',20,'peach'],['Tiga produk',20,'biru'],['Info proyek',17,'lilac'],['Merancang',30,'mint'],['Penutup',10,'pink']];let gx=.8;
d.push(slide('mint',TAG,'Setelah pelajaran ini, kalian bisa …',[
  ...tj.flatMap(([x,c],i)=>{const n=N[c],y=1.9+i*1.05;return [r(.8,y,11.7,.88,n.m,n.l),{k:'o',x:1,y:y+.14,w:.6,h:.6,f:n.bg,l:n.l},t(1,y+.14,.6,.6,String(i+1),20,{c:n.k,...H}),t(1.85,y,10.4,.88,x,24,{b:1,...K})]}),
  t(.8,5.15,11.7,.4,'Alur 3 JP (105 menit)',16,{f:'H',c:'1F6B4F',...K}),
  ...al.flatMap(([a,m,c])=>{const w=11.7*m/105,n=N[c];const e=[r(gx,5.62,w-.06,.95,n.bg,n.l,{rd:.12}),t(gx+.02,5.66,w-.1,.87,[[a+'\n',{b:1}],m+' mnt'],m<10?12:14,{c:n.k})];gx+=w;return e})],
 {catatan:'Kalau waktu kurang, kuis bisa dijadikan tugas. Waktu merancang jangan dipotong.'}));

d.push(slide('pink',TAG,'Apa yang putih-putih pada tempe?',[
  r(.8,1.95,4.6,4.85,N.peach.m,N.peach.l,{rd:.3}),t(.8,2.3,4.6,1.7,'🫘',80),t(.8,4.1,4.6,.5,'kedelai',22,H),t(.8,4.65,4.6,.6,'＋ ragi tempe, 1–2 hari',20,{c:'6C5F80'}),t(.8,5.4,4.6,.8,'= tempe',30,{c:N.peach.k,...H}),
  r(5.7,1.95,6.8,2.3,'FFFFFF','F3A9BE'),t(6,1.95,6.2,2.3,'Mengapa butiran kedelai yang tadinya terpisah bisa saling menempel?',26,{b:1,lh:1.25,...K}),
  r(5.7,4.5,6.8,2.3,N.pink.bg,null,{s:1}),t(6,4.5,6.2,2.3,[['Itu jamur ',{b:1}],['Rhizopus',{b:1,c:'A83458'}],['.\n',{b:1}],'Benang halusnya (hifa) tumbuh di sela kedelai dan mengikatnya menjadi satu.'],22,{lh:1.3,s:1,...K})],
 {dua:1,catatan:'Biarkan siswa menebak dulu. Kalau ada tempe di kantin, boleh dibawa satu potong untuk dilihat dengan kaca pembesar. Putih pada tempe adalah tanda tempe yang jadi, bukan tanda busuk.'}));

d.push(slide('biru',TAG,'Bioteknologi itu apa?',[
  r(.8,1.9,11.7,1.35,'DCEDF8',null),t(1.1,1.9,11.1,1.35,[['Bioteknologi',{b:1,c:'1D5F8C'}],' adalah pemanfaatan makhluk hidup atau bagiannya untuk menghasilkan barang atau jasa.'],24,{lh:1.25,...K}),
  ...[['🥛','Bahan baku','susu','peach'],['🦠','Agen hayati','bakteri baik','pink'],['🥣','Produk','yogurt','mint']].flatMap(([e,a,b,c],i)=>{const n=N[c],x=.8+i*4.25;return [r(x,3.5,3.2,2,n.m,n.l),t(x,3.55,3.2,.95,e,42),t(x,4.45,3.2,.5,a,21,{c:n.k,...H}),t(x,4.92,3.2,.45,b,19)].concat(i<2?[{k:'a',x:x+3.42,y:4.25,w:.6,h:.48,c:'9CC8E8'}]:[])}),
  r(.8,5.75,11.7,1.1,'FFFFFF','9CC8E8',{s:1}),t(1.1,5.75,11.1,1.1,[['Konvensional',{b:1,c:'1D5F8C'}],' artinya memakai mikroba secara langsung dengan alat yang sederhana.'],22,{s:1,...K})],
 {catatan:'Buku siswa hlm. 151. Agen hayati bisa berupa mikroba, enzim, sel, atau DNA. Bioteknologi modern (rekayasa gen) dibahas pada pertemuan lain.'}));

d.push(slide('peach',TAG,'Fermentasi: mikroba makan, makanan berubah',[
  ...[['Ragi roti','gula → alkohol + gas CO₂','Gas membuat adonan mengembang','🍞','peach'],['Bakteri yogurt','laktosa → asam laktat','Asam membuat susu mengental','🥣','biru'],['Ragi tape','pati → gula → sedikit alkohol','Ketan jadi lunak, manis, dan berair','🍚','mint']].flatMap(([a,b,c,e,w],i)=>{const n=N[w],y=1.9+i*1.28;return [r(.8,y,11.7,1.14,n.m,n.l),t(.95,y,1.1,1.14,e,36),t(2.1,y,2.5,1.14,a,22,{c:n.k,...H,...K}),r(4.65,y+.17,3.75,.8,'FFFFFF',n.l,{rd:.14}),t(4.7,y+.17,3.65,.8,b,18,{b:1}),{k:'a',x:8.5,y:y+.39,w:.42,h:.36,c:n.l},t(9.05,y,3.3,1.14,c,18,{b:1,...K})]}),
  r(.8,5.8,11.7,1.05,'FDE8D7',null),t(1.1,5.8,11.1,1.05,[['Fermentasi',{b:1,c:'94500F'}],' adalah proses mikroba menguraikan zat kompleks menjadi zat yang lebih sederhana.'],21,K)],
 {catatan:'Kaitkan dengan Bab 5: terbentuk zat baru, jadi fermentasi termasuk reaksi kimia. Persamaan pada ragi roti: C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂. Buku siswa hlm. 151 menulis fermentasi berlangsung tanpa udara (anaerob). Itu tepat untuk alkohol dan asam laktat, tetapi jamur tempe dan bakteri cuka justru membutuhkan udara. Karena itu plastik tempe dilubangi.'}));

const mk=[['🦠','Bakteri','satu sel, sangat kecil','Lactobacillus: yogurt\nAcetobacter: cuka, nata de coco','biru'],['🫧','Khamir','jamur bersel satu','Saccharomyces: roti, donat, dan tape','peach'],['🍄','Jamur benang','punya benang hifa','Rhizopus: tempe\nAspergillus: kecap, tauco','mint']];
d.push(slide('mint',TAG,'Tiga kelompok pekerja kecil',mk.flatMap(([e,a,b,c,w],i)=>{const n=N[w],x=.8+i*3.98;return [r(x,1.9,3.74,4.9,n.m,n.l,{rd:.25}),t(x,2.05,3.74,1.2,e,54),t(x+.1,3.3,3.54,.6,a,26,{c:n.k,...H}),t(x+.1,3.88,3.54,.5,b,17,{c:'6C5F80'}),r(x+.2,4.55,3.34,2,'FFFFFF',n.l,{s:i+1}),t(x+.3,4.55,3.14,2,c,19,{b:1,lh:1.35,s:i+1})]}),
 {catatan:'Ragi yang dijual di pasar berbeda isinya: ragi roti berisi khamir, ragi tempe berisi jamur Rhizopus, dan ragi tape berisi campuran jamur, khamir, dan bakteri. Jadi ragi tidak bisa saling menggantikan. Ini kesalahan yang sering terjadi saat praktik.'}));

const pr=[['🍞','Roti','Saccharomyces'],['🥣','Yogurt','Lactobacillus dan Streptococcus'],['🫘','Tempe','Rhizopus'],['🍶','Cuka','Acetobacter'],['🥢','Kecap','Aspergillus'],['🧊','Nata de coco','Acetobacter xylinum']];
d.push(slide('lilac',TAG,'Siapa pembuatnya?',pr.flatMap(([e,a,b],i)=>{const x=.8+(i%3)*3.98,y=1.9+Math.floor(i/3)*2.5,q={s:i+1};return [r(x,y,3.74,2.3,'FFFFFF','C9B3EE'),t(x+.12,y+.15,1.2,1.15,e,42),t(x+1.35,y+.15,2.3,1.15,a,23,{...H,...K}),r(x+.2,y+1.38,3.34,.76,'E9DEFA','C9B3EE',{rd:.18,...q}),t(x+.25,y+1.38,3.24,.76,b,i===1?15:18,{b:1,c:'5A3D9C',...q})]}),
 {dua:1,catatan:'Minta siswa menjawab bergantian. Nama ilmiah cukup dikenali, tidak perlu dihafal semuanya. Jawaban ini sama dengan soal nomor 2 di buku siswa hlm. 157. Buku guru hlm. 182 menuliskan keju = Penicillium camemberti; itu hanya untuk keju jenis Camembert, kebanyakan keju dibuat dengan bakteri asam laktat.'}));

const proses=(nada,tag,judul,S,ket,o)=>slide(nada,tag,judul,[...S.flatMap(([e,a,b],i)=>{const n=N[L[i]],x=.8+i*2.98;return [r(x,1.9,2.72,3.35,n.m,n.l),{k:'o',x:x+.12,y:2.02,w:.5,h:.5,f:n.bg,l:n.l},t(x+.12,2.02,.5,.5,String(i+1),17,{c:n.k,...H}),t(x,2.1,2.72,1.1,e,46),t(x+.05,3.25,2.62,.5,a,20,{c:n.k,...H}),t(x+.12,3.75,2.48,1.4,b,17,{va:'a',lh:1.22})]}),r(.8,5.5,11.7,1.3,N[nada].bg,null,{s:1}),t(1.1,5.5,11.1,1.3,ket,21,{lh:1.3,s:1,...K})],o);
d.push(proses('peach',TAG,'Roti dan donat: digembungkan oleh gas',[['🥣','Campur','Tepung, air, gula, dan ragi roti diuleni.'],['🫧','Istirahatkan','Ditutup 45–60 menit. Ragi makan gula dan melepas CO₂.'],['🎈','Mengembang','Gas terperangkap di adonan, ukurannya jadi sekitar dua kali.'],['🔥','Masak','Panas mematikan ragi. Rongga gas membuat roti empuk.']],[['Pikirkan: ',{b:1,c:'94500F'}],'apa yang terjadi kalau ragi dicampur air mendidih? Raginya mati, jadi adonan tidak mengembang.'],{catatan:'Pakai air hangat kuku saja, sekitar 35–40°C. Alkohol yang terbentuk sedikit dan sebagian besar menguap saat dimasak. Donat yang hanya memakai baking powder bukan produk fermentasi karena gasnya berasal dari reaksi kimia, bukan dari mikroba.'}));
d.push(proses('biru',TAG,'Yogurt: susu yang diasamkan bakteri',[['♨️','Panaskan','Susu dipanaskan hampir mendidih, lalu didinginkan.'],['🥄','Beri bibit','Saat hangat kuku, tambahkan yogurt tawar sebagai bibit.'],['🧺','Hangatkan','Tutup dan jaga tetap hangat 6–10 jam.'],['❄️','Dinginkan','Setelah kental, simpan di kulkas.']],[['Ingat Bab 5: ',{b:1,c:'1D5F8C'}],'asam laktat menurunkan pH susu. Protein susu lalu menggumpal, sehingga susunya mengental.'],{catatan:'Suhu saat diberi bibit sekitar 40–45°C. Terlalu panas mematikan bakteri, terlalu dingin membuatnya lambat. Bibitnya yogurt tawar yang pada labelnya tertulis mengandung bakteri hidup atau kultur aktif.'}));
d.push(proses('mint',TAG,'Tape ketan: dari pulen menjadi manis',[['🍚','Kukus','Ketan direndam, dikukus sampai matang.'],['🌬️','Dinginkan','Tunggu sampai benar-benar dingin.'],['🧂','Tabur ragi','Ragi tape dihaluskan lalu ditabur merata.'],['🍃','Peram','Tutup 2–3 hari di suhu ruang, lalu masuk kulkas.']],[['Mengapa jadi manis? ',{b:1,c:'1F6B4F'}],'Jamur dalam ragi mengubah pati menjadi gula. Kalau terlalu lama, gula berubah menjadi alkohol.'],{catatan:'Tekankan: jangan diperam lebih dari 3 hari. Kulkas memperlambat fermentasi sehingga kadar alkohol tidak terus naik. Gunakan sendok kering dan bersih. Wadah jangan ditutup terlalu rapat karena terbentuk gas.'}));

const ya=[['🍩','Donat dengan ragi roti',1,'khamir melepas CO₂'],['🥞','Pancake baking powder',0,'gas dari reaksi kimia'],['🫘','Oncom',1,'jamur Neurospora'],['🍨','Es krim',0,'hanya dibekukan'],['🥬','Asinan sayur diperam',1,'bakteri asam laktat'],['🥚','Telur asin',0,'diawetkan oleh garam']];
d.push(slide('pink',TAG,'Bioteknologi atau bukan?',ya.flatMap(([e,a,k,b],i)=>{const x=.8+(i%3)*3.98,y=1.9+Math.floor(i/3)*2.5,n=N[k?'mint':'pink'],q={s:i+1};return [r(x,y,3.74,2.3,'FFFFFF','F3A9BE'),t(x+.1,y+.12,1.15,1.1,e,40),t(x+1.25,y+.12,2.4,1.1,a,20,{...H,...K}),r(x+.2,y+1.3,3.34,.86,n.bg,n.l,{rd:.18,...q}),t(x+.25,y+1.3,3.24,.86,[[k?'Ya\n':'Bukan\n',{b:1}],b],16,{c:n.k,...q})]}),
 {dua:1,catatan:'Pertanyaan kuncinya: adakah makhluk hidup yang bekerja mengubah bahannya? Ini juga syarat produk proyek nanti.'}));

d.push(slide('lilac','PROYEK KELOMPOK','Dapur Bioteknologi 9',[
  ...[['🍽️','Produk','Dibawa ke ruang guru, lalu dicicipi guru satu per satu','30%','peach'],['🎬','Video','Rekaman saat kelompok praktik, 3–5 menit','30%','biru'],['📄','Laporan','Rencana, data, pembahasan, dan kesimpulan','40%','mint']].flatMap(([e,a,b,p,c],i)=>{const n=N[c],x=.8+i*3.98;return [r(x,1.9,3.74,3.75,n.m,n.l,{rd:.25}),t(x,2,3.74,1.15,e,52),t(x+.1,3.15,3.54,.6,a,27,{c:n.k,...H}),t(x+.2,3.78,3.34,1.1,b,18,{va:'a',lh:1.22}),r(x+1.17,4.95,1.4,.52,n.bg,n.l,{rd:.2}),t(x+1.17,4.95,1.4,.52,p,20,{c:n.k,...H})]}),
  r(.8,5.9,11.7,.95,'E9DEFA',null),t(1.1,5.9,11.1,.95,'Saat guru mencicipi, kalian menjelaskan cara pembuatannya. Penjelasan ikut dinilai.',21,{b:1})],
 {catatan:'Nilai produk berasal dari rata-rata semua guru yang mencicipi. Bobot dapat diubah sesuai kebutuhan, lalu sesuaikan juga di lembar rekap.'}));

const pl=[['🥣','Yogurt','6–10 jam','2 hari sebelumnya'],['🍚','Tape ketan','2–3 hari','4 hari sebelumnya'],['🍩','Donat','45–60 menit','sore sebelumnya'],['🍞','Roti','1–2 jam','sore sebelumnya'],['🫘','Tempe','1–2 hari','4 hari sebelumnya'],['💡','Ide sendiri','cek ke guru','sesuai produk']];
d.push(slide('peach','PROYEK KELOMPOK','Pilih satu produk',pl.flatMap(([e,a,b,c],i)=>{const n=N[L[i%5]],x=.8+(i%3)*3.98,y=1.9+Math.floor(i/3)*2.1;return [r(x,y,3.74,1.92,n.m,n.l),t(x+.1,y+.05,1.15,1.82,e,42),t(x+1.25,y+.15,2.4,.5,a,23,{c:n.k,...H,...K}),t(x+1.25,y+.65,2.4,1.2,[['Fermentasi: ',{b:1}],b+'\n',['Mulai: ',{b:1}],c],15,{va:'a',lh:1.25,...K})]}).concat([r(.8,6.12,11.7,.75,'FDE8D7',null),t(1.1,6.12,11.1,.75,'Satu kelas usahakan ada minimal empat produk yang berbeda.',20,{b:1})]),
 {catatan:'Undi kalau dua kelompok menginginkan produk yang sama dan kelas belum memenuhi empat jenis. Tempe yang dicicipi harus sudah digoreng atau dikukus. "Mulai" dihitung dari hari penilaian, sudah termasuk waktu cadangan.'}));

const am=[['🧼','Cuci tangan dan alat dengan sabun'],['👨‍👩‍👧','Didampingi orang dewasa saat memakai kompor'],['✅','Semua bahan halal dan belum kedaluwarsa'],['🏷️','Tulis alergen: susu, telur, gandum, kedelai'],['🧊','Yogurt dan tape dibawa dalam keadaan dingin'],['🚫','Bau busuk atau berjamur aneh? Jangan dicicipi']];
d.push(slide('mint','PROYEK KELOMPOK','Enam aturan makanan aman',am.flatMap(([e,a],i)=>{const x=.8+(i%3)*3.98,y=1.9+Math.floor(i/3)*2.5;return [r(x,y,3.74,2.3,'EDF9F4','8CCFB3'),t(x,y+.12,3.74,.95,e,42),t(x+.2,y+1.1,3.34,1.05,a,20,{b:1,lh:1.2})]}),
 {catatan:'Halal: periksa esens rum, gelatin, dan margarin. Tanda gagal: tape berlendir atau berjamur hitam/hijau, yogurt berjamur atau berwarna merah muda, tempe berlendir dan berbau busuk. Produk gagal tidak dicicipi, tetapi tetap boleh dilaporkan. Kelompok menjelaskan penyebabnya dan tetap mendapat nilai penjelasan.'}));

d.push(slide('biru','PROYEK KELOMPOK','Tambahkan satu pembanding',[
  t(.8,1.75,11.7,.5,'Selain resep utama, buat satu contoh kecil yang berbeda satu hal saja.',20,K),
  ...[['🍩','Donat atau roti','adonan dengan ragi','sedikit adonan tanpa ragi','peach'],['🥣','Yogurt','disimpan di tempat hangat','setengah gelas di suhu ruang','biru'],['🍚','Tape ketan','ragi sesuai kemasan','satu cup kecil, ragi setengahnya','mint']].flatMap(([e,a,b,c,w],i)=>{const n=N[w],y=2.4+i*1.15;return [r(.8,y,11.7,1.02,n.m,n.l),t(.9,y,1,1.02,e,34),t(1.95,y,2.7,1.02,a,21,{c:n.k,...H,...K}),r(4.75,y+.14,3.45,.74,'FFFFFF',n.l,{rd:.14}),t(4.8,y+.14,3.35,.74,b,17,{b:1}),t(8.2,y,.65,1.02,'vs',18,{c:n.k,...H}),r(8.85,y+.14,3.45,.74,'FFFFFF',n.l,{rd:.14}),t(8.9,y+.14,3.35,.74,c,17,{b:1})]}),
  r(.8,5.95,11.7,.9,'DCEDF8',null),t(1.1,5.95,11.1,.9,'Foto keduanya berdampingan. Yang dicicipi guru hanya resep utama.',21,{b:1})],
 {catatan:'Ini memenuhi permintaan buku siswa hlm. 152 (Aktivitas 6.2) tentang rekayasa variabel. Buku guru menyarankan lima perlakuan dan tiga ulangan; untuk praktik di rumah cukup satu pembanding. Variabel lain harus sama: bahan, jumlah, dan lama fermentasi.'}));

d.push(slide('pink','PROYEK KELOMPOK','Isi video dan laporan',[
  r(.8,1.9,5.72,4.9,N.biru.m,N.biru.l,{rd:.25}),t(1.05,2,5.2,.6,'🎬 Video, 3–5 menit',24,{c:N.biru.k,...H,...K}),
  t(1.05,2.7,5.25,4,['Perkenalan kelompok dan produk','Alat dan bahan','Langkah pembuatan, semua anggota ikut','Sebelum dan sesudah fermentasi','Penjelasan mikroba yang bekerja','Hasil akhir dan pembandingnya'].map(x=>'• '+x).join('\n'),20,{va:'a',lh:1.5,...K}),
  r(6.78,1.9,5.72,4.9,N.mint.m,N.mint.l,{rd:.25}),t(7.03,2,5.2,.6,'📄 Laporan',24,{c:N.mint.k,...H,...K}),
  t(7.03,2.7,5.25,4,['Judul, tujuan, dan hipotesis','Alat, bahan, dan cara kerja','Tabel pengamatan dan foto','Pembahasan proses fermentasi','Kesimpulan dan saran guru','Pembagian tugas anggota'].map(x=>'• '+x).join('\n'),20,{va:'a',lh:1.5,...K})],
 {catatan:'Video dikumpulkan ke folder Google Drive kelas, tidak perlu diunggah ke media sosial. Rekam mendatar dan cari tempat yang terang. Format laporan sudah tersedia, siswa tinggal mengisi.'}));

d.push(proses('lilac','PROYEK KELOMPOK','Di ruang guru: hampiri satu per satu',[['🙏','Salam dan izin','Sapa, kenalkan kelompok, lalu tanyakan apakah guru bersedia.'],['🏷️','Tunjukkan label','Sebutkan bahan dan alergennya, lalu sajikan satu porsi kecil.'],['🗣️','Jelaskan','Cara pembuatan, mikrobanya, dan perubahan yang terjadi.'],['📝','Minta nilai','Serahkan lembar penilaian, catat saran, ucapkan terima kasih.']],[['Target 5 guru, sekitar 6 menit per guru. ',{b:1,c:'5A3D9C'}],'Bergantian menjelaskan, sehingga setiap anggota pernah berbicara.'],{catatan:'Seluruh kegiatan di ruang guru sekitar 30–40 menit. Minimal 3 guru per kelompok. Supaya tidak menumpuk, tiap kelompok mulai dari guru yang berbeda. Guru yang sedang sibuk atau tidak berkenan jangan dipaksa; siswa pindah ke guru lain dan kembali nanti.'}));

d.push(slide('mint','PROYEK KELOMPOK','Saatnya merancang (30 menit)',[
  ...['Pilih produk dan resepnya.','Tentukan mikroba dan bahan bakunya.','Tentukan pembanding dan hipotesis.','Bagi tugas: bahan, memasak, merekam, menulis.','Tentukan tempat, tanggal, dan pendamping.'].flatMap((x,i)=>{const y=1.9+i*.8,n=N[L[i]];return [r(.8,y,7.5,.7,n.m,n.l,{rd:.16}),{k:'o',x:.95,y:y+.1,w:.5,h:.5,f:n.bg,l:n.l},t(.95,y+.1,.5,.5,String(i+1),17,{c:n.k,...H}),t(1.65,y,6.5,.7,x,20,{b:1,...K})]}),
  r(8.6,1.9,3.9,3.9,'EDF9F4','8CCFB3',{rd:.25}),t(8.6,2.05,3.9,1.2,'⏱️',56),t(8.6,3.3,3.9,.9,'30 menit',38,{c:'1F6B4F',...H}),t(8.8,4.25,3.5,1.4,'Isi Lembar Rencana di Panduan Proyek',20,{b:1,va:'a'}),
  r(.8,6.05,11.7,.8,'D6F2E7',null),t(1.1,6.05,11.1,.8,'Kelompok boleh mulai praktik setelah rencananya diparaf guru.',21,{b:1})],
 {catatan:'Saat berkeliling, cek empat hal: (1) produknya memang memakai mikroba; (2) raginya jenis yang benar; (3) pembanding hanya berbeda satu hal; (4) tanggal mulai cukup untuk lama fermentasi. Beri paraf kalau keempatnya sudah benar. Biaya bahan dibagi rata; sarankan produk murah kalau ada yang keberatan.'}));

const kuis=(judul,soal,opsi,jawab,bahas)=>({t:'kuis',baru:TAG,judul,soal,opsi,jawab,bahas});
d.push(kuis('Kuis kilat 1','Gas yang membuat adonan donat mengembang adalah …',['Oksigen','Karbon dioksida','Hidrogen','Nitrogen'],1,'Khamir dalam ragi roti menguraikan gula dan melepaskan karbon dioksida.'));
d.push(kuis('Kuis kilat 2','Yogurt terasa asam karena bakteri mengubah laktosa menjadi …',['Asam cuka','Alkohol','Gula','Asam laktat'],3,'Asam laktat juga menurunkan pH sehingga protein susu menggumpal.'));
d.push(kuis('Kuis kilat 3','Adonan kelompok Rani tidak mengembang. Penyebab yang paling mungkin adalah …',['Ragi dicampur air mendidih','Adonan diberi gula','Adonan ditutup kain','Ragi masih baru'],0,'Air mendidih mematikan khamir sehingga tidak ada gas yang terbentuk.'));

d.push(slide('lilac',TAG,'Tiket keluar',[
  ...[['Tuliskan satu produk bioteknologi dan mikrobanya.','pink'],['Apa peran mikroba pada produk kelompokmu?','biru'],['Apa tugasmu dalam proyek ini?','mint']].flatMap(([x,c],i)=>{const n=N[c],px=.8+i*3.98;return [r(px,1.9,3.74,2.9,n.m,n.l),t(px+.25,2.05,1,.6,String(i+1),28,{c:n.k,...H,...K}),t(px+.25,2.7,3.28,1.95,x,21,{b:1,va:'a',lh:1.25,...K})]}),
  r(.8,5.1,11.7,1.65,'E9DEFA','C9B3EE'),t(1.1,5.1,11.1,1.65,[['Inti pelajaran hari ini\n',{b:1,c:'5A3D9C'}],'Bioteknologi konvensional memanfaatkan mikroba secara langsung. Lewat fermentasi, mikroba mengubah bahan menjadi produk baru.'],20,{lh:1.35,...K})],
 {catatan:'Pertanyaan ketiga memastikan setiap anak tahu tugasnya sebelum pulang.'}));
d.push(B.lanjut(TAG,{judul:'Proyek di rumah, lalu penilaian di ruang guru',ringkas:['Pertemuan berikutnya (2 JP): kromosom, DNA, dan gen. Bawa buku siswa','Di rumah: praktik, rekam video, dan isi tabel pengamatan','Hari penilaian: hampiri guru satu per satu, jelaskan, minta nilai'],js:'🎒 Dibawa saat hari penilaian',
 siswa:['Latihan rumah: wacana “Budaya Tempe”','Produk utama, 8 porsi kecil','Foto atau contoh pembanding','Nampan, sendok, wadah kecil, dan tisu','Label: nama produk, bahan, alergen, tanggal','Video sudah diunggah, catatan data lengkap'],
 guru:['Memberi tahu guru-guru tentang hari dan jamnya','Lembar penilaian, satu per kelompok','Daftar guru yang ada di jam itu','Tempat dingin untuk yogurt dan tape','Folder Google Drive untuk video'],
 catatan:'Tulis tanggal hari penilaian di papan dan di Panduan Proyek. Laporan lengkap dikumpulkan sesudahnya, supaya saran guru yang mencicipi bisa ikut dibahas.'}));
B.deck.bab6p5=d;
const F='bahan/bab6/IPA9_Bab6_Proyek_',f=(a,b)=>[{nama:'🖨️ '+a+' (PDF, cetak Folio)',url:F+b+'.pdf'},{nama:'✏️ '+a+' (Word, bisa diedit)',url:F+b+'.docx'}];
B.file=B.file||{};
B.file.bab6p5={lkpd:[...f('Panduan & Lembar Rencana','Panduan_Siswa'),...f('Format Laporan','Format_Laporan')]};
B.file.bab6p7={lkpd:[...f('Lembar Penilaian Guru (1 per kelompok)','Lembar_Guru_Pencicip'),...f('Rubrik, rekap & jawaban rujukan','Rubrik_dan_Rekap')]};
B.file.bab6p8={lkpd:[...f('Format Laporan','Format_Laporan'),...f('Rubrik, rekap & jawaban rujukan','Rubrik_dan_Rekap')]};
B.file.bab6p5.tugas=[{nama:'📰 Latihan rumah: Budaya Tempe dan UNESCO (PDF, cetak Folio)',url:'bahan/bab6/IPA9_Bab6_Literasi_Tempe.pdf'},{nama:'✏️ Unduh latihan (Word, bisa diedit)',url:'bahan/bab6/IPA9_Bab6_Literasi_Tempe.docx'},{nama:'🔑 Kunci latihan literasi (PDF)',url:'bahan/bab6/IPA9_Bab6_Literasi_Kunci.pdf'}];
})();
