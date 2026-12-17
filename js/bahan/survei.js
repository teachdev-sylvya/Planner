/* Teacher Dev — Hitung Cepat Survei.
   Pertanyaan: BAHAN.survei[pid]={judul,q:[{t,o:[…]}]}. Data: app/survei → {[pid]:{[kelas]:['ABC','A-C',…]}} (satu teks = satu kertas, '-' = kosong).
   Dibuka dari tombol apa pun yang punya data-survei="pid". */
(function(){
const B=window.BAHAN=window.BAHAN||{deck:{}};B.survei=B.survei||{};
const X=()=>window.TDX,esc=s=>String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
const D=p=>X().D(p),K=k=>X().K(k),clone=o=>JSON.parse(JSON.stringify(o)),toast=m=>X().toast(m),kelasList=()=>X().kelasList(),curKelas=()=>X().curKelas();
const H='ABCDEFG',W=[['#E9DEFA','#8A6BCB','#4D3389'],['#DCEDF8','#4F93C4','#1D5F8C'],['#D6F2E7','#4FAE8A','#1F6B4F']];
const css=`#hcs{position:fixed;inset:0;z-index:9999;background:#F4EFFC;color:#3B2D52;font-family:'Nunito',sans-serif;display:flex;flex-direction:column;overflow:hidden;text-align:left}
#hcs *{box-sizing:border-box}#hcs button{font:inherit;color:inherit;cursor:pointer}#hcs button:focus-visible{outline:3px solid #5A3D9C;outline-offset:2px}
#hcs .h1,#hcs h2{font-family:'Fredoka',sans-serif;font-weight:600}
#hcs header{display:flex;align-items:center;gap:8px 14px;flex-wrap:wrap;padding:12px 20px;background:#fff;border-bottom:2px dashed #D8C8F3}
#hcs .h1{font-size:21px;margin-right:auto}
#hcs .pil,#hcs .tab,#hcs .aksi{border:2px solid #D8C8F3;background:#fff;border-radius:99px;padding:7px 15px;font-weight:800;min-height:42px}
#hcs .pil.on,#hcs .tab.on{background:#5A3D9C;border-color:#5A3D9C;color:#fff}
#hcs .aksi:disabled{opacity:.45;cursor:default}
#hcs nav{display:flex;gap:8px;padding:12px 20px 0;flex-wrap:wrap}
#hcs main{flex:1;overflow:auto;padding:14px 20px 20px}
#hcs .ket{display:flex;align-items:baseline;gap:6px 14px;flex-wrap:wrap;margin:0 0 10px}#hcs .ket b{font-family:'Fredoka',sans-serif;font-size:27px;font-weight:600}
#hcs .warn{color:#A83458;font-weight:800}
#hcs .so{background:#fff;border:2px solid #E3D8F5;border-radius:18px;padding:11px 14px 13px;margin-bottom:10px}
#hcs .so.kini{border-color:#8A6BCB;box-shadow:0 0 0 3px #E0D2F8}
#hcs h2{font-size:18px;margin:0 0 8px}
#hcs .op{display:grid;grid-template-columns:repeat(auto-fit,minmax(168px,1fr));gap:8px}
#hcs .op button{display:flex;align-items:center;gap:10px;text-align:left;border:2px solid #E3D8F5;background:#FCFAFF;border-radius:13px;padding:8px 11px;font-weight:700;font-size:16.5px;min-height:54px;line-height:1.15}
#hcs .op button i{font-style:normal;font-family:'Fredoka',sans-serif;font-weight:600;font-size:18px;width:32px;height:32px;border-radius:50%;background:#E9DEFA;display:grid;place-items:center;flex:none}
#hcs .op button.on{background:#5A3D9C;border-color:#5A3D9C;color:#fff}#hcs .op button.on i{background:#fff;color:#5A3D9C}
#hcs .op .ks{border-style:dashed;color:#6B5C85}
#hcs .kt{display:flex;flex-wrap:wrap;gap:6px;margin-top:8px}#hcs .kt button{border:2px solid #E3D8F5;background:#fff;border-radius:10px;padding:5px 10px;font-weight:700;font-size:14.5px;min-height:38px}#hcs .kt button.on{border-color:#5A3D9C;background:#E9DEFA}
#hcs .kol{display:grid;grid-template-columns:repeat(auto-fit,minmax(320px,1fr));gap:14px;align-items:start}
#hcs table{border-collapse:collapse;width:100%}#hcs td,#hcs th{padding:9px 6px;border-top:1.5px solid #EDE5F9;font-size:18px;text-align:left;vertical-align:middle}#hcs th{border-top:0;background:none;font-size:15px;color:#6B5C85}#hcs th:not(.nm){text-align:left}#hcs .nm{text-align:right;font-weight:800;font-variant-numeric:tabular-nums;white-space:nowrap}
#hcs tr.tt td{font-weight:800;border-top:2.5px solid #C9B3EE}
#hcs .tr{display:inline-flex;flex-wrap:wrap;gap:5px 11px}#hcs .tr svg{height:23px;display:block}
#hcs .gr{display:grid;grid-template-columns:minmax(0,1.75fr) minmax(280px,1fr);gap:16px;align-items:start}#hcs .gr svg{width:100%;height:auto;display:block}
#hcs .kosong{text-align:center;padding:50px 10px;font-size:19px;font-weight:700;color:#6B5C85}
#hcs .kaki{display:flex;gap:10px;flex-wrap:wrap;margin-top:14px;align-items:center}
@media(max-width:760px){#hcs header,#hcs nav,#hcs main{padding-left:12px;padding-right:12px}#hcs .gr{grid-template-columns:minmax(0,1fr)}#hcs .op{grid-template-columns:1fr 1fr}#hcs .op button{font-size:15px;padding:7px 8px}#hcs .kol{grid-template-columns:minmax(0,1fr)}#hcs .tab{padding:6px 11px;font-size:14px}#hcs .h1{width:100%}#hcs .kbd{display:none}}`;
let V=null;
const all=()=>D('app/survei')||{},data=()=>((all()[V.pid]||{})[V.k]||[]);
function tulis(L){const a=clone(all());(a[V.pid]=a[V.pid]||{})[V.k]=L;const h=X().Hist,m=h.muted;h.muted=true;X().put('app/survei',a);h.muted=m}
function ubah(L){const u=V.undo[V.k]=V.undo[V.k]||[];u.push(data().slice());if(u.length>200)u.shift();tulis(L)}
const hitung=i=>{const q=V.s.q[i],L=data(),o=q.o.map((t,j)=>({h:H[j],t,n:L.filter(x=>x[i]===H[j]).length})),k=L.filter(x=>x[i]==='-').length;if(k)o.push({h:'–',t:'Kosong',n:k});return {o,n:L.length}};
const pr=(n,t)=>(t?n/t*100:0).toLocaleString('id-ID',{maximumFractionDigits:1})+'%';
const turus=n=>{let h='';for(let a=n;a>0;a-=5){const c=Math.min(a,5),w=c===5?36:c*8;h+='<svg viewBox="0 0 '+w+' 24" width="'+w*23/24+'" aria-hidden="true"><path d="'+Array.from({length:Math.min(c,4)},(_,i)=>'M'+((c===5?6:3)+i*8)+' 2v20').join('')+(c===5?'M1 19L35 5':'')+'" stroke="#3B2D52" stroke-width="2.6" stroke-linecap="round" fill="none"/></svg>'}return '<span class="tr">'+h+'</span>'};
function grafik(i){const r=hitung(i),c=W[i%3],mx=Math.max(1,...r.o.map(x=>x.n)),st=mx<=5?1:mx<=12?2:mx<=30?5:10,top=Math.ceil(mx/st)*st,X0=62,Y0=372,HH=312,bw=(800-X0-10)/r.o.length;let h='';
  for(let v=0;v<=top;v+=st){const y=Y0-v/top*HH;h+='<line x1="'+X0+'" x2="790" y1="'+y+'" y2="'+y+'" stroke="'+(v?'#E6DDF5':'#3B2D52')+'" stroke-width="'+(v?1.5:2.5)+'"/><text x="'+(X0-9)+'" y="'+(y+6)+'" text-anchor="end" font-size="17">'+v+'</text>'}
  r.o.forEach((x,j)=>{const b=x.n/top*HH,m=X0+(j+.5)*bw;h+='<rect x="'+(m-bw*.31)+'" y="'+(Y0-b)+'" width="'+bw*.62+'" height="'+b+'" fill="'+c[1]+'" rx="4"/><text x="'+m+'" y="'+(Y0-b-9)+'" text-anchor="middle" font-size="21" font-weight="800">'+x.n+'</text>';
    const L=[''];x.t.split(' ').forEach(w=>{if((L[L.length-1]+' '+w).length>Math.max(10,bw/10))L.push(w);else L[L.length-1]=(L[L.length-1]+' '+w).trim()});L.filter(Boolean).forEach((w,q)=>{h+='<text x="'+m+'" y="'+(Y0+25+q*20)+'" text-anchor="middle" font-size="17" font-weight="700">'+esc(w)+'</text>'})});
  return '<svg viewBox="0 0 800 452" role="img" aria-label="Diagram batang '+esc(V.s.q[i].t)+'" font-family="Nunito,sans-serif" fill="#3B2D52"><text transform="translate(18 '+(Y0-HH/2)+') rotate(-90)" text-anchor="middle" font-size="17" font-weight="700">Jumlah siswa</text>'+h+'</svg>'}
function gambar(){if(!V)return;const el=V.el,L=data(),ns=(K(V.k).siswa||[]).length,sc=el.querySelector('main'),y=sc?sc.scrollTop:0;let m='';
  if(V.tab===0){const ed=V.edit!=null,kini=V.isi.findIndex(x=>!x),no=ed?V.edit+1:L.length+1;
    m='<div class="ket"><b aria-live="polite">'+(ed?'Mengubah kertas ke-':'Kertas ke-')+no+'</b><span>'+L.length+' kertas sudah masuk'+(ns?' dari '+ns+' siswa':'')+'</span>'+(ns&&L.length>ns?'<span class="warn">Kertasnya lebih banyak daripada jumlah siswa. Periksa lagi.</span>':'')+'<span class="kbd">Ketik hurufnya di keyboard: A, B, C … · spasi = kosong</span></div>'+
    V.s.q.map((q,i)=>'<section class="so'+(i===kini?' kini':'')+'"><h2>'+(i+1)+'. '+esc(q.t)+'</h2><div class="op">'+q.o.map((t,j)=>'<button data-i="'+i+'" data-v="'+H[j]+'" aria-pressed="'+(V.isi[i]===H[j])+'" class="'+(V.isi[i]===H[j]?'on':'')+'"><i>'+H[j]+'</i>'+esc(t)+'</button>').join('')+'<button class="ks'+(V.isi[i]==='-'?' on':'')+'" data-i="'+i+'" data-v="-">Tidak diisi</button></div></section>').join('')+
    (ed?'<div class="kaki"><button class="aksi" data-x="batal">Batal mengubah</button><button class="aksi" data-x="hapus1">🗑️ Hapus kertas ini</button></div>':'')+
    (L.length?'<div class="ket" style="margin:14px 0 0"><span>Salah masuk? Ketuk kertasnya untuk mengubah.</span></div><div class="kt">'+L.map((x,i)=>'<button data-e="'+i+'" class="'+(V.edit===i?'on':'')+'">'+(i+1)+' · '+x.split('').join(' ').replace(/-/g,'–')+'</button>').reverse().join('')+'</div>':'')}
  else if(!L.length)m='<div class="kosong">Belum ada jawaban kelas '+esc(V.k)+'.<br>Masukkan dulu di langkah 1.</div>';
  else if(V.tab===1)m='<div class="ket"><b>Kelas '+esc(V.k)+': '+L.length+' siswa mengisi</b><span>Salin jumlahnya ke LKPD bagian B, lalu hitung persentasenya.</span></div><div class="kol">'+V.s.q.map((q,i)=>'<section class="so"><h2>'+(i+1)+'. '+esc(q.t)+'</h2><table><tr><th>Jawaban</th><th>Turus</th><th class="nm">Jumlah</th></tr>'+hitung(i).o.map(x=>'<tr><td>'+x.h+'. '+esc(x.t)+'</td><td>'+turus(x.n)+'</td><td class="nm">'+x.n+'</td></tr>').join('')+'<tr class="tt"><td colspan="2">Jumlah</td><td class="nm">'+L.length+'</td></tr></table></section>').join('')+'</div>';
  else{const r=hitung(V.gq);m='<div class="ket" role="group" aria-label="Pilih pertanyaan">'+V.s.q.map((q,i)=>'<button class="pil'+(i===V.gq?' on':'')+'" data-g="'+i+'">'+(i+1)+'. '+esc(q.t)+'</button>').join('')+'</div><div class="gr"><section class="so"><h2>'+esc(V.s.q[V.gq].t)+' · kelas '+esc(V.k)+'</h2>'+grafik(V.gq)+'</section><section class="so"><h2>Cocokkan dengan LKPD-mu</h2><table><tr><th>Jawaban</th><th class="nm">Jumlah</th><th class="nm">Persentase</th></tr>'+r.o.map(x=>'<tr><td>'+x.h+'. '+esc(x.t)+'</td><td class="nm">'+x.n+'</td><td class="nm">'+pr(x.n,r.n)+'</td></tr>').join('')+'<tr class="tt"><td>Jumlah</td><td class="nm">'+r.n+'</td><td class="nm">100%</td></tr></table><p style="margin:10px 0 0;font-size:15px">Dibulatkan satu angka di belakang koma, jadi boleh selisih sedikit.</p></section></div>'}
  if(L.length&&V.tab===0&&V.edit==null)m+='<div class="kaki">'+(V.yakin?'<b>Hapus semua '+L.length+' kertas kelas '+esc(V.k)+'?</b><button class="aksi" data-x="hapus2" style="background:#A83458;border-color:#A83458;color:#fff">Ya, hapus</button><button class="aksi" data-x="tidak">Batal</button>':'<button class="aksi" data-x="hapus">🗑️ Kosongkan data kelas '+esc(V.k)+'</button>')+'</div>';
  el.innerHTML='<header><span class="h1">📊 Hitung Cepat Survei</span>'+kelasList().map(k=>'<button class="pil'+(k===V.k?' on':'')+'" data-k="'+esc(k)+'">'+esc(k)+'</button>').join('')+'<button class="aksi" data-x="undo"'+((V.undo[V.k]||[]).length||V.isi.some(Boolean)?'':' disabled')+'>↩️ Urungkan</button><button class="aksi" data-x="tutup">✕ Tutup</button></header><nav>'+['1 · Masukkan jawaban','2 · Jumlah (turus)','3 · Grafik dan persen'].map((t,i)=>'<button class="tab'+(i===V.tab?' on':'')+'" data-t="'+i+'">'+t+'</button>').join('')+'</nav><main>'+m+'</main>';
  el.querySelector('main').scrollTop=V.atas?0:y;V.atas=false}
const bersih=()=>{V.isi=V.s.q.map(()=>'');V.edit=null;V.yakin=false};
function jawab(i,v){V.yakin=false;V.isi[i]=v;if(V.isi.every(Boolean)){const L=data().slice(),x=V.isi.join('');if(V.edit!=null)L[V.edit]=x;else L.push(x);ubah(L);bersih();V.atas=true}gambar()}
function undo(){if(V.edit==null&&V.isi.some(Boolean)){let i=V.isi.length-1;while(!V.isi[i])i--;V.isi[i]=''}else{const u=V.undo[V.k]||[];bersih();if(u.length)tulis(u.pop())}gambar()}
function tutup(){if(V){V.el.remove();V=null}}
B.bukaSurvei=function(pid){const s=B.survei[pid];if(!s)return;if(X().arsip()){toast('Mode arsip hanya untuk dilihat.');return}
  if(!document.getElementById('hcsCss')){const c=document.createElement('style');c.id='hcsCss';c.textContent=css;document.head.appendChild(c)}
  const k=curKelas();if(!k){toast('Tambahkan kelas dulu di Pengaturan');return}
  tutup();const el=document.createElement('div');el.id='hcs';el.setAttribute('role','dialog');el.setAttribute('aria-label','Hitung Cepat Survei');
  V={el,pid,s,k,tab:0,gq:0,undo:{},isi:[],edit:null,yakin:false};bersih();(document.fullscreenElement||document.body).appendChild(el);gambar();
  ['touchstart','touchend'].forEach(t=>el.addEventListener(t,e=>e.stopPropagation(),{passive:true}));
  el.addEventListener('click',e=>{e.stopPropagation();const b=e.target.closest('button');if(!b||b.disabled)return;const d=b.dataset;
    if(d.v)return jawab(+d.i,d.v);
    if(d.k){V.k=d.k;bersih()}else if(d.t){V.tab=+d.t;V.yakin=false;V.atas=true}else if(d.g)V.gq=+d.g;
    else if(d.e){V.edit=+d.e;V.isi=data()[V.edit].split('');V.atas=true;V.yakin=false;/* ketuk satu jawaban untuk menggantinya */}
    else if(d.x==='tutup')return tutup();else if(d.x==='undo')return undo();else if(d.x==='batal')bersih();
    else if(d.x==='hapus')V.yakin=true;else if(d.x==='tidak')V.yakin=false;
    else if(d.x==='hapus1'){const L=data().slice();L.splice(V.edit,1);ubah(L);bersih()}
    else if(d.x==='hapus2'){ubah([]);bersih()}
    gambar()})};
window.addEventListener('keydown',e=>{if(!V)return;e.stopImmediatePropagation();
  if(e.ctrlKey||e.metaKey){if(e.key.toLowerCase()==='z'){e.preventDefault();undo()}return}
  if(e.altKey)return;
  if(e.key==='Escape'){e.preventDefault();return tutup()}
  if(V.tab!==0||V.edit!=null)return;
  if(e.key==='Backspace'){e.preventDefault();return undo()}
  const i=V.isi.findIndex(x=>!x);if(i<0)return;
  if(e.key===' '){e.preventDefault();if(!e.repeat)jawab(i,'-');return}
  const c=e.key.toUpperCase();if(!e.repeat&&c.length===1&&H.includes(c)&&H.indexOf(c)<V.s.q[i].o.length){e.preventDefault();jawab(i,c)}},true);
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('[data-survei]');if(b){e.preventDefault();e.stopPropagation();B.bukaSurvei(b.dataset.survei)}},true);
})();
