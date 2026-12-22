# Panduan untuk Claude

Situs statis tanpa proses build, disajikan GitHub Pages dari branch `main`.

- `konten.json`: semua isi dan pilihan tampilan. Pemilik juga mengubahnya lewat Pages CMS, jadi selalu ambil versi terbaru sebelum mengedit.
- `tampil.js`: menyusun halaman dari `konten.json`. Layout bagian tambahan ada di objek `tataLetak`.
- `.pages.yml`: formulir Pages CMS. Setiap field di `konten.json` wajib terdaftar di sini, dan sebaliknya.
- `gaya.css`, `index.html` (template ilustrasi), `gambar/`.

Aturan:
- Layout baru = fungsi di `tataLetak` + gaya di `gaya.css` + pilihan di `.pages.yml`.
- Semua teks dari `konten.json` harus lewat `e()`, dan link lewat `link()`.
- Status karya harus jujur (beta, MVP, dalam pengembangan). Jangan menyebut nama klien garmen.
- Repo ini publik: jangan menyimpan password, kunci API, atau data klien.
- Cek di lebar 390px dan 1280px sebelum push.
