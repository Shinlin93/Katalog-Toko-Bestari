// /api/katalog?toko=<id>: CSV katalog satu toko, diambil dari Google Sheets lalu disimpan sebentar di server Vercel.
// Google Sheets butuh sekitar 1 detik untuk menjawab; salinan di server dikirim dalam hitungan milidetik.
// Hanya link sheetUrl dari js/pengaturan.js yang bisa diambil (bukan proxy terbuka).
const { alamatSitus, ambilPengaturan } = require("./_situs");

module.exports = async (req, res) => {
  try {
    const situs = alamatSitus(req);
    const cfg = await ambilPengaturan(situs);
    const id = String(req.query.toko || "");
    const toko = (cfg.toko || []).find((t) => t.id === id);
    if (!toko || !/^https:\/\//.test(toko.sheetUrl || "")) {
      res.status(404).send("Toko tidak ditemukan");
      return;
    }
    const r = await fetch(toko.sheetUrl, { redirect: "follow" });
    if (!r.ok) throw new Error("sheet " + r.status);
    const teks = await r.text();
    // Disimpan di server 2 menit. Setelah itu salinan lama masih dikirim sampai 10 menit sambil diperbarui di belakang,
    // jadi pengunjung tidak pernah menunggu Google Sheets. Browser tidak menyimpan (max-age=0).
    res.setHeader("Content-Type", "text/csv; charset=utf-8");
    res.setHeader("Cache-Control", "public, max-age=0, s-maxage=120, stale-while-revalidate=600");
    res.status(200).send(teks);
  } catch (e) {
    res.setHeader("Cache-Control", "no-store");
    res.status(502).send("Katalog belum bisa diambil");
  }
};
