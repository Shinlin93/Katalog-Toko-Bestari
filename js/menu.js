// Menu HP: tombol garis tiga di kiri atas membuka laci menu dari kiri.
// Dipakai di semua halaman. Pilihan di menu yang membuka laci lain (keranjang, kategori) menutup menu dulu,
// lalu skrip halaman (app.js, produk.js, faq.js) yang membuka laci tersebut.
(function () {
  var menu = document.getElementById("dialog-menu");
  if (!menu) return;

  function buka() {
    if (menu.showModal) menu.showModal(); else menu.setAttribute("open", "");
  }
  function tutup() {
    if (!menu.open) return;
    if (menu.close) menu.close(); else menu.removeAttribute("open");
  }

  // Ditangkap lebih dulu (capture) supaya menu sudah tertutup sebelum laci lain dibuka.
  document.addEventListener("click", function (e) {
    if (e.target === menu) { tutup(); return; } // ketukan di luar laci (latar gelap)
    var b = e.target.closest("[data-aksi]");
    var aksi = b && b.getAttribute("data-aksi");
    if (aksi === "buka-menu") buka();
    else if (aksi === "tutup-menu") tutup();
    else if (menu.contains(e.target) && e.target.closest("a, button")) tutup();
  }, true);

  // Menu hanya untuk HP; bila layar dilebarkan (misalnya HP diputar ke tablet), menu ditutup.
  if (window.matchMedia) {
    var lebar = window.matchMedia("(min-width: 700px)");
    var cek = function () { if (lebar.matches) tutup(); };
    if (lebar.addEventListener) lebar.addEventListener("change", cek); else if (lebar.addListener) lebar.addListener(cek);
  }
})();
