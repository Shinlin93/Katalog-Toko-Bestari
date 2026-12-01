// Menyambungkan data, tampilan, dan keranjang, lalu memasang semua tombol.
(function () {
  var cfg = PENGATURAN, D = KatalogData, T = KatalogTampilan, K = KatalogKeranjang;
  var S = { produk: [], kategori: "", kueri: "", urut: "", batas: cfg.produkPerHalaman, halaman: 1, keadaan: "memuat", catatan: "",
            toko: D.tokoAktif().id, tokoNama: D.tokoAktif().nama, semua: {}, lain: [] };
  var $ = function (id) { return document.getElementById(id); };
  var laci = $("laci");

  function hasil() {
    return D.cari(S.produk, { kueri: S.kueri, kategori: S.kategori, urut: S.urut });
  }
  // Toko lain yang juga punya hasil untuk kata yang sedang dicari.
  function hitungLain() {
    S.lain = [];
    if (!S.kueri) return;
    D.daftarToko().forEach(function (t) {
      var r = S.semua[t.id];
      if (t.id === S.toko || !r || !r.produk.length) return;
      var n = D.cari(r.produk, { kueri: S.kueri }).length;
      if (n) S.lain.push({ toko: t, jumlah: n });
    });
  }
  function gambar() {
    hitungLain();
    T.gambar(S, S.keadaan === "ok" ? hasil() : []);
    catatCari();
  }
  // Catatan pengunjung (js/catatan.js): kata yang dicari dan jumlah hasilnya di semua toko (0 = tidak ketemu).
  function catatCari() {
    if (!window.Catatan) return;
    if (S.keadaan !== "ok" || !S.kueri) { Catatan.batalCari(); return; }
    var jumlah = D.cari(S.produk, { kueri: S.kueri }).length;
    S.lain.forEach(function (l) { jumlah += l.jumlah; });
    Catatan.cari(S.kueri, S.toko, jumlah);
  }

  function jumlahPerToko() {
    var j = {};
    for (var id in S.semua) j[id] = S.semua[id].produk.length;
    return j;
  }

  // Menampilkan katalog toko yang sedang dipilih. `katAwal` dipakai saat datang dari link kategori.
  function tampilkanToko(katAwal) {
    var r = S.semua[S.toko];
    T.gambarPilihToko(S.toko, jumlahPerToko());
    if (!r) { S.produk = []; S.keadaan = "memuat"; S.catatan = ""; T.buatKategori([]); T.buatKategoriBulat([]); gambar(); return; }
    S.produk = r.produk;
    S.catatan = r.catatan;
    S.keadaan = r.produk.length ? "ok" : "kosong";
    katAwal = katAwal || "";
    if (!S.produk.some(function (p) { return p.kat === katAwal; })) katAwal = "";
    S.kategori = katAwal;
    S.batas = cfg.produkPerHalaman;
    S.halaman = 1;
    T.buatKategori(S.produk);
    T.buatKategoriBulat(S.produk);
    T.tandaiKategori(katAwal);
    T.isiJumlahProduk(S.produk, D.cariToko(S.toko));
    gambar();
    if (gulirKeKatalog) { gulirKeKatalog = false; keKatalog(); }
    // Posisi katalog berubah setelah produk tampil; hitung ulang tombol melayang tanpa menunggu pengunjung menggulir.
    sesuaikanMenu();
  }

  // Semua toko dimuat bersamaan: toko yang dipilih langsung tampil, toko lain dipakai untuk petunjuk pencarian.
  function mulai() {
    S.keadaan = "memuat";
    S.catatan = "";
    S.semua = {};
    tampilkanToko();
    var katAwal = new URLSearchParams(location.search).get("kategori") || "";
    D.daftarToko().forEach(function (t) {
      // Daftar dari kunjungan terakhir langsung ditampilkan, lalu diganti daftar terbaru begitu tiba.
      // Bila isinya sama persis, katalog tidak digambar ulang (tidak ada kedipan).
      var awal = D.simpanan(t);
      if (awal && awal.produk.length) {
        S.semua[t.id] = awal;
        if (t.id === S.toko) tampilkanToko(katAwal);
      }
      D.muat(t).then(function (r) {
        var sama = awal && r.terbaru && r.teks === awal.teks;
        S.semua[t.id] = r;
        // Hanya disamakan bila daftar terbaru berhasil dimuat; salinan lama bisa berisi harga usang.
        if (r.terbaru) {
          var keluar = K.sinkron(r.produk, t.id);
          T.gambarLencana();
          if (keluar.length) T.pengumuman("Dikeluarkan dari keranjang karena tidak ada lagi di katalog " + t.nama + ": " + keluar.join(", ") + ".");
        }
        if (sama) return;
        if (t.id === S.toko) tampilkanToko(katAwal);
        else { T.gambarPilihToko(S.toko, jumlahPerToko()); if (S.keadaan === "ok" && S.kueri) gambar(); }
      });
    });
  }

  function gantiToko(id) {
    var t = D.cariToko(id);
    if (t.id === S.toko) return;
    S.toko = t.id;
    S.tokoNama = t.nama;
    D.setTokoAktif(t.id);
    // Keranjang ikut pindah ke toko ini; keranjang toko sebelumnya tetap tersimpan.
    K.setToko(t.id);
    T.gambarLencana();
    if (laci.open) T.gambarLaci();
    // Link di address bar ikut berubah, supaya halaman yang dibagikan membuka toko yang sama.
    var u = new URL(location.href);
    u.searchParams.set("toko", t.id);
    u.searchParams.delete("kategori");
    history.replaceState(null, "", u.pathname + u.search + u.hash);
    $("urut").value = "";
    S.urut = "";
    tampilkanToko();
    T.pengumuman("Menampilkan katalog " + t.nama + ".");
  }

  function ubah(bagian) {
    for (var k in bagian) S[k] = bagian[k];
    S.batas = cfg.produkPerHalaman;
    S.halaman = 1;
    gambar();
  }

  function setKueri(nilai) {
    $("cari").value = nilai;
    ubah({ kueri: nilai.trim() });
  }

  function keKatalog() { $("katalog").scrollIntoView({ block: "start" }); }
  function tutupSaran() { T.gambarSaran([], ""); }

  function reset() {
    $("urut").value = "";
    T.tandaiKategori("");
    setKueri("");
    ubah({ kategori: "", urut: "" });
  }

  function cariProduk(id) {
    for (var i = 0; i < S.produk.length; i++) if (S.produk[i].id === id) return S.produk[i];
    return null;
  }

  function bukaLaci() {
    T.gambarLaci();
    if (laci.showModal) laci.showModal(); else laci.setAttribute("open", "");
    document.body.classList.add("laci-buka");
  }
  function tutupLaci() {
    if (laci.close) laci.close(); else laci.removeAttribute("open");
    sesudahLaci();
  }
  function sesudahLaci() {
    if (!document.body.classList.contains("laci-buka")) return;
    document.body.classList.remove("laci-buka");
    $("tombol-keranjang").focus();
  }
  // Jendela panduan: memakai gaya laci yang sama, fokus kembali ke tombol yang membukanya.
  var dialogPanduan = $("dialog-panduan"), pembukaPanduan = null;
  function bukaPanduan(tombol, id) {
    if (!T.gambarPanduan(id)) return;
    pembukaPanduan = tombol;
    if (dialogPanduan.showModal) dialogPanduan.showModal(); else dialogPanduan.setAttribute("open", "");
    document.body.classList.add("laci-buka");
  }
  // Menutup lewat tombol langsung memulihkan halaman; event "close" tetap menangani tombol Escape.
  function tutupPanduan() {
    if (dialogPanduan.close) dialogPanduan.close(); else dialogPanduan.removeAttribute("open");
    sesudahPanduan();
  }
  function sesudahPanduan() {
    if (!document.body.classList.contains("laci-buka")) return;
    document.body.classList.remove("laci-buka");
    if (pembukaPanduan && document.body.contains(pembukaPanduan)) pembukaPanduan.focus();
    pembukaPanduan = null;
  }
  dialogPanduan.addEventListener("close", sesudahPanduan);
  dialogPanduan.addEventListener("click", function (e) { if (e.target === dialogPanduan) tutupPanduan(); });

  var dialogKategori = $("dialog-kategori");
  function bukaKategori() {
    if (!dialogKategori) return;
    if (dialogKategori.showModal) dialogKategori.showModal(); else dialogKategori.setAttribute("open", "");
  }
  function tutupKategori() {
    if (!dialogKategori || !dialogKategori.open) return;
    if (dialogKategori.close) dialogKategori.close(); else dialogKategori.removeAttribute("open");
  }
  if (dialogKategori) dialogKategori.addEventListener("click", function (e) { if (e.target === dialogKategori) tutupKategori(); });

  laci.addEventListener("close", sesudahLaci);
  laci.addEventListener("click", function (e) { if (e.target === laci) tutupLaci(); });

  function perbaruiKeranjang(id) {
    T.gambarLencana();
    T.gambarPilihToko(S.toko, jumlahPerToko());
    T.perbaruiKartu(id);
    if (laci.open) T.gambarLaci();
  }

  function tambahKeKeranjang(tombol, id) {
    var p = cariProduk(id);
    if (!p) return;
    K.tambah(p);
    if (window.Catatan) Catatan.kirim("keranjang", { kode: id, isi: p.nama, toko: S.toko, nilai: 1 });
    perbaruiKeranjang(id);
    T.pengumuman(p.nama + " ditambahkan ke keranjang " + S.tokoNama + ". Jumlah di keranjang: " + K.qty(id) + ".");
    T.toast("Ditambahkan: " + p.nama, "Lihat keranjang", "buka-laci");
    var awal = tombol.textContent;
    tombol.textContent = "Ditambahkan";
    setTimeout(function () { tombol.textContent = awal; }, 1200);
  }

  $("form-cari").addEventListener("submit", function (e) {
    e.preventDefault();
    tutupSaran();
    $("cari").blur();
    keKatalog();
  });
  $("cari").addEventListener("input", function (e) {
    var kueri = e.target.value.trim();
    ubah({ kueri: kueri });
    T.gambarSaran(kueri ? D.cari(S.produk, { kueri: kueri }) : [], kueri);
  });
  $("cari").addEventListener("focus", function () {
    if (S.kueri && S.keadaan === "ok") T.gambarSaran(D.cari(S.produk, { kueri: S.kueri }), S.kueri);
  });
  $("form-cari").addEventListener("keydown", function (e) {
    if (e.key === "Escape") { tutupSaran(); $("cari").focus(); }
  });
  $("form-cari").addEventListener("focusout", function (e) {
    if (!e.relatedTarget || !$("form-cari").contains(e.relatedTarget)) tutupSaran();
  });

  $("urut").addEventListener("change", function (e) { ubah({ urut: e.target.value }); });
  $("kategori").addEventListener("click", function (e) {
    var b = e.target.closest("[data-kategori]");
    if (!b) return;
    T.tandaiKategori(b.getAttribute("data-kategori"));
    ubah({ kategori: b.getAttribute("data-kategori") });
  });
  $("kategori-lain").addEventListener("change", function (e) {
    T.tandaiKategori(e.target.value);
    ubah({ kategori: e.target.value });
  });
  $("tombol-lagi").addEventListener("click", function () { S.batas += cfg.produkPerHalaman; gambar(); });

  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-aksi]");
    if (!b) return;
    var aksi = b.getAttribute("data-aksi"), nilai = b.getAttribute("data-nilai"), id = b.getAttribute("data-id");
    if (aksi === "tambah") tambahKeKeranjang(b, id);
    else if (aksi === "buka-laci") { if ($("toast")) $("toast").hidden = true; bukaLaci(); }
    else if (aksi === "tutup-laci") tutupLaci();
    else if (aksi === "lebih" || aksi === "kurang") { K.ubah(id, aksi === "lebih" ? 1 : -1); perbaruiKeranjang(id); }
    else if (aksi === "hapus-item") { K.hapus(id); perbaruiKeranjang(id); }
    else if (aksi === "kosongkan") { if (T.konfirmasiKosongkan()) { K.kosongkan(); perbaruiKeranjang(null); } }
    else if (aksi === "pilih-saran") { tutupSaran(); setKueri(nilai); keKatalog(); }
    else if (aksi === "lihat-hasil") { tutupSaran(); keKatalog(); }
    else if (aksi === "saran-cepat") setKueri(nilai);
    else if (aksi === "reset") reset();
    else if (aksi === "ulang") mulai();
    else if (aksi === "kategori") { tutupKategori(); T.tandaiKategori(nilai); ubah({ kategori: nilai }); keKatalog(); }
    else if (aksi === "halaman") { S.halaman = Number(nilai) || 1; gambar(); keKatalog(); }
    else if (aksi === "buka-kategori") bukaKategori();
    else if (aksi === "tutup-kategori") tutupKategori();
    else if (aksi === "ke-atas") window.scrollTo({ top: 0 });
    else if (aksi === "buka-keranjang-toko") { e.preventDefault(); gantiToko(nilai); }
    else if (aksi === "pilih-toko") { tutupSaran(); gantiToko(nilai); if (!b.closest("#pilih-toko")) keKatalog(); }
    else if (aksi === "buka-panduan") bukaPanduan(b, nilai);
    else if (aksi === "tutup-panduan") tutupPanduan();
    else if (aksi === "cari-panduan") {
      pembukaPanduan = null;
      tutupPanduan();
      $("urut").value = "";
      T.tandaiKategori("");
      $("cari").value = nilai;
      ubah({ kueri: nilai, kategori: "", urut: "" });
      keKatalog();
    }
  });

  // Menandai menu yang sesuai dengan bagian halaman dan menampilkan tombol ke atas.
  var BAGIAN = ["beranda", "katalog", "lokasi", "kontak"], menunggu = false;
  function sesuaikanMenu() {
    menunggu = false;
    var aktif = BAGIAN[0];
    BAGIAN.forEach(function (id) { if ($(id).getBoundingClientRect().top <= 140) aktif = id; });
    [].forEach.call(document.querySelectorAll(".nav-daftar a"), function (a) {
      if (a.getAttribute("data-bagian") === aktif) a.setAttribute("aria-current", "true");
      else a.removeAttribute("aria-current");
    });
    $("ke-atas").hidden = window.scrollY < 400;
    // Seluruh bagian katalog (judul, filter, dan daftar produk), supaya tombol melayang tidak menutupi teks atau tombolnya.
    var d = $("katalog").getBoundingClientRect(), h = window.innerHeight;
    document.body.classList.toggle("melayang-minggir", window.innerWidth < 700 && d.top < h - 60 && d.bottom > h - 140);
  }
  // Dijadwalkan sekali per frame; bila browser menunda frame (misalnya browser di dalam aplikasi), tetap jalan lewat jeda singkat.
  function jadwalkanMenu() {
    if (menunggu) return;
    menunggu = true;
    requestAnimationFrame(sesuaikanMenu);
    setTimeout(function () { if (menunggu) sesuaikanMenu(); }, 120);
  }
  window.addEventListener("scroll", jadwalkanMenu, { passive: true });

  var navDaftar = document.querySelector(".nav-daftar");
  function tandaiSisaMenu() {
    if (!navDaftar) return;
    navDaftar.classList.toggle("ada-sisa", navDaftar.scrollLeft + navDaftar.clientWidth < navDaftar.scrollWidth - 2);
  }
  if (navDaftar) navDaftar.addEventListener("scroll", tandaiSisaMenu, { passive: true });
  window.addEventListener("resize", tandaiSisaMenu);
  tandaiSisaMenu();

  T.mulaiTema();
  T.isiToko();
  HeroSlider.mulai();
  T.gambarLencana();
  sesuaikanMenu();
  // Gambar hero dan foto produk mengubah tinggi halaman setelah dimuat, begitu juga rotasi layar.
  window.addEventListener("load", sesuaikanMenu);
  window.addEventListener("resize", jadwalkanMenu);
  var kueriAwal = new URLSearchParams(location.search).get("q");
  // Pencarian dari halaman lain langsung menuju hasilnya di katalog.
  var gulirKeKatalog = false;
  if (kueriAwal) { $("cari").value = kueriAwal; S.kueri = kueriAwal.trim(); gulirKeKatalog = true; }
  mulai();
  // Datang dari pengingat keranjang di halaman lain (index.html?toko=...#keranjang): langsung buka keranjangnya.
  if (location.hash === "#keranjang") {
    history.replaceState(null, "", location.pathname + location.search);
    bukaLaci();
  }
  // Toko yang dibuka lewat link (?toko=...) diingat untuk kunjungan berikutnya.
  D.setTokoAktif(S.toko);
})();
