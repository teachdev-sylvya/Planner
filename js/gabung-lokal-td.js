/* Teacher Dev: gabungkan data yang pernah diisi dalam "mode perangkat"
   (halaman dibuka langsung, di luar Planner) ke penyimpanan Planner.
   - Data yang belum ada di Planner ditambahkan.
   - Data yang sudah ada di Planner TIDAK ditimpa; salinan lokalnya disimpan sebagai cadangan.
   Bisa diurungkan. */
(function () {
  if (!window.__inPlanner) return;
  const PFX = "teacherdev:";
  let keys = [];
  try { keys = Object.keys(localStorage).filter(k => k.startsWith(PFX)); } catch (e) { keys = []; }
  if (!keys.length) return;
  try { if (sessionStorage.getItem("td-gabung-tunda")) return; } catch (e) {}

  let n = 0;
  const t = setInterval(() => {
    if (++n > 120) { clearInterval(t); return; }
    if (!(Store.mode === "db" && Store.loadedApp && Store.loadedKelas)) return;
    clearInterval(t); periksa();
  }, 1000);

  const baca = k => { try { return JSON.parse(localStorage.getItem(k)); } catch (e) { return null; } };
  const sama = (a, b) => JSON.stringify(a) === JSON.stringify(b);

  function cadangkan() {
    try {
      const all = {}; keys.forEach(k => all[k.slice(PFX.length)] = baca(k));
      localStorage.setItem("teacherdev-cadangan-mode-lokal", JSON.stringify({ waktu: Date.now(), data: all }));
      keys.forEach(k => localStorage.removeItem(k));
    } catch (e) {}
  }

  function periksa() {
    const baru = [], beda = [];
    keys.forEach(k => {
      const path = k.slice(PFX.length), v = baca(k);
      if (v == null || /^(tdui|ui)/.test(path)) return;
      const cur = Store.data[path];
      if (cur == null) baru.push({ path, v });
      else if (!sama(cur, v)) beda.push(path);
    });
    if (!baru.length) { cadangkan(); if (beda.length) info(beda.length); return; }

    const ov = document.createElement("div");
    ov.style.cssText = "position:fixed;inset:0;z-index:9999;background:rgba(30,40,60,.45);display:flex;align-items:center;justify-content:center;padding:16px";
    ov.innerHTML = `<div style="background:#fff;border-radius:16px;max-width:440px;width:100%;padding:20px;font:15px/1.5 Nunito,system-ui,sans-serif;color:#22324a;box-shadow:0 20px 50px -15px rgba(0,0,0,.5)">
      <h3 style="margin:0 0 8px">Gabungkan data dari mode perangkat?</h3>
      <p style="margin:0 0 8px">Di perangkat ini ada <b>${baru.length} data Teacher Dev</b> yang pernah diisi saat halaman dibuka langsung (di luar Planner), dan belum ada di Planner.</p>
      ${beda.length ? `<p style="margin:0 0 8px;font-size:13px;color:#5b6b82">${beda.length} data lain sudah ada di Planner dengan isi berbeda. Versi Planner tetap dipakai; salinan dari perangkat ini disimpan sebagai cadangan.</p>` : ""}
      <div style="display:flex;justify-content:flex-end;gap:8px;margin-top:14px">
        <button id="tgN" style="border:1px solid #cfd8e3;background:#fff;border-radius:10px;padding:8px 14px;cursor:pointer">Nanti saja</button>
        <button id="tgY" style="border:none;background:#2a9d8f;color:#fff;border-radius:10px;padding:8px 14px;font-weight:700;cursor:pointer">Gabungkan</button>
      </div></div>`;
    document.body.appendChild(ov);
    ov.querySelector("#tgN").onclick = () => { try { sessionStorage.setItem("td-gabung-tunda", "1"); } catch (e) {} ov.remove(); };
    ov.querySelector("#tgY").onclick = () => {
      ov.remove();
      baru.forEach(x => { try { put(x.path, x.v); } catch (e) {} });
      cadangkan();
      try { render(); } catch (e) {}
      urungkan(baru);
    };
  }

  function info(k) { try { toast(k + " data lama dari mode perangkat disimpan sebagai cadangan; data Planner tetap dipakai."); } catch (e) {} }

  function urungkan(baru) {
    const box = document.createElement("div");
    box.style.cssText = "position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:9999;background:#22324a;color:#fff;padding:12px 16px;border-radius:14px;display:flex;gap:12px;align-items:center;font:14px Nunito,system-ui,sans-serif;box-shadow:0 10px 30px -10px rgba(0,0,0,.4)";
    box.innerHTML = `<span>✓ ${baru.length} data digabungkan ke Planner</span><button style="border:none;background:#f7c948;color:#22324a;font-weight:700;border-radius:999px;padding:5px 12px;cursor:pointer">Urungkan</button>`;
    document.body.appendChild(box);
    const tm = setTimeout(() => box.remove(), 15000);
    box.querySelector("button").onclick = () => {
      clearTimeout(tm); box.remove();
      baru.forEach(x => {
        try { delete Store.data[x.path]; if (Store.mode === "db") Store.db.doc(x.path).delete().catch(() => {}); } catch (e) {}
        try { localStorage.setItem(PFX + x.path, JSON.stringify(x.v)); } catch (e) {}
      });
      try { sessionStorage.setItem("td-gabung-tunda", "1"); render(); toast("Penggabungan dibatalkan"); } catch (e) {}
    };
  }
})();
