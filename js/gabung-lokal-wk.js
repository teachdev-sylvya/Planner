/* Sistem Kurikulum: gabungkan data yang pernah diisi dalam "mode lokal"
   (halaman dibuka langsung, di luar Planner) ke penyimpanan Planner.
   Hanya berjalan saat dibuka di dalam Planner dan semua data sudah termuat.
   Data lokal tidak dihapus: disimpan sebagai cadangan dengan nama lain. */
(function () {
  if (!window.__inPlanner) return;
  const KEY = (typeof LSKEY !== "undefined" ? LSKEY : "wakasek-kurikulum-v1");
  let lokal = null;
  try { lokal = JSON.parse(localStorage.getItem(KEY) || "null"); } catch (e) { lokal = null; }
  if (!lokal || !lokal.data) return;
  try { if (sessionStorage.getItem(KEY + "-tunda")) return; } catch (e) {}

  const siap = () => S.mode === "db" && S.loaded && S.loaded.size >= COLS.length + 1;
  let n = 0;
  const t = setInterval(() => {
    if (++n > 120) { clearInterval(t); return; }      // menyerah setelah ±2 menit
    if (!siap()) return;
    clearInterval(t); periksa();
  }, 1000);

  const NAMA = { siswa: "siswa", guru: "guru", tendik: "tendik", kelas: "kelas", mapel: "mapel", tugas: "pembagian tugas", jadwal: "jadwal", nilai: "nilai", supervisi: "supervisi", perangkat: "perangkat ajar", agenda: "agenda", sk: "SK", surat: "surat" };

  function periksa() {
    const calon = [];
    COLS.forEach(c => {
      Object.values((lokal.data || {})[c] || {}).forEach(r => {
        if (!r || !r.id) return;
        const cur = S.data[c][r.id];
        if (!cur || (+r.diubah || 0) > (+cur.diubah || 0)) calon.push({ c, r, lama: cur ? JSON.parse(JSON.stringify(cur)) : null });
      });
    });
    if (!calon.length) { simpanCadangan(); return; }
    const per = {}; calon.forEach(x => per[x.c] = (per[x.c] || 0) + 1);
    openModal(`<h2>Gabungkan data dari mode lokal?</h2>
      <p>Di perangkat ini ada <b>${calon.length} data Sistem Kurikulum</b> yang pernah diisi saat halaman dibuka langsung (di luar Planner), sehingga belum masuk ke Planner.</p>
      <p class="small muted">${Object.entries(per).map(([c, k]) => `${esc(NAMA[c] || c)}: ${k}`).join(" · ")}</p>
      <p class="small muted">Data yang lebih baru dari perangkat ini akan dipakai. Data di Planner yang lebih baru tidak ditimpa. Setelah digabung, Planner menyinkronkannya ke semua perangkat.</p>
      <div class="mfoot"><button class="btn" id="glNanti">Nanti saja</button><button class="btn p" id="glGo">Gabungkan</button></div>`);
    document.getElementById("glNanti").onclick = () => { try { sessionStorage.setItem(KEY + "-tunda", "1"); } catch (e) {} closeModal(); };
    document.getElementById("glGo").onclick = async () => {
      closeModal();
      for (const x of calon) { try { await put(x.c, JSON.parse(JSON.stringify(x.r)), { silent: true }); } catch (e) {} }
      simpanCadangan();
      if (typeof scheduleRender === "function") scheduleRender();
      tampilUrungkan(calon);
    };
  }

  function simpanCadangan() {
    try {
      localStorage.setItem(KEY + "-cadangan-mode-lokal", localStorage.getItem(KEY));
      localStorage.removeItem(KEY);
    } catch (e) {}
  }

  function tampilUrungkan(calon) {
    const box = document.createElement("div");
    box.style.cssText = "position:fixed;left:50%;bottom:22px;transform:translateX(-50%);z-index:9999;background:#2d2550;color:#fff;padding:12px 16px;border-radius:14px;display:flex;gap:12px;align-items:center;box-shadow:0 10px 30px -10px rgba(0,0,0,.4);font-size:14px";
    box.innerHTML = `<span>✓ ${calon.length} data digabungkan ke Planner</span><button style="border:none;background:#f7c948;color:#2d2550;font-weight:700;border-radius:999px;padding:5px 12px;cursor:pointer">Urungkan</button>`;
    document.body.appendChild(box);
    const tm = setTimeout(() => box.remove(), 15000);
    box.querySelector("button").onclick = async () => {
      clearTimeout(tm); box.remove();
      for (const x of calon) {
        try { if (x.lama) await put(x.c, x.lama, { silent: true }); else del(x.c, x.r.id); } catch (e) {}
      }
      try { const cad = localStorage.getItem(KEY + "-cadangan-mode-lokal"); if (cad) localStorage.setItem(KEY, cad); sessionStorage.setItem(KEY + "-tunda", "1"); } catch (e) {}
      if (typeof scheduleRender === "function") scheduleRender();
      toast("Penggabungan dibatalkan");
    };
  }
})();
