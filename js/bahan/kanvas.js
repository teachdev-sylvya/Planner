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
    if(e.k==='i'){const f=B.fotoData[e.n];return '<img'+an+' alt="'+esc(f.j)+'" src="'+B.fotoUrl(e.n)+'" style="'+c+'object-fit:cover;object-position:'+(e.px==null?50:e.px)+'% '+(e.py==null?50:e.py)+'%;border-radius:'+(e.rd||0)*X+'cqw">'}
    if(e.k==='a')return '<div'+an+' style="'+c+'background:#'+e.c+';clip-path:polygon(0 30%,62% 30%,62% 0,100% 50%,62% 100%,62% 70%,0 70%)"></div>';
    if(e.k==='g')return '<div'+an+' style="'+c+'height:'+(e.lw||2)*PT+'cqw;background:#'+e.c+'"></div>';
    return '<div'+an+' style="'+c+(e.f?'background:#'+e.f+';':'')+(e.l?'border:'+(e.lw||2)*PT+'cqw '+(e.d?'dashed':'solid')+' #'+e.l+';':'')+'border-radius:'+(e.k==='o'?'50%':(e.rd||0)*X+'cqw')+'"></div>'}).join('')+'</div>'};
B.pptx=function(pres,sl){
  const buat=st=>{const s=pres.addSlide();s.background={color:sl.bg};
    sl.els.forEach(e=>{if((e.s||0)>st)return;const p={x:e.x,y:e.y,w:e.w,h:e.h||0};
      if(e.k==='t'){const R=[];runs(e.t).forEach(r=>r.t.split('\n').forEach((ln,i)=>{if(i&&R.length)R[R.length-1].options.breakLine=true;pecah(ln).forEach(q=>R.push({text:q.t,options:{subscript:q.sub===1||undefined,superscript:q.sub===2||undefined,color:r.o.c||e.c||'3B2D52',bold:!!(r.o.b||e.b)}}))}));
        s.addText(R,Object.assign(p,{fontFace:e.f==='H'?'Fredoka':'Nunito',fontSize:e.z,align:({k:'left',r:'right'})[e.al]||'center',valign:({a:'top',b:'bottom'})[e.va]||'middle',margin:0,fit:'shrink'}))}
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
  sl.els=sl.els.map(e=>{let n=e.k==='t'&&typeof e.t==='string'&&m[e.t],q={};if(Array.isArray(n)){q=n[1];n=n[0]}return n&&B.fotoData[n]&&e.z>=26?Object.assign({k:'i',x:e.x+.08,y:e.y+.04,w:e.w-.16,h:e.h-.06,n,rd:.12},q,e.s?{s:e.s}:{}):e});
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
})();
