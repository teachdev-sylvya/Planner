/* Teacher Dev — mesin slide "kanvas": satu definisi dipakai untuk tayangan di aplikasi DAN file PowerPoint
   (di PowerPoint semua teks & bentuk tetap bisa diedit). Ukuran dalam inci pada slide 13,333 x 7,5.
   Elemen: k 'i' foto · 'r' kotak · 'o' lingkaran · 't' teks · 'a' panah · 'g' garis.
   s:n = baru muncul pada klik ke-n.  slide.dua = di PowerPoint jadi dua slide: pertanyaan, lalu jawabannya. */
(function(){
const B=window.BAHAN=window.BAHAN||{deck:{}};
const X=7.5,PT=X/72;                       // 1 inci = 7.5cqw
const SUB='₀₁₂₃₄₅₆₇₈₉';
const esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;');
const runs=t=>(Array.isArray(t)?t:[t]).map(r=>Array.isArray(r)?{t:String(r[0]),o:r[1]||{}}:{t:String(r),o:{}});
function pecah(s){const out=[];for(const c of s){const i=SUB.indexOf(c),u='⁺⁻ᶜᵇ'.indexOf(c);const sub=i>=0?1:u>=0?2:0;const ch=sub===1?String(i):sub?'+–cb'[u]:c;const l=out[out.length-1];if(l&&l.sub===sub)l.t+=ch;else out.push({t:ch,sub})}return out}
B.langkah=sl=>(sl.els||[]).reduce((n,e)=>Math.max(n,e.s||0),0);
B.html=function(sl,st){
  return '<div class="sl kv" style="background:#'+sl.bg+'">'+sl.els.map(e=>{
    const z=e.s||0;if(z>st)return '';
    let c='left:'+e.x*X+'cqw;top:'+e.y*X+'cqw;width:'+e.w*X+'cqw;height:'+(e.h||0)*X+'cqw;';
    const an=z&&z===st?' class="kvn"':'';
    if(e.k==='t'){
      c+='display:flex;flex-direction:column;justify-content:'+({a:'flex-start',b:'flex-end'}[e.va]||'center')+';text-align:'+({k:'left',r:'right'}[e.al]||'center')+';font-size:'+e.z*PT+'cqw;font-weight:'+(e.b?700:600)+';color:#'+(e.c||'3B2D52')+';font-family:'+(e.f==='H'?"'Fredoka'":"'Nunito'")+',sans-serif;line-height:'+(e.lh||1.2);
      return '<div'+an+' style="'+c+'"><span>'+runs(e.t).map(r=>'<span style="'+(r.o.c?'color:#'+r.o.c+';':'')+(r.o.b?'font-weight:800;':'')+'">'+pecah(r.t).map(p=>p.sub?(p.sub===2?'<sup>'+p.t+'</sup>':'<sub>'+p.t+'</sub>'):esc(p.t).replace(/\n/g,'<br>')).join('')+'</span>').join('')+'</span></div>'}
    if(e.k==='i'){const f=B.fotoData[e.n];return '<img'+an+' alt="'+esc(f.j)+'" src="'+B.fotoUrl(e.n)+'" style="'+c+'position:absolute;box-sizing:border-box;object-fit:cover;object-position:'+(e.px==null?50:e.px)+'% '+(e.py==null?50:e.py)+'%;border-radius:'+(e.rd||0)*X+'cqw">'}
    if(e.k==='b')return '<button type="button" data-survei="'+e.survei+'" style="'+c+'position:absolute;z-index:2;border:0;border-radius:99px;background:#5A3D9C;color:#fff;cursor:pointer;font:600 '+e.z*PT+'cqw Fredoka,sans-serif">'+esc(e.t)+'</button>';
    if(e.k==='a')return '<div'+an+' style="'+c+'background:#'+e.c+';clip-path:polygon(0 30%,62% 30%,62% 0,100% 50%,62% 100%,62% 70%,0 70%)"></div>';
    if(e.k==='g')return '<div'+an+' style="'+c+'height:'+(e.lw||2)*PT+'cqw;background:#'+e.c+'"></div>';
    return '<div'+an+' style="'+c+(e.f?'background:#'+e.f+';':'')+(e.l?'border:'+(e.lw||2)*PT+'cqw '+(e.d?'dashed':'solid')+' #'+e.l+';':'')+'border-radius:'+(e.k==='o'?'50%':(e.rd||0)*X+'cqw')+'"></div>'}).join('')+'</div>'};
B.pptx=function(pres,sl){
  const buat=st=>{const s=pres.addSlide();s.background={color:sl.bg};
    sl.els.forEach(e=>{if((e.s||0)>st)return;const p={x:e.x,y:e.y,w:e.w,h:e.h||0};
      if(e.k==='t'){const R=[];runs(e.t).forEach(r=>r.t.split('\n').forEach((ln,i)=>{if(i&&R.length)R[R.length-1].options.breakLine=true;pecah(ln).forEach(q=>R.push({text:q.t,options:{subscript:q.sub===1||undefined,superscript:q.sub===2||undefined,color:r.o.c||e.c||'3B2D52',bold:!!(r.o.b||e.b)}}))}));
        s.addText(R,Object.assign(p,{fontFace:e.f==='H'?'Fredoka':'Nunito',fontSize:e.z,align:({k:'left',r:'right'})[e.al]||'center',valign:({a:'top',b:'bottom'})[e.va]||'middle',margin:0,fit:'shrink'}))}
      else if(e.k==='b')s.addText([{text:e.t,options:{hyperlink:{url:'https://teachdev-sylvya.github.io/Planner/',tooltip:'Buka Teacher Dev'}}}],Object.assign(p,{shape:pres.shapes.ROUNDED_RECTANGLE,rectRadius:.3,fill:{color:'E9DEFA'},line:{color:'5A3D9C',width:2},fontFace:'Fredoka',fontSize:e.z,bold:true,color:'5A3D9C',align:'center',valign:'middle',margin:0}));
      else if(e.k==='i'){const f=B.fotoData[e.n],q=Math.max(e.w/f.w,e.h/f.h),W=f.w*q,Hh=f.h*q;s.addImage({path:new URL(B.fotoUrl(e.n),location.href).href,x:e.x,y:e.y,w:W,h:Hh,altText:f.j,sizing:{type:'crop',x:(W-e.w)*(e.px==null?.5:e.px/100),y:(Hh-e.h)*(e.py==null?.5:e.py/100),w:e.w,h:e.h}})}
      else if(e.k==='a')s.addShape(pres.shapes.RIGHT_ARROW,Object.assign(p,{fill:{color:e.c}}));
      else if(e.k==='g')s.addShape(pres.shapes.LINE,Object.assign(p,{line:{color:e.c,width:e.lw||2}}));
      else s.addShape(e.k==='o'?pres.shapes.OVAL:e.rd?pres.shapes.ROUNDED_RECTANGLE:pres.shapes.RECTANGLE,Object.assign(p,e.f?{fill:{color:e.f}}:{},e.l?{line:{color:e.l,width:e.lw||2,dashType:e.d?'dash':'solid'}}:{},e.k==='r'&&e.rd?{rectRadius:e.rd}:{}))});
    if(sl.catatan)s.addNotes(sl.catatan)};
  if(sl.dua)buat(0);buat(99)};
/* ---------- foto asli (Wikimedia Commons, lisensi bebas; daftar lengkap di bahan/foto/sumber.html) ---------- */
B.fotoData=B.fotoData||{};
B.fotoUrl=n=>'bahan/foto/'+n+'.jpg?v='+(B.fotoData[n].v||1);
B.foto=(x,y,w,h,n,o)=>Object.assign({k:'i',x,y,w,h,n,rd:.14},o);
/* ganti emoji besar dengan foto. peta: {'judul slide':{emoji:'nama foto'}} atau {'*':{…}} */
B.pasang=(dek,peta)=>{dek.forEach(sl=>{if(sl.t!=='kanvas')return;const m=Object.assign({},peta['*'],peta[sl.judul]);
  sl.els=sl.els.map(e=>{let n=e.k==='t'&&typeof e.t==='string'&&m[e.t],q={};if(Array.isArray(n)){q=n[1];n=n[0]}return n&&B.fotoData[n]&&e.z>=26?Object.assign({k:'i',x:e.x+.08,y:e.y+.04,w:e.w-.16,h:e.h-.06,n,rd:.12,em:1},q,e.s?{s:e.s}:{}):e});
  /* nomor langkah tetap di depan foto */
  const no=sl.els.filter(o=>o.k==='o'&&o.w<.7&&sl.els.some(f=>f.k==='i'&&o.x+o.w>f.x&&o.x<f.x+f.w&&o.y+o.h>f.y&&o.y<f.y+f.h));no.forEach(o=>{const g=sl.els.filter(e=>e===o||e.k==='t'&&e.x===o.x&&e.y===o.y&&e.w===o.w);sl.els=sl.els.filter(e=>!g.includes(e)).concat(g)});
  const k=[...new Set(sl.els.filter(e=>e.k==='i').map(e=>e.n))];
  if(k.length&&!sl.kredit){sl.kredit=1;sl.els.push(B.t(.8,6.88,11.7,.27,'Foto: '+k.map(n=>B.fotoData[n].a+' ('+B.fotoData[n].l+')').join(' · ')+' · Wikimedia Commons',7,{c:'8A7BA8',al:'k',va:'a'}))}})};
/* ---------- alat bantu menyusun slide ---------- */
const N=B.nada={lilac:{bg:'E9DEFA',l:'C9B3EE',k:'5A3D9C',m:'F6F0FD'},biru:{bg:'DCEDF8',l:'9CC8E8',k:'1D5F8C',m:'EFF7FC'},pink:{bg:'FDE3EA',l:'F3A9BE',k:'A83458',m:'FEF2F5'},mint:{bg:'D6F2E7',l:'8CCFB3',k:'1F6B4F',m:'EDF9F4'},peach:{bg:'FDE8D7',l:'F2BD92',k:'94500F',m:'FEF5ED'}};
B.t=(x,y,w,h,t,z,o)=>Object.assign({k:'t',x,y,w,h,t,z},o);
B.r=(x,y,w,h,f,l,o)=>Object.assign({k:'r',x,y,w,h,f,l,rd:.2},o);
B.slide=(nada,tag,judul,els,o)=>{const n=N[nada];return Object.assign({t:'kanvas',bg:n.bg,judul:judul||tag,els:[B.r(.32,.32,12.69,6.86,'FFFDF9',n.l,{rd:.3,d:1,lw:2.5})].concat(judul?[B.t(.8,.55,11.7,.35,tag,14,{f:'H',c:n.k,al:'k'}),B.t(.8,.9,11.7,.75,judul,34,{f:'H',b:1,al:'k'})]:[],els)},o)};
/* kuis pilihan ganda versi PowerPoint: slide soal, lalu slide jawaban */
B.kuis=sl=>{const n=['pink','biru','mint','peach'];return B.slide('lilac',sl.baru,sl.judul,[B.t(.8,1.75,11.7,1.1,sl.soal,28,{b:1,al:'k'})].concat(...sl.opsi.map((o,j)=>{const c=N[n[j]],x=.8+(j%2)*5.95,y=3+Math.floor(j/2)*1.25,w={s:1};const ok=j===sl.jawab;return [B.r(x,y,5.75,1.05,c.m,c.l)].concat(ok?[B.r(x,y,5.75,1.05,'D6F2E7','1F6B4F',Object.assign({lw:4},w))]:[],[{k:'o',x:x+.2,y:y+.2,w:.65,h:.65,f:c.bg,l:c.l},B.t(x+.2,y+.2,.65,.65,'ABCD'[j],20,{f:'H',b:1,c:c.k}),B.t(x+1.05,y,4.5,1.05,o,23,{b:1,al:'k'})])}),[B.r(.8,5.65,11.7,1.1,'D6F2E7',null,{s:1}),B.t(1.1,5.65,11.1,1.1,[['Jawaban '+'ABCD'[sl.jawab]+'. ',{b:1}],sl.bahas],20,{c:'1F6B4F',al:'k',s:1})]),{dua:1})};
/* slide penutup: ringkasan + alat dan bahan untuk pertemuan berikutnya */
B.lanjut=(tag,o)=>{const T=B.t,R=B.r,K={al:'k'},H={f:'H',b:1},ls=['pink','peach','mint'];const daf=L=>L.map(x=>'• '+x).join('\n');
 return B.slide('lilac',tag,'Persiapan pertemuan berikutnya',[
  R(.8,1.72,11.7,.62,'E9DEFA',null,{rd:.16}),T(1.05,1.72,11.2,.62,o.judul,21,{c:'5A3D9C',...H,...K}),
  ...o.ringkas.flatMap((x,i)=>{const n=N[ls[i]],px=.8+i*3.98;return [R(px,2.48,3.74,1.3,n.m,n.l,{rd:.16}),{k:'o',x:px+.12,y:2.86,w:.54,h:.54,f:n.bg,l:n.l},T(px+.12,2.86,.54,.54,String(i+1),18,{c:n.k,...H}),T(px+.78,2.5,2.86,1.26,x,17,{b:1,...K})]}),
  R(.8,3.93,5.72,2.95,N.biru.m,N.biru.l,{rd:.2}),T(1.05,4.0,5.2,.45,o.js||'🎒 Dibawa tiap kelompok',19,{c:N.biru.k,...H,...K}),T(1.05,4.47,5.3,2.36,daf(o.siswa),17,{va:'a',lh:1.27,...K}),
  R(6.78,3.93,5.72,2.95,'FFFFFF','C9B3EE',{rd:.2,d:1}),T(7.03,4.0,5.2,.45,'🧑‍🏫 Disiapkan guru',19,{c:'5A3D9C',...H,...K}),T(7.03,4.47,5.3,2.36,daf(o.guru),17,{va:'a',lh:1.27,...K})],{catatan:o.catatan})};
/* model molekul: atom = lingkaran berlabel */
const AT={H:['FFFFFF','8A7BA8','3B2D52'],O:['F58A8A','D95F5F','3B2D52'],C:['6B6478','4A4458','FFFFFF'],N:['8FB8F0','5A8AD0','3B2D52']};
B.atom=(el,cx,cy,d,o)=>{const a=AT[el];return [Object.assign({k:'o',x:cx-d/2,y:cy-d/2,w:d,h:d,f:a[0],l:a[1],lw:2},o),B.t(cx-d/2,cy-d/2,d,d,el,Math.round(d*30),Object.assign({f:'H',b:1,c:a[2]},o))]};
const J=B.atom;
B.H2=(x,y,u,o)=>[].concat(J('H',x-u*.36,y,u*.8,o),J('H',x+u*.36,y,u*.8,o));
B.O2=(x,y,u,o)=>[].concat(J('O',x-u*.48,y,u*1.1,o),J('O',x+u*.48,y,u*1.1,o));
B.H2O=(x,y,u,o)=>[].concat(J('H',x-u*.62,y+u*.42,u*.8,o),J('H',x+u*.62,y+u*.42,u*.8,o),J('O',x,y,u*1.1,o));

/* ---------- pola slide yang sering dipakai (Bab 7 dan seterusnya) ---------- */
const HH={f:'H',b:1},KK={al:'k'},LS=['pink','peach','mint','biru','lilac'],FO=(x,y,w,h,n,o)=>Array.isArray(n)?B.foto(x,y,w,h,n[0],{...n[1],...o}):/^[a-z0-9-]+$/.test(n)?B.foto(x,y,w,h,n,o):B.t(x,y,w,h,n,Math.min(54,Math.round(h*36)),o);
const bawah=(nada,x,z,o)=>[B.r(.8,o&&o.y||5.95,11.7,o&&o.h||.85,N[nada].bg,null,o&&o.s?{s:o.s}:{}),B.t(1.1,o&&o.y||5.95,11.1,o&&o.h||.85,x,z||21,{...(Array.isArray(x)?{}:{b:1}),lh:1.25,...(o&&o.s?{s:o.s}:{})})];
B.kaki=bawah;
B.sampul=(nada,label,judul,fo,catatan,z)=>B.slide(nada,'Sampul','',[B.r(.95,1.25,3.3,.5,N[nada].bg,null,{rd:.25}),B.t(.95,1.25,3.3,.5,label,15,{f:'H',c:N[nada].k}),B.t(.95,2,6.3,2.5,judul,z||48,{lh:1.08,va:'a',...HH,...KK}),B.t(.95,4.55,6,.8,'IPA Kelas IX\nSMP Negeri 5 Tangerang',18,{c:'6C5F80',...KK}),FO(7.5,.9,5.05,2.75,fo[0]),FO(7.5,3.8,2.45,2.75,fo[1]),FO(10.1,3.8,2.45,2.75,fo[2])],{judul,catatan});
B.alur=(tag,tj,al,jp,catatan,judul)=>{const tot=jp*35;let gx=.8;return B.slide('mint',tag,judul||'Setelah pelajaran ini, kalian bisa …',[...tj.flatMap((x,i)=>{const n=N[['pink','biru','mint'][i]],y=1.9+i*1.05;return [B.r(.8,y,11.7,.88,n.m,n.l),{k:'o',x:1,y:y+.14,w:.6,h:.6,f:n.bg,l:n.l},B.t(1,y+.14,.6,.6,String(i+1),20,{c:n.k,...HH}),B.t(1.85,y,10.4,.88,x,23,{b:1,...KK})]}),B.t(.8,5.15,11.7,.4,'Alur '+jp+' JP ('+tot+' menit)',16,{f:'H',c:'1F6B4F',...KK}),...al.flatMap(([a,m],i)=>{const w=11.7*m/tot,n=N[LS[i%5]];const e=[B.r(gx,5.62,w-.06,.95,n.bg,n.l,{rd:.12}),B.t(gx+.02,5.66,w-.1,.87,[[a+'\n',{b:1}],m+' mnt'],w<.75?9:w<1?11:14,{c:n.k})];gx+=w;return e})],{catatan})};
/* kartu bergambar: item [gambar, judul, isi]; o.kolom, o.buka=1 isi muncul satu per satu, o.kaki=[teks], o.dua */
B.kartu=(nada,tag,judul,L,o={})=>{const k=o.kolom||Math.min(4,L.length),br=Math.ceil(L.length/k),g=.22,w=(11.7-g*(k-1))/k,H0=(o.kaki?3.85:4.95),h=(H0-(br-1)*.2)/br,fh=br>1?h*.48:h*(o.fh||.52);return B.slide(nada,tag,judul,[...L.flatMap(([f,a,b],i)=>{const n=N[(o.nada||LS)[i%(o.nada||LS).length]],x=.8+(i%k)*(w+g),y=1.88+Math.floor(i/k)*(h+.2),s=o.buka?{s:i+1}:{};const mendatar=br>1&&k<=3;if(mendatar){const fw=Math.min(1.5,w*.4);return [B.r(x,y,w,h,n.m,n.l),FO(x+.12,y+.14,fw,h-.28,f),B.t(x+fw+.24,y+.1,w-fw-.34,h*.4,a,o.zj||19,{c:n.k,lh:1.05,...HH,...KK}),B.t(x+fw+.24,y+h*.43,w-fw-.34,h*.55,b,o.z||16,{va:'a',lh:1.18,...KK,...s})]}
  return [B.r(x,y,w,h,n.m,n.l),FO(x+.12,y+.12,w-.24,fh-.12,f),B.t(x+.1,y+fh+.04,w-.2,.62,a,o.zj||20,{c:n.k,lh:1.02,...HH}),B.t(x+.16,y+fh+.68,w-.32,h-fh-.74,b,o.z||17,{va:'a',lh:1.2,...s})]}),...(o.kaki?bawah(nada,o.kaki,o.zk,o.buka||o.ks?{s:o.ks||L.length,y:5.92,h:.88}:{y:5.92,h:.88}):[])],{catatan:o.catatan,dua:o.dua})};
/* tabel: lebar relatif; o.buka = kolom mulai ke-n disembunyikan per baris */
B.tabel=(nada,tag,judul,head,rows,lb,o={})=>{const tot=lb.reduce((a,b)=>a+b),g=.1,W=11.7-g*(lb.length-1),ws=lb.map(q=>q/tot*W),xs=ws.map((_,i)=>.8+ws.slice(0,i).reduce((a,b)=>a+b,0)+g*i),bh=(o.kaki?3.2:4.2)/rows.length;return B.slide(nada,tag,judul,[...head.flatMap((a,i)=>[B.r(xs[i],1.85,ws[i],.65,N[nada].bg,N[nada].l,{rd:.12}),B.t(xs[i]+.05,1.85,ws[i]-.1,.65,a,o.zh||18,{c:N[nada].k,lh:1.05,...HH})]),...rows.flatMap((R,j)=>R.flatMap((x,i)=>{const y=2.6+j*bh;return [B.r(xs[i],y,ws[i],bh-.09,i?'FFFFFF':N[nada].m,N[nada].l,{rd:.12,lw:1.5}),B.t(xs[i]+.12,y,ws[i]-.24,bh-.09,x,o.z||18,{b:1,lh:1.12,...(i===0||!o.kiri?{}:KK),...(i===0?{c:N[nada].k}:{}),...(o.buka!=null&&i>=o.buka?{s:o.serentak?1:j+1}:{})})]})),...(o.kaki?bawah(nada,o.kaki,o.zk,{y:5.95,h:.85,...(o.buka!=null?{s:o.serentak?1:rows.length}:{})}):[])],{catatan:o.catatan,dua:o.dua})};
B.daftar=(nada,tag,judul,L,o={})=>{const tot=o.kaki?4.0:4.95,h=tot/L.length;return B.slide(nada,tag,judul,[...L.flatMap((x,i)=>{const n=N[LS[i%5]],y=1.88+i*h,[a,b]=Array.isArray(x)?x:[x];const w=b?(o.lebar||8.3):11.7;return [B.r(.8,y,w,h-.12,n.m,n.l,{rd:.16}),{k:'o',x:.97,y:y+(h-.12)/2-.28,w:.56,h:.56,f:n.bg,l:n.l},B.t(.97,y+(h-.12)/2-.28,.56,.56,o.huruf?'ABCDEFG'[i]:String(i+1),18,{c:n.k,...HH}),B.t(1.72,y,w-1.05,h-.12,a,o.z||20,{b:1,lh:1.14,...KK}),...(b?[B.r(.8+w+.15,y,11.55-w,h-.12,'FFFFFF',n.l,{rd:.16}),B.t(.9+w+.15,y,11.35-w,h-.12,b,o.z2||18,{c:n.k,b:1,lh:1.12,...(o.buka?{s:i+1}:{})})]:[])]}),...(o.kaki?bawah(nada,o.kaki,o.zk,{y:5.97,h:.85}):[])],{catatan:o.catatan,dua:o.dua})};
B.tanya=(nada,tag,judul,fo,soal,jawab,catatan)=>{const n=N[nada];return B.slide(nada,tag,judul,[FO(.8,1.9,5.1,4.9,fo),B.r(6.15,1.9,6.35,2.3,'FFFFFF',n.l),B.t(6.4,1.9,5.85,2.3,soal,24,{b:1,lh:1.25,...KK}),B.r(6.15,4.4,6.35,2.4,n.bg,null,{s:1}),B.t(6.4,4.4,5.85,2.4,jawab,20,{lh:1.28,s:1,...KK})],{dua:1,catatan})};
B.kerja=(tag,judul,L,menit,ket,kaki,catatan)=>B.slide('lilac',tag,judul,[...L.flatMap((x,i)=>{const h=4.0/L.length,y=1.9+i*h,n=N[LS[i%5]];return [B.r(.8,y,7.5,h-.1,n.m,n.l,{rd:.16}),{k:'o',x:.95,y:y+(h-.1)/2-.25,w:.5,h:.5,f:n.bg,l:n.l},B.t(.95,y+(h-.1)/2-.25,.5,.5,'ABCDEF'[i],17,{c:n.k,...HH}),B.t(1.65,y,6.5,h-.1,x,20,{b:1,lh:1.12,...KK})]}),B.r(8.6,1.9,3.9,3.9,N.lilac.m,N.lilac.l,{rd:.25}),B.t(8.6,2.05,3.9,1.2,'⏱️',56),B.t(8.6,3.3,3.9,.9,menit+' menit',38,{c:'5A3D9C',...HH}),B.t(8.8,4.25,3.5,1.4,ket,20,{b:1,va:'a'}),...bawah('lilac',kaki,21,{y:6.05,h:.8})],{catatan});
B.tiket=(tag,q,inti,catatan)=>B.slide('lilac',tag,'Tiket keluar',[...q.flatMap((x,i)=>{const n=N[['pink','biru','mint'][i]],px=.8+i*3.98;return [B.r(px,1.9,3.74,2.9,n.m,n.l),B.t(px+.25,2.05,1,.6,String(i+1),28,{c:n.k,...HH,...KK}),B.t(px+.25,2.7,3.28,1.95,x,21,{b:1,va:'a',lh:1.25,...KK})]}),B.r(.8,5.1,11.7,1.65,'E9DEFA','C9B3EE'),B.t(1.1,5.1,11.1,1.65,[['Inti pelajaran hari ini\n',{b:1,c:'5A3D9C'}],inti],20,{lh:1.35,...KK})],{catatan});
B.kilat=(tag,n,soal,opsi,jawab,bahas)=>({t:'kuis',baru:tag,judul:'Kuis kilat '+n,soal,opsi,jawab,bahas});
/* grafik batang: data [label, nilai, teks] */
B.batang=(nada,tag,judul,D,o={})=>{const n=N[nada],mx=o.maks||Math.max(...D.map(d=>d[1])),w=(o.lebar||11.7)/D.length,T0=o.kaki?3.0:3.7;return B.slide(nada,tag,judul,[{k:'r',x:.8,y:2.35+T0,w:o.lebar||11.7,h:.04,f:n.l,rd:0},...D.flatMap(([a,v,x,c],i)=>{const h=v/mx*T0,m=N[c||LS[i%5]],px=.8+i*w+w*.18;return [B.r(px,2.35+T0-h,w*.64,h,m.bg,m.l,{rd:.06}),B.t(px-w*.16,2.35+T0-h-.48,w*.96,.46,x||String(v),o.z||20,{c:m.k,...HH}),B.t(px-w*.16,2.42+T0,w*.96,.5,a,o.zl||17,{b:1,lh:1.02})]}),...(o.els||[]),...(o.kaki?bawah(nada,o.kaki,o.zk,{y:5.98,h:.85,...(o.ks?{s:o.ks}:{})}):[])],{catatan:o.catatan})};
})();

;(function(B){
/* Foto pengganti emoji yang jadi pita tipis: foto dibuat memenuhi bagian atas kartu, tulisan turun ke bawah.
   Emoji di kartu lain yang ukurannya sama ikut diberi kotak yang sama supaya sejajar. */
B.rapikan=dek=>(dek||[]).forEach(sl=>{if(sl.t!=='kanvas'||sl.rapi)return;sl.rapi=1;const E=sl.els;
  const C=E.filter(e=>e.k==='r'&&e.w>1&&e.w<7&&e.h>.9&&!e.d);
  const di=(e,c)=>e.x>=c.x-.02&&e.x+e.w<=c.x+c.w+.02&&e.y>=c.y-.02&&e.y+(e.h||0)<=c.y+c.h+.02;
  const kartu=e=>C.filter(c=>c!==e&&di(e,c)).sort((a,b)=>a.w*a.h-b.w*b.h)[0];
  const foto=E.filter(e=>e.k==='i'&&e.em&&e.w/e.h>1.6).map(e=>[e,kartu(e)]).filter(x=>x[1]);if(!foto.length)return;
  const uk=new Set(foto.map(([,c])=>c.w.toFixed(2)+'x'+c.h.toFixed(2)));
  const emo=E.filter(e=>e.k==='t'&&e.z>=26&&typeof e.t==='string'&&e.t.length<=4&&!/[A-Za-z0-9]/.test(e.t)).map(e=>[e,kartu(e)]).filter(x=>x[1]&&uk.has(x[1].w.toFixed(2)+'x'+x[1].h.toFixed(2)));
  const tambah=[];
  [...foto,...emo].forEach(([t,c])=>{
    const atas=c.y+.09,bawah=c.y+c.h-.08,sisi=c.x+.09,lebar=c.w-.18;
    const turun=E.filter(e=>e!==t&&e!==c&&di(e,c)&&e.y>=t.y+t.h-.1);
    const b0=turun.length?Math.min(...turun.map(e=>e.y)):bawah;
    const perlu=(bawah-b0)*.74;let ph=Math.min(lebar/1.5,c.h*.6,bawah-perlu-.06-atas);
    if(ph<=t.h+.08)return;
    const pb=atas+ph,k=turun.length?(bawah-(pb+.06))/(bawah-b0):1;
    turun.forEach(e=>{e.y=pb+.06+(e.y-b0)*k;if(e.h)e.h*=k;if(e.z&&k<.97)e.z=Math.max(12,Math.round(e.z*Math.max(k,.84)))});
    /* tanda nomor kecil di pojok tetap di atas foto */
    const no=E.filter(e=>e!==t&&di(e,c)&&e.y<t.y&&e.w<.7);
    if(t.k==='i')Object.assign(t,{x:sisi,y:atas,w:lebar,h:ph,rd:.12});
    else{tambah.push([t,{k:'r',x:sisi,y:atas,w:lebar,h:ph,f:'FFFFFF',l:'FFFFFF',rd:.12}]);Object.assign(t,{x:sisi,y:atas,w:lebar,h:ph,z:Math.min(60,Math.round(ph*34))})}
    no.forEach(o=>{const i=E.indexOf(o);E.splice(i,1);E.push(o)});
  });
  tambah.forEach(([t,r])=>E.splice(E.indexOf(t),0,r));
  /* nomor bulat ikut ke depan pasangan teksnya */
  const bulat=E.filter(o=>o.k==='o'&&o.w<.7);bulat.forEach(o=>{const g=E.filter(e=>e===o||e.k==='t'&&Math.abs(e.x-o.x)<.01&&Math.abs(e.y-o.y)<.01&&e.w===o.w);g.forEach(e=>{E.splice(E.indexOf(e),1);E.push(e)})});
});
})(window.BAHAN);
