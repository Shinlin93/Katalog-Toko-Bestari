# DESIGN.md: Toko Bestari (Bestari Plastik)

Catatan arah desain website katalog. Isinya disalin dari arahan pemilik toko dan dari warna yang sudah dipakai di `css/tema.css`. Kalau ada yang berubah, ubah di sini dan di `tema.css` bersamaan.

## Identitas

- Nama di website: **Toko Bestari**. Nama di spanduk: **Bestari Plastik**. Keduanya ditampilkan bersama, misalnya "Toko Bestari (Bestari Plastik)".
- Dua toko: Toko Gedangan (Jl. Wirabumi No. 97, Gedangan, Sidoarjo) dan Toko Sarirogo (Ruko Citra City R-19, Sarirogo, Sidoarjo). Data toko diatur di `js/pengaturan.js` (`toko`).
- Logo: tulisan **Bestari** dengan titik huruf i berwarna merah, dari PDF identitas visual "Logo & Font Bestari Plastik" (font khusus Bestari Sans). Di header memakai `aset/logo-bestari-saja.png` (hanya "Bestari", tanpa PLASTIK dan tanpa subjudul), tinggi 40 px di desktop dan 32 sampai 34 px di HP, supaya tinggi huruf B sekitar 80% kolom cari. Nama "Toko Bestari" tetap ada sebagai teks tersembunyi untuk Google dan pembaca layar.
- Ikon tab dan ikon layar HP: huruf **b.** putih dengan titik merah di kotak Biru Bestari (`aset/favicon.png`, `aset/apple-touch-icon.png`).
- Logo untuk Google (data terstruktur): `aset/logo-bestari-google.png`. Gambar pratinjau link (`aset/og-image.jpg`) memakai logo versi putih di atas biru.
- File logo dipotong dari gambar di PDF, bukan file vektor. Bila desainer punya SVG atau file font Bestari Sans, ganti dengan itu.
- Maskot: kelinci bercelemek merah (`aset/logo-maskot.jpg`). **Bukan logo.** Tetap dipakai sebagai pemandu di panduan belanja, petunjuk ukuran, dan halaman kosong, supaya bagian bantuan terasa ramah.
- Barang: plastik, kemasan, dan perabot rumah tangga. Harga diambil dari Google Sheets.

## Kepribadian

- **Rapi dan terpercaya.** Tampilan tenang, tidak ramai, dan informasinya jujur.
- **Mudah dipahami.** Bahasa Indonesia sehari-hari, kalimat pendek, dan tanpa istilah teknis.
- **HP lebih dulu.** Sebagian besar pembeli membuka website dari HP. Yang terpenting, informasinya tersampaikan: barang, harga, cara pesan, dan alamat.

## Warna

| Peran | Terang | Gelap | Catatan |
|---|---|---|---|
| Latar area produk | #ECEFF5 | #0F1623 | Abu terang supaya kartu putih menonjol |
| Footer (bingkai) | #12264D | #1F3561 | Biru tua dengan garis merah di atasnya, teks putih |
| Kartu | #FFFFFF | #172033 | |
| Teks | #1B2433 | #E6EBF3 | |
| Teks pelan | #566174 | #A3AEC0 | Kontras lolos 4,5:1 |
| Biru utama (Biru Bestari) | #1A47A0 | #5B93F5 | Sama dengan warna logo. Untuk tombol aksi, hero, dan menu aktif. Teks putih di atasnya 8,6:1 |
| Merah aksen (Merah Bestari) | #CC242D | #FF8A80 | Rona sama dengan titik logo #D7262F, digelapkan sedikit supaya teks harga lolos 4,5:1 di latar putih, abu, dan biru muda. Untuk harga, garis bawah judul bagian, dan jumlah di keranjang |
| Hijau WhatsApp | #168F46 (ikon), #137A3C (tombol bertulisan) | sama | |
| Garis kartu | #BAC4D3 | #3A4766 | |

Halaman dibagi menjadi empat area dengan warna berbeda supaya pembeli tidak bingung:
1. Atas (header dan menu): putih. Menu yang aktif ditandai teks merah dan garis bawah merah.
2. Hero: biru terang.
3. Area produk: latar abu terang dengan kartu putih.
4. Footer: biru tua dengan garis merah.

Aturan: satu warna utama (biru), satu aksen (merah), dan hijau khusus untuk WhatsApp. Tidak memakai gradien dekoratif.

Palet di PDF identitas: Biru Bestari #1A47A0, Merah #D7262F, Biru Pucat #F1F4FB, Navy #152039. Biru dan merah website mengikuti palet ini. Latar abu (#ECEFF5), footer (#12264D), dan teks (#1B2433) belum diubah ke Biru Pucat dan Navy.

## Huruf

Teks memakai font bawaan perangkat (system-ui), jadi tampil tanpa mengunduh font dan tetap cepat di HP dengan sinyal lemah. Judul besar di banner dan nama toko di kotak toko memakai Plus Jakarta Sans ExtraBold (pilihan pemilik toko); hanya huruf yang dipakai yang diunduh dari Google Fonts. Nama di header tidak lagi berupa teks, tapi gambar logo Bestari.

## Bentuk

- Satu sudut untuk semua tombol, kolom, kartu, banner, label, dan lencana: kotak 4 px, seperti EnvioStore. Foto di dalam kartu 2 px.
- Bulat penuh hanya untuk tombol ikon: tombol cari, WhatsApp melayang, ke atas, panah banner, dan logo sosial media di footer.
- Tanpa efek kaca, gradien, atau kilap. Bayangan hanya untuk elemen yang melayang (tombol melayang, saran pencarian, pemberitahuan singkat).
- Gerak hanya perubahan warna saat disorot atau ditekan; tidak ada efek membesar, mengecil, atau memantul.
- Ukuran huruf, jarak, warna, dan sudut diambil dari token di `css/tema.css` (skala huruf `--t-*`, jarak kelipatan 4 px `--s-*`).

## Tata letak

- Urutan halaman depan: header dan menu, hero dengan dua kotak toko, baris 3 langkah cara pesan, "Belanja per kategori", katalog, footer. Contoh chat pesanan ada di FAQ.
- Hero dibagi (terinspirasi atelier): banner biru berisi judul, satu kalimat, dan dua tombol di kiri; dua kotak toko di kanan (Toko Gedangan biru muda, Toko Sarirogo merah muda) berisi alamat, jumlah produk, dan "Lihat katalog". Di HP kotak toko berdampingan di bawah banner.
- Belanja per kategori (terinspirasi anyhome): 8 kategori terbanyak toko yang dipilih, berupa lingkaran berisi foto produk asli dengan nama kategori merah. Mengetuknya menyaring katalog.
- Kartu produk: foto dibingkai bersudut membulat, nama maksimal 2 baris, harga lebih besar, dan label "Stok sedikit" atau "Stok habis" di pojok foto (tidak ada label untuk stok normal). Tidak memakai rating, label terlaris, atau harga coret.
- Kolom cari berbentuk kapsul dengan latar abu muda.
- FAQ punya halaman sendiri (faq.html), dibuka dari menu atas dan dari link di footer. Footer di setiap halaman berisi alamat, logo WhatsApp dan Instagram, dan link FAQ.
- HP (sampai 699 px): satu kolom, produk dua kolom, dan langkah cara pesan hanya menampilkan judulnya.
- Dua toko, dua katalog, dua keranjang: tombol Toko Gedangan dan Toko Sarirogo di atas katalog, dengan alamat toko terpilih di bawahnya. Pilihan diingat, dan link ?toko=citra langsung membuka katalog Toko Sarirogo. Satu pesanan untuk satu toko: keranjang mengikuti toko yang dipilih, keranjang toko lain tetap tersimpan, tombol pilihan toko menampilkan "N di keranjang", dan di dalam keranjang ada pengingat "Keranjang Toko ... masih berisi N barang". Pesan WhatsApp selalu menyebut toko dan alamat tempat mengambil di baris pertama. Barang yang dijual di kedua toko memakai KODE yang sama di kedua spreadsheet, untuk "Juga tersedia di" di halaman produk. Bila barang yang dicari tidak ada di toko yang dipilih tapi ada di toko lain, hasil pencarian menampilkan "Tidak ada di Toko …, tapi barang ini ada di toko kami yang lain" dengan tombol "Lihat di Toko … (jumlah)" yang langsung membuka katalog toko itu. Kotak saran saat mengetik hanya berisi barang toko yang dipilih.
- Tablet (700 sampai 1039 px): hero dua kolom, produk tiga atau empat kolom.
- Desktop (1040 px ke atas): header satu baris, produk empat sampai enam kolom.
- Semua tombol dan link minimal 44 x 44 px.

## Tombol

- Hijau WhatsApp penuh dengan logo untuk tombol yang mengirim pesan, yaitu Kirim pesanan di keranjang dan tombol melayang. Ini aksi paling penting.
- Biru penuh untuk aksi utama di halaman detail produk (Tambah ke Keranjang), tombol cari, dan tombol keranjang.
- Biru muda dengan tulisan biru untuk tombol + Keranjang di kartu katalog, supaya puluhan kartu tidak dipenuhi blok biru.
- Bergaris untuk aksi kedua. Tombol WhatsApp yang bergaris tetap diberi logo.
- Aksi yang tidak bisa dibatalkan, seperti mengosongkan keranjang, selalu ditanyakan dulu.
- Pengaturan jarang dipakai (tema) cukup berupa ikon 44 x 44 px.

## Teks

- Ajakan yang jelas: "Tambah ke Keranjang", "Chat WhatsApp", "Tanya stok lewat WhatsApp".
- Tidak memakai tanda pisah panjang (em dash).
- Tidak menampilkan angka penjualan atau barang terlaris, karena itu data yang sensitif terhadap pesaing.
- Selalu ingatkan bahwa harga bisa berubah dan dipastikan lewat WhatsApp.

## Tingkat kemeriahan

ENERGI 2 / RITME 2 / GERAK 1: tenang dengan sedikit variasi. Gerakan hanya ada di slider hero, dan berhenti bila perangkat meminta animasi dikurangi.

## Tata letak katalog retail (23 November 2026)

Mengikuti struktur EnvioStore dan `design.md` dari pemilik toko, dengan warna dan bentuk Toko Bestari.

- Header: logo, kolom cari lebar, dan tombol keranjang gelap bersudut 4 px berisi jumlah barang dan total. Tidak ada pilihan tema gelap; website selalu terang.
- Desktop (1040 px ke atas): kolom kiri berisi Kategori Produk (semua kategori dengan jumlah produk) dan Informasi Toko (cabang terpilih, alamat, WhatsApp, Instagram, cara pesan). Kolom kanan berisi banner bergeser (slogan dan banner kemasan tanpa harga) dengan panah dan titik, pilihan toko, judul katalog dengan jumlah produk, grid 4 kolom, dan nomor halaman.
- HP: header menempel di atas. Baris pertama: tombol menu garis tiga (kiri), logo, dan ikon keranjang dengan jumlah barang (kanan). Baris kedua: kolom cari. Menu dibuka sebagai laci dari kiri berisi Beranda, Kategori produk, Keranjang, dan Pertanyaan umum (FAQ). Kategori dibuka lewat laci. Informasi toko tidak diulang di atas footer; alamat dan kontak ada di footer.
- Footer empat kolom: Layanan Pelanggan, Toko Kami, Ikuti Kami, Toko Bestari, ditambah hak cipta.
- Halaman produk: jejak halaman (Beranda › Kategori › Produk) dan pilihan jumlah sebaris dengan tombol Tambah ke Keranjang.
- Setelah menambah barang muncul pemberitahuan singkat dengan tombol Lihat keranjang.
- Sengaja tidak dipakai: label Terlaris, harga coret, voucher, dan aplikasi.
