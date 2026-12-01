# Tindak lanjut audit UI 004: 1 Desember 2026

Pemilik toko memilih semua nomor (1 sampai 7). Semua sudah dikerjakan dan dicek di 375 dan 1280 px (beranda dan halaman produk): tidak ada geser ke samping, gambar gagal, atau error di konsol. Tes rekomendasi: 13 lolos.

1. **Satu biru.** `--primary`, `--primary-text`, dan `--hero` di `css/tema.css` sekarang Biru Bestari #1A47A0 (sama dengan logo); hover #143A85. `theme-color` di tiga halaman ikut diganti. Teks putih di atas biru ini 8,56:1.
2. **DESIGN.md diperbarui:** logo Bestari, ikon b., file logo untuk Google dan pratinjau link, palet PDF, dan catatan bahwa latar abu, footer, dan teks belum diubah ke Biru Pucat dan Navy.
3. **Google dan pratinjau link.** Data terstruktur `"logo"` memakai `aset/logo-bestari-google.png` (600 x 600, putih). `aset/og-image.jpg` dibuat ulang: maskot dan teks "Toko Bestari" diganti logo Bestari versi putih dengan titik merah. Alamat og-image diberi `?v=2` supaya pratinjau lama diperbarui.
4. **Satu merah.** `--aksen` sekarang #CC242D: rona sama dengan titik logo #D7262F, digelapkan sedikit karena #D7262F hanya 4,27 sampai 4,36:1 di latar abu dan biru muda. #CC242D lolos 5,44:1 di putih dan 4,66:1 di latar biru muda (#E4EEFF).
5. **Sisa dihapus:** `.logo`, `.logo img`, `.kepala-retail .logo`, gaya tampilan `#nama-toko`, `.subjudul`, kunci `subjudul` di `js/pengaturan.js`, dan baris pengisi subjudul di `js/tampilan.js`, `js/produk.js`, `js/faq.js`.
6. **Logo lebih tajam.** `aset/logo-bestari-saja.png` dibuat ulang dari gambar PDF resolusi penuh dengan tinggi 240 px (6 kali tinggi tampil 40 px). Tetap bukan vektor; ganti dengan SVG bila desainer punya.
7. **Peran maskot ditulis di DESIGN.md:** bukan logo, tetap pemandu di panduan belanja, petunjuk ukuran, dan halaman kosong.
