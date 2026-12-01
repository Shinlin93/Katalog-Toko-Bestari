# Membuat foto kecil (lebar 400 px) untuk kartu katalog, saran pencarian, dan banner produk.
# Foto asli di foto/ (600 px) tetap dipakai di halaman produk.
#
# Jalankan setiap kali ada foto baru di foto/:
#   python alat/buat-foto-kecil.py
# Hanya foto yang belum punya versi kecil (atau fotonya diganti) yang diproses.
# Bila versi kecil belum ada, website otomatis memakai foto asli, jadi tidak ada foto yang hilang.
import os
from PIL import Image

AKAR = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
ASAL = os.path.join(AKAR, "foto")
TUJUAN = os.path.join(AKAR, "foto-kecil")
LEBAR, MUTU = 400, 80

os.makedirs(TUJUAN, exist_ok=True)
baru = sama = 0
for nama in sorted(os.listdir(ASAL)):
    if not nama.lower().endswith((".jpg", ".jpeg", ".png", ".webp")):
        continue
    asal = os.path.join(ASAL, nama)
    tujuan = os.path.join(TUJUAN, nama)
    if os.path.exists(tujuan) and os.path.getmtime(tujuan) >= os.path.getmtime(asal):
        sama += 1
        continue
    im = Image.open(asal).convert("RGB")
    if im.width > LEBAR:
        im = im.resize((LEBAR, round(im.height * LEBAR / im.width)), Image.LANCZOS)
    # Nama file tetap sama (termasuk akhiran .jpg) supaya kolom FOTO di spreadsheet tidak perlu diubah.
    im.save(tujuan, "JPEG", quality=MUTU, optimize=True, progressive=True)
    baru += 1

# Foto kecil yang fotonya sudah dihapus ikut dihapus.
hapus = 0
for nama in os.listdir(TUJUAN):
    if not os.path.exists(os.path.join(ASAL, nama)):
        os.remove(os.path.join(TUJUAN, nama))
        hapus += 1
print("dibuat %d, sudah ada %d, dihapus %d" % (baru, sama, hapus))
