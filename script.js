// ===== SCRIPT UTAMA =====
// Satu fungsi = satu tugas. Dipakai semua halaman.
// Tiap halaman punya fungsi "mulaiXxx" sendiri, dipilih lewat atribut data-halaman di <body>.

const KUNCI_STORAGE = "tripPlannerRencana";
const KUNCI_ITIN = "tripPlannerItinerary";
const MAKS_PER_HARI = 4;
const IKON_KATEGORI = { alam: "", sejarah: "", budaya: "", kota: "" };
const URUT_WAKTU = ["dini", "pagi", "siang", "sore", "malam"];
const MULAI_MENIT = [300, 540, 780, 960, 1140]; // 05.00, 09.00, 13.00, 16.00, 19.00

// ---------- Format & bantuan umum ----------
function formatRupiah(angka) {
  return "Rp " + Math.round(angka).toLocaleString("id-ID");
}

function huruf(teks) {
  return teks.charAt(0).toUpperCase() + teks.slice(1);
}

function el(tag, kelas, teks) {
  const e = document.createElement(tag);
  if (kelas) e.className = kelas;
  if (teks !== undefined) e.textContent = teks;
  return e;
}

function tanggalLokal(iso) {
  return new Date(iso + "T00:00:00");
}

function tambahHari(iso, n) {
  const d = tanggalLokal(iso);
  d.setDate(d.getDate() + n);
  return d;
}

function namaTanggal(iso) {
  return tanggalLokal(iso).toLocaleDateString("id-ID", { day: "numeric", month: "long", year: "numeric" });
}

function namaTanggalPanjang(dateObj) {
  return dateObj.toLocaleDateString("id-ID", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
}

function formatJam(menit) {
  const j = String(Math.floor(menit / 60)).padStart(2, "0");
  const m = String(menit % 60).padStart(2, "0");
  return j + "." + m;
}

function kalimatPertama(teks) {
  const i = teks.indexOf(". ");
  return i === -1 ? teks : teks.slice(0, i + 1);
}

function textHtm(tiket) {
  return tiket === 0 ? "Gratis" : formatRupiah(tiket);
}

// ---------- Penyimpanan (localStorage) ----------
function bacaJson(kunci, cadangan) {
  try {
    const mentah = localStorage.getItem(kunci);
    return mentah ? JSON.parse(mentah) : cadangan;
  } catch (e) {
    return cadangan;
  }
}

function tulisJson(kunci, nilai) {
  try { localStorage.setItem(kunci, JSON.stringify(nilai)); } catch (e) { /* diabaikan */ }
}

function simpanRencana(rencana) { tulisJson(KUNCI_STORAGE, rencana); }
function ambilRencana() { return bacaJson(KUNCI_STORAGE, null); }

// Itinerary disimpan per kota: { "Jogja": ["malioboro", "taman-sari"], ... }
function ambilItin(kota) {
  const semua = bacaJson(KUNCI_ITIN, {});
  return semua[kota] || null; // null = belum pernah diubah user
}

function simpanItin(kota, daftarId) {
  const semua = bacaJson(KUNCI_ITIN, {});
  semua[kota] = daftarId;
  tulisJson(KUNCI_ITIN, semua);
}

function hapusItin(kota) {
  const semua = bacaJson(KUNCI_ITIN, {});
  delete semua[kota];
  tulisJson(KUNCI_ITIN, semua);
}

// ---------- Data destinasi ----------
function cariKota(nama) {
  return DESTINASI.find(function (k) { return k.kota === nama; }) || null;
}

function cariWisata(kota, id) {
  const k = cariKota(kota);
  if (!k) return null;
  return k.wisata.find(function (w) { return w.id === id; }) || null;
}

function linkWisata(kota, id) {
  return "wisata.html?kota=" + encodeURIComponent(kota) + "&id=" + encodeURIComponent(id);
}

// Link pencarian Google Maps dari nama wisata + kota (tidak perlu simpan URL di data.js)
function buatLinkMaps(namaWisata, kota) {
  return "https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(namaWisata + " " + kota);
}

// ---------- Hitungan budget ----------
// Hitung lama perjalanan (hari), termasuk hari berangkat dan pulang
function hitungDurasi(berangkat, pulang) {
  const selisihMs = tanggalLokal(pulang) - tanggalLokal(berangkat);
  return Math.round(selisihMs / (1000 * 60 * 60 * 24)) + 1;
}

// Validasi input. Kembalikan pesan error, atau "" kalau semua benar
function validasiInput(d) {
  if (!d.tujuan) return "Pilih tujuan dulu.";
  if (!d.berangkat || !d.pulang) return "Tanggal berangkat dan pulang harus diisi.";
  if (d.pulang < d.berangkat) return "Tanggal pulang tidak boleh sebelum tanggal berangkat.";
  if (!d.orang || d.orang < 1) return "Jumlah orang minimal 1.";
  if (!d.budget || d.budget <= 0) return "Budget harus lebih dari 0.";
  return "";
}

// Bagi budget total ke tiap kategori sesuai preset
function hitungBudget(budget, preset, orang, durasi) {
  const persen = PRESET[preset];
  const hasil = [];
  for (const kategori in persen) {
    const total = budget * persen[kategori] / 100;
    hasil.push({
      kategori: kategori,
      persen: persen[kategori],
      total: total,
      perOrang: total / orang,
      perHari: total / durasi
    });
  }
  return hasil;
}

// Budget aktivitas per orang dari satu rencana
function budgetAktivitas(r) {
  return r.budget * PRESET[r.preset].aktivitas / 100 / r.orang;
}

// Rekomendasi wisata: filter kategori, urut HTM termurah, ambil selama masih muat di budget aktivitas
function rekomendasiWisata(kota, kategori, budgetAktivitasPerOrang) {
  const data = cariKota(kota);
  const calon = data.wisata
    .filter(function (w) { return !kategori || w.kategori === kategori; })
    .sort(function (a, b) { return a.tiket - b.tiket; });

  let sisa = budgetAktivitasPerOrang;
  const masuk = [];
  const luar = [];
  calon.forEach(function (w) {
    if (w.tiket <= sisa) {
      masuk.push(w);
      sisa -= w.tiket;
    } else {
      luar.push(w);
    }
  });
  return { masuk: masuk, luar: luar, sisa: sisa };
}

// Peringatan kalau budget per orang per hari di bawah batas kota
function cekPeringatan(kota, budget, orang, durasi) {
  const data = cariKota(kota);
  const batas = BATAS_HARIAN[data.biaya];
  const perOrangPerHari = budget / orang / durasi;
  if (perOrangPerHari < batas) {
    return "Budget " + formatRupiah(perOrangPerHari) + " per orang per hari terbilang tipis untuk " +
      kota + " (kota biaya " + data.biaya + ", disarankan minimal " + formatRupiah(batas) + ").";
  }
  return "";
}

// ---------- Itinerary ----------
// Isi awal itinerary = wisata yang masuk rekomendasi rencana
function itinOtomatis(r) {
  return rekomendasiWisata(r.tujuan, r.kategori, budgetAktivitas(r)).masuk.map(function (w) { return w.id; });
}

// Daftar id itinerary saat ini (tidak menyimpan apa-apa)
function daftarItin(kota) {
  const tersimpan = ambilItin(kota);
  if (tersimpan) return tersimpan.slice();
  const r = ambilRencana();
  if (r && r.tujuan === kota) return itinOtomatis(r);
  return [];
}

// Urutan waktu kunjungan dari teks "waktu" di data (Pagi, Sore, dst)
function skorWaktu(w) {
  const t = (w.waktu || "").toLowerCase();
  let terbaik = 1;
  let posisi = 999;
  URUT_WAKTU.forEach(function (kata, i) {
    const p = t.indexOf(kata);
    if (p !== -1 && p < posisi) { posisi = p; terbaik = i; }
  });
  return terbaik;
}

// Bagi wisata ke tiap hari secara bergiliran (maks 4 per hari), sisanya belum terjadwal
function bagiKeHari(daftar, durasi) {
  const hari = [];
  for (let i = 0; i < durasi; i++) hari.push([]);
  const muat = durasi * MAKS_PER_HARI;
  daftar.slice(0, muat).forEach(function (w, i) { hari[i % durasi].push(w); });
  return { hari: hari, sisa: daftar.slice(muat) };
}

// Susun jam tiap wisata dalam satu hari + sisipkan makan siang
function jadwalHari(daftarWisata) {
  const urut = daftarWisata.slice().sort(function (a, b) { return skorWaktu(a) - skorWaktu(b); });
  const baris = [];
  let akhirSebelumnya = 0;
  urut.forEach(function (w) {
    const mulai = Math.max(MULAI_MENIT[skorWaktu(w)], akhirSebelumnya);
    baris.push({ wisata: w, menit: mulai });
    akhirSebelumnya = mulai + 150;
  });
  const adaPagi = baris.some(function (b) { return b.menit < 720; });
  const adaSore = baris.some(function (b) { return b.menit >= 780; });
  if (adaPagi && adaSore) baris.push({ makan: true, menit: 720 });
  baris.sort(function (a, b) { return a.menit - b.menit; });
  return baris;
}

// ---------- Komponen tampilan ----------
function buatPlaceholder(ikon, judul, catatan) {
  const p = el("div", "media-kosong");
  p.appendChild(el("span", "media-ikon", ikon));
  p.appendChild(el("strong", "", judul));
  if (catatan) p.appendChild(el("small", "", catatan));
  return p;
}

// Isi kotak media: video (kalau ada) > foto (kalau ada) > placeholder
function isiMedia(wadah, obj, label, ikon) {
  wadah.textContent = "";
  function kosong(catatan) {
    wadah.textContent = "";
    wadah.appendChild(buatPlaceholder(ikon, "Video / foto " + label, catatan));
  }
  if (obj.video) {
    const v = obj.video;
    if (v.indexOf("youtube.com/embed") !== -1 || v.indexOf("player.vimeo.com") !== -1) {
      const f = document.createElement("iframe");
      f.src = v;
      f.title = "Video " + label;
      f.allowFullscreen = true;
      f.setAttribute("allow", "autoplay; encrypted-media; picture-in-picture");
      wadah.appendChild(f);
    } else {
      const vid = document.createElement("video");
      vid.controls = true;
      vid.preload = "metadata";
      if (obj.foto) vid.poster = obj.foto;
      const s = document.createElement("source");
      s.src = v;
      s.addEventListener("error", function () { kosong("File video tidak ditemukan: " + v); });
      vid.appendChild(s);
      wadah.appendChild(vid);
    }
  } else if (obj.foto) {
    const img = document.createElement("img");
    img.src = obj.foto;
    img.alt = label;
    img.addEventListener("error", function () { kosong("File foto tidak ditemukan: " + obj.foto); });
    wadah.appendChild(img);
  } else {
    kosong("Isi field video / foto di data.js");
  }
}

function buatThumb(w) {
  const t = el("div", "thumb");
  const ikon = IKON_KATEGORI[w.kategori] || "📍";
  function pakaiIkon() {
    t.textContent = ikon;
    t.classList.add("kosong");
  }
  if (w.foto) {
    const img = document.createElement("img");
    img.src = w.foto;
    img.alt = w.nama;
    img.loading = "lazy";
    img.addEventListener("error", pakaiIkon);
    t.appendChild(img);
  } else {
    pakaiIkon();
  }
  return t;
}

function buatKartuWisata(namaKota, w, masukRekomendasi) {
  const a = el("a", "kartu-wisata");
  a.href = linkWisata(namaKota, w.id);
  a.appendChild(buatThumb(w));
  const isi = el("div", "kartu-isi");
  const atas = el("div", "kartu-atas");
  atas.appendChild(el("span", "badge badge-" + w.kategori, huruf(w.kategori)));
  if (masukRekomendasi) atas.appendChild(el("span", "badge badge-rek", "Masuk rekomendasi"));
  isi.appendChild(atas);
  isi.appendChild(el("h3", "", w.nama));
  isi.appendChild(el("p", "ringkas", kalimatPertama(w.deskripsi)));
  const bawah = el("div", "kartu-bawah");
  bawah.appendChild(el("span", "htm", "HTM " + textHtm(w.tiket)));
  bawah.appendChild(el("span", "lihat", "Lihat detail →"));
  isi.appendChild(bawah);
  a.appendChild(isi);
  return a;
}

// ---------- Halaman HOME ----------
function mulaiHome() {
  const wadah = document.getElementById("kartuKota");
  if (!wadah) return;
  DESTINASI.forEach(function (k) {
    const a = el("a", "kartu-kota");
    a.href = "destinasi.html?kota=" + encodeURIComponent(k.kota);
    const thumb = el("div", "thumb kosong");
    if (k.foto) {
      const img = document.createElement("img");
      img.src = k.foto;
      img.alt = k.kota;
      img.addEventListener("error", function () { thumb.textContent = k.ikon; thumb.classList.add("kosong"); });
      thumb.classList.remove("kosong");
      thumb.appendChild(img);
    } else {
      thumb.textContent = k.ikon;
    }
    a.appendChild(thumb);
    const isi = el("div", "kartu-isi");
    isi.appendChild(el("h3", "", k.kota));
    isi.appendChild(el("p", "ringkas", k.tagline));
    isi.appendChild(el("span", "lihat", k.wisata.length + " wisata →"));
    a.appendChild(isi);
    wadah.appendChild(a);
  });
}

// ---------- Halaman DESTINASI ----------
function mulaiDestinasi() {
  const param = new URLSearchParams(location.search).get("kota");
  const r = ambilRencana();
  let aktif = cariKota(param) || (r && cariKota(r.tujuan)) || DESTINASI[0];
  let filter = "";

  const chipKota = document.getElementById("chipKota");
  const chipKategori = document.getElementById("chipKategori");

  function gambarChipKota() {
    chipKota.textContent = "";
    DESTINASI.forEach(function (k) {
      const b = el("button", "chip" + (k.kota === aktif.kota ? " aktif" : ""), k.ikon + " " + k.kota);
      b.type = "button";
      b.addEventListener("click", function () {
        aktif = k;
        filter = "";
        gambarSemua();
      });
      chipKota.appendChild(b);
    });
  }

  function gambarChipKategori() {
    chipKategori.textContent = "";
    [["", "Semua"], ["alam", "Alam"], ["sejarah", "Sejarah"], ["budaya", "Budaya"], ["kota", "Kota"]].forEach(function (p) {
      const b = el("button", "chip" + (filter === p[0] ? " aktif" : ""), p[1]);
      b.type = "button";
      b.addEventListener("click", function () {
        filter = p[0];
        gambarChipKategori();
        gambarGrid();
      });
      chipKategori.appendChild(b);
    });
  }

  function idRekomendasi() {
    if (r && r.tujuan === aktif.kota) {
      return rekomendasiWisata(aktif.kota, r.kategori, budgetAktivitas(r)).masuk.map(function (w) { return w.id; });
    }
    return [];
  }

  function gambarGrid() {
    const grid = document.getElementById("gridWisata");
    grid.textContent = "";
    const rek = idRekomendasi();
    const daftar = aktif.wisata.filter(function (w) { return !filter || w.kategori === filter; });
    if (daftar.length === 0) {
      grid.appendChild(el("p", "kosong-list", "Belum ada wisata dengan jenis ini di " + aktif.kota + "."));
    }
    daftar.forEach(function (w) {
      grid.appendChild(buatKartuWisata(aktif.kota, w, rek.indexOf(w.id) !== -1));
    });
  }

  function gambarKota() {
   isiMedia(document.getElementById("kotaMedia"), { foto: aktif.foto, video: aktif.video || "" }, "kota " + aktif.kota, aktif.ikon);
    document.getElementById("kNama").textContent = aktif.kota;
    document.getElementById("kTagline").textContent = aktif.tagline;
    document.getElementById("kDeskripsi").textContent = aktif.deskripsi;
    document.getElementById("kBiaya").textContent = huruf(aktif.biaya);
    document.getElementById("kJumlah").textContent = aktif.wisata.length + " tempat";
    const termurah = Math.min.apply(null, aktif.wisata.map(function (w) { return w.tiket; }));
    document.getElementById("kHtm").textContent = textHtm(termurah);
    document.getElementById("kBatas").textContent = formatRupiah(BATAS_HARIAN[aktif.biaya]);

    const kotakBudget = document.getElementById("kBudget");
    if (r && r.tujuan === aktif.kota) {
      kotakBudget.textContent = "Rencanamu ke " + aktif.kota + ": budget aktivitas " + formatRupiah(budgetAktivitas(r)) +
        " per orang. Wisata bertanda \"Masuk rekomendasi\" muat di budget itu.";
      kotakBudget.hidden = false;
    } else {
      kotakBudget.hidden = true;
    }
  }

  function gambarSemua() {
    gambarChipKota();
    gambarChipKategori();
    gambarKota();
    gambarGrid();
  }

  gambarSemua();
}

// ---------- Halaman DETAIL WISATA ----------
function mulaiWisata() {
  const p = new URLSearchParams(location.search);
  const namaKota = p.get("kota");
  const kota = cariKota(namaKota);
  const w = kota ? cariWisata(namaKota, p.get("id")) : null;

  if (!w) {
    document.getElementById("kosong").hidden = false;
    return;
  }
  document.getElementById("isiWisata").hidden = false;
  document.title = w.nama + " - Trip Planner Mail";

  // breadcrumb
  const remah = document.getElementById("remah");
  [["Home", "Trip Planner Mail.html"], ["Destinasi", "destinasi.html"],
   [kota.kota, "destinasi.html?kota=" + encodeURIComponent(kota.kota)], [w.nama, ""]].forEach(function (x, i) {
    if (i > 0) remah.appendChild(el("span", "pisah", "›"));
    if (x[1]) {
      const a = el("a", "", x[0]);
      a.href = x[1];
      remah.appendChild(a);
    } else {
      remah.appendChild(el("span", "sekarang", x[0]));
    }
  });

  // 1. kotak video / foto di awal
  isiMedia(document.getElementById("media"), w, w.nama, IKON_KATEGORI[w.kategori] || "📍");

  // 2. judul + tombol
  const badge = document.getElementById("wBadge");
  badge.textContent = huruf(w.kategori);
  badge.className = "badge badge-" + w.kategori;
  document.getElementById("wKota").textContent = kota.kota;
  document.getElementById("wNama").textContent = w.nama;
  const maps = document.getElementById("linkMaps");
  maps.href = buatLinkMaps(w.nama, kota.kota);

  // 3. info singkat + HTM
  document.getElementById("wHtm").textContent = textHtm(w.tiket);
  document.getElementById("wWaktu").textContent = w.waktu;
  document.getElementById("wLama").textContent = w.lama;
  document.getElementById("wBiaya").textContent = "Kota biaya " + kota.biaya;

  const r = ambilRencana();
  const catatan = document.getElementById("catatanBudget");
  if (r && r.tujuan === kota.kota) {
    const akt = budgetAktivitas(r);
    if (w.tiket === 0) {
      catatan.textContent = "Wisata ini gratis, jadi tidak memakai budget aktivitasmu (" + formatRupiah(akt) + " per orang).";
    } else if (w.tiket <= akt) {
      catatan.textContent = "HTM ini memakai sekitar " + Math.round(w.tiket / akt * 100) +
        "% dari budget aktivitasmu (" + formatRupiah(akt) + " per orang).";
    } else {
      catatan.textContent = "HTM ini melebihi budget aktivitasmu (" + formatRupiah(akt) + " per orang).";
    }
    catatan.hidden = false;
  }

  // 4. deskripsi + tips
  document.getElementById("wDeskripsi").textContent = w.deskripsi;
  const tips = document.getElementById("wTips");
  w.tips.forEach(function (t) { tips.appendChild(el("li", "", t)); });

  // 6. wisata lain
  document.getElementById("wKota2").textContent = kota.kota;
  const lain = document.getElementById("wLain");
  kota.wisata.filter(function (x) { return x.id !== w.id; }).slice(0, 3).forEach(function (x) {
    lain.appendChild(buatKartuWisata(kota.kota, x, false));
  });

  // 7. tombol tambah / hapus itinerary
  const tombol = document.getElementById("btnItin");
  const pesan = document.getElementById("pesanItin");

  function perbaruiTombol() {
    const ada = daftarItin(kota.kota).indexOf(w.id) !== -1;
    tombol.textContent = ada ? "✓ Ada di itinerary (klik untuk hapus)" : "+ Tambah ke itinerary";
    tombol.classList.toggle("sudah", ada);
  }

  tombol.addEventListener("click", function () {
    const daftar = daftarItin(kota.kota);
    const idx = daftar.indexOf(w.id);
    pesan.textContent = "";
    if (idx === -1) {
      daftar.push(w.id);
      simpanItin(kota.kota, daftar);
      pesan.appendChild(document.createTextNode("Ditambahkan ke itinerary " + kota.kota + ". "));
      const lihat = el("a", "", "Lihat itinerary →");
      lihat.href = "itinerary.html";
      pesan.appendChild(lihat);
    } else {
      daftar.splice(idx, 1);
      simpanItin(kota.kota, daftar);
      pesan.textContent = "Dihapus dari itinerary.";
    }
    pesan.hidden = false;
    perbaruiTombol();
  });
  perbaruiTombol();
}

// ---------- Halaman PLANNER ----------
function mulaiPlanner() {
  const form = document.getElementById("formPlanner");
  const pilihTujuan = document.getElementById("tujuan");
  const pesan = document.getElementById("pesan");
  const inputBerangkat = document.getElementById("berangkat");
  const inputPulang = document.getElementById("pulang");

  DESTINASI.forEach(function (d) {
    const opt = document.createElement("option");
    opt.value = d.kota;
    opt.textContent = d.kota;
    pilihTujuan.appendChild(opt);
  });

  // tanggal berangkat minimal hari ini (waktu lokal), pulang minimal sama dengan berangkat
  const sekarang = new Date();
  const hariIni = sekarang.getFullYear() + "-" + String(sekarang.getMonth() + 1).padStart(2, "0") + "-" + String(sekarang.getDate()).padStart(2, "0");
  inputBerangkat.min = hariIni;
  inputPulang.min = hariIni;
  inputBerangkat.addEventListener("change", function () {
    if (inputBerangkat.value) inputPulang.min = inputBerangkat.value;
  });

  form.addEventListener("submit", function (e) {
    e.preventDefault();
    const data = {
      tujuan: pilihTujuan.value,
      kategori: document.getElementById("kategori").value,
      berangkat: inputBerangkat.value,
      pulang: inputPulang.value,
      orang: parseInt(document.getElementById("orang").value, 10),
      budget: parseInt(document.getElementById("budget").value, 10),
      preset: document.querySelector("input[name='preset']:checked").value
    };

    const error = validasiInput(data);
    if (error) {
      pesan.textContent = error;
      return;
    }

    data.durasi = hitungDurasi(data.berangkat, data.pulang);
    simpanRencana(data);
    hapusItin(data.tujuan); // rencana baru = itinerary disusun ulang dari rekomendasi
    window.location.href = "hasil.html";
  });
}

// ---------- Halaman HASIL ----------
function buatItemRekomendasi(w, kota) {
  const li = el("li");
  const nama = el("strong");
  const a = el("a", "", w.nama);
  a.href = linkWisata(kota, w.id);
  nama.appendChild(a);
  li.appendChild(nama);
  li.appendChild(el("span", "", huruf(w.kategori) + " · " + textHtm(w.tiket)));
  const detail = el("a", "link-maps isi", "Detail");
  detail.href = linkWisata(kota, w.id);
  li.appendChild(detail);
  const maps = el("a", "link-maps", "Lihat di Maps");
  maps.href = buatLinkMaps(w.nama, kota);
  maps.target = "_blank";
  maps.rel = "noopener";
  li.appendChild(maps);
  return li;
}

function mulaiHasil() {
  const r = ambilRencana();
  const kosong = document.getElementById("kosong");
  const isi = document.getElementById("isiHasil");

  if (!r) {
    kosong.hidden = false;
    return;
  }
  isi.hidden = false;

  // 1. ringkasan
  document.getElementById("rTujuan").textContent = r.tujuan;
  document.getElementById("rTanggal").textContent = namaTanggal(r.berangkat) + " - " + namaTanggal(r.pulang);
  document.getElementById("rDurasi").textContent = r.durasi + " hari";
  document.getElementById("rOrang").textContent = r.orang + " orang";
  document.getElementById("rPreset").textContent = huruf(r.preset);
  document.getElementById("rBudget").textContent = formatRupiah(r.budget);
  document.getElementById("rBudgetOrang").textContent = formatRupiah(r.budget / r.orang);

  // peringatan
  const peringatan = cekPeringatan(r.tujuan, r.budget, r.orang, r.durasi);
  const kotakPeringatan = document.getElementById("peringatan");
  if (peringatan) {
    kotakPeringatan.textContent = peringatan;
    kotakPeringatan.hidden = false;
  }

  // 2. tabel pembagian budget
  const hasil = hitungBudget(r.budget, r.preset, r.orang, r.durasi);
  const tbody = document.getElementById("isiTabel");
  const bar = document.getElementById("bar");

  hasil.forEach(function (h) {
    const tr = document.createElement("tr");
    [huruf(h.kategori), h.persen + "%", formatRupiah(h.total), formatRupiah(h.perOrang), formatRupiah(h.perHari)].forEach(function (teks) {
      tr.appendChild(el("td", "", teks));
    });
    tbody.appendChild(tr);

    const baris = el("div", "bar-baris");
    baris.appendChild(el("span", "", huruf(h.kategori)));
    const trek = el("div", "bar-trek");
    const isiBar = el("div", "bar-isi");
    isiBar.style.width = h.persen + "%";
    trek.appendChild(isiBar);
    baris.appendChild(trek);
    baris.appendChild(el("span", "", h.persen + "%"));
    bar.appendChild(baris);
  });

  document.getElementById("tTotal").textContent = formatRupiah(r.budget);
  document.getElementById("tTotalOrang").textContent = formatRupiah(r.budget / r.orang);
  document.getElementById("tTotalHari").textContent = formatRupiah(r.budget / r.durasi);

  // 3. rekomendasi wisata
  const akt = budgetAktivitas(r);
  const rek = rekomendasiWisata(r.tujuan, r.kategori, akt);
  document.getElementById("infoAktivitas").textContent =
    "Budget aktivitas kamu " + formatRupiah(akt) + " per orang" +
    (r.kategori ? " (kategori: " + r.kategori + ")" : "") + ". Klik nama wisata untuk melihat detail dan videonya.";

  const listMasuk = document.getElementById("listMasuk");
  if (rek.masuk.length === 0) {
    listMasuk.appendChild(el("li", "kosong-list", "Belum ada wisata yang muat di budget aktivitas."));
  }
  rek.masuk.forEach(function (w) { listMasuk.appendChild(buatItemRekomendasi(w, r.tujuan)); });

  const listLuar = document.getElementById("listLuar");
  if (rek.luar.length === 0) {
    document.getElementById("blokLuar").hidden = true;
  }
  rek.luar.forEach(function (w) { listLuar.appendChild(buatItemRekomendasi(w, r.tujuan)); });

  document.getElementById("btnCetak").addEventListener("click", function () { window.print(); });
}

// ---------- Halaman ITINERARY ----------
function buatBarisItin(b, kota, saatHapus) {
  const baris = el("div", "baris-itin");
  baris.appendChild(el("span", "jam", formatJam(b.menit)));
  const isi = el("div", "isi-itin");
  if (b.makan) {
    baris.classList.add("makan");
    isi.appendChild(el("strong", "", "Makan siang & istirahat"));
    isi.appendChild(el("small", "", "Dibayar dari budget makan"));
    baris.appendChild(isi);
    return baris;
  }
  const w = b.wisata;
  const nama = el("strong");
  const a = el("a", "", w.nama);
  a.href = linkWisata(kota, w.id);
  nama.appendChild(a);
  isi.appendChild(nama);
  isi.appendChild(el("small", "", huruf(w.kategori) + " · HTM " + textHtm(w.tiket) + " · sekitar " + w.lama));
  baris.appendChild(isi);
  const hapus = el("button", "btn-hapus no-print", "Hapus");
  hapus.type = "button";
  hapus.addEventListener("click", function () { saatHapus(w.id); });
  baris.appendChild(hapus);
  return baris;
}

function mulaiItinerary() {
  const r = ambilRencana();
  if (!r) {
    document.getElementById("kosong").hidden = false;
    return;
  }
  document.getElementById("isiItin").hidden = false;

  const kota = r.tujuan;
  const akt = budgetAktivitas(r);
  let teksUnduh = "";

  document.getElementById("iTujuan").textContent = kota;
  document.getElementById("iRingkas").textContent =
    namaTanggal(r.berangkat) + " - " + namaTanggal(r.pulang) + " · " + r.durasi + " hari · " + r.orang + " orang";

  function ubahDaftar(fungsi) {
    const daftar = daftarItin(kota);
    fungsi(daftar);
    simpanItin(kota, daftar);
    gambar();
  }

  function gambar() {
    const daftarId = daftarItin(kota);
    const daftar = daftarId.map(function (id) { return cariWisata(kota, id); }).filter(Boolean);
    const bagi = bagiKeHari(daftar, r.durasi);

    const wadah = document.getElementById("hariWadah");
    wadah.textContent = "";
    const baris = [];
    baris.push("ITINERARY PERJALANAN KE " + kota.toUpperCase());
    baris.push(namaTanggal(r.berangkat) + " - " + namaTanggal(r.pulang) + " | " + r.durasi + " hari | " + r.orang + " orang");
    baris.push("");

    let totalHtm = 0;
    bagi.hari.forEach(function (itemHari, i) {
      const kartu = el("section", "blok hari");
      const kepala = el("div", "hari-kepala");
      const tgl = namaTanggalPanjang(tambahHari(r.berangkat, i));
      kepala.appendChild(el("h2", "", "Hari " + (i + 1)));
      kepala.appendChild(el("span", "tgl-hari", tgl));
      kartu.appendChild(kepala);
      baris.push("HARI " + (i + 1) + " - " + tgl);

      if (itemHari.length === 0) {
        kartu.appendChild(el("p", "hari-kosong", "Hari bebas: santai, kulineran, atau tambah wisata lewat kolom di atas."));
        baris.push("  (hari bebas)");
      } else {
        let totalHari = 0;
        jadwalHari(itemHari).forEach(function (b) {
          kartu.appendChild(buatBarisItin(b, kota, function (id) {
            ubahDaftar(function (d) { d.splice(d.indexOf(id), 1); });
          }));
          if (b.makan) {
            baris.push("  " + formatJam(b.menit) + "  Makan siang & istirahat");
          } else {
            totalHari += b.wisata.tiket;
            baris.push("  " + formatJam(b.menit) + "  " + b.wisata.nama + " (HTM " + textHtm(b.wisata.tiket) + ")");
          }
        });
        totalHtm += totalHari;
        kartu.appendChild(el("p", "hari-total", "HTM hari ini: " + formatRupiah(totalHari) + " per orang"));
      }
      baris.push("");
      wadah.appendChild(kartu);
    });

    // wisata yang belum muat di jadwal
    const blokSisa = document.getElementById("blokSisa");
    const listSisa = document.getElementById("listSisa");
    listSisa.textContent = "";
    blokSisa.hidden = bagi.sisa.length === 0;
    bagi.sisa.forEach(function (w) { listSisa.appendChild(el("li", "", w.nama)); });

    // ringkasan biaya
    document.getElementById("tHtmOrang").textContent = formatRupiah(totalHtm);
    document.getElementById("tHtmSemua").textContent = formatRupiah(totalHtm * r.orang);
    document.getElementById("tAkt").textContent = formatRupiah(akt);
    const selisih = akt - totalHtm;
    const kotakSisa = document.getElementById("tSisa");
    kotakSisa.textContent = (selisih >= 0 ? "" : "- ") + formatRupiah(Math.abs(selisih));
    kotakSisa.className = selisih >= 0 ? "ok" : "lebih";
    document.getElementById("labelSisa").textContent = selisih >= 0 ? "Sisa budget aktivitas / orang" : "Kelebihan / orang";

    const peringatan = document.getElementById("itinPeringatan");
    if (selisih < 0) {
      peringatan.textContent = "Total HTM itinerary melebihi budget aktivitas " + formatRupiah(-selisih) +
        " per orang. Hapus beberapa wisata atau naikkan budget di planner.";
      peringatan.hidden = false;
    } else {
      peringatan.hidden = true;
    }

    baris.push("Total HTM per orang : " + formatRupiah(totalHtm));
    baris.push("Total HTM " + r.orang + " orang    : " + formatRupiah(totalHtm * r.orang));
    baris.push("Budget aktivitas/orang: " + formatRupiah(akt));
    baris.push("");
    baris.push("HTM adalah perkiraan. Dibuat dengan Trip Planner Mail.");
    teksUnduh = baris.join("\n");

    // pilihan tambah wisata
    const pilih = document.getElementById("pilihTambah");
    pilih.textContent = "";
    const belum = cariKota(kota).wisata.filter(function (w) { return daftarId.indexOf(w.id) === -1; });
    belum.forEach(function (w) {
      const opt = document.createElement("option");
      opt.value = w.id;
      opt.textContent = w.nama + " (" + textHtm(w.tiket) + ")";
      pilih.appendChild(opt);
    });
    document.getElementById("btnTambah").disabled = belum.length === 0;
    if (belum.length === 0) {
      const opt = document.createElement("option");
      opt.textContent = "Semua wisata sudah masuk";
      pilih.appendChild(opt);
    }
  }

  document.getElementById("btnTambah").addEventListener("click", function () {
    const id = document.getElementById("pilihTambah").value;
    if (id) ubahDaftar(function (d) { d.push(id); });
  });

  document.getElementById("btnAuto").addEventListener("click", function () {
    hapusItin(kota);
    gambar();
  });

  document.getElementById("btnCetak").addEventListener("click", function () { window.print(); });

  document.getElementById("btnUnduh").addEventListener("click", function () {
    const blob = new Blob([teksUnduh], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "itinerary-" + buatSlug(kota) + ".txt";
    document.body.appendChild(a);
    a.click();
    a.remove();
    URL.revokeObjectURL(url);
  });

  gambar();
}

// ---------- Menu (dipakai semua halaman) ----------
function mulaiMenu() {
  const tombol = document.getElementById("menuToggle");
  const menu = document.getElementById("navMenu");
  if (tombol && menu) {
    tombol.addEventListener("click", function () { menu.classList.toggle("open"); });
  }
  // tandai menu halaman yang sedang dibuka
  let berkas = "";
  try { berkas = decodeURIComponent(location.pathname.split("/").pop()); } catch (e) { berkas = ""; }
  if (!berkas) berkas = "Trip Planner Mail.html";
  document.querySelectorAll("#navMenu a").forEach(function (a) {
    if (a.getAttribute("href") === berkas) a.classList.add("aktif");
  });
}

document.addEventListener("DOMContentLoaded", function () {
  mulaiMenu();
  const peta = {
    home: mulaiHome,
    destinasi: mulaiDestinasi,
    wisata: mulaiWisata,
    planner: mulaiPlanner,
    hasil: mulaiHasil,
    itinerary: mulaiItinerary
  };
  const fungsi = peta[document.body.dataset.halaman];
  if (fungsi) fungsi();
});
