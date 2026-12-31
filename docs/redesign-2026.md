# Redesign JIBO UNLIMITED

Tujuan: mengganti tampilan lama, membuat situs dua bahasa (Indonesia dan Inggris),
dan membetulkan bagian API yang lambat atau rusak. Semua teks dari situs lama dipertahankan.

## Tampilan
- Hitam dan putih seperti logonya. Warna datang dari foto. Merah `#c4121a` hanya untuk
  pesan salah dan tombol hapus.
- Satu huruf: Archivo. Judul dirapatkan (`font-stretch: 62%`), teks biasa normal.
- Satu sudut untuk semua gerak dan potongan miring: 28°, kemiringan huruf I di logo JIBO.
  Di CSS namanya `--lean` (tan 28°), dan dipakai juga di `Intro.jsx`.
- Logo digambar ulang sebagai vektor di `src/components/logoPaths.js` supaya tiap hurufnya bisa bergerak.

## Gerak
| Di mana | Apa yang terjadi |
|---|---|
| Kunjungan pertama | Logo menjadi jendela ke foto, lalu kamera masuk lewat huruf I (`Intro.jsx`) |
| Ganti foto | Foto baru masuk lewat bilah miring dari atas dan bawah (`Blades.jsx`) |
| Hero ke cerita | Layar cerita menyapu hero mengikuti guliran (`Opening.jsx`) |
| Paragraf cerita | Kata menyala satu per satu mengikuti guliran (`LitText.jsx`) |
| Tentang Kami | Layar lebar: foto diam di kanan dan berganti mengikuti paragraf. Layar sempit: tiap paragraf punya foto sendiri yang ikut bergulir |
| Katalog | Bilah melebar dan berwarna saat disentuh kursor (`CatalogBlades.jsx`) |
| Foto berjalan | Makin cepat digulir, makin miring fotonya (`Reel.jsx`) |
| Cara kami bekerja | Layar diam, keempat langkah berganti mengikuti guliran (`Process.jsx`) |
| Pindah halaman, ganti bahasa | Sapuan miring lewat View Transitions (`move.js`, `Go.jsx`) |
| Buka foto atau post | Foto membesar dari kotaknya |

Kalau pengunjung mematikan animasi di perangkatnya, semua gerak dilewati dan isinya tetap lengkap.

## Foto datang dari mana
- **API:** semua halaman katalog, foto berjalan di beranda, daftar post, dan halaman post.
  Menambah, mengubah, atau menghapus lewat dashboard langsung mengubah situs. Yang terbaru tampil dulu.
- **File di kode** (`src/data/photos.js`): hero, enam sampul katalog di beranda dan menu,
  Tentang Kami, cara kami bekerja, Jibo Craft, kontak, dan halaman login.

## Keputusan
- Bahasa bawaan Indonesia; pilihan disimpan di `localStorage` (`jibo-lang`).
  Teks yang diketik di dashboard tampil apa adanya, tidak diterjemahkan.
- Teks Inggris di `src/i18n/en.js` adalah teks asli situs. `id.js` terjemahannya.
  Tes memastikan keduanya sama lengkap.
- Alamat halaman tetap. `/products/prewededding` dialihkan ke `/products/prewedding`;
  nilai di database tetap `prewededding`.
- Form kontak membuka WhatsApp dengan pesan yang sudah terisi. Tidak ada data yang disimpan.
- Elemen yang diam di layar tidak boleh menutupi teks yang sedang digulir. Karena itu foto
  Tentang Kami hanya diam di layar lebar, saat teksnya ada di sebelahnya.
- Foto tetap ada di `src/assets/site` dalam lebar 800, 1280, dan 1920. Foto katalog dan post
  diminta dari Cloudinary seukuran layar, bukan ukuran asli.
- API publik disimpan sementara di CDN Vercel (`Vercel-CDN-Cache-Control`), tidak di browser.
  Permintaan dengan token login melewati simpanan itu, jadi dashboard selalu melihat data terbaru.
