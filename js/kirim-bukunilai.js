/* =====================================================================
   Kirim data Planner (Sistem Wakasek) -> Buku Nilai Guru
   Arah satu jalur: guru, siswa, kelas & wali, pembagian tugas, jadwal.
   - PIN guru yang sudah ada di Buku Nilai tetap (guru dicocokkan lewat nama).
   - ID siswa = 's' + NISN/NIS, sama dengan impor Excel Buku Nilai,
     sehingga nilai yang sudah diisi guru tetap tersambung.
   - Nilai, agenda, catatan kasus, dan isian wali kelas tidak disentuh.
   ===================================================================== */
(function () {
  const BN_URL = "https://script.google.com/macros/s/AKfycbxEP3_IxhGSvoLRRalwxd06FKxt6ilSly6Xc1ey0xB58wQmDnbUwfnXQ6dVGkS1Z1ZA/exec";
  const BN_LINK = "https://teachdev-sylvya.github.io/BukuNilai/";
  const LSK = "pdv-kirim-bukunilai";

  /* ---------- penyamaan format, disalin dari Buku Nilai (core.js/admin.js) ---------- */
  const uniq = a => [...new Set(a)];
  const normH = s => String(s || "").toLowerCase().replace(/[^a-z0-9]+/g, " ").trim();
  function normKelas(k) { if (k == null) return ""; let s = String(k).toUpperCase().replace(/KELAS|KLS/g, "").trim(); const m = s.match(/^(IX|VIII|VII|7|8|9)\s*[-./\s]?\s*([A-Z])?(?![A-Z])/); if (!m) return s.replace(/\s+/g, ""); return ({ VII: 7, VIII: 8, IX: 9 }[m[1]] || +m[1]) + (m[2] || ""); }
  function normJK(v) { const s = String(v ?? "").trim().toUpperCase(); if (/^(L|LK|LAKI)/.test(s)) return "L"; if (/^(P|PR|PEREMPUAN|W)/.test(s)) return "P"; return ""; }
  function normAgama(v) { const s = String(v ?? "").toLowerCase(); if (/islam/.test(s)) return "Islam"; if (/katolik|khatolik/.test(s)) return "Katolik"; if (/kristen|protestan/.test(s)) return "Kristen"; if (/hindu/.test(s)) return "Hindu"; if (/buddha|budha/.test(s)) return "Buddha"; if (/kong ?hu ?cu/.test(s)) return "Konghucu"; return s ? String(v).trim() : ""; }
  function canonMapel(m) { const s = normH(m); if (/informatika|^tik\b|^inf\b/.test(s)) return "TIK"; if (/^pai\b|agama islam/.test(s)) return "PAI"; if (/pancasila|ppkn|^pkn|^pp\b/.test(s)) return "Pendidikan Pancasila"; if (/b(ahasa|hs)?\.? ?indonesia|^bin\b|^b\.? ?indo/.test(s)) return "Bahasa Indonesia"; if (/inggris|^big\b|^b\.? ?ing/.test(s)) return "Bahasa Inggris"; if (/matematika|^mtk|^mat\b/.test(s)) return "Matematika"; if (/^ipa\b|ilmu pengetahuan alam/.test(s)) return "IPA"; if (/^ips\b|ilmu pengetahuan sosial/.test(s)) return "IPS"; if (/pjok|penjas|jasmani/.test(s)) return "PJOK"; if (/seni|sbd|senbud/.test(s)) return "Seni Budaya"; if (/prakarya/.test(s)) return "Prakarya"; if (/sunda|daerah|mulok/.test(s)) return "Bahasa Sunda"; return String(m).trim(); }
  const normNama = s => String(s || "").trim().toLowerCase().replace(/\s+/g, " ");
  // nama tanpa gelar, untuk mencocokkan "Dra. Siti Aminah, M.Pd." dengan "Siti Aminah"
  const intiNama = s => normNama(String(s || "").split(",")[0])
    .replace(/\b(dr|drs|dra|ir|h|hj|prof|ust|ustadz|ustadzah)\.?\s+/g, "")
    .replace(/[^a-z ]/g, "").replace(/\s+/g, " ").trim();

  /* ---------- server Buku Nilai ---------- */
  let AUTH = { user: "Wakasek Kurikulum", pin: "" };
  async function bn(action, body) {
    const r = await fetch(BN_URL, { method: "POST", headers: { "Content-Type": "text/plain;charset=utf-8" }, redirect: "follow",
      body: JSON.stringify(Object.assign({ action, user: AUTH.user, pin: AUTH.pin }, body || {})) });
    if (!r.ok) throw new Error("Server Buku Nilai menjawab " + r.status);
    const j = await r.json();
    if (!j.ok) throw new Error(j.error || "Gagal");
    return j;
  }
  const hidup = (rows) => (rows || []).filter(r => String(r.hapus || "") !== "1");

  /* ---------- sumber pembagian tugas & jadwal ----------
     Saat sebuah cadangan (skenario) sedang dibuka, S.data.tugas/jadwal berisi cadangan itu,
     sedangkan data utama tersimpan di skenario "sk_utama". */
  let SUMBER = "utama";
  const UTAMA = "sk_utama";
  const skAktif = () => (S.cfg && S.cfg.skAktif) || UTAMA;
  const namaSkn = id => id === UTAMA ? "Data utama (semester berjalan)" : ((get("skenario", id) || {}).nama || "Cadangan");
  function sumber() {
    if (SUMBER === "utama" && skAktif() !== UTAMA) {
      const u = get("skenario", UTAMA);
      if (u && u.tugas) return { tugas: u.tugas || {}, jadwal: u.jadwal || {} };
    }
    return { tugas: S.data.tugas || {}, jadwal: S.data.jadwal || {} };
  }

  /* ---------- susun data dari Planner ---------- */
  function siapkan(BNdata) {
    const users = BNdata.users || [];
    const byNama = {}, byInti = {};
    users.filter(u => u.aktif !== "0").forEach(u => { byNama[normNama(u.nama)] = u; byInti[intiNama(u.nama)] = u; });
    const cocokGuru = g => byNama[normNama(g.nama)] || byInti[intiNama(g.nama)] || null;

    // guru yang dipakai: punya tugas mengajar atau jadi wali kelas
    const SB = sumber();
    const dipakai = new Set([...Object.values(SB.tugas).map(t => t.guruId), ...all("kelas").map(k => k.waliId)].filter(Boolean));
    const guru = guruList().filter(g => dipakai.has(g.id) && String(g.nama || "").trim());
    const guruBaru = guru.filter(g => !cocokGuru(g));

    // siswa aktif
    const lamaSiswa = {}; hidup(BNdata.siswa).forEach(s => lamaSiswa[s.id] = s);
    const siswa = [], seen = new Set(); let tanpaKelas = 0;
    all("siswa").filter(s => (s.status || "Aktif") === "Aktif").forEach(s => {
      const k = get("kelas", s.kelasId); const kelas = normKelas(k && k.nama);
      if (!kelas) { tanpaKelas++; return; }
      const nisnRaw = String(s.nisn || "").replace(/\D/g, ""), nis = String(s.nis || "").trim();
      const id = "s" + (nisnRaw || nis || (kelas + s.nama).replace(/\W/g, "").toLowerCase());
      if (seen.has(id)) return; seen.add(id);
      const prev = lamaSiswa[id];
      siswa.push({ id, nis, nisn: nisnRaw.length >= 8 && nisnRaw.length < 10 ? nisnRaw.padStart(10, "0") : nisnRaw,
        nama: String(s.nama || "").trim(), jk: normJK(s.jk), agama: normAgama(s.agama) || (prev ? prev.agama : ""), kelas, hapus: "" });
    });
    const tetap = siswa.filter(s => lamaSiswa[s.id]).length;
    const hilang = Object.keys(lamaSiswa).filter(id => !seen.has(id)).length;

    return { users, cocokGuru, guru, guruBaru, siswa, tetap, hilang, tanpaKelas };
  }

  function susunTabel(P, users) {
    const byNama = {}, byInti = {};
    users.filter(u => u.aktif !== "0").forEach(u => { byNama[normNama(u.nama)] = u; byInti[intiNama(u.nama)] = u; });
    const uOf = gid => { const g = get("guru", gid) || (S.data.tendik ? get("tendik", gid) : null); if (!g) return null; return byNama[normNama(g.nama)] || byInti[intiNama(g.nama)] || null; };

    // kelas & wali
    const kelas = kelasList().map(k => { const u = uOf(k.waliId); return u ? { id: normKelas(k.nama), waliId: u.id, wali: u.nama, hapus: "" } : null; }).filter(Boolean);

    // pembagian tugas
    const SB = sumber();
    const tugasMap = {}, tugas = [];
    Object.values(SB.tugas).forEach(t => {
      const u = uOf(t.guruId), k = get("kelas", t.kelasId), m = get("mapel", t.mapelId);
      if (!u || !k || !m) return;
      const mapel = canonMapel(m.nama || m.kode), kl = normKelas(k.nama), id = `${u.id}|${mapel}|${kl}`;
      tugasMap[t.id] = { u, mapel, kl };
      if (tugas.some(x => x.id === id)) return;
      const jp = tugasJP(t);
      tugas.push({ id, guruId: u.id, guru: u.nama, mapel, kelas: kl, jp: jp == null ? "" : String(jp), hapus: "" });
    });

    // jadwal: tiap slot "indeksHari-jamKe" di tiap kelas
    const jadwal = []; let slotTanpaGuru = 0;
    const waktu = {}; (S.cfg.hari || []).forEach(h => { waktu[h] = {}; try { rowsHari(h).forEach(r => { if (r.t === "jp" && r.j) { const p = String(r.w || "").split(/\s*[–—-]\s*/); waktu[h][r.j] = [p[0] || "", p[1] || ""]; } }); } catch (e) {} });
    Object.values(SB.jadwal).forEach(jd => {
      const k = get("kelas", jd.id); if (!k) return; const kl = normKelas(k.nama);
      Object.entries(jd.slots || {}).forEach(([slot, tid]) => {
        const [hi, j] = slot.split("-").map(Number); const hari = (S.cfg.hari || [])[hi]; if (!hari || !j) return;
        const t = SB.tugas[tid]; if (!t) return;                // tugas sudah dihapus di Planner
        const tm = tugasMap[tid];
        const m = get("mapel", t.mapelId); const mapel = tm ? tm.mapel : (m ? canonMapel(m.nama || m.kode) : "");
        if (!mapel) return;
        if (!tm) slotTanpaGuru++;
        const w = (waktu[hari] || {})[j] || ["", ""];
        jadwal.push({ id: `${hari}|${j}|${kl}`, hari, jam: String(j), mulai: w[0].replace(":", "."), selesai: w[1].replace(":", "."), kelas: kl, mapel, guruId: tm ? tm.u.id : "", hapus: "" });
      });
    });
    return { kelas, tugas, jadwal, slotTanpaGuru, siswa: P.siswa };
  }

  /* ---------- tampilan ---------- */
  let LAST = null; // cadangan untuk Urungkan
  function simpanAuth(ingat) { try { localStorage.setItem(LSK, JSON.stringify(ingat ? AUTH : { user: AUTH.user })); } catch (e) {} }
  function bacaAuth() {
    try { Object.assign(AUTH, JSON.parse(localStorage.getItem(LSK) || "{}")); } catch (e) {}
    if (!AUTH.pin) {   // login Buku Nilai Guru di perangkat ini (alamat situsnya sama)
      try { const a = JSON.parse(localStorage.getItem("bn_auth") || "{}"); if (a && a.pin) { AUTH.user = a.user || AUTH.user; AUTH.pin = a.pin; AUTH._dariBN = true; } } catch (e) {}
    }
  }

  window.kirimBukuNilai = function () {
    bacaAuth();
    openModal(`<h2>📤 Kirim data ke Buku Nilai Guru</h2>
      <p class="small muted" style="margin-top:0">Data <b>guru, siswa aktif, kelas &amp; wali kelas, pembagian tugas, dan jadwal</b> dari Planner dikirim ke Buku Nilai Guru, menggantikan data yang lama.
      <b>Nilai, agenda, catatan kasus, dan isian wali kelas yang sudah diisi guru tidak berubah.</b> PIN guru yang sudah ada tetap; guru baru dibuatkan PIN.</p>
      <div class="grid" style="grid-template-columns:1fr 1fr;gap:10px">
        <label>Nama login wakasek di Buku Nilai<input id="bnU" value="${esc(AUTH.user || "Wakasek Kurikulum")}"></label>
        <label>PIN wakasek Buku Nilai<input id="bnP" type="password" inputmode="numeric" value="${esc(AUTH.pin || "")}" autocomplete="off"></label>
      </div>
      <label class="small" style="display:flex;gap:6px;align-items:center;margin-top:6px"><input type="checkbox" id="bnIngat" ${AUTH.pin && !AUTH._dariBN ? "checked" : ""}> Ingat PIN di perangkat ini</label>
      ${AUTH._dariBN ? '<div class="small muted" style="margin-top:4px">✓ Login diambil dari Buku Nilai Guru yang pernah dibuka di perangkat ini.</div>' : ""}
      ${skAktif() !== UTAMA ? `<div class="card" style="margin:10px 0 0;background:#fff4d6;border-color:#e0b100">
        <b>📁 Sedang membuka cadangan “${esc(namaSkn(skAktif()))}”.</b> Pembagian tugas &amp; jadwal mana yang dikirim?
        <label style="display:flex;gap:6px;align-items:center;margin-top:6px"><input type="radio" name="bnSb" value="utama" checked> ${esc(namaSkn(UTAMA))} <span class="muted small">(disarankan)</span></label>
        <label style="display:flex;gap:6px;align-items:center"><input type="radio" name="bnSb" value="aktif"> Cadangan yang sedang terbuka: ${esc(namaSkn(skAktif()))}</label></div>` : ""}
      <div id="bnInfo" class="small" style="margin-top:12px"></div>
      <div class="mfoot"><button class="btn" onclick="closeModal()">Tutup</button><button class="btn" id="bnCek">Periksa dulu</button><button class="btn p" id="bnGo" disabled>Kirim sekarang</button></div>`, true);
    const info = document.getElementById("bnInfo");
    let rencana = null, BNdata = null;
    const ambilAuth = () => { AUTH.user = document.getElementById("bnU").value.trim() || "Wakasek Kurikulum"; AUTH.pin = document.getElementById("bnP").value.trim();
      const r = document.querySelector('input[name="bnSb"]:checked'); SUMBER = r ? (r.value === "aktif" ? "aktif" : "utama") : "utama"; };
    document.querySelectorAll('input[name="bnSb"]').forEach(r => r.onchange = () => { rencana = null; document.getElementById("bnGo").disabled = true; info.innerHTML = '<span class="muted">Pilihan diubah — klik “Periksa dulu” lagi.</span>'; });

    document.getElementById("bnCek").onclick = async () => {
      ambilAuth(); if (!AUTH.pin) { toast("Isi PIN wakasek Buku Nilai dulu"); return; }
      info.innerHTML = "⏳ Menghubungi Buku Nilai Guru…"; document.getElementById("bnGo").disabled = true;
      try {
        const r = await bn("getAll");
        if (r.role !== "admin") throw new Error("Akun ini bukan wakasek (admin) di Buku Nilai");
        BNdata = r.data; rencana = siapkan(BNdata);
        simpanAuth(document.getElementById("bnIngat").checked);
        const P = rencana, T = susunTabel(P, P.users);
        info.innerHTML = `<div class="card" style="margin:0;background:var(--pri2)">
          <b>Yang akan dikirim:</b>
          <ul style="margin:6px 0 0 18px;padding:0;line-height:1.6">
            <li>Guru: ${P.guru.length} orang ${P.guruBaru.length ? `· <b>${P.guruBaru.length} guru baru</b> akan dibuatkan PIN (${esc(P.guruBaru.slice(0, 6).map(g => g.nama).join(", "))}${P.guruBaru.length > 6 ? "…" : ""})` : "· semua sudah terdaftar, PIN tidak berubah"}</li>
            <li>Siswa aktif: ${P.siswa.length} siswa · ${P.tetap} sudah ada di Buku Nilai (nilainya tetap tersambung)${P.hilang ? ` · <span style="color:#b4235a">${P.hilang} siswa lama di Buku Nilai tidak ada di Planner dan akan dikeluarkan dari daftar</span>` : ""}${P.tanpaKelas ? ` · ${P.tanpaKelas} siswa belum punya kelas (dilewati)` : ""}</li>
            <li>Kelas &amp; wali kelas: ${kelasList().filter(k => k.waliId).length} kelas</li>
            <li>Pembagian tugas: ${Object.keys(sumber().tugas).length} kelas-mapel <span class="muted">(${esc(SUMBER === "utama" ? namaSkn(UTAMA) : namaSkn(skAktif()))})</span></li>
            <li>Jadwal: ${T.jadwal.length} jam pelajaran${!P.guruBaru.length && T.slotTanpaGuru ? ` · ${T.slotTanpaGuru} jam belum cocok dengan guru` : ""}</li>
          </ul></div>`;
        document.getElementById("bnGo").disabled = false;
      } catch (e) { info.innerHTML = `<span style="color:#b4235a">⚠ ${esc(e.message)}</span>`; }
    };

    document.getElementById("bnGo").onclick = async () => {
      if (!rencana) return; const go = document.getElementById("bnGo"); go.disabled = true;
      const step = t => info.innerHTML = "⏳ " + t;
      try {
        // cadangan untuk Urungkan
        LAST = { siswa: hidup(BNdata.siswa), kelas: hidup(BNdata.kelas), tugas: hidup(BNdata.tugas), jadwal: hidup(BNdata.jadwal), auth: Object.assign({}, AUTH) };
        let pins = [];
        if (rencana.guruBaru.length) {
          step("Mendaftarkan " + rencana.guruBaru.length + " guru baru…");
          const r = await bn("simpanGuru", { guru: rencana.guruBaru.map(g => ({ nama: String(g.nama).trim(), nip: String(g.nip || "") })) });
          pins = r.pin || [];
        }
        step("Mengambil daftar guru terbaru…");
        const users = (await bn("getAll")).data.users || [];
        const T = susunTabel(rencana, users);
        step("Mengirim siswa (" + T.siswa.length + ")…");   await bn("replaceTable", { table: "siswa", rows: T.siswa });
        step("Mengirim kelas & wali kelas…");               await bn("replaceTable", { table: "kelas", rows: T.kelas });
        step("Mengirim pembagian tugas…");                  await bn("replaceTable", { table: "tugas", rows: T.tugas });
        step("Mengirim jadwal…");                           await bn("replaceTable", { table: "jadwal", rows: T.jadwal });
        try { localStorage.setItem(LSK + "-waktu", String(Date.now())); } catch (e) {}
        hasil(T, pins);
        toast("Data terkirim ke Buku Nilai Guru ✓");
      } catch (e) {
        info.innerHTML = `<span style="color:#b4235a">⚠ Pengiriman berhenti: ${esc(e.message)}. Data yang sudah terkirim bisa dikembalikan dengan tombol Urungkan.</span>`;
        tombolUrungkan(info); go.disabled = false;
      }
    };
  };

  function tombolUrungkan(box) {
    if (!LAST) return;
    const b = document.createElement("button"); b.className = "btn"; b.style.marginTop = "8px"; b.textContent = "↶ Urungkan (kembalikan data lama Buku Nilai)";
    b.onclick = async () => {
      b.disabled = true; b.textContent = "Mengembalikan…";
      try {
        const keep = Object.assign({}, AUTH); Object.assign(AUTH, LAST.auth);
        for (const t of ["siswa", "kelas", "tugas", "jadwal"]) await bn("replaceTable", { table: t, rows: LAST[t] });
        Object.assign(AUTH, keep); LAST = null;
        b.textContent = "✓ Data lama sudah dikembalikan"; toast("Data Buku Nilai dikembalikan seperti semula");
      } catch (e) { b.disabled = false; b.textContent = "↶ Coba urungkan lagi"; toast("Gagal mengurungkan: " + e.message); }
    };
    box.appendChild(b);
  }

  function hasil(T, pins) {
    const info = document.getElementById("bnInfo");
    const teksWA = pins.map(p => `Yth. ${p.nama}\nBuku Nilai SMPN 5 Tangerang: ${BN_LINK}\nPIN: ${p.pin} (bisa diganti di menu Akun)`).join("\n\n");
    info.innerHTML = `<div class="card" style="margin:0;background:#e3f6ea;border-color:#9ad6b0">
      <b>✓ Selesai.</b> Terkirim: ${T.siswa.length} siswa, ${T.kelas.length} kelas &amp; wali, ${T.tugas.length} pembagian tugas, ${T.jadwal.length} jam pelajaran.
      Nilai yang sudah diisi guru tidak berubah.
      ${pins.length ? `<div style="margin-top:10px"><b>PIN guru baru (${pins.length}) — simpan sekarang, PIN tidak bisa dilihat lagi:</b>
        <div class="tw" style="max-height:220px;overflow:auto;margin-top:6px"><table><thead><tr><th>Nama</th><th>PIN</th></tr></thead><tbody>${pins.map(p => `<tr><td>${esc(p.nama)}</td><td><b>${esc(p.pin)}</b></td></tr>`).join("")}</tbody></table></div>
        <div style="display:flex;gap:8px;flex-wrap:wrap;margin-top:8px"><button class="btn" id="bnWA">Salin teks untuk WhatsApp</button><button class="btn" id="bnXL">Unduh daftar PIN (Excel)</button></div></div>` : ""}
    </div>`;
    if (pins.length) {
      document.getElementById("bnWA").onclick = async () => { try { await navigator.clipboard.writeText(teksWA); toast("Teks PIN disalin"); } catch (e) { toast("Tidak bisa menyalin otomatis"); } };
      document.getElementById("bnXL").onclick = () => {
        try {
          const wb = XLSX.utils.book_new();
          XLSX.utils.book_append_sheet(wb, XLSX.utils.json_to_sheet(pins.map(p => ({ Nama: p.nama, PIN: p.pin, Link: BN_LINK }))), "PIN");
          XLSX.writeFile(wb, "PIN Guru Buku Nilai.xlsx");
        } catch (e) {
          const csv = "Nama;PIN;Link\n" + pins.map(p => `${p.nama};${p.pin};${BN_LINK}`).join("\n");
          const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([csv], { type: "text/csv" })); a.download = "PIN Guru Buku Nilai.csv"; a.click();
        }
      };
    }
    tombolUrungkan(info);
    const go = document.getElementById("bnGo"); if (go) go.remove();
  }
})();
