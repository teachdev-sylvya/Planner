/* Bahan ajar IPA 9 · BAB 5 Reaksi-Reaksi Kimia dan Dinamikanya */
(function(){
const B=window.BAHAN,{t,r,slide,nada:N}=B;const TAG='BAB 5 · PERTEMUAN 1';
const H={f:'H',b:1},K={al:'k'};
const kuis=(judul,soal,opsi,jawab,bahas)=>({t:'kuis',baru:TAG,judul,soal,opsi,jawab,bahas});
const d=[];

/* 1 sampul */
d.push(slide('lilac','Sampul','',[
  r(.95,1.25,3.3,.5,'E9DEFA',null,{rd:.25}),t(.95,1.25,3.3,.5,TAG,15,{f:'H',c:'5A3D9C'}),
  t(.95,2,6.3,2.5,'Reaksi Kimia dan Persamaan Reaksi',48,Object.assign({lh:1.08,va:'a'},H,K)),
  t(.95,4.55,6,.8,'IPA Kelas IX\nSMP Negeri 5 Tangerang',18,Object.assign({c:'6C5F80'},K)),
  r(7.6,.95,4.8,5.6,'F6F0FD','C9B3EE',{rd:.3}),
  ...B.H2(8.4,1.5,.72),...B.H2(8.4,2.3,.72),t(9.05,1.5,.8,.8,'+',30,H),...B.O2(10.85,1.9,.95),
  t(7.6,2.7,4.8,.4,'hidrogen + oksigen',16,{c:'6C5F80'}),
  t(7.6,3.05,4.8,.75,'↓',36,{f:'H',b:1,c:'8A6CC8'}),
  ...B.H2O(8.85,4.25,.9),...B.H2O(11.15,4.25,.9),
  t(7.6,5.05,4.8,.4,'air',16,{c:'6C5F80'}),
  t(7.6,5.5,4.8,.75,'2H₂ + O₂ → 2H₂O',26,{f:'H',b:1,c:'5A3D9C'})],
 {judul:'Reaksi Kimia dan Persamaan Reaksi',catatan:'Biarkan gambar tampil saat siswa masuk. Pancingan: "Apa yang berubah dari atas ke bawah? Apa yang tetap sama?" Jawabannya dibahas di slide "Atom tidak hilang".'}));

/* 2 tujuan */
const tj=['Membedakan perubahan fisika dan perubahan kimia','Menyebutkan ciri reaksi kimia, reaktan, dan produknya','Menulis dan menyetarakan persamaan reaksi sederhana'];
const nd=['pink','biru','mint'];let gx=.8;
const alur=[['Pemantik',10,'pink'],['Konsep',35,'biru'],['Latihan',15,'mint'],['Kerja kelompok',30,'peach'],['Kuis & refleksi',15,'lilac']];
d.push(slide('mint',TAG,'Setelah pelajaran ini, kalian bisa …',[
  ...tj.flatMap((x,i)=>{const n=N[nd[i]],y=1.9+i*1.05;return [r(.8,y,11.7,.88,n.m,n.l),{k:'o',x:1,y:y+.14,w:.6,h:.6,f:n.bg,l:n.l},t(1,y+.14,.6,.6,String(i+1),20,{f:'H',b:1,c:n.k}),t(1.85,y,10.4,.88,x,24,Object.assign({b:1},K))]}),
  t(.8,5.15,11.7,.4,'Alur 3 JP (105 menit)',16,Object.assign({f:'H',c:'1F6B4F'},K)),
  ...alur.flatMap(([a,m,c])=>{const w=11.7*m/105,n=N[c];const e=[r(gx,5.62,w-.06,.95,n.bg,n.l,{rd:.12}),t(gx+.02,5.66,w-.1,.87,[[a+'\n',{b:1}],m+' mnt'],m<12?13:15,{c:n.k})];gx+=w;return e})],
 {catatan:'Bacakan tujuan dengan bahasa sehari-hari. Waktu di alur bisa digeser sesuai kondisi kelas.'}));

/* 3 pemantik */
const pm=[['🧊','Es mencair',0],['🔥','Kayu terbakar',1],['✂️','Kertas digunting',0],['🔩','Paku berkarat',1],['🍬','Gula larut dalam air',0],['🍎','Apel kupas jadi cokelat',1]];
d.push(slide('pink',TAG,'Mana yang menghasilkan zat baru?',pm.flatMap(([e,x,b],i)=>{const cx=.8+(i%3)*3.98,cy=1.9+Math.floor(i/3)*2.5;return [
  r(cx,cy,3.74,2.3,'FEF2F5','F3A9BE'),t(cx,cy+.12,3.74,.85,e,40),t(cx+.1,cy+.97,3.54,.5,x,20,{b:1}),
  r(cx+.57,cy+1.6,2.6,.5,b?'D6F2E7':'EFEAF5',b?'8CCFB3':'CFC5DE',{rd:.25,s:i+1}),t(cx+.57,cy+1.6,2.6,.5,b?'Ada zat baru':'Zatnya tetap',16,{b:1,c:b?'1F6B4F':'6C5F80',s:i+1})]}),
 {dua:1,catatan:'Minta siswa angkat tangan untuk tiap gambar sebelum jawabannya dibuka. Minta satu alasan, jangan langsung dikoreksi. Jawaban: kayu terbakar, paku berkarat, dan apel cokelat menghasilkan zat baru.'}));

/* 4 fisika vs kimia */
const kol=(x,c,jd,isi,contoh,ket,s)=>{const n=N[c];return [r(x,1.9,5.72,3.95,n.m,n.l,{rd:.25,s}),t(x+.35,2.05,5,.6,jd,26,Object.assign({c:n.k,s},H,K)),t(x+.35,2.7,5.05,1.15,isi,21,Object.assign({va:'a',lh:1.3,s},K)),r(x+.35,4.05,5.02,1.5,'FFFFFF',n.l,{s}),t(x+.45,4.13,4.82,.75,contoh,26,{f:'H',b:1,c:n.k,s}),t(x+.45,4.88,4.82,.55,ket,17,{c:'6C5F80',s})]};
d.push(slide('biru',TAG,'Perubahan fisika atau kimia?',[
  ...kol(.8,'biru','Perubahan fisika','Bentuk, ukuran, atau wujudnya berubah. Zatnya tetap sama.','H₂O → H₂O','Es mencair: tetap air',0),
  ...kol(6.78,'peach','Perubahan kimia','Terbentuk zat baru yang sifatnya berbeda dari zat asal.','C + O₂ → CO₂','Arang terbakar: jadi karbon dioksida',1),
  t(.8,6.05,11.7,.8,[['Perubahan kimia',{b:1,c:'94500F'}],' disebut juga ',['reaksi kimia',{b:1,c:'94500F'}],'.'],22,{s:1})],
 {catatan:'Kembali ke enam contoh tadi dan minta siswa mengelompokkan ulang dengan istilah fisika atau kimia.'}));

/* 5 ciri */
const cr=[['🎈','Muncul gas','Cuka + soda kue berbusa','pink'],['🥛','Ada endapan','Air kapur keruh saat ditiup','biru'],['🎨','Warna berubah','Daging apel jadi cokelat','mint'],['🌡️','Suhu berubah','Kapur tohor + air jadi panas','peach'],['👃','Bau berubah','Telur membusuk','lilac']];
d.push(slide('mint',TAG,'Lima ciri reaksi kimia',[
  ...cr.flatMap(([e,a,b,c],i)=>{const n=N[c],x=.8+i*2.37;return [r(x,1.95,2.22,3.75,n.m,n.l),t(x,2.1,2.22,1.05,e,46),t(x+.08,3.2,2.06,.75,a,20,Object.assign({c:n.k},H)),t(x+.15,4.05,1.92,1.45,b,18,{va:'a'})]}),
  t(.8,5.9,11.7,.85,'Semakin banyak ciri yang muncul, semakin kuat dugaan kita bahwa reaksi kimia terjadi.',20,{c:'1F6B4F',b:1})],
 {catatan:'Minta siswa menambah satu contoh lain dari rumah untuk tiap ciri. Air kapur keruh karena CO₂ dari napas membentuk endapan kalsium karbonat. Jangan mencoba kapur tohor di kelas: panasnya bisa melukai kulit.'}));

/* 6 menipu */
const tp=[['Air mendidih mengeluarkan gelembung','Gelembungnya uap air. Zatnya tetap H₂O.'],['Sirup membuat air jadi merah','Warnanya hanya menyebar, tidak ada zat baru.'],['Kawat lampu pijar menyala dan panas','Kawatnya dipanaskan listrik, zatnya tetap.']];
d.push(slide('peach',TAG,'Hati-hati, ciri bisa menipu',[
  t(.8,1.75,5.4,.4,'Yang terlihat',16,Object.assign({f:'H',c:'94500F'},K)),t(7,1.75,5.4,.4,'Yang sebenarnya terjadi',16,Object.assign({f:'H',c:'94500F'},K)),
  ...tp.flatMap(([a,b],i)=>{const y=2.2+i*1.2;return [r(.8,y,5.4,1.02,'FEF5ED','F2BD92'),t(1,y,5,1.02,a,20,Object.assign({b:1},K)),{k:'a',x:6.35,y:y+.31,w:.5,h:.4,c:'F2BD92',s:i+1},r(7,y,5.5,1.02,'FFFFFF','F2BD92',{s:i+1}),t(7.2,y,5.1,1.02,b,20,Object.assign({s:i+1},K))]}),
  r(.8,5.95,11.7,.85,'FDE8D7',null,{s:4}),t(.8,5.95,11.7,.85,['Pertanyaan kuncinya: ',['apakah terbentuk zat baru?',{b:1}]],24,{f:'H',c:'94500F',s:4})],
 {dua:1,catatan:'Bagian ini meluruskan miskonsepsi. Tanyakan dulu "ini reaksi kimia atau bukan?" sebelum membuka kolom kanan.'}));

/* atom, unsur, senyawa */
const as=(i,c,jd,isi,gbr,ket)=>{const n=N[c],x=.8+i*3.98,q=i?{s:i}:{};return [r(x,1.9,3.74,3.95,n.m,n.l,{rd:.25,...q}),t(x+.25,2.02,3.24,.6,jd,28,{c:n.k,...q,...H,...K}),t(x+.25,2.62,3.3,1.15,isi,19,{va:'a',lh:1.25,...q,...K}),r(x+.2,3.85,3.34,1.8,'FFFFFF',n.l,q),...gbr(x,q),t(x+.2,5.17,3.34,.42,ket,16,{c:'6C5F80',...q})]};
d.push(slide('lilac',TAG,'Atom, unsur, dan senyawa',[
  ...as(0,'pink','Atom','Bagian terkecil penyusun unsur.',(x,q)=>[...B.atom('H',x+.85,4.5,.72,q),...B.atom('O',x+1.87,4.5,.95,q),...B.atom('C',x+2.92,4.5,.82,q)],'atom H, atom O, atom C'),
  ...as(1,'biru','Unsur','Zat yang tersusun dari satu jenis atom saja.',(x,q)=>[...B.H2(x+.88,4.5,.75,q),...B.O2(x+2.5,4.5,.72,q)],'hidrogen (H₂), oksigen (O₂)'),
  ...as(2,'mint','Senyawa','Gabungan dua jenis atom atau lebih yang berikatan.',(x,q)=>[...B.H2O(x+.88,4.4,.56,q),...B.atom('O',x+2.03,4.5,.58,q),...B.atom('O',x+2.97,4.5,.58,q),...B.atom('C',x+2.5,4.5,.56,q)],'air (H₂O), karbon dioksida (CO₂)'),
  t(.8,6.02,11.7,.85,['Atom itu seperti huruf. ',['Senyawa',{b:1,c:'1F6B4F'}],' seperti kata yang tersusun dari huruf-huruf berbeda.'],21,{s:3})],
 {catatan:'Tunjuk gambarnya satu per satu: "Ada berapa jenis atom di sini?" Satu jenis berarti unsur, dua jenis atau lebih berarti senyawa. Gabungan beberapa atom yang berikatan, seperti O₂ dan H₂O, disebut molekul. Jadi O₂ adalah molekul unsur dan H₂O molekul senyawa.'}));

/* lambang unsur */
const ls=[['H','Hidrogen'],['C','Karbon'],['N','Nitrogen'],['O','Oksigen'],['Na','Natrium'],['Mg','Magnesium'],['S','Belerang'],['Cl','Klorin'],['Fe','Besi'],['Cu','Tembaga'],['Zn','Seng'],['Ag','Perak']],lw=['pink','biru','mint','peach'];
d.push(slide('biru',TAG,'Kenali lambang unsurnya',[
  ...ls.flatMap(([a,b],i)=>{const n=N[lw[(i+Math.floor(i/6))%4]],x=.8+(i%6)*1.97,y=1.85+Math.floor(i/6)*1.75;return [r(x,y,1.85,1.6,n.m,n.l),t(x,y+.1,1.85,.9,a,38,{c:n.k,...H}),t(x,y+1,1.85,.45,b,16,{b:1})]}),
  r(.8,5.4,5.72,1.4,'FFFFFF','9CC8E8',{s:1}),t(1.05,5.4,5.25,1.4,[['Aturan menulis\n',{b:1,c:'1D5F8C'}],'Huruf pertama kapital, huruf kedua kecil. Contoh: Mg, bukan MG.'],19,{s:1,...K}),
  r(6.78,5.4,5.72,1.4,'FFF7ED','F2BD92',{s:2}),t(7.03,5.4,5.25,1.4,[['Awas tertukar!\n',{b:1,c:'94500F'}],[ 'Co',{b:1}],' = unsur kobalt. ',['CO',{b:1}],' = senyawa karbon monoksida.'],19,{s:2,...K})],
 {catatan:'Dua belas unsur ini yang muncul di contoh dan latihan hari ini. Main cepat: sebut namanya, siswa menjawab lambangnya, lalu dibalik. Beberapa lambang berasal dari nama Latin: Fe dari ferrum, Cu dari cuprum, Ag dari argentum, Na dari natrium.'}));

/* membaca rumus */
const rb=[['CO₂','karbon dioksida','1 atom C, 2 atom O','pink'],['NH₃','amonia','1 atom N, 3 atom H','biru'],['Fe₂O₃','besi(III) oksida','2 atom Fe, 3 atom O','peach'],['CuSO₄','tembaga(II) sulfat','1 Cu, 1 S, 4 O','lilac']];
d.push(slide('mint',TAG,'Cara membaca rumus kimia',[
  r(.8,1.9,4.2,4.9,'EDF9F4','8CCFB3',{rd:.25}),t(.8,2,4.2,1.15,['H',['₂',{c:'C2410C'}],'O'],60,H),...B.H2O(2.9,3.92,.95),
  t(1.1,4.85,3.65,.8,[['Angka kecil 2',{b:1,c:'C2410C'}],': ada 2 atom H'],19,K),
  t(1.1,5.65,3.65,.95,[['O tanpa angka',{b:1}],': artinya 1 atom O, angka 1 tidak ditulis'],19,K),
  ...['Rumus','Nama','Isinya'].map((x,i)=>t([5.5,7.2,9.55][i],1.78,2.3,.4,x,16,{f:'H',c:'1F6B4F',...K})),
  ...rb.flatMap(([a,b,c,w],i)=>{const n=N[w],y=2.22+i*1.16,q={s:i+1};return [r(5.3,y,7.2,1.03,n.m,n.l),t(5.5,y,1.65,1.03,a,25,{c:n.k,...H,...K}),t(7.2,y,2.25,1.03,b,18,{...K}),r(9.45,y+.14,2.88,.75,'FFFFFF',n.l,{rd:.15,...q}),t(9.55,y+.14,2.68,.75,c,16,{b:1,...q})]})],
 {dua:1,catatan:'Bahas H₂O bersama-sama, lalu minta siswa menyebutkan isi atom tiap rumus di kanan sebelum jawabannya dibuka. Nama senyawa cukup dikenalkan, belum perlu dihafal.'}));

/* unsur atau senyawa */
const uv=[['O₂','Unsur','2 atom O'],['NaCl','Senyawa','1 Na, 1 Cl'],['Fe','Unsur','1 atom Fe'],['CH₄','Senyawa','1 C, 4 H'],['N₂','Unsur','2 atom N'],['H₂SO₄','Senyawa','2 H, 1 S, 4 O']];
d.push(slide('pink',TAG,'Unsur atau senyawa? Hitung atomnya!',uv.flatMap(([a,b,c],i)=>{const x=.8+(i%3)*3.98,y=1.9+Math.floor(i/3)*2.5,n=N[b==='Unsur'?'biru':'mint'],q={s:i+1};return [
  r(x,y,3.74,2.3,'FEF2F5','F3A9BE'),t(x,y+.1,3.74,1.15,a,42,H),r(x+.25,y+1.35,3.24,.75,n.bg,n.l,{rd:.18,...q}),t(x+.25,y+1.35,3.24,.75,[[b,{b:1}],': '+c],18,{c:n.k,...q})]}),
 {dua:1,catatan:'Siswa menjawab dua hal: unsur atau senyawa, dan jumlah tiap atomnya. Bisa pakai kartu dua warna atau angkat tangan. Kalau masih banyak yang keliru, ulangi slide sebelumnya sebelum masuk ke persamaan reaksi.'}));

/* membaca persamaan */
const su=(x,w,s1,c)=>[r(x,2.05,w,1.3,N[c].m,N[c].l),t(x,2.05,w,1.3,s1,44,H)];
d.push(slide('lilac',TAG,'Cara membaca persamaan reaksi',[
  ...su(1.1,2,'CH₄','pink'),t(3.1,2.05,.7,1.3,'+',38,H),...su(3.8,2.2,[['2',{c:'C2410C'}],'O₂'],'pink'),
  {k:'a',x:6.22,y:2.42,w:.9,h:.56,c:'8A6CC8'},
  ...su(7.35,2,'CO₂','mint'),t(9.35,2.05,.7,1.3,'+',38,H),...su(10.05,2.4,[['2',{c:'C2410C'}],'H₂O'],'mint'),
  {k:'g',x:1.1,y:3.55,w:4.9,c:'F3A9BE',lw:4,s:1},t(1.1,3.62,4.9,.95,[['Reaktan\n',{b:1,c:'A83458'}],'zat yang bereaksi'],19,{s:1}),
  {k:'g',x:7.35,y:3.55,w:5.1,c:'8CCFB3',lw:4,s:1},t(7.35,3.62,5.1,.95,[['Produk\n',{b:1,c:'1F6B4F'}],'zat hasil reaksi'],19,{s:1}),
  r(1.1,4.95,5.45,1.75,'FFF7ED','F2BD92',{s:2}),t(1.3,4.95,1.1,1.75,'2',50,Object.assign({c:'C2410C',s:2},H)),t(2.45,4.95,3.95,1.75,[['Koefisien\n',{b:1}],'Angka di depan rumus: jumlah molekulnya'],19,Object.assign({s:2},K)),
  r(6.95,4.95,5.45,1.75,'F6F0FD','C9B3EE',{s:3}),t(7.15,4.95,1.1,1.75,'O₂',40,Object.assign({c:'5A3D9C',s:3},H)),t(8.4,4.95,3.85,1.75,[['Indeks\n',{b:1}],'Angka kecil di bawah: jumlah atom dalam satu molekul'],19,Object.assign({s:3},K))],
 {catatan:'Ini reaksi pembakaran gas metana, komponen utama gas alam. Angka koefisien 1 tidak perlu ditulis. Baca bersama: satu metana bereaksi dengan dua oksigen menghasilkan satu karbon dioksida dan dua air.'}));

/* 8 atom berganti pasangan */
d.push(slide('biru',TAG,'Atom tidak hilang, hanya berganti pasangan',[
  r(.8,1.9,5.2,2.75,'EFF7FC','9CC8E8'),...B.H2(1.95,2.65,.85),...B.H2(1.95,3.75,.85),t(2.95,2.75,.6,.8,'+',34,H),...B.O2(4.6,3.2,1.05),
  {k:'a',x:6.22,y:2.97,w:.9,h:.56,c:'5B9BD5'},
  r(7.3,1.9,5.2,2.75,'EFF7FC','9CC8E8'),...B.H2O(8.65,3,1.05),...B.H2O(11.15,3,1.05),
  t(.8,4.75,5.2,.55,'2H₂ + O₂',26,Object.assign({c:'1D5F8C'},H)),t(7.3,4.75,5.2,.55,'2H₂O',26,Object.assign({c:'1D5F8C'},H)),
  r(.8,5.45,5.2,.6,'DCEDF8',null,{s:1,rd:.15}),t(.8,5.45,5.2,.6,'4 atom H dan 2 atom O',19,{b:1,s:1}),
  r(7.3,5.45,5.2,.6,'DCEDF8',null,{s:2,rd:.15}),t(7.3,5.45,5.2,.6,'4 atom H dan 2 atom O',19,{b:1,s:2}),t(6,5.35,1.3,.75,'=',36,Object.assign({c:'1D5F8C',s:2},H)),
  t(.8,6.2,11.7,.75,['Jumlah tiap atom di kiri dan kanan selalu sama. Inilah dasar ',['hukum kekekalan massa',{b:1,c:'1D5F8C'}],'.'],20,{s:2})],
 {catatan:'Minta siswa menghitung atom di layar sebelum jawabannya muncul. Kalau ada plastisin atau manik-manik, biarkan satu kelompok membongkar dan menyusun ulang modelnya. Ini juga jawaban pertanyaan di sampul.'}));

/* 9 menyetarakan */
const st=[['1','Tulis rumusnya, hitung atomnya',['N₂ + H₂ → NH₃'],'2 | 1','2 | 3',0,0],['2','Samakan atom N',['N₂ + H₂ → ',['2',{c:'C2410C'}],'NH₃'],'2 | 2','2 | 6',1,0],['3','Samakan atom H',['N₂ + ',['3',{c:'C2410C'}],'H₂ → 2NH₃'],'2 | 2','6 | 6',1,1]];
d.push(slide('mint',TAG,'Menyetarakan persamaan reaksi',[
  t(8.75,1.7,1.75,.45,'Atom N',16,{f:'H',c:'1F6B4F'}),t(10.65,1.7,1.75,.45,'Atom H',16,{f:'H',c:'1F6B4F'}),
  ...st.flatMap(([n,a,p,x,y,ox,oy],i)=>{const q=2.2+i*1.2,s=i;const pil=(px,v,ok)=>[r(px,q+.2,1.75,.65,ok?'D6F2E7':'FDE3EA',ok?'8CCFB3':'F3A9BE',{rd:.15,s}),t(px,q+.2,1.75,.65,v,22,{f:'H',b:1,c:ok?'1F6B4F':'A83458',s})];return [
   r(.8,q,11.7,1.05,'EDF9F4','8CCFB3',{s}),{k:'o',x:.98,y:q+.24,w:.57,h:.57,f:'8CCFB3',s},t(.98,q+.24,.57,.57,n,19,Object.assign({s},H)),
   t(1.75,q,2.75,1.05,a,18,Object.assign({b:1,s},K)),t(4.5,q,4.15,1.05,p,26,Object.assign({s},H)),...pil(8.75,x,ox),...pil(10.65,y,oy)]}),
  r(.8,5.9,11.7,.9,'FFF7ED','F2BD92',{s:3}),t(1,5.9,11.3,.9,[['Ingat: ',{b:1,c:'94500F'}],'yang boleh diubah hanya koefisien. Kalau indeks diubah, zatnya jadi berbeda.'],20,{s:3})],
 {catatan:'Pasangan angka dibaca kiri | kanan panah. Merah berarti belum setara, hijau berarti sudah. Contoh indeks: H₂O adalah air, H₂O₂ adalah hidrogen peroksida.'}));

/* 10 latihan */
const lt=[['Mg + O₂ → MgO','2Mg + O₂ → 2MgO','Pemanasan'],['H₂O₂ → H₂O + O₂','2H₂O₂ → 2H₂O + O₂','Pemanasan'],['Zn + HCl → ZnCl₂ + H₂','Zn + 2HCl → ZnCl₂ + H₂','Sedang'],['Fe + O₂ → Fe₂O₃','4Fe + 3O₂ → 2Fe₂O₃','Tantangan']];
d.push(slide('pink',TAG,'Giliran kalian: setarakan!',lt.flatMap(([a,b,l],i)=>{const x=.8+(i%2)*5.95,y=1.9+Math.floor(i/2)*2.5;return [
  r(x,y,5.75,2.3,'FEF2F5','F3A9BE'),r(x+.2,y+.18,1.55,.42,'FDE3EA',null,{rd:.2}),t(x+.2,y+.18,1.55,.42,l,14,{f:'H',c:'A83458'}),
  t(x+.15,y+.65,5.45,.7,a,27,H),r(x+.35,y+1.45,5.05,.66,'D6F2E7','8CCFB3',{rd:.15,s:i+1}),t(x+.35,y+1.45,5.05,.66,b,23,{f:'H',b:1,c:'1F6B4F',s:i+1})]}),
 {dua:1,catatan:'Kerjakan berpasangan di buku, sekitar 8 menit, baru dibahas. Untuk Fe₂O₃: samakan O lebih dulu dengan KPK 2 dan 3 yaitu 6, lalu Fe.'}));

/* 11 jenis reaksi */
const A=x=>[x,{c:'C2410C'}],C=x=>[x,{c:'1D5F8C'}];
const jn=[['Penggabungan',[A('A'),' + ',C('B'),' → ',A('A'),C('B')],'2Mg + O₂ → 2MgO','pink'],['Penguraian',[A('A'),C('B'),' → ',A('A'),' + ',C('B')],'2H₂O₂ → 2H₂O + O₂','biru'],['Penggantian tunggal',[A('A'),C('B'),' + ',['C',{c:'1F6B4F'}],' → ',A('A'),['C',{c:'1F6B4F'}],' + ',C('B')],'Zn + CuSO₄ → ZnSO₄ + Cu','mint'],['Pertukaran ganda',[A('A'),C('B'),' + ',['C',{c:'1F6B4F'}],['D',{c:'7C3AED'}],' → ',A('A'),['D',{c:'7C3AED'}],' + ',['C',{c:'1F6B4F'}],C('B')],'AgNO₃ + NaCl → AgCl + NaNO₃','peach'],['Pembakaran',['zat + ',C('O₂'),' → oksida + energi'],'CH₄ + 2O₂ → CO₂ + 2H₂O','lilac']];
d.push(slide('peach',TAG,'Lima jenis reaksi kimia',[
  ...['Jenis','Pola','Contoh'].map((x,i)=>t([1,4.3,8][i],1.7,[3,3.5,4.4][i],.4,x,16,Object.assign({f:'H',c:'94500F'},K))),
  ...jn.flatMap(([a,p,c,w],i)=>{const n=N[w],y=2.15+i*.95;return [r(.8,y,11.7,.83,n.m,n.l,{rd:.15}),t(1,y,3.2,.83,a,20,Object.assign({c:n.k},H,K)),t(4.3,y,3.6,.83,p,20,Object.assign({b:1},K)),t(8,y,4.4,.83,c,19,Object.assign({f:'H'},K))]})],
 {catatan:'Pola: penggantian tunggal = satu unsur menggantikan unsur lain di dalam senyawa; pertukaran ganda = dua senyawa saling bertukar pasangan. Pada Aktivitas 5.3 siswa menggambar pola ini dengan simbol bulat, jadi slide ini bisa dipakai untuk mengecek hasilnya. Di buku siswa, penggabungan disebut kombinasi dan penguraian disebut dekomposisi. Satu reaksi bisa masuk dua jenis, misalnya 2Mg + O₂ → 2MgO adalah penggabungan sekaligus pembakaran.'}));

/* 12 kerja kelompok */
const kg=[['5.1','Sebutkan pereaksi dan produk dari 8 reaksi di sekitar kita.','10 menit · hlm. 111','pink'],['5.2','Bandingkan kebutuhan oksigen dan hasil pembakaran beberapa bahan bakar.','10 menit · hlm. 116','biru'],['5.3','Buat pola dua jenis reaksi dengan simbol bulat dan huruf.','10 menit · hlm. 118','mint']];
const pr=['Pembaca','Penulis','Penghitung atom','Juru bicara'];
d.push(slide('mint',TAG,'Kerja kelompok: Aktivitas 5.1–5.3',[
  ...kg.flatMap(([a,b,c,w],i)=>{const n=N[w],x=.8+i*3.98;return [r(x,1.9,3.74,3.2,n.m,n.l),t(x+.25,2.05,3.2,.7,a,30,Object.assign({c:n.k},H,K)),t(x+.25,2.8,3.28,1.5,b,20,Object.assign({va:'a',lh:1.25},K)),r(x+.25,4.4,2.6,.48,n.bg,null,{rd:.22}),t(x+.25,4.4,2.6,.48,c,16,{b:1,c:n.k})]}),
  t(.8,5.3,11.7,.45,'Bagi peran dalam kelompok',18,Object.assign({f:'H',c:'1F6B4F'},K)),
  ...pr.flatMap((x,i)=>[r(.8+i*2.97,5.85,2.79,.8,'FFFFFF','8CCFB3'),t(.8+i*2.97,5.85,2.79,.8,x,19,{b:1})])],
 {catatan:'Bagi kelompok 4 orang. Tiap aktivitas punya slide sendiri setelah ini: tampilkan soalnya, beri waktu, lalu klik untuk membuka jawabannya.'}));

/* Aktivitas 5.1 */
const a1=[['🔥','Pembakaran','kayu + oksigen','arang + CO₂ + uap air'],['🔩','Berkarat','besi + oksigen','karat'],['🍚','Pencernaan','makanan + enzim','sari makanan'],['🌿','Fotosintesis','air + CO₂','glukosa + oksigen'],['🔋','Baterai','seng + ion tembaga','ion seng + tembaga'],['🥣','Fermentasi','bahan bergula','etanol + CO₂'],['🧼','Mencuci','kotoran + sabun','busa berisi kotoran'],['🍪','Memasak kue','bahan adonan','kue matang']];
d.push(slide('pink','AKTIVITAS 5.1 · AYO DISKUSI · BUKU SISWA HLM. 111','Apa pereaksi dan produknya?',a1.flatMap(([e,a,x,y],i)=>{const px=.8+(i%4)*2.97,py=1.85+Math.floor(i/4)*2.52,q={s:i+1};return [
  r(px,py,2.8,2.38,'FEF2F5','F3A9BE'),t(px+.1,py+.1,.75,.75,e,30),t(px+.88,py+.1,1.87,.75,a,18,{...H,...K}),
  r(px+.12,py+.95,2.56,1.3,'D6F2E7','8CCFB3',{rd:.14,...q}),t(px+.17,py+.97,2.46,1.26,[[x,{b:1}],'\n↓\n',[y,{b:1}]],16,{c:'1F6B4F',lh:1.15,...q})]}),
 {dua:1,catatan:'Siswa menulis pereaksi dan produk di buku catatan, lalu berdiskusi. Jawaban mengikuti buku guru hlm. 137–138. Catatan: enzim sebenarnya mempercepat reaksi dan tidak habis bereaksi. Untuk baterai, jawaban seng dan tembaga saja sudah diterima karena siswa belum belajar ion. Untuk mencuci, sabun terutama mengikat kotoran; terima jawaban siswa yang alasannya masuk akal.'}));

/* Aktivitas 5.2 */
const tb=(els,rows,y0,h,s0)=>els.concat(rows.flatMap(([e,a,f,o,c,w,nd2],i)=>{const n=N[nd2],y=y0+i*(h+.12),q={s:s0+i};return [r(.8,y,11.7,h,n.m,n.l),t(.95,y,.75,h,e,28),t(1.7,y,2.2,h,a,17,{c:n.k,...H,...K}),t(3.95,y,4.6,h,f,18,{b:1,...(nd2==='peach'||nd2==='lilac'?q:{}),...K}),...[o,c,w].flatMap((v,j)=>[r(8.62+j*1.28,y+.14,1.15,h-.28,'FFFFFF',n.l,{rd:.14,...q}),t(8.62+j*1.28,y+.14,1.15,h-.28,v,21,{f:'H',b:1,c:n.k,...q})])]}));
const kp=y=>['O₂','CO₂','H₂O'].map((x,j)=>t(8.62+j*1.28,y,1.15,.4,x,16,{f:'H',c:'1D5F8C'}));
d.push(slide('biru','AKTIVITAS 5.2 · AYO BANDINGKAN · BUKU SISWA HLM. 116','Pembakaran mana yang paling boros oksigen?',tb([
  t(.8,1.72,7.6,.4,'Hitung molekulnya untuk membakar 2 molekul bahan bakar',16,{c:'1D5F8C',b:1,...K}),...kp(1.72)],
  [['🍳','Metana','2CH₄ + 4O₂ → 2CO₂ + 4H₂O','4','2','4','pink'],['🔥','Propana (elpiji)','2C₃H₈ + 10O₂ → 6CO₂ + 8H₂O','10','6','8','mint'],['🚗','Oktana (bensin)','2C₈H₁₈ + 25O₂ → 16CO₂ + 18H₂O','25','16','18','biru']],2.2,1.02,1).concat([
  r(.8,5.72,11.7,1.1,'FFF7ED','F2BD92',{s:4}),t(1.1,5.72,11.1,1.1,[['Kesimpulan: ',{b:1,c:'94500F'}],'semakin banyak atom C, semakin banyak oksigen yang dibutuhkan dan CO₂ yang dihasilkan.'],20,{s:4,...K})]),
 {dua:1,catatan:'Semua reaksi dihitung untuk 2 molekul bahan bakar supaya koefisiennya bulat dan perbandingannya adil. Di buku siswa dan buku guru, reaksinya ditulis untuk 1 molekul, jadi angka oktana di buku adalah setengah dari angka di slide ini. Bentuk paling sederhana untuk metana adalah CH₄ + 2O₂ → CO₂ + 2H₂O dan untuk propana C₃H₈ + 5O₂ → 3CO₂ + 4H₂O.'}));
d.push(slide('biru','AKTIVITAS 5.2 · LANJUTAN','Bagaimana dengan pesawat dan roket?',tb([
  r(.8,1.85,11.7,1.2,'EFF7FC','9CC8E8'),t(1.1,1.85,11.1,1.2,[['Cari di internet: ',{b:1,c:'1D5F8C'}],'bahan bakar pesawat dan roket, lalu tulis reaksi pembakarannya. Bandingkan dengan bensin (sama-sama 2 molekul).'],20,K),...kp(3.2)],
  [['✈️','Avtur (pesawat)','2C₁₂H₂₆ + 37O₂ → 24CO₂ + 26H₂O','37','24','26','peach'],['🚀','Hidrogen (roket)','2H₂ + O₂ → 2H₂O','1','0','2','lilac']],3.62,1.02,1).concat([
  r(.8,6.0,11.7,.85,'D6F2E7',null,{s:3}),t(1.1,6.0,11.1,.85,'Hidrogen tidak punya atom C, jadi pembakarannya tidak menghasilkan CO₂.',20,{b:1,c:'1F6B4F',s:3})]),
 {dua:1,catatan:'Kalau internet terkendala, buku guru membolehkan cukup sampai soal bensin. Avtur adalah campuran; C₁₂H₂₆ dipakai sebagai wakilnya. Tidak semua roket memakai hidrogen: ada yang memakai minyak tanah khusus atau metana, dan itu tetap menghasilkan CO₂. Terima jawaban siswa yang sumber dan persamaannya benar.'}));

/* Aktivitas 5.3 */
const bl={A:'F3A9BE',B:'9CC8E8',C:'8CCFB3',D:'F2BD92'};
const pola=(str,x,y,q)=>{const o=[];str.split(' ').forEach(k=>{if(k==='+'){o.push(t(x,y-.3,.3,.6,'+',22,{...H,...q}));x+=.35}else if(k==='>'){o.push({k:'a',x:x+.02,y:y-.15,w:.46,h:.3,c:'8A6CC8',...q});x+=.55}else{[...k].forEach((c,i)=>{o.push({k:'o',x:x+i*.4,y:y-.26,w:.52,h:.52,f:bl[c],l:'FFFFFF',lw:1.5,...q},t(x+i*.4,y-.26,.52,.52,c,17,{...H,...q}))});x+=.52+(k.length-1)*.4+.06}});return o};
const a3=[['Penggabungan\n(kombinasi)','A + B > AB','2Mg + O₂ → 2MgO','pink',0],['Penguraian\n(dekomposisi)','AB > A + B','2H₂O₂ → 2H₂O + O₂','biru',0],['Penggantian tunggal','A + BC > AC + B','Fe + CuSO₄ → FeSO₄ + Cu','mint',1],['Pertukaran ganda','AB + CD > AD + CB','Pb(NO₃)₂ + 2KI → PbI₂ + 2KNO₃','peach',2]];
d.push(slide('mint','AKTIVITAS 5.3 · AYO BUAT · BUKU SISWA HLM. 118','Buat polanya dengan simbol bulat dan huruf',[
  ...a3.flatMap(([a,po,c,w,st],i)=>{const n=N[w],y=1.85+i*1.06,q=st?{s:st}:{};return [r(.8,y,11.7,.94,n.m,n.l),t(1,y,2.38,.94,a,16,{c:n.k,...H,...K}),...(st?[r(3.42,y+.12,5.28,.7,'FFFFFF',n.l,{d:1,rd:.14}),...pola(po,3.52,y+.47,q)]:pola(po,3.52,y+.47,q)),t(8.85,y,3.6,.94,c,16,{b:1,...K})]}),
  t(.8,6.12,11.7,.7,'Amati contoh di kanan: unsur atau pasangan mana yang bertukar tempat?',20,{b:1,c:'1F6B4F'})],
 {dua:1,catatan:'Dua pola pertama sudah ada di buku. Siswa membuat dua pola terakhir di kotak putus-putus, lalu menambah satu contoh reaksi untuk masing-masing (buku guru hlm. 139). Contoh paku besi dalam larutan CuSO₄ ada di buku siswa hlm. 117. Buku siswa hlm. 118 menulis PbNO₃ dan persamaannya belum setara; rumus timbal(II) nitrat yang benar adalah Pb(NO₃)₂, seperti di slide ini.'}));

d.push(kuis('Kuis kilat 1','Peristiwa mana yang termasuk reaksi kimia?',['Lilin meleleh','Garam larut dalam air','Nasi menjadi basi','Kaca pecah'],2,'Nasi basi menghasilkan zat baru, terlihat dari bau dan rasanya yang berubah.'));
d.push(kuis('Kuis kilat 2','Pada reaksi 2H₂ + O₂ → 2H₂O, zat mana yang menjadi reaktan?',['H₂ dan O₂','H₂O saja','O₂ dan H₂O','H₂ dan H₂O'],0,'Reaktan ada di kiri panah. H₂O adalah produknya.'));
d.push(kuis('Kuis kilat 3','Berapa koefisien Na, Cl₂, dan NaCl agar reaksi Na + Cl₂ → NaCl setara?',['1, 1, 2','2, 1, 1','1, 2, 2','2, 1, 2'],3,'Cl₂ punya 2 atom Cl, jadi perlu 2NaCl dan 2Na.'));

/* 16 refleksi */
const rf=[['Ciri reaksi kimia apa yang paling mudah kamu kenali di rumah?','pink'],['Apa satu hal baru yang kamu pelajari hari ini?','biru'],['Bagian mana yang masih ingin kamu tanyakan?','mint']];
d.push(slide('lilac',TAG,'Tiket keluar',[
  t(.8,1.65,11.7,.5,'Jawab di selembar kertas, kumpulkan sebelum pulang.',20,Object.assign({c:'6C5F80'},K)),
  ...rf.flatMap(([x,c],i)=>{const n=N[c],px=.8+i*3.98;return [r(px,2.35,3.74,2.6,n.m,n.l),t(px+.25,2.5,1,.6,String(i+1),28,Object.assign({c:n.k},H,K)),t(px+.25,3.1,3.28,1.7,x,21,Object.assign({b:1,va:'a',lh:1.25},K))]}),
  r(.8,5.25,11.7,1.5,'E9DEFA','C9B3EE'),t(1.1,5.25,11.1,1.5,[['Inti pelajaran hari ini\n',{b:1,c:'5A3D9C'}],"Reaksi kimia menghasilkan zat baru. Jumlah tiap atom di kiri dan kanan panah selalu sama."],21,Object.assign({lh:1.35},K))],
 {catatan:'Kelompokkan jawaban nomor 3 untuk menentukan bagian yang perlu diulang di awal pertemuan 2.'}));
d.push(B.lanjut(TAG,{"judul": "Pertemuan 2 (2 JP): Praktikum jenis reaksi kimia", "ringkas": ["Mencoba dua percobaan: balon mengembang dan dua larutan bertemu", "Menonton dua demo guru: busa ajaib dan lilin ditutup gelas", "Mencatat bukti reaksi dan menentukan jenisnya di LKPD"], "siswa": ["1 botol bekas 330–600 mL", "1 balon dan 1 corong", "1 gelas bening kecil", "1 lembar kertas hitam", "Sarung tangan plastik", "Tisu atau lap"], "guru": ["Cuka 5%, soda kue, dan sendok teh", "Soda abu, garam Inggris, dan pipet tetes", "Hidrogen peroksida 3%, ragi, sabun cair", "Air hangat, nampan, dan gelas untuk demo", "Lilin, korek api, gelas kaca, dan ember", "LKPD"], "catatan": "Bacakan daftar ini dan minta ketua kelompok mencatat atau memotretnya. Corong bisa diganti kertas yang digulung. Cuka sengaja disiapkan guru karena cuka rumah sering berkadar 25%. Takaran lengkap ada di kunci LKPD Pertemuan 2."}));
B.deck.bab5p1=d;
})();
